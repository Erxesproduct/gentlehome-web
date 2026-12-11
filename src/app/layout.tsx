import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SleepSanctuaryEffects } from "@/components/SleepSanctuaryEffects";
import { ToastBanner } from "@/components/ToastBanner";
import { StoreProvider } from "@/lib/store-context";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#231F1D",
};

export const metadata: Metadata = {
  title: {
    default: "GENTLE HOME | Тансаг Гэр Ахуй, Silk Tencel Орны Даавуу & Эко Хөнжил",
    template: "%s | GENTLE HOME",
  },
  description:
    "GENTLE HOME — Luxury Silk Tencel орны даавуу, L’M Meser хөнжилтэй сет, эко шар буурцгийн өдөн хөнжил болон Gentle Monster, Celine нарны шил. Нарны хороолол & Paradise Plaza 408.",
  openGraph: {
    title: "GENTLE HOME — Luxury Home Decor & Bedding",
    description:
      "Тансаг Silk Tencel, Cotton Tencel, L’M Meser орны даавуу, эко хөнжил ба дэр. Өдөр бүр 10:00 цагт хүргэлт.",
    type: "website",
    locale: "mn_MN",
    siteName: "GENTLE HOME",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-[#F9F6F1] text-[#231F1D] antialiased">
        <StoreProvider>
          <Header />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <MobileBottomNav />
          <CartDrawer />
          <QuickViewModal />
          <SleepSanctuaryEffects />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
