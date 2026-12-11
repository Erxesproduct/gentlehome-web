"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

function QuickViewContent({
  product,
  onClose,
}: {
  product: ProductRecord;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );
  const price = getEffectivePrice(product);

  return (
    <div className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden border border-[#E8E0D5] bg-[#F9F6F1] shadow-2xl sm:grid-cols-2">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center bg-white/90 text-[#231F1D]"
        aria-label="Хаах"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="aspect-square bg-[#EFE9E0]">
        {product.images[0] && (
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        )}
      </div>

      <div className="flex flex-col p-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
          {product.categoryName}
        </span>
        <h3 className="mt-1.5 font-serif text-2xl text-[#231F1D]">{product.name}</h3>
        <div className="mt-2 flex items-baseline gap-2.5">
          <p className="text-lg font-semibold text-[#231F1D]">{formatMnt(price)}</p>
          {product.salePrice !== null && product.salePrice < product.price && (
            <p className="text-xs text-[#9CA3AF] line-through">{formatMnt(product.price)}</p>
          )}
        </div>

        {product.sizeLabel && (
          <p className="mt-2 text-xs text-[#786D63]">Хэмжээ: {product.sizeLabel}</p>
        )}

        <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-[#786D63]">
          {product.shortDescription || product.description || "GENTLE HOME сонгомол цуглуулга."}
        </p>

        {product.options.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold text-[#231F1D]">{product.options[0].name}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.options[0].values.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSelectedOption(v)}
                  className={`border px-3 py-1 text-xs ${
                    selectedOption === v
                      ? "border-[#231F1D] bg-[#231F1D] text-white"
                      : "border-[#E8E0D5] bg-white text-[#231F1D]"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-5">
          <button
            type="button"
            onClick={() => {
              addToCart(product.id, 1, selectedOption, true);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 bg-[#231F1D] py-3 text-xs font-medium uppercase tracking-widest text-white hover:bg-[#A98C6D]"
          >
            <ShoppingBag className="h-4 w-4" /> Сагсанд нэмэх
          </button>
          <Link
            href={`/products/${product.slug}`}
            onClick={onClose}
            className="text-center text-xs text-[#786D63] underline"
          >
            Дэлгэрэнгүй үзэх →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  if (!quickViewProduct) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#231F1D]/55 p-4 backdrop-blur-xs">
      <QuickViewContent
        key={quickViewProduct.id}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
