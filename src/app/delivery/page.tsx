import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Clock, CreditCard, MapPin, Phone, Receipt, ShieldCheck, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { DELIVERY_ZONES, ORDER_STATUS_FLOW } from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Хүргэлт & Солих Журам | GENTLE HOME",
  description:
    "Өдөр бүр 10:00 цагийн хүргэлт (7,000₮), 2 салбар дээрээс үнэгүй авах, 48 цагийн солих журам, QPay & eBarimt.",
};

export default function DeliveryPage() {
  const activeStatuses = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div>
      <section className="bg-[#231F1D] py-10 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.24em] text-[#DFCBB3]">
            <Clock className="h-3.5 w-3.5 shrink-0" /> Өдөр бүр 10:00 цагт хүргэлт гарна
          </span>
          <h1 className="mt-2.5 sm:mt-3 font-serif text-3xl font-normal break-words sm:text-5xl">
            Хүргэлт, төлбөр & солих журам
          </h1>
          <p className="mt-3 max-w-2xl whitespace-pre-line text-sm font-light leading-relaxed text-[#EFE9E0]/85">
            {catalog.shop.deliveryPolicy}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section>
          <h2 className="font-serif text-3xl text-[#231F1D]">1. Хүргэлт ба салбараас авах</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {DELIVERY_ZONES.map((zone) => (
              <div key={zone.code} className="border border-[#E8E0D5] bg-white p-4 sm:p-6">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex min-w-0 items-start gap-2">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A98C6D]" />
                    <h3 className="font-serif text-lg sm:text-xl text-[#231F1D] break-words">{zone.nameMn}</h3>
                  </div>
                  <span className="shrink-0 bg-[#231F1D] px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium text-[#DFCBB3]">
                    {zone.baseFeeMnt === 0 ? "Үнэгүй" : formatMnt(zone.baseFeeMnt)}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-[#A98C6D]">{zone.estimatedTimeMn}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#786D63]">{zone.coverageMn}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-3xl text-[#231F1D]">2. Захиалгын 6 үе шат</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeStatuses.map((st) => (
              <div key={st.code} className="border border-[#E8E0D5] bg-white p-5">
                <span className="inline-flex h-7 w-7 items-center justify-center bg-[#231F1D] text-xs font-semibold text-[#DFCBB3]">
                  {st.stepIndex}
                </span>
                <h3 className="mt-3 font-serif text-lg text-[#231F1D]">{st.labelMn}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#786D63]">{st.descriptionMn}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border border-[#E8E0D5] bg-white p-6">
            <CreditCard className="h-5 w-5 text-[#A98C6D]" />
            <h3 className="mt-3 font-serif text-xl text-[#231F1D]">QPay & Шилжүүлэг</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#786D63]">
              {catalog.shop.paymentPolicy}
            </p>
          </div>
          <div className="border border-[#E8E0D5] bg-white p-6">
            <Receipt className="h-5 w-5 text-[#A98C6D]" />
            <h3 className="mt-3 font-serif text-xl text-[#231F1D]">НӨАТ-ын eBarimt</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#786D63]">
              Хувь хүн (B2C) болон байгууллагын 7 оронтой регистрийн дугаараар (B2B) eBarimt олгоно.
            </p>
          </div>
          <div className="border border-[#E8E0D5] bg-[#EFE9E0] p-6">
            <ShieldCheck className="h-5 w-5 text-[#231F1D]" />
            <h3 className="mt-3 font-serif text-xl text-[#231F1D]">48 цагийн солих журам</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B453F]">
              {catalog.shop.termsOfService}
            </p>
          </div>
        </section>

        <div className="flex flex-col items-start justify-between gap-4 bg-[#231F1D] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-2xl">Хүргэлтийн лавлах</h2>
            <p className="mt-1 text-xs text-[#EFE9E0]/75">
              Утас: {catalog.shop.phone} · Имэйл: {catalog.shop.email}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${catalog.shop.phone}`}
              className="inline-flex items-center gap-2 bg-[#DFCBB3] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#231F1D]"
            >
              <Phone className="h-4 w-4" /> {catalog.shop.phone}
            </a>
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 border border-white/30 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white"
            >
              <Truck className="h-4 w-4 text-[#DFCBB3]" /> Захиалга шалгах
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
