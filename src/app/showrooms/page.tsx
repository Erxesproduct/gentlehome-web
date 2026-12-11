import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Шоурум Салбарууд | GENTLE HOME",
  description:
    "GENTLE HOME-ийн Улаанбаатар хотын 2 салбар: Нарны хороолол 10-р байр болон Paradise Plaza 408.",
};

export default function ShowroomsPage() {
  return (
    <div>
      <section className="bg-[#231F1D] py-10 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.26em] text-[#DFCBB3]">
            Ulaanbaatar Showrooms
          </span>
          <h1 className="mt-2.5 sm:mt-3 font-serif text-3xl font-normal break-words sm:text-5xl">
            GENTLE HOME 2 салбар шоурум
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[#EFE9E0]/85">
            Silk Tencel, L’M Meser орны даавуу, эко хөнжил болон Gentle Monster, Celine нарны шилнүүдийг дэлгүүр дээрээс биечлэн үзэж шалгаад худалдан авах боломжтой.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {catalog.shop.showrooms.map((sr) => (
            <div key={sr.id} className="border border-[#E8E0D5] bg-white p-5 sm:p-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#A98C6D]">
                GENTLE HOME BOUTIQUE
              </span>
              <h2 className="mt-2 font-serif text-xl text-[#231F1D] break-words sm:text-3xl">{sr.name}</h2>
              <div className="mt-4 space-y-2.5 text-sm text-[#4B453F]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A98C6D]" />
                  <span>{sr.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#A98C6D]" />
                  <span>{sr.hours}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#A98C6D]" />
                  <a href={`tel:${catalog.shop.phone}`} className="underline">
                    {catalog.shop.phone}
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact & Socials */}
        <div className="mt-10 border border-[#E8E0D5] bg-[#EFE9E0] p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl text-[#231F1D]">Холбоо барих & Сошиал хуудас</h2>
              <p className="mt-1 flex flex-wrap items-center gap-4 text-xs text-[#786D63] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#A98C6D]" /> {catalog.shop.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#A98C6D]" /> {catalog.shop.email}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={catalog.shop.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#231F1D] bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#231F1D]"
              >
                Instagram
              </a>
              <a
                href={catalog.shop.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-[#231F1D] bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#231F1D]"
              >
                Facebook
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#231F1D] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white"
              >
                Цуглуулга үзэх <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
