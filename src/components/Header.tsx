"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const NAV_LINKS = [
  { href: "/shop", label: "Бүх цуглуулга" },
  { href: "/shop?material=silk-tencel", label: "Silk Tencel" },
  { href: "/shop?material=eco-quilts", label: "Эко Хөнжил & Дэр" },
  { href: "/fabrics", label: "Материал & Хэмжээ" },
  { href: "/showrooms", label: "Салбарууд" },
  { href: "/delivery", label: "Хүргэлт" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();

  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const mobileMenuOpen = menuOpenPath === pathname;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
      {/* Architectural Top Bar */}
      <div className="bg-[#231F1D] px-4 py-2 text-center text-[11px] font-light tracking-[0.12em] text-[#EFE9E0]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-0.5">
          <span>ӨДӨР БҮР 10:00 ЦАГТ ХҮРГЭЛТ · 7,000₮</span>
          <span className="hidden text-[#A98C6D] sm:inline">|</span>
          <span className="hidden sm:inline">НАРНЫ ХОРООЛОЛ & PARADISE PLAZA 408</span>
          <span className="hidden text-[#A98C6D] md:inline">|</span>
          <a href={`tel:${catalog.shop.phone}`} className="hidden hover:text-white md:inline">
            {catalog.shop.phone}
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#E8E0D5] bg-[#F9F6F1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpenPath(mobileMenuOpen ? null : pathname)}
            className="flex h-10 w-10 items-center justify-center text-[#231F1D] lg:hidden"
            aria-label="Цэс"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Architectural Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3">
            <img
              src={catalog.shop.logo}
              alt="GENTLE HOME"
              className="h-10 w-10 rounded-full border border-[#E8E0D5] bg-white object-contain p-1 sm:h-11 sm:w-11"
            />
            <div className="leading-none">
              <span className="block font-serif text-lg font-medium tracking-[0.18em] text-[#231F1D] sm:text-xl">
                GENTLE HOME
              </span>
              <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.26em] text-[#786D63]">
                Luxury Home Sanctuary
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-medium uppercase tracking-[0.14em] transition ${
                    active
                      ? "text-[#A98C6D] underline underline-offset-8"
                      : "text-[#231F1D]/80 hover:text-[#A98C6D]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((s) => !s)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#231F1D] transition hover:bg-[#EFE9E0]"
              aria-label="Хайх"
            >
              <Search className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>

            <Link
              href="/wishlist"
              className="relative hidden h-10 w-10 items-center justify-center rounded-full text-[#231F1D] transition hover:bg-[#EFE9E0] sm:flex"
              aria-label="Хүслийн жагсаалт"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A98C6D] px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="hidden h-10 w-10 items-center justify-center rounded-full text-[#231F1D] transition hover:bg-[#EFE9E0] sm:flex"
              aria-label="Бүртгэл"
            >
              <User className="h-[18px] w-[18px]" />
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="flex h-10 items-center gap-2 border border-[#231F1D] bg-[#231F1D] px-3.5 text-xs font-medium tracking-wider text-white transition hover:bg-[#3A3431] sm:px-4"
              aria-label="Сагс"
            >
              <ShoppingBag className="h-4 w-4 text-[#DFCBB3]" />
              <span className="hidden uppercase sm:inline">Сагс</span>
              <span className="text-[11px] font-semibold text-[#DFCBB3]">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Search Drawer */}
        {searchOpen && (
          <div className="border-t border-[#E8E0D5] bg-white px-4 py-4">
            <form onSubmit={handleSearch} className="mx-auto flex max-w-2xl items-center gap-3">
              <Search className="h-4 w-4 text-[#A98C6D]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Silk Tencel, L’M Meser, эко хөнжил, дэр, Gentle Monster хайх..."
                className="flex-1 bg-transparent text-base sm:text-sm text-[#231F1D] placeholder:text-[#9CA3AF] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#231F1D] px-5 py-2 text-xs font-medium uppercase tracking-wider text-white"
              >
                Хайх
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[#786D63]"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex bg-[#231F1D]/50 backdrop-blur-xs lg:hidden">
          <div className="flex h-[100dvh] w-[84vw] max-w-xs flex-col bg-[#F9F6F1] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E8E0D5] bg-[#231F1D] px-5 py-4 text-white">
              <span className="font-serif text-lg tracking-[0.18em]">GENTLE HOME</span>
              <button
                type="button"
                onClick={() => setMenuOpenPath(null)}
                className="p-1 text-white/80"
                aria-label="Хаах"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto p-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpenPath(null)}
                  className="block px-4 py-3 text-sm font-medium text-[#231F1D] hover:bg-[#EFE9E0]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-3 border-t border-[#E8E0D5]" />
              <Link
                href="/shop?material=eyewear"
                onClick={() => setMenuOpenPath(null)}
                className="block px-4 py-2.5 text-sm text-[#786D63] hover:bg-[#EFE9E0]"
              >
                Gentle Monster & Celine шил
              </Link>
              <Link
                href="/orders"
                onClick={() => setMenuOpenPath(null)}
                className="block px-4 py-2.5 text-sm text-[#786D63] hover:bg-[#EFE9E0]"
              >
                Миний захиалгууд
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMenuOpenPath(null)}
                className="block px-4 py-2.5 text-sm text-[#786D63] hover:bg-[#EFE9E0]"
              >
                Хүслийн жагсаалт ({wishlist.length})
              </Link>
              <Link
                href="/account"
                onClick={() => setMenuOpenPath(null)}
                className="block px-4 py-2.5 text-sm text-[#786D63] hover:bg-[#EFE9E0]"
              >
                Хэрэглэгчийн булан
              </Link>
            </nav>

            <div className="border-t border-[#E8E0D5] bg-[#EFE9E0] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-xs text-[#786D63]">
              <p className="font-semibold text-[#231F1D]">Утас: {catalog.shop.phone}</p>
              <p className="mt-0.5">Нарны хороолол & Paradise Plaza 408</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpenPath(null)}
            className="flex-1"
            aria-label="Хаах"
          />
        </div>
      )}
    </>
  );
}
