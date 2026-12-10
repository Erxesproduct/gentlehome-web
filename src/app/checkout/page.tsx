"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, CreditCard, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { DELIVERY_ZONES, calculateDeliveryFee, getDeliveryZone } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type {
  CustomerProfile,
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

function CheckoutForm({ initialCustomer }: { initialCustomer: CustomerProfile }) {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart, saveOrder, saveAccount, account, showToast } = useStore();

  const [customer, setCustomer] = useState<CustomerProfile>(initialCustomer);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_daily");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const zone = getDeliveryZone(deliveryZone);
  const { feeMnt, freeDeliveryApplied } = calculateDeliveryFee(deliveryZone, cartSubtotal);
  const totalMnt = cartSubtotal + feeMnt;

  const handleZoneChange = (code: DeliveryZoneCode) => {
    setDeliveryZone(code);
    const nextZone = getDeliveryZone(code);
    setCustomer((prev) => ({
      ...prev,
      city: code === "countryside_cargo" ? "Орон нутаг" : "Улаанбаатар",
      district: nextZone.districts[0],
      addressLine:
        code === "pickup_narnii"
          ? "Салбар 1: Нарны хороолол, 10-р байр (өөрөө авах)"
          : code === "pickup_paradise"
            ? "Салбар 2: Paradise Plaza 408 (өөрөө авах)"
            : prev.addressLine,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Таны сагс хоосон байна.");
      return;
    }
    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setError("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; order?: StoredOrder; error?: string };
      if (!res.ok || !data.ok || !data.order) {
        throw new Error(data.error || "Захиалга баталгаажуулахад алдаа гарлаа.");
      }

      saveOrder(data.order);
      saveAccount({ signedIn: account.signedIn || true, profile: customer });
      clearCart();
      showToast(`Захиалга ${data.order.orderNumber} амжилттай бүртгэгдлээ.`);
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Алдаа гарлаа.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="border border-[#E8E0D5] bg-white p-10 text-center">
        <h2 className="font-serif text-2xl text-[#231F1D]">Захиалах бүтээгдэхүүн алга байна</h2>
        <Link
          href="/shop"
          className="mt-5 inline-flex items-center gap-2 bg-[#231F1D] px-6 py-3 text-xs font-medium uppercase tracking-widest text-white"
        >
          Цуглуулга үзэх <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        {/* 1. Delivery / Showroom Pickup */}
        <section className="border border-[#E8E0D5] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl text-[#231F1D]">
            <Truck className="h-5 w-5 text-[#A98C6D]" /> 1. Хүргэлт эсвэл салбараас авах
          </h2>
          <div className="mt-4 space-y-2.5">
            {DELIVERY_ZONES.map((z) => {
              const active = deliveryZone === z.code;
              const calc = calculateDeliveryFee(z.code, cartSubtotal);
              return (
                <button
                  key={z.code}
                  type="button"
                  onClick={() => handleZoneChange(z.code)}
                  className={`w-full border p-4 text-left transition ${
                    active
                      ? "border-[#231F1D] bg-[#F9F6F1] ring-1 ring-[#231F1D]"
                      : "border-[#E8E0D5] bg-white hover:border-[#A98C6D]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base text-[#231F1D]">{z.nameMn}</span>
                    <span className="bg-[#231F1D] px-3 py-0.5 text-xs font-medium text-[#DFCBB3]">
                      {calc.feeMnt === 0 ? "Үнэгүй" : formatMnt(calc.feeMnt)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-[#A98C6D]">{z.estimatedTimeMn}</p>
                  <p className="mt-0.5 text-xs text-[#786D63]">{z.coverageMn}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Recipient */}
        <section className="border border-[#E8E0D5] bg-white p-5 sm:p-6">
          <h2 className="font-serif text-2xl text-[#231F1D]">2. Хүлээн авагчийн мэдээлэл</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#231F1D]">Овог нэр *</span>
              <input
                type="text"
                required
                value={customer.fullName}
                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                placeholder="Жишээ: Б.Уянга"
                className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#231F1D]">Утасны дугаар *</span>
              <input
                type="tel"
                required
                value={customer.phone}
                onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                placeholder="89110022"
                className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
              />
            </label>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#231F1D]">Имэйл (заавал биш)</span>
              <input
                type="email"
                value={customer.email}
                onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                placeholder="name@example.com"
                className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#231F1D]">Дүүрэг / Салбар *</span>
              <select
                value={customer.district}
                onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
              >
                {zone.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-xs font-medium text-[#231F1D]">Дэлгэрэнгүй хаяг *</span>
            <textarea
              required
              rows={3}
              value={customer.addressLine}
              onChange={(e) => setCustomer({ ...customer, addressLine: e.target.value })}
              placeholder="Хороо, хотхон, байр, орц, орцны код, тоот..."
              className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
            />
          </label>
        </section>

        {/* 3. Payment */}
        <section className="border border-[#E8E0D5] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl text-[#231F1D]">
            <CreditCard className="h-5 w-5 text-[#A98C6D]" /> 3. Төлбөрийн хэлбэр
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPaymentMethod("qpay")}
              className={`border p-4 text-left ${
                paymentMethod === "qpay"
                  ? "border-[#231F1D] bg-[#F9F6F1] ring-1 ring-[#231F1D]"
                  : "border-[#E8E0D5]"
              }`}
            >
              <p className="font-serif text-lg text-[#231F1D]">QPay QR & Банкны апп</p>
              <p className="mt-1 text-xs text-[#786D63]">Бүх банкны апп шууд холбогдоно.</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("bank_transfer")}
              className={`border p-4 text-left ${
                paymentMethod === "bank_transfer"
                  ? "border-[#231F1D] bg-[#F9F6F1] ring-1 ring-[#231F1D]"
                  : "border-[#E8E0D5]"
              }`}
            >
              <p className="font-serif text-lg text-[#231F1D]">Дансаар шилжүүлэх</p>
              <p className="mt-1 text-xs text-[#786D63]">100% урьдчилсан шилжүүлэг.</p>
            </button>
          </div>
        </section>

        {/* 4. eBarimt */}
        <section className="border border-[#E8E0D5] bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl text-[#231F1D]">
            <Receipt className="h-5 w-5 text-[#A98C6D]" /> 4. НӨАТ-ын eBarimt
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setEbarimtType("individual")}
              className={`border px-4 py-3 text-xs font-medium uppercase tracking-wider ${
                ebarimtType === "individual"
                  ? "border-[#231F1D] bg-[#231F1D] text-white"
                  : "border-[#E8E0D5] text-[#231F1D]"
              }`}
            >
              Хувь хүн (B2C)
            </button>
            <button
              type="button"
              onClick={() => setEbarimtType("organization")}
              className={`border px-4 py-3 text-xs font-medium uppercase tracking-wider ${
                ebarimtType === "organization"
                  ? "border-[#231F1D] bg-[#231F1D] text-white"
                  : "border-[#E8E0D5] text-[#231F1D]"
              }`}
            >
              Байгууллага (B2B)
            </button>
          </div>

          {ebarimtType === "organization" && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[#231F1D]">Байгууллагын РД (7 орон) *</span>
                <input
                  type="text"
                  required
                  inputMode="numeric"
                  maxLength={7}
                  value={companyRegister}
                  onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                  placeholder="5123456"
                  className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-[#231F1D]">Байгууллагын нэр</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Байгууллагын нэр"
                  className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
                />
              </label>
            </div>
          )}
        </section>
      </div>

      {/* Right Summary */}
      <aside className="lg:col-span-5">
        <div className="sticky top-24 border border-[#E8E0D5] bg-white p-6">
          <h2 className="font-serif text-2xl text-[#231F1D]">Таны захиалга ({items.length})</h2>

          <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
            {items.map(({ product, quantity, selectedOption }) => {
              const lineTotal = getEffectivePrice(product) * quantity;
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="flex items-center gap-3 border border-[#E8E0D5] bg-[#F9F6F1] p-2.5"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden bg-white">
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-sm text-[#231F1D]">{product.name}</p>
                    <p className="text-[11px] text-[#786D63]">
                      Тоо: {quantity} {selectedOption ? `· ${selectedOption}` : ""}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#231F1D]">
                    {formatMnt(lineTotal)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 space-y-2 border-t border-[#E8E0D5] pt-4 text-sm">
            <div className="flex justify-between text-[#786D63]">
              <span>Барааны дүн</span>
              <span className="font-medium text-[#231F1D]">{formatMnt(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between text-[#786D63]">
              <span>{zone.nameMn}</span>
              <span className="font-medium text-[#231F1D]">
                {freeDeliveryApplied ? "Үнэгүй (0₮)" : formatMnt(feeMnt)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E8E0D5] pt-3 font-serif text-2xl text-[#231F1D]">
              <span>Нийт төлөх</span>
              <span>{formatMnt(totalMnt)}</span>
            </div>
          </div>

          {error && (
            <div className="mt-4 border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 flex w-full items-center justify-center gap-2 bg-[#231F1D] py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#A98C6D] disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            {submitting
              ? "Захиалга үүсгэж байна..."
              : `Захиалга баталгаажуулах · ${formatMnt(totalMnt)}`}
          </button>

          <p className="mt-3 text-center text-[11px] leading-relaxed text-[#786D63]">
            {catalog.shop.termsOfService}
          </p>
        </div>
      </aside>
    </form>
  );
}

export default function CheckoutPage() {
  const { account, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A98C6D]">
          GENTLE HOME · ЗАХИАЛГА
        </span>
        <h1 className="mt-2 font-serif text-3xl text-[#231F1D] sm:text-4xl">
          Захиалга баталгаажуулах
        </h1>
      </div>

      {hydrated ? (
        <CheckoutForm
          key={`${account.profile.phone}-${account.profile.fullName}`}
          initialCustomer={account.profile}
        />
      ) : (
        <div className="py-16 text-center text-sm text-[#786D63]">Ачаалж байна...</div>
      )}
    </div>
  );
}
