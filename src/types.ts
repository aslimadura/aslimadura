export type BenefitCategory =
  | 'Populer'
  | 'Paket Mitra'
  | 'Oleh-Oleh'
  | 'Souvenir'
  | 'Stamina'
  | 'Kewanitaan'
  | 'Pegal Linu'
  | 'Pelangsing'
  | 'Imunitas';

export type VariantFormType =
  | 'Kapsul'
  | 'Serbuk Seduh'
  | 'Cair Siap Minum'
  | 'Kemasan Reguler'
  | 'Box Hampers VIP'
  | 'Paket Kado Souvenir';

export type VesselFormStyle =
  | 'bottle'
  | 'jar'
  | 'pouch'
  | 'elixir'
  | 'hampers'
  | 'batik';

export interface ProductVariant {
  id: string;
  name: VariantFormType;
  priceDelta: number;
  formStyle: VesselFormStyle;
  accentHex: string;
}

export interface ProductSize {
  id: string;
  label: string;
  priceMultiplier: number;
}

export interface FactSheetItem {
  label: string;
  value: string;
}

export interface ProductIngredient {
  name: string;
  latinName: string;
  percentage: string;
  functionSummary: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subcategory: string;
  category: Exclude<BenefitCategory, 'Populer'>;
  wholesaleGroup?: 'jamu' | 'oleholeh-souvenir';
  isPopular: boolean;
  isBestSeller: boolean;
  price: number;
  originalPrice?: number;
  stock: number;
  rating: number;
  reviewCount: number;
  bpomNumber: string;
  halalNumber: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  composition: ProductIngredient[];
  dosage: string[];
  factSheet: FactSheetItem[];
  variants: ProductVariant[];
  sizes: ProductSize[];
  reviews: ProductReview[];
  visualConfig: {
    primaryColor: string;
    accentColor: string;
    capColor: string;
    formType: VesselFormStyle;
    badgeLabel: string;
  };
  customImageUrl?: string;
  affiliateEnabled?: boolean;
  affiliateCommissionRate?: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  variantName: VariantFormType;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

export type OrderStatus = 'Menunggu Bayar' | 'Diproses' | 'Dikirim' | 'Selesai';

export interface OrderItem {
  productId: string;
  productName: string;
  variantName: VariantFormType;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

export type CourierService =
  | 'Lokal Madura/Jatim'
  | 'J&T Express'
  | 'J&T Cargo (Kargo)'
  | 'JNE Reguler'
  | 'JNE YES'
  | 'JNE Trucking (JTR)'
  | 'SiCepat BEST'
  | 'AnterAja Reguler'
  | 'Pos Indonesia';

export type ShippingCategory = 'Reguler' | 'Kargo' | 'Ekspres' | 'Lokal';

export interface ShippingQuote {
  courier: CourierService;
  provider: string;
  serviceName: string;
  category: ShippingCategory;
  cost: number;
  etd: string;
  billableWeightKg: number;
  minWeightKg: number;
  note: string;
  recommended?: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerCity: string;
  customerAddress: string;
  courier: CourierService;
  shippingCost: number;
  paymentMethod:
    | 'QRIS Instan'
    | 'Transfer VA BCA'
    | 'Transfer VA Mandiri / BRI'
    | 'GoPay / OVO / DANA'
    | 'COD (Bayar di Tempat)';
  couponCode?: string;
  discountAmount: number;
  subtotal: number;
  total: number;
  status: OrderStatus;
  trackingNumber?: string;
  items: OrderItem[];
  affiliateCode?: string;
  affiliateCommissionAmount?: number;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  freeShipping: boolean;
  minPurchase: number;
  description: string;
  active: boolean;
}

export interface HeroBanner {
  id: string;
  headlineLine1: string;
  headlineLine2: string;
  subtitle: string;
  ctaText: string;
  targetCategory: BenefitCategory;
  badgeText: string;
  featuredProductId: string;
  customImageUrl?: string;
}

export interface HerbalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  tldr: string;
  content: string[];
  keyHerbs: {
    name: string;
    latin: string;
    role: string;
  }[];
  relatedProductIds: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface StoreSettings {
  storeName: string;
  whatsappNumber: string;
  promoAnnouncement: string;
  adminPin: string;
  address: string;
  qrisMerchantName: string;
  qrisNmid: string;
  qrisImageUrl?: string;
  affiliateCommissionPercent?: number;
}

export interface AffiliateProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  affiliateCode: string;
  commissionRatePercent: number;
  totalClicks: number;
  totalConversions: number;
  pendingCommission: number;
  paidCommission: number;
  bankName: string;
  bankAccountNumber: string;
  bankAccountName: string;
  payoutRequested: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AffiliateCommissionRecord {
  id: string;
  orderId: string;
  affiliateCode: string;
  affiliateUid: string;
  customerName: string;
  orderTotal: number;
  commissionAmount: number;
  status: 'Pending' | 'Cair';
  createdAt: string;
}

export interface UserShippingProfile {
  customerName: string;
  customerPhone: string;
  customerCity: string;
  customerAddress: string;
  preferredCourier: Order['courier'];
  preferredPaymentMethod: Order['paymentMethod'];
  updatedAt: string;
}

export type ActivePage =
  | 'home'
  | 'detail'
  | 'search'
  | 'wishlist'
  | 'orders'
  | 'journal'
  | 'ai-herbalist'
  | 'admin'
  | 'account';

