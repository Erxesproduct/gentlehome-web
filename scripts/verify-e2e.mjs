import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3200;
const BASE_URL = `http://127.0.0.1:${PORT}`;

const catalogPath = path.join(process.cwd(), "src", "data", "catalog.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

async function waitForServer(timeoutMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for Next.js server on ${BASE_URL}`);
}

async function run() {
  const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    shell: false,
    env: { ...process.env, NODE_ENV: "production" },
  });

  let stderrBuf = "";
  server.stderr.on("data", (chunk) => {
    stderrBuf += chunk.toString();
  });

  try {
    await waitForServer();
    console.log(`[e2e] Next.js production server ready at ${BASE_URL}`);

    // 1. Verify all storefront pages return 200 (including both prerendered & dynamic PDP)
    const sampleSlug = catalog.products[0].slug;
    const tailSlug = catalog.products[catalog.products.length - 1].slug;
    const routes = [
      "/",
      "/shop",
      "/fabrics",
      "/showrooms",
      "/delivery",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      `/products/${sampleSlug}`,
      `/products/${tailSlug}`,
    ];

    for (const route of routes) {
      const res = await fetch(`${BASE_URL}${route}`);
      assert.equal(res.status, 200, `Expected HTTP 200 for ${route}, got ${res.status}`);
      const html = await res.text();
      assert.ok(html.length > 500, `Unexpectedly short HTML on ${route}`);
    }
    console.log(`[e2e] Verified ${routes.length} storefront pages (including dynamic 428th product PDP)`);

    // 2. Verify QPay & eBarimt status endpoints
    const qpayStatus = await fetch(`${BASE_URL}/api/payments/qpay`).then((r) => r.json());
    assert.equal(qpayStatus.provider, "QPay v2");
    assert.equal(qpayStatus.erxesAdminPath, "Settings → Payments → QPay");

    const ebarimtStatus = await fetch(`${BASE_URL}/api/ebarimt`).then((r) => r.json());
    assert.equal(ebarimtStatus.provider, "eBarimt PosAPI 3.0");
    assert.equal(ebarimtStatus.erxesAdminPath, "Settings → Integrations → eBarimt (PosAPI)");
    console.log("[e2e] Verified QPay & eBarimt API status endpoints");

    // 3. B2C order with UB daily delivery (7,000 MNT)
    // Product 1012300 Silk Tencel ST-9 (sale 389,000) + Product 385050 Eco Quilt (68,000) + 7,000 = 464,000
    const b2cRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: 1012300, quantity: 1 },
          { productId: 385050, quantity: 1 },
        ],
        deliveryZone: "ub_daily",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Б.Уянга",
          phone: "89110022",
          email: "test@gentlehome.mn",
          city: "Улаанбаатар",
          district: "Хан-Уул дүүрэг",
          addressLine: "15-р хороо, Нарны хороолол 10-р байр",
        },
      }),
    });
    assert.equal(b2cRes.status, 201);
    const b2cData = await b2cRes.json();
    assert.equal(b2cData.order.subtotalMnt, 457000);
    assert.equal(b2cData.order.deliveryFeeMnt, 7000);
    assert.equal(b2cData.order.totalMnt, 464000);
    assert.ok(b2cData.order.qpayInvoice.deepLinks.length >= 6);

    const receiptRes = await fetch(
      `${BASE_URL}/orders/${encodeURIComponent(b2cData.order.orderNumber)}`
    );
    assert.equal(receiptRes.status, 200);
    console.log(
      `[e2e] Verified B2C order ${b2cData.order.orderNumber}: 457,000 + 7,000 UB daily = 464,000 MNT`
    );

    // 4. B2B Showroom Pickup order (Paradise Plaza 408 -> 0 MNT delivery) + 7-digit РД
    // Product 1011626 L'M Meser LM-14 (299,000) + 0 = 299,000
    const b2bRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 1011626, quantity: 1 }],
        deliveryZone: "pickup_paradise",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Жэнтл Хоум ХХК",
        customer: {
          fullName: "Э.Тэмүүлэн",
          phone: "99112233",
          email: "b2b@gentlehome.mn",
          city: "Улаанбаатар",
          district: "Салбар 2: Paradise Plaza 408",
          addressLine: "Paradise Plaza 408 (өөрөө авах)",
        },
      }),
    });
    assert.equal(b2bRes.status, 201);
    const b2bData = await b2bRes.json();
    assert.equal(b2bData.order.deliveryFeeMnt, 0);
    assert.equal(b2bData.order.freeDeliveryApplied, true);
    assert.equal(b2bData.order.totalMnt, 299000);
    assert.equal(b2bData.order.ebarimt.companyRegister, "5123456");
    console.log(
      `[e2e] Verified B2B showroom pickup order ${b2bData.order.orderNumber}: 299,000 MNT (fee=0, РД=5123456)`
    );

    // 5. Reject invalid 5-digit B2B register
    const invalidB2b = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 385050, quantity: 1 }],
        deliveryZone: "ub_daily",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Тест",
          phone: "89110022",
          email: "",
          city: "Улаанбаатар",
          district: "Сүхбаатар дүүрэг",
          addressLine: "Тест хаяг",
        },
      }),
    });
    assert.equal(invalidB2b.status, 400);
    console.log("[e2e] Verified invalid 5-digit B2B register rejected (HTTP 400)");
    console.log("[e2e] ALL CHECKS PASSED!");
  } catch (err) {
    if (stderrBuf) console.error("[e2e] Server stderr:\n", stderrBuf);
    throw err;
  } finally {
    server.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error("[e2e] FAILED:", err);
  process.exit(1);
});
