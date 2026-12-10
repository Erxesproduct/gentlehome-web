"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Printer, QrCode, Receipt, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { ORDER_STATUS_FLOW, getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { StoredOrder } from "@/lib/types";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { getOrderByNumber, hydrated } = useStore();
  const localOrder = getOrderByNumber(orderNumber);

  const [fetchedOrder, setFetchedOrder] = useState<StoredOrder | null>(null);
  const [fetchDone, setFetchDone] = useState(false);

  useEffect(() => {
    if (!hydrated || localOrder || !orderNumber) return;
    let active = true;
    fetch(`/api/orders?orderNumber=${encodeURIComponent(orderNumber)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; order?: StoredOrder } | null) => {
        if (active && data?.ok && data.order) setFetchedOrder(data.order);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setFetchDone(true);
      });
    return () => {
      active = false;
    };
  }, [hydrated, localOrder, orderNumber]);

  const order = localOrder ?? fetchedOrder;

  if (!hydrated || (!order && !fetchDone)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#786D63]">
        Захиалгын баримтыг ачаалж байна...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <div className="border border-[#E8E0D5] bg-white p-10 text-center">
          <h1 className="font-serif text-2xl text-[#231F1D]">
            {orderNumber} дугаартай захиалга олдсонгүй
          </h1>
          <Link
            href="/orders"
            className="mt-5 inline-flex items-center gap-2 bg-[#231F1D] px-6 py-3 text-xs font-medium uppercase tracking-widest text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Захиалгууд руу буцах
          </Link>
        </div>
      </div>
    );
  }

  const currentMeta = getOrderStatusMeta(order.status);
  const timeline = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#231F1D] hover:text-[#A98C6D]"
        >
          <ArrowLeft className="h-4 w-4" /> Бүх захиалгууд
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 border border-[#E8E0D5] bg-white px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#231F1D]"
        >
          <Printer className="h-4 w-4" /> Баримт хэвлэх
        </button>
      </div>

      <div className="bg-[#231F1D] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-[#DFCBB3] px-3 py-1 text-[11px] font-semibold text-[#231F1D]">
              <CheckCircle2 className="h-3.5 w-3.5" /> {currentMeta.labelMn}
            </span>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl">Захиалга {order.orderNumber}</h1>
            <p className="mt-1 text-xs text-[#EFE9E0]/80">
              {new Date(order.createdAt).toLocaleString("mn-MN")} · {order.deliveryZoneTitle} (
              {order.estimatedDelivery})
            </p>
          </div>
          <div className="border border-[#A98C6D]/40 bg-white/5 px-5 py-3 text-right">
            <p className="text-[10px] uppercase tracking-widest text-[#DFCBB3]">Нийт дүн</p>
            <p className="font-serif text-2xl">{formatMnt(order.totalMnt)}</p>
          </div>
        </div>
      </div>

      {/* 6-step timeline */}
      <section className="mt-6 border border-[#E8E0D5] bg-white p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
          <Truck className="h-4 w-4" /> Захиалгын явц
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {timeline.map((step) => {
            const reached = currentMeta.stepIndex >= step.stepIndex;
            return (
              <div
                key={step.code}
                className={`border p-3 ${
                  reached
                    ? "border-[#A98C6D] bg-[#F9F6F1]"
                    : "border-[#EFE9E0] bg-[#FAF9F7] opacity-60"
                }`}
              >
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center text-[11px] font-semibold ${
                    reached ? "bg-[#231F1D] text-[#DFCBB3]" : "bg-white text-[#9CA3AF]"
                  }`}
                >
                  {step.stepIndex}
                </span>
                <p className="mt-2 text-xs font-medium text-[#231F1D]">{step.labelMn}</p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="border border-[#E8E0D5] bg-white p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl text-[#231F1D]">
            <QrCode className="h-5 w-5 text-[#A98C6D]" /> Төлбөрийн мэдээлэл
          </h2>
          {order.qpayInvoice ? (
            <div className="mt-4 space-y-3">
              <div className="border border-[#E8E0D5] bg-[#F9F6F1] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A98C6D]">
                  QPay Invoice ·{" "}
                  {order.qpayInvoice.mode === "live" ? "Live" : "Architecture Preview"}
                </p>
                <p className="mt-1 font-mono text-xs text-[#231F1D]">
                  ID: {order.qpayInvoice.invoiceId}
                </p>
                {order.qpayInvoice.qrImageUrl ? (
                  <img
                    src={order.qpayInvoice.qrImageUrl}
                    alt="QPay QR"
                    className="mx-auto mt-3 h-40 w-40 border border-[#E8E0D5]"
                  />
                ) : (
                  <div className="mt-3 border border-dashed border-[#A98C6D] bg-white p-3 text-xs text-[#786D63]">
                    QR Payload:{" "}
                    <span className="break-all font-mono">{order.qpayInvoice.qrText}</span>
                    <p className="mt-1 text-[11px]">
                      (erxes 3.0 дээр QPay эрх холбогдмогц жинхэнэ QR зураг гарна.)
                    </p>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {order.qpayInvoice.deepLinks.slice(0, 6).map((dl) => (
                  <a
                    key={dl.name}
                    href={dl.link}
                    className="border border-[#E8E0D5] bg-[#F9F6F1] px-3 py-2 text-center text-xs font-medium text-[#231F1D] hover:border-[#231F1D]"
                  >
                    {dl.description}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-4 border border-[#E8E0D5] bg-[#F9F6F1] p-4 text-xs text-[#4B453F]">
              <p className="font-semibold text-[#231F1D]">Дансны шилжүүлэг</p>
              <p className="mt-1">
                Гүйлгээний утга дээр <strong>{order.orderNumber}</strong> дугаарыг бичиж төлнө үү.
                Утас: {catalog.shop.phone}.
              </p>
            </div>
          )}
        </section>

        <section className="border border-[#E8E0D5] bg-white p-5 sm:p-6 lg:col-span-6">
          <h2 className="flex items-center gap-2 font-serif text-2xl text-[#231F1D]">
            <Receipt className="h-5 w-5 text-[#A98C6D]" /> eBarimt баримт
          </h2>
          <div className="mt-4 space-y-2 border border-[#E8E0D5] bg-[#F9F6F1] p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[#786D63]">Төрөл</span>
              <span className="font-medium text-[#231F1D]">
                {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
              </span>
            </div>
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <span className="text-[#786D63]">Байгууллагын РД</span>
                <span className="font-medium text-[#231F1D]">
                  {order.ebarimt.companyRegister}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#786D63]">ДДТД</span>
              <span className="font-mono font-medium text-[#231F1D]">{order.ebarimt.ddtd}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#786D63]">НӨАТ (10%)</span>
              <span className="font-medium text-[#231F1D]">
                {formatMnt(order.ebarimt.vatAmountMnt)}
              </span>
            </div>
            <div className="border border-dashed border-[#A98C6D] bg-white p-2.5 text-[11px] text-[#786D63]">
              Төлөв:{" "}
              {order.ebarimt.status === "issued"
                ? "Баримт бүртгэгдсэн"
                : "PosAPI тохиргоо хүлээгдэж байна (Architecture Preview)"}
            </div>
          </div>

          <div className="mt-4 space-y-1 border border-[#E8E0D5] bg-[#F9F6F1] p-4 text-xs">
            <p className="font-semibold uppercase tracking-wider text-[#A98C6D]">Хүлээн авагч</p>
            <p className="font-medium text-[#231F1D]">
              {order.customer.fullName} · {order.customer.phone}
            </p>
            <p className="text-[#786D63]">
              {order.customer.city}, {order.customer.district}, {order.customer.addressLine}
            </p>
          </div>
        </section>
      </div>

      <section className="mt-6 border border-[#E8E0D5] bg-white p-5 sm:p-6">
        <h2 className="font-serif text-2xl text-[#231F1D]">Захиалсан бараанууд</h2>
        <div className="mt-4 divide-y divide-[#EFE9E0]">
          {order.items.map((item) => (
            <div
              key={`${item.productId}-${item.selectedOption || ""}`}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="font-serif text-base text-[#231F1D]">{item.name}</p>
                <p className="text-xs text-[#786D63]">
                  {formatMnt(item.unitPrice)} × {item.quantity}
                  {item.selectedOption ? ` (${item.selectedOption})` : ""}
                </p>
              </div>
              <span className="shrink-0 font-medium text-[#231F1D]">
                {formatMnt(item.lineTotal)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-1.5 border-t border-[#E8E0D5] pt-4 text-sm">
          <div className="flex justify-between text-[#786D63]">
            <span>Барааны дүн</span>
            <span>{formatMnt(order.subtotalMnt)}</span>
          </div>
          <div className="flex justify-between text-[#786D63]">
            <span>{order.deliveryZoneTitle}</span>
            <span>{order.freeDeliveryApplied ? "Үнэгүй (0₮)" : formatMnt(order.deliveryFeeMnt)}</span>
          </div>
          <div className="flex justify-between pt-2 font-serif text-2xl text-[#231F1D]">
            <span>Нийт дүн</span>
            <span>{formatMnt(order.totalMnt)}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
