"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function OrdersPage() {
  const { orders, hydrated } = useStore();
  const [lookupCode, setLookupCode] = useState("");
  const router = useRouter();

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupCode.trim()) return;
    router.push(`/orders/${encodeURIComponent(lookupCode.trim().toUpperCase())}`);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="bg-[#231F1D] p-6 text-white sm:p-8">
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#DFCBB3]">
          <Package className="h-3.5 w-3.5" /> Захиалгын хяналт
        </span>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl">Миний захиалгууд</h1>
        <form onSubmit={handleLookup} className="mt-5 flex max-w-md gap-2">
          <input
            type="text"
            value={lookupCode}
            onChange={(e) => setLookupCode(e.target.value)}
            placeholder="Захиалгын дугаар (жишээ: GH-20261210-...)"
            className="flex-1 bg-white px-4 py-2.5 text-base sm:text-sm text-[#231F1D] placeholder:text-[#9CA3AF]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-[#A98C6D] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white"
          >
            <Search className="h-4 w-4" /> Хайх
          </button>
        </form>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-[#786D63]">Ачаалж байна...</div>
      ) : orders.length === 0 ? (
        <div className="mt-8 border border-[#E8E0D5] bg-white p-10 text-center">
          <h2 className="font-serif text-2xl text-[#231F1D]">Одоогоор захиалга бүртгэгдээгүй байна</h2>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 bg-[#231F1D] px-6 py-3 text-xs font-medium uppercase tracking-widest text-white"
          >
            Цуглуулга үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => {
            const st = getOrderStatusMeta(order.status);
            return (
              <Link
                key={order.orderNumber}
                href={`/orders/${encodeURIComponent(order.orderNumber)}`}
                className="arch-card block bg-white p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-serif text-xl text-[#231F1D]">{order.orderNumber}</span>
                    <p className="text-xs text-[#786D63]">
                      {new Date(order.createdAt).toLocaleString("mn-MN")} · {order.deliveryZoneTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-[#EFE9E0] px-3 py-1 text-[11px] font-medium text-[#231F1D]">
                      {st.labelMn}
                    </span>
                    <span className="font-serif text-xl text-[#231F1D]">
                      {formatMnt(order.totalMnt)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
