import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 19723;
const DOMAIN = "gentlehome.mn";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "item"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImages(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => (typeof item === "string" ? item : item?.url))
    .filter((u) => typeof u === "string" && u.startsWith("http"));
}

function parseOptions(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function flattenCategories(nodes) {
  const out = [];
  for (const node of nodes || []) {
    if (node.status && node.status !== "enabled") continue;
    out.push({
      id: Number(node.id),
      name: String(node.name || "").trim(),
      parentId: node.parent_id ? Number(node.parent_id) : null,
      image: node.image || null,
      isFeatured: Boolean(node.is_featured),
      children: flattenCategories(node.children || []),
    });
  }
  return out;
}

function buildLookups(roots) {
  const rootMap = new Map();
  const nameMap = new Map();
  function walk(n, rootId) {
    rootMap.set(n.id, rootId);
    nameMap.set(n.id, n.name);
    for (const c of n.children || []) walk(c, rootId);
  }
  for (const r of roots) walk(r, r.id);
  return { rootMap, nameMap };
}

function classifyMaterial(name, rootId) {
  const lower = String(name || "").toLowerCase();
  if (rootId === 143255 || lower.includes("gentle monster") || lower.includes("celine") || lower.includes("шил") || lower.includes("velo")) {
    return "eyewear";
  }
  if (rootId === 183774 || lower.includes("цүнх") || lower.includes("bag")) {
    return "bags";
  }
  if (lower.includes("silk") || lower.includes("tencel") || lower.includes("l’m") || lower.includes("l'm") || lower.includes("meser")) {
    return "silk-tencel";
  }
  if (lower.includes("хөнжил") || lower.includes("дэр") || lower.includes("матрасс") || rootId === 142886 || rootId === 285145) {
    return "eco-quilts";
  }
  if (lower.includes("хүүхдийн") || lower.includes("kid")) {
    return "kids-bedding";
  }
  return "cotton-linen";
}

function inferSizeLabel(name) {
  const s = String(name || "");
  if (/queen\s*\/\s*king/i.test(s)) return "Queen / King";
  if (/200\s*[:x*]\s*230/i.test(s)) return "200 × 230 см (Queen/King)";
  if (/150\s*[:x*]\s*200/i.test(s)) return "150 × 200 см";
  if (/1\.8\s*м/i.test(s)) return "1.8м (King)";
  if (/king/i.test(s)) return "King";
  if (/queen/i.test(s)) return "Queen";
  return null;
}

async function run() {
  console.log(`[import] Fetching GENTLE HOME (${DOMAIN})...`);
  const shopRes = await fetch(
    `https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`,
    { signal: AbortSignal.timeout(20000) }
  ).then((r) => r.json());

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load gentlehome.mn shop metadata");

  const categories = flattenCategories(shopRes?.data?.categories || []);
  const { rootMap, nameMap } = buildLookups(categories);

  let page = 1;
  const rawProducts = [];
  while (page <= 40) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 20) break;
    page++;
  }

  console.log(`[import] Fetched ${rawProducts.length} live products across ${page} pages.`);

  const products = rawProducts.map((p) => {
    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(p.images);
    const description = cleanHtmlToText(p.description || "");
    const shortDescription =
      cleanHtmlToText(p.short_description || "") || description.split("\n")[0] || "";

    const rawCatId = Number(p.category_id || 0);
    const categoryId = rawCatId > 0 ? rawCatId : 142884;
    const categoryIds =
      Array.isArray(p.category_ids) && p.category_ids.length > 0
        ? p.category_ids.map(Number).filter((x) => x > 0)
        : [categoryId];
    const rootCategoryId = rootMap.get(categoryId) ?? 142884;
    const rootCategoryIds = [
      ...new Set(categoryIds.map((cid) => rootMap.get(cid) ?? 142884)),
    ];
    const materialKey = classifyMaterial(p.name, rootCategoryId);

    return {
      id: Number(p.id),
      slug: slugify(p.name, p.id),
      name: String(p.name || "").trim(),
      sku: String(p.sku || `GH-${p.id}`),
      categoryId,
      categoryIds,
      rootCategoryId,
      rootCategoryIds,
      categoryName: nameMap.get(categoryId) || "Гэр ахуй - HOME",
      materialKey,
      sizeLabel: inferSizeLabel(p.name),
      price,
      salePrice,
      discountPercent,
      currency: "MNT",
      images,
      shortDescription,
      description,
      options: parseOptions(p.options),
      isFeatured: Boolean(p.featured),
      isHomeDecor: rootCategoryId !== 143255 && rootCategoryId !== 183774,
      isOnSale: salePrice !== null,
      createdAt: p.created_at || new Date().toISOString(),
      updatedAt: p.updated_at || new Date().toISOString(),
    };
  });

  // Prioritize rich luxury home textiles for bestsellers showcase
  const homeProducts = products.filter((p) => p.isHomeDecor && p.images.length > 0);
  const bestsellerIds = [
    ...homeProducts.filter((p) => p.materialKey === "silk-tencel").slice(0, 6),
    ...homeProducts.filter((p) => p.materialKey === "eco-quilts").slice(0, 2),
  ].map((p) => p.id);

  const deliveryOpt = shop.delivery_options?.[0];
  const deliveryFeeMnt = Math.round(Number(deliveryOpt?.delivery_price || 7000));
  const freeDeliveryThresholdMnt = Math.round(Number(deliveryOpt?.delivery_price_limit || 1000000));

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: String(shop.name || "GENTLE HOME").trim(),
      taglineMn: "Тансаг Гэр Ахуйн Нэхмэл · Silk Tencel Орны Даавуу · Эко Хөнжил",
      description: String(shop.description || "").trim(),
      logo: "/images/gentlehome-logo.png",
      remoteLogo: shop.logo || null,
      phone: String(shop.phone || "89119630").trim(),
      email: String(shop.email || "gentlehomestore@gmail.com").trim(),
      address: String(shop.address || "").trim(),
      showrooms: [
        {
          id: "narnii",
          name: "Салбар 1 · Нарны хороолол",
          address: "Улаанбаатар хот, Нарны хороолол, 10-р байр",
          hours: "Өдөр бүр 10:30 – 20:30",
        },
        {
          id: "paradise",
          name: "Салбар 2 · Paradise Plaza",
          address: "Баян Монгол хорооллын урд, Paradise Plaza 408 тоот",
          hours: "Өдөр бүр 10:30 – 20:30",
        },
      ],
      facebookUrl: "https://www.facebook.com/gentlehome.mn/",
      instagramUrl: "https://www.instagram.com/gentlehomemn/?hl=en",
      paymentPolicy:
        "100% урьдчилсан төлбөр (QPay болон дансны шилжүүлэг) төлөгдсөнөөр захиалга баталгаажна.",
      deliveryPolicy: String(shop.delivery_rule || "").trim(),
      termsOfService: String(shop.terms_of_service || "").trim(),
      deliveryFeeMnt,
      freeDeliveryThresholdMnt,
      hasQpayReference: Boolean(shop.has_qpay),
    },
    categories,
    bestsellerIds,
    products,
  };

  const outPath = path.join(process.cwd(), "src", "data", "catalog.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2), "utf8");

  const missingImages = products.filter((p) => p.images.length === 0).length;
  console.log(
    `[import] Saved ${products.length} products, ${categories.length} root categories (missingImages=${missingImages}) -> ${outPath}`
  );
}

run().catch((err) => {
  console.error("[import] FAILED:", err);
  process.exit(1);
});
