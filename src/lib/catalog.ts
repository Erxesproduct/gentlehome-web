import rawCatalog from "@/data/catalog.json";
import type { CatalogData, CategoryNode, MaterialKey, ProductRecord } from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export interface MaterialMeta {
  key: MaterialKey;
  titleMn: string;
  subtitleEn: string;
  descriptionMn: string;
  feelMn: string;
  seasonMn: string;
}

export const MATERIAL_META: Record<MaterialKey, MaterialMeta> = {
  "silk-tencel": {
    key: "silk-tencel",
    titleMn: "Luxury Silk Tencel & L’M Meser",
    subtitleEn: "Lustrous Eucalyptus Silk Weave",
    descriptionMn:
      "Торгон гялбаатай, арьсанд сэрүүн зөөлөн хүрэлцэх дээд зэрэглэлийн Silk Tencel болон L’M Meser иж бүрэн сетүүд.",
    feelMn: "Торгон зөөлөн, сэрүүн амьсгалах бүтэц",
    seasonMn: "4 улирал · Тансаг унтлагын өрөө",
  },
  "cotton-linen": {
    key: "cotton-linen",
    titleMn: "Хөвөн & Тааран Даавуу",
    subtitleEn: "Organic Cotton & Natural Linen",
    descriptionMn:
      "Агаар сайн нэвтрүүлэх байгалийн цэвэр хөвөн болон тааран нэхмэлийн орны даавуу, бүтээлэгүүд.",
    feelMn: "Матт байгалийн бүтэц, бат бөх эдэлгээ",
    seasonMn: "Өдөр тутмын тав тух",
  },
  "eco-quilts": {
    key: "eco-quilts",
    titleMn: "Эко Хөнжил, Дэр & Матрассны Углаа",
    subtitleEn: "Eco Soybean Duvets & Pillows",
    descriptionMn:
      "Эко шар буурцгийн хөнгөн дулаан өдөн хөнжил, эргономик зөөлөн дэр болон матрассны хамгаалалтын углаа.",
    feelMn: "Хөнгөн, харшил өгөхгүй дулаан дүүргэлт",
    seasonMn: "Өвөл / Намар / Хавар",
  },
  "kids-bedding": {
    key: "kids-bedding",
    titleMn: "Хүүхдийн Орны Даавуу",
    subtitleEn: "Gentle Kids Collection · 150×200",
    descriptionMn:
      "Хүүхдийн эмзэг арьсанд ээлтэй, амьсгалдаг зөөлөн хөвөн даавуун орны сетүүд.",
    feelMn: "Зөөлөн, харшилгүй хүүхдийн нэхмэл",
    seasonMn: "Жилийн 4 улирал",
  },
  eyewear: {
    key: "eyewear",
    titleMn: "Gentle Monster & Celine Нарны Шил",
    subtitleEn: "Curated Luxury Eyewear",
    descriptionMn:
      "Дэлгүүрийн онцгой сонголт — Gentle Monster болон Celine загварын нарны шилнүүд.",
    feelMn: "UV400 хамгаалалт · Загварлаг хүрээ",
    seasonMn: "Жилийн 4 улирал",
  },
  bags: {
    key: "bags",
    titleMn: "Цүнх & Аксессуар",
    subtitleEn: "Curated Bags",
    descriptionMn: "Өдөр тутмын цэмцгэр хэв маягт тохирох сонгомол цүнхнүүд.",
    feelMn: "Цэмцгэр минимал хийц",
    seasonMn: "Өдөр бүр",
  },
};

export const HOME_MATERIALS: MaterialMeta[] = [
  MATERIAL_META["silk-tencel"],
  MATERIAL_META["eco-quilts"],
  MATERIAL_META["cotton-linen"],
  MATERIAL_META["kids-bedding"],
];

export const ALL_MATERIALS: MaterialMeta[] = [
  MATERIAL_META["silk-tencel"],
  MATERIAL_META["eco-quilts"],
  MATERIAL_META["cotton-linen"],
  MATERIAL_META["kids-bedding"],
  MATERIAL_META.eyewear,
  MATERIAL_META.bags,
];

export function getMaterialMeta(key: MaterialKey): MaterialMeta {
  return MATERIAL_META[key] || MATERIAL_META["cotton-linen"];
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getEffectivePrice(product: ProductRecord): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function getAllProducts(): ProductRecord[] {
  return catalog.products;
}

export function getProductById(id: number): ProductRecord | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlugOrId(param: string): ProductRecord | undefined {
  const numeric = Number(param);
  if (Number.isInteger(numeric) && numeric > 0) return getProductById(numeric);
  const bySlug = catalog.products.find((p) => p.slug === param);
  if (bySlug) return bySlug;
  const trailing = Number(param.split("-").pop());
  if (Number.isInteger(trailing) && trailing > 0) return getProductById(trailing);
  return undefined;
}

export function getRootCategories(): CategoryNode[] {
  return catalog.categories;
}

export function getProductsInCategory(categoryId: number): ProductRecord[] {
  return catalog.products.filter(
    (p) =>
      p.categoryId === categoryId ||
      p.categoryIds.includes(categoryId) ||
      p.rootCategoryId === categoryId ||
      p.rootCategoryIds.includes(categoryId)
  );
}

export function getProductsByMaterial(key: MaterialKey): ProductRecord[] {
  return catalog.products.filter((p) => p.materialKey === key);
}

export function getBestsellers(limit = 8): ProductRecord[] {
  const byId = new Map(catalog.products.map((p) => [p.id, p]));
  return catalog.bestsellerIds
    .map((id) => byId.get(id))
    .filter((p): p is ProductRecord => Boolean(p))
    .slice(0, limit);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  return catalog.products
    .filter((p) => p.id !== product.id && p.images.length > 0)
    .sort((a, b) => {
      const aScore =
        (a.materialKey === product.materialKey ? 3 : 0) +
        (a.rootCategoryId === product.rootCategoryId ? 1 : 0);
      const bScore =
        (b.materialKey === product.materialKey ? 3 : 0) +
        (b.rootCategoryId === product.rootCategoryId ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
