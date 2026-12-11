import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { HOME_MATERIALS, getProductsByMaterial } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Материал & Хэмжээний Хөтөч | GENTLE HOME",
  description:
    "Silk Tencel, Cotton Tencel, тааран даавуу, эко шар буурцгийн хөнжлийн харьцуулалт ба орны хэмжээний заавар.",
};

const SIZE_GUIDE = [
  { name: "Хүүхдийн & Single (1.2–1.5м)", duvet: "150 × 200 см", mattress: "120–150 см өргөн" },
  { name: "Queen (Стандарт 2 хүний)", duvet: "200 × 230 см", mattress: "150–180 см өргөн" },
  { name: "King (Том 2 хүний)", duvet: "220 × 240 см", mattress: "180–200 см өргөн" },
];

export default function FabricsPage() {
  return (
    <div>
      <section className="bg-[#231F1D] py-10 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.26em] text-[#DFCBB3]">
            Textile & Sizing Atelier
          </span>
          <h1 className="mt-2.5 sm:mt-3 font-serif text-3xl font-normal break-words sm:text-5xl">
            Материал ба орны хэмжээний хөтөч
          </h1>
          <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[#EFE9E0]/85">
            Таны унтлагын өрөө болон нойрны чанарт яг тохирох Silk Tencel, хөвөн даавуу, эко хөнжлийн ялгаа болон хэмжээний лавлах.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Size Guide Table */}
        <section className="border border-[#E8E0D5] bg-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#231F1D] sm:text-3xl">Орны хэмжээний хүснэгт</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E8E0D5] text-[11px] uppercase tracking-wider text-[#A98C6D]">
                  <th className="py-3 pr-4">Хэмжээний ангилал</th>
                  <th className="py-3 pr-4">Хөнжлийн уут</th>
                  <th className="py-3">Тохирох матрасс</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9E0]">
                {SIZE_GUIDE.map((row) => (
                  <tr key={row.name}>
                    <td className="py-3.5 pr-4 font-medium text-[#231F1D]">{row.name}</td>
                    <td className="py-3.5 pr-4 text-[#786D63]">{row.duvet}</td>
                    <td className="py-3.5 text-[#786D63]">{row.mattress}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Material Sections */}
        {HOME_MATERIALS.map((mat) => {
          const items = getProductsByMaterial(mat.key).slice(0, 4);
          return (
            <section key={mat.key} className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A98C6D]">
                    {mat.subtitleEn}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#231F1D] break-words">{mat.titleMn}</h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#786D63]">
                    {mat.descriptionMn} ({mat.feelMn} · {mat.seasonMn})
                  </p>
                </div>
                <Link
                  href={`/shop?material=${mat.key}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#231F1D] underline underline-offset-8"
                >
                  Бүгдийг үзэх <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {items.length > 0 && (
                <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
