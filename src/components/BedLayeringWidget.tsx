"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Layers, ShoppingBag } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const SUITES = [
  {
    key: "champagne",
    labelMn: "Champagne Silk Suite",
    descMn: "Торгон гялбаатай Silk Tencel + Эко шар буурцгийн хөнжил + Зөөлөн дэр",
    layers: [
      { role: "1. Суурь · Матрассны углаа + хос дэрний уут", productId: 1000370 },
      { role: "2. Үндсэн давхарга · Silk Tencel Queen/King", productId: 1012300 },
      { role: "3. Дулаан давхарга · Эко шар буурцгийн хөнжил", productId: 385050 },
    ],
  },
  {
    key: "meser",
    labelMn: "L’M Meser Editorial Suite",
    descMn: "Бутик зочид буудлын намуун хэв маяг — L’M Meser сет + зөөлөн дэр",
    layers: [
      { role: "1. Суурь · Дан матрассны углаа 1.8м", productId: 1000664 },
      { role: "2. Үндсэн давхарга · L’M Meser хөнжилтэй сет", productId: 1011626 },
      { role: "3. Тав тух · Зөөлөн дэр PW-3", productId: 515202 },
    ],
  },
];

export function BedLayeringWidget() {
  const [suiteKey, setSuiteKey] = useState(SUITES[0].key);
  const { addMultipleToCart } = useStore();
  const suite = SUITES.find((s) => s.key === suiteKey) ?? SUITES[0];

  const resolved = suite.layers
    .map((l) => {
      const product = getProductById(l.productId);
      return product ? { ...l, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const total = resolved.reduce((sum, r) => sum + getEffectivePrice(r.product), 0);

  return (
    <section className="mx-auto max-w-7xl px-3.5 py-10 sm:px-6 sm:py-20 lg:px-8">
      <div className="border border-[#E8E0D5] bg-white p-4 sm:p-10 lg:p-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.22em] text-[#A98C6D]">
              <Layers className="h-3.5 w-3.5 shrink-0" /> The Art of Bed Layering
            </span>
            <h2 className="mt-2 font-serif text-2xl font-normal text-[#231F1D] break-words sm:text-4xl">
              Унтлагын өрөөгөө 3 давхаргаар төгс бүрдүүл
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SUITES.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSuiteKey(s.key)}
                className={`border px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.06em] sm:tracking-wider transition ${
                  suiteKey === s.key
                    ? "border-[#231F1D] bg-[#231F1D] text-white"
                    : "border-[#E8E0D5] bg-[#F9F6F1] text-[#231F1D] hover:border-[#A98C6D]"
                }`}
              >
                {s.labelMn}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-[#786D63]">{suite.descMn}</p>

        <div className="mt-6 sm:mt-7 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {resolved.map(({ role, product }) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex items-center gap-3.5 border border-[#E8E0D5] bg-[#F9F6F1] p-3 transition hover:border-[#A98C6D] sm:flex-col sm:items-stretch sm:p-4"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden bg-white sm:aspect-[4/3] sm:h-auto sm:w-full">
                {product.images[0] && (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.16em] text-[#A98C6D] break-words">
                  {role}
                </p>
                <p className="mt-1 line-clamp-2 font-serif text-sm sm:text-base text-[#231F1D] break-words">
                  {product.name}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#231F1D]">
                  {formatMnt(getEffectivePrice(product))}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 sm:mt-7 flex flex-col items-stretch sm:items-center justify-between gap-4 border-t border-[#E8E0D5] pt-5 sm:pt-6 sm:flex-row">
          <div>
            <p className="text-xs text-[#786D63]">3 давхаргын иж бүрэн нийт дүн:</p>
            <p className="font-serif text-2xl text-[#231F1D]">{formatMnt(total)}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              addMultipleToCart(
                resolved.map((r) => r.product.id),
                `${suite.labelMn} 3 давхаргын иж бүрдэл сагсанд орлоо.`
              )
            }
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#231F1D] px-5 sm:px-7 py-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.1em] sm:tracking-[0.18em] text-white transition hover:bg-[#A98C6D]"
          >
            <ShoppingBag className="h-4 w-4" /> Иж бүрдэл сагсанд нэмэх
          </button>
        </div>
      </div>
    </section>
  );
}
