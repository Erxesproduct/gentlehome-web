"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import {
  ALL_MATERIALS,
  formatMnt,
  getAllProducts,
  getEffectivePrice,
  getProductsInCategory,
  getRootCategories,
} from "@/lib/catalog";
import type { MaterialKey } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";

type SortMode = "featured" | "price_asc" | "price_desc" | "discount";
const PAGE_SIZE = 24;

export function ShopCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category")
    ? Number(searchParams.get("category"))
    : null;
  const initialMaterial = (searchParams.get("material") as MaterialKey | null) ?? null;
  const initialSale = searchParams.get("sale") === "1";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    initialCategory && Number.isFinite(initialCategory) ? initialCategory : null
  );
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialKey | null>(initialMaterial);
  const [onlySale, setOnlySale] = useState(initialSale);
  const [maxPrice, setMaxPrice] = useState(1200000);
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const rootCategories = useMemo(() => getRootCategories(), []);
  const allProducts = useMemo(() => getAllProducts(), []);

  const highestPrice = useMemo(
    () => Math.max(...allProducts.map((p) => getEffectivePrice(p)), 500000),
    [allProducts]
  );
  const effectiveMaxPrice = Math.min(maxPrice, highestPrice);

  const filteredProducts = useMemo(() => {
    const base = selectedCategory ? getProductsInCategory(selectedCategory) : allProducts;
    const q = query.trim().toLowerCase();

    const list = base.filter((p) => {
      const price = getEffectivePrice(p);
      if (price > effectiveMaxPrice) return false;
      if (selectedMaterial && p.materialKey !== selectedMaterial) return false;
      if (onlySale && !p.isOnSale) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.sizeLabel || ""} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortBy === "discount") {
      sorted.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
    } else {
      sorted.sort(
        (a, b) =>
          Number(b.isHomeDecor) - Number(a.isHomeDecor) ||
          Number(b.isFeatured) - Number(a.isFeatured) ||
          b.id - a.id
      );
    }
    return sorted;
  }, [allProducts, selectedCategory, query, effectiveMaxPrice, selectedMaterial, onlySale, sortBy]);

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    (selectedMaterial ? 1 : 0) +
    (onlySale ? 1 : 0) +
    (effectiveMaxPrice < highestPrice ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory(null);
    setSelectedMaterial(null);
    setOnlySale(false);
    setMaxPrice(highestPrice);
    setSortBy("featured");
    setVisibleCount(PAGE_SIZE);
    router.replace("/shop", { scroll: false });
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
          Ангилал
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(null);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`border px-3 py-1.5 text-xs transition ${
              selectedCategory === null
                ? "border-[#231F1D] bg-[#231F1D] text-white"
                : "border-[#E8E0D5] bg-white text-[#231F1D] hover:border-[#A98C6D]"
            }`}
          >
            Бүгд ({allProducts.length})
          </button>
          {rootCategories.map((cat) => {
            const count = getProductsInCategory(cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(active ? null : cat.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`border px-3 py-1.5 text-xs transition ${
                  active
                    ? "border-[#A98C6D] bg-[#A98C6D] text-white"
                    : "border-[#E8E0D5] bg-white text-[#231F1D] hover:border-[#A98C6D]"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
          Материал & Төрөл
        </h3>
        <div className="mt-3 space-y-1.5">
          {ALL_MATERIALS.map((mat) => {
            const active = selectedMaterial === mat.key;
            return (
              <button
                key={mat.key}
                type="button"
                onClick={() => {
                  setSelectedMaterial(active ? null : mat.key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left text-xs transition ${
                  active
                    ? "border-[#231F1D] bg-[#231F1D] text-white"
                    : "border-[#E8E0D5] bg-white text-[#231F1D] hover:border-[#A98C6D]"
                }`}
              >
                <span>{mat.titleMn}</span>
                {active && <span>✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
            Үнийн хязгаар
          </h3>
          <span className="text-xs font-semibold text-[#231F1D]">
            {formatMnt(effectiveMaxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={40000}
          max={highestPrice}
          step={10000}
          value={effectiveMaxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[#231F1D]"
          aria-label="Үнийн дээд хязгаар"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#786D63]">
          <span>40,000₮</span>
          <span>{formatMnt(highestPrice)}</span>
        </div>
      </div>

      <label className="flex cursor-pointer items-center justify-between border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5">
        <span className="text-xs font-medium text-[#231F1D]">Зөвхөн хямдралтай</span>
        <input
          type="checkbox"
          checked={onlySale}
          onChange={(e) => setOnlySale(e.target.checked)}
          className="h-4 w-4 accent-[#231F1D]"
        />
      </label>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 border border-[#231F1D] py-2.5 text-xs font-medium uppercase tracking-widest text-[#231F1D]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Шүүлтүүр цэвэрлэх ({activeFilterCount})
        </button>
      )}
    </div>
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-7xl px-3.5 py-6 sm:px-6 sm:py-12 lg:px-8">
      <div className="border border-[#E8E0D5] bg-[#231F1D] p-5 text-white sm:p-10">
        <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.26em] text-[#DFCBB3] break-words">
          GENTLE HOME · {allProducts.length} СОНГОМОЛ БҮТЭЭГДЭХҮҮН
        </span>
        <h1 className="mt-2 font-serif text-2xl font-normal break-words sm:text-5xl">
          Гэр ахуй & Тансаг нэхмэлийн цуглуулга
        </h1>
        <p className="mt-2 max-w-2xl text-xs font-light leading-relaxed text-[#EFE9E0]/80 sm:text-sm">
          Luxury Silk Tencel, Cotton Tencel, L’M Meser хөнжилтэй сет, эко шар буурцгийн хөнжил болон Gentle Monster, Celine загварын нарны шилнүүд.
        </p>
      </div>

      {/* Search + Sort */}
      <div className="mt-5 sm:mt-6 flex flex-col gap-2.5 sm:gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A98C6D]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Silk Tencel, хөнжил, дэр, шил..."
            className="w-full border border-[#E8E0D5] bg-white py-2.5 pr-3.5 pl-10 text-base sm:text-sm text-[#231F1D] placeholder:text-[#9CA3AF] focus:border-[#231F1D] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 bg-[#231F1D] px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-white lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#DFCBB3]" />
            Шүүлтүүр {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            aria-label="Эрэмбэлэх"
            className="min-w-0 flex-1 sm:flex-initial border border-[#E8E0D5] bg-white px-3 sm:px-4 py-2 text-sm sm:text-xs font-medium text-[#231F1D] focus:outline-none"
          >
            <option value="featured">Онцлох & Шинэ</option>
            <option value="price_asc">Үнэ: Багаас их</option>
            <option value="price_desc">Үнэ: Ихээс бага</option>
            <option value="discount">Хямдрал ихтэй</option>
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 border border-[#E8E0D5] bg-white p-5">
            {renderFilterControls()}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between text-xs text-[#786D63]">
            <span>
              Нийт {filteredProducts.length} бүтээгдэхүүнээс {visibleProducts.length}-г харуулж байна
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-medium text-[#A98C6D] underline"
              >
                Бүгдийг харах
              </button>
            )}
          </div>

          {visibleProducts.length === 0 ? (
            <div className="border border-[#E8E0D5] bg-white p-12 text-center">
              <h2 className="font-serif text-2xl text-[#231F1D]">Тохирох бүтээгдэхүүн олдсонгүй</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 bg-[#231F1D] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-white"
              >
                Бүх цуглуулга харах
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="border border-[#231F1D] bg-white px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#231F1D] transition hover:bg-[#231F1D] hover:text-white"
                  >
                    Цааш үзэх ({filteredProducts.length - visibleCount} үлдсэн)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#231F1D]/50 lg:hidden">
          <div className="flex h-[100dvh] w-[88vw] max-w-sm flex-col bg-[#F9F6F1]">
            <div className="flex items-center justify-between bg-[#231F1D] px-5 py-4 text-white">
              <h2 className="font-serif text-lg">Шүүлтүүр ({filteredProducts.length})</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-white/80"
                aria-label="Хаах"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{renderFilterControls()}</div>
            <div className="border-t border-[#E8E0D5] bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-[#231F1D] py-3 text-xs font-medium uppercase tracking-widest text-white"
              >
                {filteredProducts.length} бүтээгдэхүүн харах
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
