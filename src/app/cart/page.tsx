"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { calculateDeliveryFee } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart, clearCart, hydrated } =
    useStore();

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const { feeMnt, freeDeliveryApplied } = calculateDeliveryFee("ub_daily", cartSubtotal);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
            <ShoppingBag className="h-3.5 w-3.5" /> Миний сагс
          </span>
          <h1 className="mt-2 font-serif text-3xl text-[#231F1D] sm:text-4xl">
            Худалдан авах сагс
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs uppercase tracking-widest text-[#786D63] underline"
          >
            Сагс хоослох
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-[#786D63]">Ачаалж байна...</div>
      ) : items.length === 0 ? (
        <div className="mt-8 border border-[#E8E0D5] bg-white p-10 text-center">
          <h2 className="font-serif text-2xl text-[#231F1D]">Таны сагс хоосон байна</h2>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 bg-[#231F1D] px-6 py-3 text-xs font-medium uppercase tracking-widest text-white"
          >
            Цуглуулга үзэх <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map(({ product, quantity, selectedOption }) => {
              const unitPrice = getEffectivePrice(product);
              return (
                <div
                  key={`${product.id}-${selectedOption || ""}`}
                  className="flex gap-4 border border-[#E8E0D5] bg-white p-4"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="h-24 w-24 shrink-0 overflow-hidden bg-[#EFE9E0]"
                  >
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#A98C6D]">
                        {product.categoryName}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-0.5 block font-serif text-lg text-[#231F1D] hover:text-[#A98C6D]"
                      >
                        {product.name}
                      </Link>
                      {selectedOption && (
                        <p className="text-xs text-[#786D63]">Сонголт: {selectedOption}</p>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E8E0D5] bg-[#F9F6F1]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity - 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Хасах"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity + 1, selectedOption)}
                          className="flex h-8 w-8 items-center justify-center"
                          aria-label="Нэмэх"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-[#231F1D]">
                          {formatMnt(unitPrice * quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id, selectedOption)}
                          className="text-[#9CA3AF] hover:text-[#231F1D]"
                          aria-label="Устгах"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 border border-[#E8E0D5] bg-white p-6">
              <h2 className="font-serif text-2xl text-[#231F1D]">Захиалгын нийт дүн</h2>
              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#786D63]">
                  <span>Барааны дүн</span>
                  <span className="font-medium text-[#231F1D]">{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#786D63]">
                  <span>УБ өдөр тутмын хүргэлт</span>
                  <span className="font-medium text-[#231F1D]">
                    {freeDeliveryApplied ? "Үнэгүй (0₮)" : formatMnt(feeMnt)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E8E0D5] pt-3 font-serif text-xl text-[#231F1D]">
                  <span>Нийт дүн</span>
                  <span>{formatMnt(cartSubtotal + feeMnt)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 bg-[#231F1D] py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white hover:bg-[#A98C6D]"
              >
                Захиалга баталгаажуулах <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
