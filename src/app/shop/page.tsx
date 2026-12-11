import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Бүх цуглуулга | GENTLE HOME",
  description:
    "GENTLE HOME-ийн 428 бүтээгдэхүүн: Silk Tencel, L’M Meser орны даавуу, эко шар буурцгийн хөнжил, дэр болон Gentle Monster, Celine нарны шил.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#786D63]">
          Цуглуулгыг ачаалж байна...
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}
