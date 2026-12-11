import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#E8E0D5] bg-[#231F1D] text-[#EFE9E0] pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={catalog.shop.logo}
                alt="GENTLE HOME"
                className="h-12 w-12 rounded-full bg-white p-1 object-contain"
              />
              <div className="min-w-0">
                <p className="font-serif text-lg sm:text-xl tracking-[0.14em] sm:tracking-[0.2em] text-white">GENTLE HOME</p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.24em] text-[#A98C6D]">
                  Luxury Home Sanctuary
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#EFE9E0]/75 sm:text-sm">
              Таны гэрийн амгалан орчныг бүтээх дээд зэрэглэлийн Silk Tencel орны даавуу, L’M Meser хөнжилтэй сет, эко шар буурцгийн хөнжил болон сонгомол загварын нарны шил.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={catalog.shop.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#A98C6D]/50 px-4 py-1.5 text-[11px] uppercase tracking-widest text-[#DFCBB3] transition hover:bg-[#A98C6D] hover:text-[#231F1D]"
              >
                Instagram · @gentlehomemn
              </a>
              <a
                href={catalog.shop.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#A98C6D]/50 px-4 py-1.5 text-[11px] uppercase tracking-widest text-[#DFCBB3] transition hover:bg-[#A98C6D] hover:text-[#231F1D]"
              >
                Facebook · /gentlehome.mn
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A98C6D]">
              Цуглуулга
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EFE9E0]/80 sm:text-sm">
              <li>
                <Link href="/shop" className="hover:text-white">
                  Бүх бүтээгдэхүүн ({catalog.products.length})
                </Link>
              </li>
              <li>
                <Link href="/shop?material=silk-tencel" className="hover:text-white">
                  Luxury Silk Tencel & L’M Meser
                </Link>
              </li>
              <li>
                <Link href="/shop?material=eco-quilts" className="hover:text-white">
                  Эко Хөнжил, Дэр & Углаа
                </Link>
              </li>
              <li>
                <Link href="/shop?material=eyewear" className="hover:text-white">
                  Gentle Monster & Celine шил
                </Link>
              </li>
              <li>
                <Link href="/fabrics" className="hover:text-white">
                  Материал & Хэмжээний хөтөч
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-white">
                  Хүргэлт & Солих журам
                </Link>
              </li>
            </ul>
          </div>

          {/* 2 Showrooms + Contact */}
          <div className="md:col-span-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A98C6D]">
              Шоурум Салбарууд & Холбоо Барих
            </h3>
            <div className="mt-4 space-y-3 text-xs text-[#EFE9E0]/85 sm:text-sm">
              {catalog.shop.showrooms.map((sr) => (
                <div key={sr.id} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A98C6D]" />
                  <div>
                    <p className="font-medium text-white">{sr.name}</p>
                    <p className="text-xs text-[#EFE9E0]/70">
                      {sr.address} · {sr.hours}
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-5 pt-2">
                <a
                  href={`tel:${catalog.shop.phone}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#A98C6D]" /> {catalog.shop.phone}
                </a>
                <a
                  href={`mailto:${catalog.shop.email}`}
                  className="inline-flex items-center gap-2 break-all hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#A98C6D]" /> {catalog.shop.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-[#EFE9E0]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} GENTLE HOME (gentlehome.mn). Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Өдөр бүр 10:00 цагийн хүргэлт · QPay & eBarimt</p>
        </div>
      </div>
    </footer>
  );
}
