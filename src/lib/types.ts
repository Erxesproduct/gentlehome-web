export type MaterialKey =
  | "silk-tencel"
  | "cotton-linen"
  | "eco-quilts"
  | "kids-bedding"
  | "eyewear"
  | "bags";

export interface CategoryNode {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  isFeatured: boolean;
  children: CategoryNode[];
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  sku: string;
  categoryId: number;
  categoryIds: number[];
  rootCategoryId: number;
  rootCategoryIds: number[];
  categoryName: string;
  materialKey: MaterialKey;
  sizeLabel: string | null;
  price: number;
  salePrice: number | null;
  discountPercent: number | null;
  currency: "MNT";
  images: string[];
  shortDescription: string;
  description: string;
  options: ProductOption[];
  isFeatured: boolean;
  isHomeDecor: boolean;
  isOnSale: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShowroomInfo {
  id: string;
  name: string;
  address: string;
  hours: string;
}

export interface CatalogData {
  importedAt: string;
  sourceDomain: string;
  sourceShopId: number;
  shop: {
    name: string;
    taglineMn: string;
    description: string;
    logo: string;
    remoteLogo: string | null;
    phone: string;
    email: string;
    address: string;
    showrooms: ShowroomInfo[];
    facebookUrl: string;
    instagramUrl: string;
    paymentPolicy: string;
    deliveryPolicy: string;
    termsOfService: string;
    deliveryFeeMnt: number;
    freeDeliveryThresholdMnt: number;
    hasQpayReference: boolean;
  };
  categories: CategoryNode[];
  bestsellerIds: number[];
  products: ProductRecord[];
}

export interface CartItem {
  productId: number;
  quantity: number;
  selectedOption?: string;
}

export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "preparing"
  | "dispatched_10am"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type DeliveryZoneCode =
  | "ub_daily"
  | "countryside_cargo"
  | "pickup_narnii"
  | "pickup_paradise";

export type EbarimtType = "individual" | "organization";
export type PaymentMethodCode = "qpay" | "bank_transfer";

export interface CustomerProfile {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  addressLine: string;
  notes?: string;
}

export interface QPayInvoicePreview {
  invoiceId: string;
  mode: "live" | "architecture_preview";
  merchantInvoiceCode: string;
  amountMnt: number;
  qrText: string;
  qrImageUrl?: string | null;
  deepLinks: Array<{ name: string; description: string; link: string }>;
  status: "pending" | "paid" | "expired";
  createdAt: string;
}

export interface EbarimtReceiptPreview {
  receiptId: string;
  mode: "live" | "architecture_preview";
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  ddtd: string;
  lotteryNumber: string | null;
  qrData: string;
  totalAmountMnt: number;
  vatAmountMnt: number;
  issuedAt: string;
  status: "issued" | "pending_posapi_config";
}

export interface StoredOrder {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatusCode;
  statusHistory: Array<{ status: OrderStatusCode; timestamp: string; note: string }>;
  items: Array<{
    productId: number;
    name: string;
    materialKey: MaterialKey;
    image: string | null;
    selectedOption?: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }>;
  subtotalMnt: number;
  deliveryZone: DeliveryZoneCode;
  deliveryZoneTitle: string;
  deliveryFeeMnt: number;
  freeDeliveryApplied: boolean;
  totalMnt: number;
  paymentMethod: PaymentMethodCode;
  paymentStatus: "unpaid" | "paid";
  qpayInvoice?: QPayInvoicePreview;
  ebarimt: EbarimtReceiptPreview;
  customer: CustomerProfile;
  estimatedDelivery: string;
}
