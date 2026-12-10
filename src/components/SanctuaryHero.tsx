"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { catalog, formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface HeroScene {
  key: string;
  label: string;
  eyebrow: string;
  headline: string;
  subline: string;
  image: string;
  ctaHref: string;
  productId: number;
}

export function SanctuaryHero() {
  const st9 = getProductById(1012300);
  const lm14 = getProductById(1011626);
  const quilt = getProductById(385050);

  const scenes: HeroScene[] = [
    {
      key: "sanctuary",
      label: "01 · Sanctuary",
      eyebrow: "GENTLE HOME · УНТЛАГЫН ӨРӨӨНИЙ УРЛАГ",
      headline: "Амар амгалан, намуун тансаг гэрийн орчин",
      subline:
        "Торгон гялбаатай Silk Tencel орны даавуу, L’M Meser иж бүрэн сет болон эко шар буурцгийн өдөн хөнжлөөр өрөөгөө шинэчил.",
      image: "/images/editorial/gentlehome-sanctuary.jpg",
      ctaHref: "/shop?material=silk-tencel",
      productId: 1012300,
    },
    {
      key: "silk",
      label: "02 · Silk Tencel",
      eyebrow: "LUXURY SILK TENCEL · QUEEN / KING",
      headline: "Арьсанд сэрүүн зөөлөн хүрэлцэх торгон нэхмэл",
      subline:
        "Байгалийн эвкалиптийн ширхэгтэй Silk Tencel даавуу — амьсгалах чадвар өндөр, 4 улирлын турш дээд зэрэглэлийн тав тух.",
      image: st9?.images[0] || "/images/editorial/gentlehome-sanctuary.jpg",
      ctaHref: "/shop?material=silk-tencel",
      productId: 1012300,
    },
    {
      key: "meser",
      label: "03 · L’M Meser",
      eyebrow: "L’M MESER COLLECTION · ХӨНЖИЛТЭЙ СЕТ",
      headline: "Байгалийн хээ, намуун өнгөний төгс зохицол",
      subline:
        "Унтлагын өрөөнд Европын бутик зочид буудлын мэдрэмжийг авчрах L’M Meser хөнжилтэй иж бүрдлүүд.",
      image: lm14?.images[0] || "/images/editorial/gentlehome-sanctuary.jpg",
      ctaHref: "/shop?q=Meser",
      productId: 1011626,
    },
  ];

  const [idx, setIdx] = useState(0);
  const { addToCart } = useStore();
  const scene = scenes[idx] ?? scenes[0];
  const featured = getProductById(scene.productId) ?? quilt ?? catalog.products[0];

  return (
    <section className="relative overflow-hidden bg-[#231F1D] text-white">
      {/* Full-bleed background photo with subtle architectural vignette */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.key}
          initial={{ opacity: 0.25, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <img
            src={scene.image}
            alt={scene.headline}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1614]/85 via-[#1A1614]/55 to-[#1A1614]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/70 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between px-4 py-12 sm:min-h-[640px] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top Minimal Scene Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {scenes.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setIdx(i)}
              className={`border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur-sm transition ${
                i === idx
                  ? "border-[#DFCBB3] bg-[#DFCBB3] text-[#231F1D]"
                  : "border-white/30 bg-black/25 text-white/85 hover:border-white/70"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Center Editorial Copy + Floating Featured Piece */}
        <div className="my-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#DFCBB3]">
              {scene.eyebrow}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {scene.headline}
            </h1>
            <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#EFE9E0]/90 sm:text-base">
              {scene.subline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={scene.ctaHref}
                className="inline-flex items-center gap-2.5 bg-[#F9F6F1] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#231F1D] transition hover:bg-[#DFCBB3]"
              >
                Цуглуулга үзэх <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/showrooms"
                className="inline-flex items-center gap-2 border border-white/45 bg-black/20 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur-xs transition hover:bg-white/15"
              >
                2 Салбар шоурум
              </Link>
            </div>
          </div>

          {/* Right Minimal Glass Product Card */}
          {featured && (
            <div className="lg:col-span-5 lg:justify-self-end">
              <div className="w-full max-w-sm border border-white/25 bg-[#1A1614]/65 p-4 backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <Link
                    href={`/products/${featured.slug}`}
                    className="h-20 w-20 shrink-0 overflow-hidden bg-[#EFE9E0]"
                  >
                    {featured.images[0] && (
                      <img
                        src={featured.images[0]}
                        alt={featured.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFCBB3]">
                      Онцлох сонголт
                    </p>
                    <Link
                      href={`/products/${featured.slug}`}
                      className="mt-0.5 block truncate font-serif text-base text-white hover:text-[#DFCBB3]"
                    >
                      {featured.name}
                    </Link>
                    <p className="mt-1 text-sm font-medium text-[#DFCBB3]">
                      {formatMnt(getEffectivePrice(featured))}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(featured.id, 1, undefined, true)}
                  className="mt-3.5 flex w-full items-center justify-center gap-2 border border-[#DFCBB3]/60 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F9F6F1] transition hover:bg-[#DFCBB3] hover:text-[#231F1D]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Сагсанд нэмэх
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Architectural Metrics */}
        <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-5 text-xs">
          <div>
            <p className="font-serif text-xl text-[#DFCBB3] sm:text-2xl">{catalog.products.length}+</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">Сонгомол бүтээгдэхүүн</p>
          </div>
          <div>
            <p className="font-serif text-xl text-[#DFCBB3] sm:text-2xl">10:00</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">Өдөр бүр хүргэлт</p>
          </div>
          <div>
            <p className="font-serif text-xl text-[#DFCBB3] sm:text-2xl">2 салбар</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/70">Улаанбаатар шоурум</p>
          </div>
        </div>
      </div>
    </section>
  );
}
