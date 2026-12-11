"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { catalog, formatMnt, getEffectivePrice, getMaterialMeta } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: ProductRecord;
  related: ProductRecord[];
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );

  const mat = getMaterialMeta(product.materialKey);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="pb-24 lg:pb-14">
      <div className="border-b border-[#E8E0D5] bg-[#EFE9E0]/60 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#231F1D] hover:text-[#A98C6D]"
          >
            <ArrowLeft className="h-4 w-4" /> Буцах
          </Link>
          <span className="min-w-0 truncate text-[10px] sm:text-[11px] uppercase tracking-[0.08em] sm:tracking-[0.18em] text-[#786D63]">
            {product.categoryName}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden border border-[#E8E0D5] bg-[#EFE9E0]">
              {product.images[activeImage] ? (
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-serif text-xl tracking-widest text-[#786D63]">
                  GENTLE HOME
                </div>
              )}

              {hasDiscount && product.discountPercent && (
                <span className="absolute top-4 left-4 bg-[#231F1D] px-3 py-1 text-xs font-medium tracking-wider text-[#DFCBB3]">
                  -{product.discountPercent}%
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden border-2 transition ${
                      activeImage === idx
                        ? "border-[#231F1D]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="flex flex-col lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A98C6D]">
              {mat.subtitleEn}
            </p>

            <h1 className="mt-2 font-serif text-2xl font-normal leading-tight text-[#231F1D] break-words sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif text-3xl text-[#231F1D]">{formatMnt(price)}</span>
              {hasDiscount && (
                <span className="text-base text-[#9CA3AF] line-through">
                  {formatMnt(product.price)}
                </span>
              )}
            </div>

            {/* Material & Size Notes */}
            <div className="mt-5 border border-[#E8E0D5] bg-white p-4 text-xs">
              <p className="font-semibold uppercase tracking-wider text-[#A98C6D]">{mat.titleMn}</p>
              <p className="mt-1 text-[#231F1D]">{mat.feelMn} · {mat.seasonMn}</p>
              {product.sizeLabel && (
                <p className="mt-1 font-medium text-[#786D63]">Хэмжээ: {product.sizeLabel}</p>
              )}
            </div>

            {/* Options */}
            {product.options.length > 0 && (
              <div className="mt-5 space-y-3">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#231F1D]">
                      {opt.name}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {opt.values.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setSelectedOption(val)}
                          className={`border px-4 py-1.5 text-xs transition ${
                            selectedOption === val
                              ? "border-[#231F1D] bg-[#231F1D] text-white"
                              : "border-[#E8E0D5] bg-white text-[#231F1D]"
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity + Add */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#E8E0D5] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center hover:bg-[#F9F6F1]"
                  aria-label="Тоо хасах"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="flex h-11 w-11 items-center justify-center hover:bg-[#F9F6F1]"
                  aria-label="Тоо нэмэх"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, quantity, selectedOption, true)}
                className="min-w-0 flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#231F1D] px-4 sm:px-6 py-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.18em] text-white transition hover:bg-[#A98C6D]"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span className="truncate">Сагсанд · {formatMnt(price * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`flex h-12 w-12 items-center justify-center border transition ${
                  wishlisted
                    ? "border-[#231F1D] bg-[#231F1D] text-[#DFCBB3]"
                    : "border-[#E8E0D5] bg-white text-[#231F1D]"
                }`}
                aria-label="Хүслийн жагсаалт"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Delivery & Showroom Info */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border border-[#E8E0D5] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#231F1D]">
                  <Clock className="h-4 w-4 text-[#A98C6D]" /> Өдөр бүр 10:00 хүргэлт
                </div>
                <p className="mt-1 text-xs text-[#786D63]">
                  12:00–23:00 хооронд хүргэнэ (7,000₮). Орон нутаг унаанд дайж өгнө.
                </p>
              </div>
              <div className="border border-[#E8E0D5] bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#231F1D]">
                  <MapPin className="h-4 w-4 text-[#A98C6D]" /> 2 Шоурум салбар
                </div>
                <p className="mt-1 text-xs text-[#786D63]">
                  Нарны хороолол 10-р байр & Paradise Plaza 408 (үзэж шалгаад авах).
                </p>
              </div>
            </div>

            {/* Description & Exchange */}
            <div className="mt-7 border border-[#E8E0D5] bg-white p-5 sm:p-6">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
                Дэлгэрэнгүй мэдээлэл
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#4B453F]">
                {product.description || product.shortDescription || mat.descriptionMn}
              </p>
              <div className="mt-4 flex items-start gap-2 border-t border-[#E8E0D5] pt-4 text-xs text-[#786D63]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A98C6D]" />
                <span>{catalog.shop.termsOfService} · Лавлах: {catalog.shop.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
                  Хослуулах санал
                </span>
                <h2 className="mt-1 font-serif text-3xl text-[#231F1D]">
                  Төстэй бүтээгдэхүүнүүд
                </h2>
              </div>
              <Link href="/shop" className="text-xs uppercase tracking-widest text-[#786D63] underline">
                Бүгдийг үзэх →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Add Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E8E0D5] bg-white px-3.5 py-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] text-[#786D63]">{product.name}</p>
            <p className="font-serif text-base font-semibold text-[#231F1D]">{formatMnt(price * quantity)}</p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product.id, quantity, selectedOption, true)}
            className="inline-flex shrink-0 items-center gap-1.5 bg-[#231F1D] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#DFCBB3]" /> Сагслах
          </button>
        </div>
      </div>
    </div>
  );
}
