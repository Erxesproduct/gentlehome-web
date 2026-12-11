"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

export function ProductCard({ product }: { product: ProductRecord }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);
  const price = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;

  return (
    <article className="arch-card group flex h-full flex-col overflow-hidden">
      {/* Gallery Photo with silky light-sheen hover */}
      <div className="silk-sheen relative aspect-[4/5] overflow-hidden bg-[#EFE9E0]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-106"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-serif text-sm tracking-widest text-[#786D63]">
              GENTLE HOME
            </div>
          )}
        </Link>

        {/* Minimalist Badges */}
        <div className="pointer-events-none absolute top-2 left-2 right-11 sm:top-2.5 sm:left-2.5 sm:right-12 flex flex-col items-start gap-1">
          {hasDiscount && product.discountPercent && (
            <span className="bg-[#231F1D] px-2 py-0.5 text-[9px] sm:text-[10px] font-medium tracking-wider text-[#DFCBB3]">
              -{product.discountPercent}%
            </span>
          )}
          {product.sizeLabel && (
            <span className="max-w-full truncate bg-white/90 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-medium text-[#231F1D]">
              {product.sizeLabel}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хүслийн жагсаалт"
            className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full backdrop-blur-xs transition ${
              wishlisted
                ? "bg-[#231F1D] text-[#DFCBB3]"
                : "bg-white/85 text-[#231F1D] hover:bg-white"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Түргэн харах"
            className="hidden h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#231F1D] backdrop-blur-xs transition hover:bg-white sm:flex"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <p className="truncate text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.16em] text-[#A98C6D]">
          {product.categoryName}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1 sm:mt-1.5 line-clamp-2 font-serif text-[13px] sm:text-base font-medium leading-snug text-[#231F1D] break-words transition group-hover:text-[#A98C6D]"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-end justify-between gap-1.5 sm:gap-2 pt-2.5 sm:pt-3.5">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-[#231F1D] sm:text-base">
              {formatMnt(price)}
            </p>
            {hasDiscount && (
              <p className="truncate text-[10px] sm:text-[11px] text-[#9CA3AF] line-through">
                {formatMnt(product.price)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1, undefined, true)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 border border-[#231F1D] bg-[#231F1D] text-[10px] font-medium uppercase tracking-widest text-white transition hover:border-[#A98C6D] hover:bg-[#A98C6D] sm:h-9 sm:w-auto sm:px-3"
            aria-label={`${product.name} сагсанд нэмэх`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Авах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
