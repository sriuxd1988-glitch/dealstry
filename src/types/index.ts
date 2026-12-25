export type DealType = 'deal' | 'coupon' | 'loot' | 'price_drop' | 'glitch';
export type DealStatus = 'active' | 'expired' | 'scheduled' | 'review';

export interface Store {
  id: string;
  name: string;
  slug: string;
  logo: string;
  cashbackText?: string;
  dealCount: number;
  featured?: boolean;
  category: string;
  websiteUrl: string;
  description?: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  category: string;
  verified: boolean;
  dealCount: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  dealCount: number;
  trending?: boolean;
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface RetailerPrice {
  retailer: string;
  logo: string;
  price: number;
  inStock: boolean;
  url: string;
}

export interface Deal {
  id: string;
  title: string;
  slug: string;
  store: Store;
  brand?: Brand;
  category: string;
  image: string;
  currentPrice: number;
  mrp: number;
  discountPercentage: number;
  couponCode?: string;
  dealType: DealType;
  status: DealStatus;
  verified: boolean;
  trustScore: number; // 1-100
  claimedPercent?: number;
  expiryDate?: string;
  stealVotes: number;
  mehVotes: number;
  savesCount: number;
  clicksCount: number;
  isLoot?: boolean;
  isGlitch?: boolean;
  allTimeLow?: boolean;
  outboundUrl: string;
  description: string;
  priceHistory?: PricePoint[];
  retailerPrices?: RetailerPrice[];
  terms?: string[];
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  store: Store;
  title: string;
  discountBadge: string;
  minOrder?: number;
  verified: boolean;
  expiryDate: string;
  terms: string[];
  exclusive?: boolean;
  usedTodayCount: number;
}

export interface DealStory {
  id: string;
  title: string;
  badge: string;
  image: string;
  storeLogo: string;
  storeName: string;
  discount: string;
  price: number;
  dealSlug: string;
}

export interface LiveRadarEvent {
  id: string;
  userCity: string;
  userName: string;
  dealTitle: string;
  storeName: string;
  savings: number;
  timestamp: string;
}
