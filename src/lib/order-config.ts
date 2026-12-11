import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD_MNT = 1000000;

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  baseFeeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Verified from gentlehome.mn (Zochil shop #19723):
 * - Daily dispatch at 10:00 AM, delivered between 12:00–23:00 (7,000 MNT)
 * - Countryside cargo drop-off (7,000 MNT)
 * - Free delivery >= 1,000,000 MNT
 * - 2 physical UB showrooms for free in-store pickup:
 *   1) Нарны хороолол, 10-р байр
 *   2) Баян Монголын урд Paradise Plaza 408
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_daily",
    nameMn: "Улаанбаатар хот (Өдөр тутмын хүргэлт)",
    baseFeeMnt: 7000,
    estimatedTimeMn: "Өдөр бүр 10:00 цагт гарч 12:00–23:00 хооронд хүргэнэ",
    coverageMn:
      "Улаанбаатар хотын бүх дүүрэгт өдөр бүр хүргэгдэнэ. 1,000,000₮-с дээш захиалгад ҮНЭГҮЙ.",
    districts: [
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Хан-Уул дүүрэг",
      "Баянгол дүүрэг",
      "Сонгинохайрхан дүүрэг",
    ],
  },
  {
    code: "countryside_cargo",
    nameMn: "Орон нутаг руу унаанд дайж өгөх",
    baseFeeMnt: 7000,
    estimatedTimeMn: "Төлбөр баталгаажсанаас хойш 24–48 цагт унаанд тавина",
    coverageMn: "Орон нутгийн унаа, шуудангийн цэгт хүлээлгэн өгнө.",
    districts: [
      "Дархан-Уул",
      "Орхон (Эрдэнэт)",
      "Өмнөговь",
      "Дорнод",
      "Хөвсгөл",
      "Бусад аймаг",
    ],
  },
  {
    code: "pickup_narnii",
    nameMn: "Салбар 1 · Нарны хороолол (Өөрөө авах)",
    baseFeeMnt: 0,
    estimatedTimeMn: "Өдөр бүр 10:30 – 20:30 цагийн хооронд бэлэн",
    coverageMn: "Нарны хороолол, 10-р байр — GENTLE HOME шоурумээс үнэгүй авах.",
    districts: ["Салбар 1: Нарны хороолол, 10-р байр"],
  },
  {
    code: "pickup_paradise",
    nameMn: "Салбар 2 · Paradise Plaza 408 (Өөрөө авах)",
    baseFeeMnt: 0,
    estimatedTimeMn: "Өдөр бүр 10:30 – 20:30 цагийн хооронд бэлэн",
    coverageMn: "Баян Монголын урд Paradise Plaza 408 — GENTLE HOME шоурумээс үнэгүй авах.",
    districts: ["Салбар 2: Paradise Plaza 408"],
  },
];

export function calculateDeliveryFee(zoneCode: DeliveryZoneCode, subtotalMnt: number): {
  feeMnt: number;
  freeDeliveryApplied: boolean;
} {
  const zone = getDeliveryZone(zoneCode);
  if (zone.baseFeeMnt === 0) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  if (subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  return { feeMnt: zone.baseFeeMnt, freeDeliveryApplied: false };
}

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    descriptionMn: "100% урьдчилсан төлбөр (QPay / шилжүүлэг) баталгаажихыг хүлээж байна.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай баталгаажлаа.",
  },
  {
    code: "preparing",
    stepIndex: 3,
    labelMn: "Бэлтгэж савлаж буй",
    descriptionMn: "Таны орны даавуу, хөнжил болон сонголтыг нямбай шалган савлаж байна.",
  },
  {
    code: "dispatched_10am",
    stepIndex: 4,
    labelMn: "10:00 цагийн хүргэлтэд гарсан",
    descriptionMn: "Өдөр тутмын 10:00 цагийн хүргэлтийн хуваарьт орж гарлаа.",
  },
  {
    code: "out_for_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлт замдаа яваа",
    descriptionMn: "12:00–23:00 цагийн хооронд таны хаягаар хүргэнэ.",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Захиалга амжилттай хүрлээ. Тав тухтай амраарай.",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    descriptionMn: "Захиалга цуцлагдсан.",
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `GH-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
