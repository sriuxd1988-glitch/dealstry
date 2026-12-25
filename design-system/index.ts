/**
 * Dealstry Design System - Core Tokens & Component Type Definitions
 * Generated from Design System.html specification
 */

import tokensData from './tokens.json';

export const tokens = tokensData;

export const colors = tokensData.colors;
export const typography = tokensData.typography;
export const spacing = tokensData.spacing;
export const radii = tokensData.radii;
export const shadows = tokensData.shadows;
export const transitions = tokensData.transitions;

export type DealstryTheme = 'light' | 'dark';

export interface DealCardProps {
  id: string;
  title: string;
  storeName: string;
  storeLogoUrl?: string;
  productImageUrl: string;
  currentPrice: number;
  originalPrice?: number;
  discountPercentage?: number;
  couponCode?: string;
  dealType: 'deal' | 'coupon' | 'loot' | 'price_drop' | 'exclusive';
  expiryDate?: string;
  verified?: boolean;
  trustScore?: number;
  likesCount?: number;
  outboundUrl: string;
}

export interface CouponCardProps {
  id: string;
  code: string;
  storeName: string;
  discountTitle: string;
  description: string;
  expiryDate?: string;
  isExclusive?: boolean;
  verified?: boolean;
  terms?: string[];
  affiliateUrl: string;
}

export interface StoreCardProps {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  bannerUrl?: string;
  cashbackRate?: string;
  totalDeals: number;
  totalCoupons: number;
  featured?: boolean;
  category?: string;
}
