import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import {
  HOME_MATERIALS,
  catalog,
  getBestsellers,
  getProductsByMaterial,
} from "@/lib/catalog";
import { SanctuaryHero } from "@/components/SanctuaryHero";
import { ProductCard } from "@/components/ProductCard";
import { BedLayeringWidget } from "@/components/BedLayeringWidget";
import { CalmReveal } from "@/components/CalmReveal";

export default function HomePage() {
  const bestsellers = getBestsellers(8);
  const eyewearItems = getProductsByMaterial("eyewear").slice(0, 4);

  return (
    <div>
      {/* 1. Architectural Full-Bleed Sanctuary Hero with Ken Burns + Breathing Aura */}
      <SanctuaryHero />

      {/* 2. Luxury Textile Material Showcase (4 Architectural Columns) */}
      <section className="mx-auto max-w-7xl px-3.5 py-10 sm:px-6 sm:py-20 lg:px-8">
        <CalmReveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#A98C6D]">
                Curated Home Textiles
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-normal text-[#231F1D] break-words sm:text-4xl">
                Дээд зэрэглэлийн нэхмэл ба материал
              </h2>
            </div>
            <Link
              href="/fabrics"
              className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#231F1D] underline underline-offset-8 hover:text-[#A98C6D]"
            >
              Материалын хөтөч →
            </Link>
          </div>
        </CalmReveal>

        <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {HOME_MATERIALS.map((mat, i) => {
            const items = getProductsByMaterial(mat.key);
            const cover = items.find((item) => item.images[0])?.images[0];
            return (
              <CalmReveal key={mat.key} delay={i * 0.08}>
                <Link
                  href={`/shop?material=${mat.key}`}
                  className="arch-card group flex h-full flex-col overflow-hidden"
                >
                  <div className="silk-sheen relative aspect-[4/5] overflow-hidden bg-[#EFE9E0]">
                    {cover && (
                      <img
                        src={cover}
                        alt={mat.titleMn}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-106"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <p className="truncate text-[9px] sm:text-[10px] uppercase tracking-[0.08em] sm:tracking-[0.18em] text-[#A98C6D]">
                      {items.length} бүтээгдэхүүн
                    </p>
                    <h3 className="mt-1 font-serif text-[15px] sm:text-lg leading-snug text-[#231F1D] break-words group-hover:text-[#A98C6D]">
                      {mat.titleMn}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] sm:text-xs text-[#786D63]">{mat.feelMn}</p>
                  </div>
                </Link>
              </CalmReveal>
            );
          })}
        </div>
      </section>

      {/* 3. Signature Silk Tencel & L'M Meser Gallery */}
      <section className="border-y border-[#E8E0D5] bg-white py-10 sm:py-20">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
          <CalmReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#A98C6D]">
                  Signature Collection
                </span>
                <h2 className="mt-1.5 font-serif text-2xl font-normal text-[#231F1D] break-words sm:text-4xl">
                  Онцлох Silk Tencel & L’M Meser сетүүд
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 self-start border border-[#231F1D] px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.1em] sm:tracking-[0.18em] text-[#231F1D] transition duration-500 hover:bg-[#231F1D] hover:text-white"
              >
                Бүх {catalog.products.length} бүтээгдэхүүн <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CalmReveal>

          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((product, i) => (
              <CalmReveal key={product.id} delay={(i % 4) * 0.08}>
                <ProductCard product={product} />
              </CalmReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive 3-Layer Bedroom Sanctuary Builder */}
      <CalmReveal>
        <BedLayeringWidget />
      </CalmReveal>

      {/* 5. Two Ulaanbaatar Showrooms Editorial Band */}
      <section className="bg-[#EFE9E0] py-10 sm:py-20">
        <CalmReveal>
          <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-7 sm:gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="overflow-hidden border border-[#DCD2C4]">
                  <img
                    src="/images/editorial/gentlehome-sanctuary.jpg"
                    alt="GENTLE HOME Ulaanbaatar Showroom aesthetic"
                    className="animate-ken-burns aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
              <div className="min-w-0 lg:col-span-6">
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#A98C6D]">
                  Visit Our Boutiques
                </span>
                <h2 className="mt-2 font-serif text-2xl font-normal text-[#231F1D] break-words sm:text-4xl">
                  Улаанбаатар хотын 2 салбар шоурумд зочлоорой
                </h2>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#786D63]">
                  Silk Tencel болон L’M Meser даавууны зөөлөн мэдрэмжийг өөрийн гараар тэмтэрч үзээд сонголтоо хийх боломжтой.
                </p>

                <div className="mt-5 sm:mt-6 space-y-3">
                  {catalog.shop.showrooms.map((sr) => (
                    <div
                      key={sr.id}
                      className="flex items-start gap-3 border border-[#DCD2C4] bg-[#F9F6F1] p-3.5 sm:p-4 transition duration-500 hover:border-[#A98C6D]"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A98C6D]" />
                      <div className="min-w-0">
                        <p className="font-serif text-base text-[#231F1D] break-words">{sr.name}</p>
                        <p className="text-xs text-[#786D63] break-words">
                          {sr.address} · {sr.hours}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href="/showrooms"
                  className="mt-5 sm:mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#231F1D] px-6 py-3 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em] text-white transition duration-500 hover:bg-[#A98C6D]"
                >
                  Салбаруудын дэлгэрэнгүй <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </CalmReveal>
      </section>

      {/* 6. Curated Eyewear Edit (Gentle Monster & Celine) */}
      {eyewearItems.length > 0 && (
        <section className="mx-auto max-w-7xl px-3.5 py-10 sm:px-6 sm:py-20 lg:px-8">
          <CalmReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#A98C6D]">
                  The Eyewear Edit
                </span>
                <h2 className="mt-1.5 font-serif text-2xl font-normal text-[#231F1D] break-words sm:text-4xl">
                  Gentle Monster & Celine нарны шил
                </h2>
              </div>
              <Link
                href="/shop?material=eyewear"
                className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#231F1D] underline underline-offset-8 hover:text-[#A98C6D]"
              >
                Бүх нарны шил үзэх →
              </Link>
            </div>
          </CalmReveal>
          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {eyewearItems.map((product, i) => (
              <CalmReveal key={product.id} delay={i * 0.08}>
                <ProductCard product={product} />
              </CalmReveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
