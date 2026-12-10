"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!cartDrawerOpen) return null;

  const items = cart
    .map((ci) => {
      const product = getProductById(ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#231F1D]/50 backdrop-blur-xs">
      <button
        type="button"
        className="flex-1"
        onClick={() => setCartDrawerOpen(false)}
        aria-label="Хаах"
      />
      <div className="flex h-[100dvh] w-[90vw] max-w-md flex-col bg-[#F9F6F1] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E8E0D5] bg-[#231F1D] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#DFCBB3]" />
            <h2 className="font-serif text-lg tracking-wider">
              Сагс ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="p-1 text-white/80 hover:text-white"
            aria-label="Хаах"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#E8E0D5] bg-[#EFE9E0] px-5 py-2.5 text-[11px] text-[#231F1D]">
          Өдөр бүр 10:00 цагт хүргэлт (7,000₮) · 2 салбар дээрээс үнэгүй авах боломжтой
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-xl text-[#231F1D]">Таны сагс хоосон байна</p>
              <p className="mt-1.5 text-xs text-[#786D63]">
                Silk Tencel орны даавуу, эко хөнжил болон сонгомол цуглуулгаас үзээрэй.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-5 inline-flex items-center gap-2 bg-[#231F1D] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white"
              >
                Цуглуулга үзэх <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map(({ product, quantity, selectedOption }) => {
                const unitPrice = getEffectivePrice(product);
                return (
                  <div
                    key={`${product.id}-${selectedOption || ""}`}
                    className="flex gap-3.5 border border-[#E8E0D5] bg-white p-3"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="h-20 w-20 shrink-0 overflow-hidden bg-[#EFE9E0]"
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
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="line-clamp-2 font-serif text-sm text-[#231F1D]"
                        >
                          {product.name}
                        </Link>
                        {selectedOption && (
                          <p className="text-[11px] text-[#786D63]">{selectedOption}</p>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#E8E0D5] bg-[#F9F6F1]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, quantity - 1, selectedOption)}
                            className="flex h-7 w-7 items-center justify-center"
                            aria-label="Хасах"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-semibold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(product.id, quantity + 1, selectedOption)}
                            className="flex h-7 w-7 items-center justify-center"
                            aria-label="Нэмэх"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-semibold text-[#231F1D]">
                            {formatMnt(unitPrice * quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, selectedOption)}
                            className="text-[#9CA3AF] hover:text-[#231F1D]"
                            aria-label="Устгах"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E8E0D5] bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#786D63]">Барааны дүн</span>
              <span className="font-serif text-xl text-[#231F1D]">{formatMnt(cartSubtotal)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center border border-[#231F1D] py-2.5 text-xs font-medium uppercase tracking-widest text-[#231F1D]"
              >
                Сагс
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center gap-1.5 bg-[#231F1D] py-2.5 text-xs font-medium uppercase tracking-widest text-white hover:bg-[#A98C6D]"
              >
                Захиалах <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
