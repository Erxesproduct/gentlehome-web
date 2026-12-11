# Manual Steps — GENTLE HOME (`gentlehome.mn`)

The `erxes (3.0)` workspace for **GENTLE HOME** is currently `NOT SET`. Complete the following admin steps once the erxes 3.0 workspace and live merchant credentials are provisioned:

## 1. Provision erxes 3.0 Workspace & Domain
- Create/provision the **GENTLE HOME** erxes 3.0 workspace.
- Set `ERXES_API_URL` and `ERXES_APP_TOKEN` in Vercel Project Settings → Environment Variables.
- Connect custom domain `gentlehome.mn`.

## 2. QPay v2 Payment Setup (`[1.2]`)
- **Admin path:** `Settings → Payments → QPay`
- Configure GENTLE HOME's QPay v2 merchant credentials (verified `has_qpay: true` on `gentlehome.mn`).
- Set Vercel environment variables (never commit secrets):
  - `QPAY_BASE_URL=https://merchant.qpay.mn/v2`
  - `QPAY_USERNAME`
  - `QPAY_PASSWORD`
  - `QPAY_INVOICE_CODE`
  - `QPAY_CALLBACK_URL=https://gentlehome.mn/api/payments/qpay/callback`

## 3. eBarimt PosAPI 3.0 Setup (`[1.3]`)
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- Set Vercel environment variables: `EBARIMT_POSAPI_URL`, `EBARIMT_MERCHANT_TIN`, `EBARIMT_BRANCH_NO`, `EBARIMT_DISTRICT_CODE`.

## 4. Delivery Zones & Order Statuses (`[1.4]`)
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- Mirror GENTLE HOME's official delivery & showroom pickup options:
  - **Улаанбаатар өдөр тутмын хүргэлт (`ub_daily`):** `7,000₮` · Өдөр бүр 10:00 цагт гарч 12:00–23:00 хооронд хүргэнэ (1,000,000₮+ **ҮНЭГҮЙ**)
  - **Орон нутаг унаанд дайх (`countryside_cargo`):** `7,000₮`
  - **Салбар 1 — Нарны хороолол, 10-р байр (`pickup_narnii`):** `0₮`
  - **Салбар 2 — Paradise Plaza 408 (`pickup_paradise`):** `0₮`
- Mirror the 7 order statuses: `pending_payment` → `payment_verified` → `preparing` → `dispatched_10am` → `out_for_delivery` → `delivered` / `cancelled`.

## 5. Production Smoke Test (`[1.5]`)
- After setting live QPay and PosAPI credentials, run a live 100₮ checkout to confirm live QR rendering, callback settlement, and real DDTD/lottery issuance.
