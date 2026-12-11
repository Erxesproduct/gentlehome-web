"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layers, MapPin, ShoppingBag, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, setCartDrawerOpen } = useStore();

  if (pathname.startsWith("/products/")) return null;

  const items = [
    { href: "/", label: "Нүүр", icon: Home },
    { href: "/shop", label: "Дэлгүүр", icon: Sparkles },
    { href: "/fabrics", label: "Материал", icon: Layers },
    { href: "/showrooms", label: "Салбар", icon: MapPin },
  ];

  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#E8E0D5] bg-[#F9F6F1]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-medium ${
                active ? "text-[#A98C6D]" : "text-[#231F1D]/70"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-medium text-[#231F1D]"
        >
          <div className="relative">
            <ShoppingBag className="h-4 w-4 text-[#A98C6D]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#231F1D] px-1 text-[9px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Сагс</span>
        </button>
      </div>
    </nav>
  );
}
