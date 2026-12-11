"use client";

import React, { useEffect, useState } from "react";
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

const SCENE_DURATION_MS = 9500;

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
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const { addToCart } = useStore();
  const scene = scenes[idx] ?? scenes[0];
  const featured = getProductById(scene.productId) ?? quilt ?? catalog.products[0];

  // Serene automatic crossfade across the 3 luxury bedroom scenes
  useEffect(() => {
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % 3);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  // Gentle 12-second parasympathetic sleep-breathing cue (5s inhale · 2s hold · 5s exhale)
  useEffect(() => {
    let t1 = 0;
    let t2 = 0;
    const cycle = () => {
      setBreathPhase("inhale");
      t1 = window.setTimeout(() => setBreathPhase("hold"), 5000);
      t2 = window.setTimeout(() => setBreathPhase("exhale"), 7000);
    };
    cycle();
    const interval = window.setInterval(cycle, 12000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const breathText =
    breathPhase === "inhale"
      ? "Аажуухан амьсгал ав..."
      : breathPhase === "hold"
        ? "Тайван барь..."
        : "Зөөлөн амьсгал гарга...";

  return (
    <section className="relative overflow-hidden bg-[#231F1D] text-white">
      {/* Full-bleed background photo with hypnotic slow Ken Burns drift */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene.key}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={scene.image}
            alt={scene.headline}
            className="animate-ken-burns h-full w-full object-cover object-center"
          />
          {/* Drifting Sheer Linen Curtain Sunlight Rays */}
          <div
            aria-hidden="true"
            className="animate-curtain-light pointer-events-none absolute -inset-y-10 -left-1/4 w-[65%]"
            style={{
              background:
                "linear-gradient(105deg, transparent 15%, rgba(255,244,228,0.16) 45%, rgba(223,203,179,0.08) 65%, transparent 88%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1614]/88 via-[#1A1614]/56 to-[#1A1614]/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/75 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-4 py-8 sm:min-h-[660px] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Top Bar: Minimal Scene Switcher + Hypnotic Breathing Rhythm Pill */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {scenes.map((s, i) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setIdx(i)}
                className={`relative overflow-hidden border px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] sm:tracking-[0.2em] backdrop-blur-sm transition duration-500 ${
                  i === idx
                    ? "border-[#DFCBB3] bg-[#DFCBB3]/95 text-[#231F1D]"
                    : "border-white/30 bg-black/25 text-white/85 hover:border-white/70"
                }`}
              >
                <span>{s.label}</span>
                {i === idx && (
                  <motion.span
                    key={`prog-${idx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SCENE_DURATION_MS / 1000, ease: "linear" }}
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#231F1D]/60"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Sleep-Inducing Breathing Rhythm Aura */}
          <div className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[#DFCBB3]/35 bg-black/30 px-3 py-1 sm:px-4 sm:py-1.5 backdrop-blur-md">
            <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
              <span className="animate-sleep-breath absolute h-4 w-4 rounded-full bg-[#DFCBB3]/60 blur-[1px]" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-[#F9F6F1]" />
            </span>
            <span className="truncate text-[10px] sm:text-[11px] font-light tracking-wide text-[#EFE9E0]">
              {breathText}
            </span>
          </div>
        </div>

        {/* Center Editorial Copy + Weightless Floating Featured Piece */}
        <div className="my-7 sm:my-10 grid grid-cols-1 items-end gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.key}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.24em] text-[#DFCBB3] break-words">
                  {scene.eyebrow}
                </p>
                <h1 className="mt-3 sm:mt-4 font-serif text-[28px] font-normal leading-[1.16] tracking-tight text-white break-words sm:text-5xl lg:text-6xl">
                  {scene.headline}
                </h1>
                <p className="mt-3 sm:mt-4 max-w-xl text-xs sm:text-base font-light leading-relaxed text-[#EFE9E0]/90">
                  {scene.subline}
                </p>

                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                  <Link
                    href={scene.ctaHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#F9F6F1] px-5 sm:px-7 py-3 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#231F1D] transition duration-500 hover:bg-[#DFCBB3]"
                  >
                    Цуглуулга үзэх <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/showrooms"
                    className="inline-flex items-center justify-center gap-2 border border-white/45 bg-black/20 px-5 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em] text-white backdrop-blur-xs transition duration-500 hover:bg-white/15"
                  >
                    2 Салбар шоурум
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Weightless Floating Glass Product Card */}
          {featured && (
            <div className="min-w-0 lg:col-span-5 lg:justify-self-end">
              <div className="animate-gentle-drift w-full max-w-sm border border-white/25 bg-[#1A1614]/65 p-3.5 sm:p-4 shadow-2xl backdrop-blur-md">
                <div className="flex items-center gap-3 sm:gap-4">
                  <Link
                    href={`/products/${featured.slug}`}
                    className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden bg-[#EFE9E0]"
                  >
                    {featured.images[0] && (
                      <img
                        src={featured.images[0]}
                        alt={featured.name}
                        className="h-full w-full object-cover transition duration-700 hover:scale-105"
                      />
                    )}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#DFCBB3]">
                      Онцлох сонголт
                    </p>
                    <Link
                      href={`/products/${featured.slug}`}
                      className="mt-0.5 block truncate font-serif text-sm sm:text-base text-white hover:text-[#DFCBB3]"
                    >
                      {featured.name}
                    </Link>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#DFCBB3]">
                      {formatMnt(getEffectivePrice(featured))}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(featured.id, 1, undefined, true)}
                  className="mt-3 flex w-full items-center justify-center gap-2 border border-[#DFCBB3]/60 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#F9F6F1] transition duration-500 hover:bg-[#DFCBB3] hover:text-[#231F1D]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Сагсанд нэмэх
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Architectural Metrics */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-white/20 pt-4 sm:pt-5 text-xs">
          <div className="min-w-0">
            <p className="font-serif text-lg sm:text-2xl text-[#DFCBB3]">{catalog.products.length}+</p>
            <p className="mt-0.5 text-[9px] sm:text-[10px] uppercase leading-snug tracking-[0.04em] sm:tracking-[0.16em] text-white/75 break-words">
              Бүтээгдэхүүн
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-serif text-lg sm:text-2xl text-[#DFCBB3]">10:00</p>
            <p className="mt-0.5 text-[9px] sm:text-[10px] uppercase leading-snug tracking-[0.04em] sm:tracking-[0.16em] text-white/75 break-words">
              Өдөр бүр хүргэлт
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-serif text-lg sm:text-2xl text-[#DFCBB3]">2 салбар</p>
            <p className="mt-0.5 text-[9px] sm:text-[10px] uppercase leading-snug tracking-[0.04em] sm:tracking-[0.16em] text-white/75 break-words">
              УБ шоурум
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
