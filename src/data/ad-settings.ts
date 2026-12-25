export interface AdSlot {
  id: string;
  name: string;
  placement: string;
  placementLabel: string;
  zone: 'homepage' | 'deals' | 'coupons' | 'stores' | 'sitewide';
  dimensions: string;
  type: 'sponsored' | 'house' | 'adsense' | 'affiliate';
  sponsorName: string;
  sponsorLogoText?: string;
  sponsorColor?: string;
  campaignName: string;
  targetUrl: string;
  creativeType: 'image' | 'code';
  imageUrl?: string;
  adCode?: string;
  gradientBg: string;
  impressions: number;
  clicks: number;
  ctr: number;
  monthlyRevenue: number;
  deviceTargeting: 'all' | 'desktop' | 'mobile';
  status: 'active' | 'paused' | 'expired';
  createdAt: string;
}

export const DEFAULT_AD_SLOTS: AdSlot[] = [
  {
    id: 'ad-slot-1',
    name: 'Homepage Hero Banner',
    placement: 'homepage-hero',
    placementLabel: 'Below hero section',
    zone: 'homepage',
    dimensions: '728x90',
    type: 'sponsored',
    sponsorName: 'Amazon India',
    sponsorLogoText: 'A',
    sponsorColor: '#FF9900',
    campaignName: 'Great Indian Festival 2026',
    targetUrl: 'https://amazon.in/deals',
    creativeType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&auto=format&fit=crop&q=80',
    gradientBg: 'linear-gradient(135deg, #FF5F2E, #e64a19)',
    impressions: 52400,
    clicks: 2100,
    ctr: 4.0,
    monthlyRevenue: 18500,
    deviceTargeting: 'all',
    status: 'active',
    createdAt: '2026-10-15'
  },
  {
    id: 'ad-slot-2',
    name: 'Deals Sidebar Banner',
    placement: 'deals-sidebar',
    placementLabel: 'Right sidebar on deals page',
    zone: 'deals',
    dimensions: '300x250',
    type: 'house',
    sponsorName: 'Dealstry App',
    sponsorLogoText: 'D',
    sponsorColor: '#3800FF',
    campaignName: 'Download Dealstry App (+100 Karma)',
    targetUrl: '/deals',
    creativeType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600&auto=format&fit=crop&q=80',
    gradientBg: 'linear-gradient(135deg, #3800FF, #6366f1)',
    impressions: 44100,
    clicks: 1320,
    ctr: 3.0,
    monthlyRevenue: 0,
    deviceTargeting: 'desktop',
    status: 'active',
    createdAt: '2026-10-20'
  },
  {
    id: 'ad-slot-3',
    name: 'Deals Feed Insert',
    placement: 'deals-feed',
    placementLabel: 'After 4th deal in grid',
    zone: 'deals',
    dimensions: '728x90',
    type: 'sponsored',
    sponsorName: 'Flipkart',
    sponsorLogoText: 'F',
    sponsorColor: '#2874f0',
    campaignName: 'Electronics Mega Bonanza',
    targetUrl: 'https://flipkart.com/offers',
    creativeType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&auto=format&fit=crop&q=80',
    gradientBg: 'linear-gradient(135deg, #17F989, #10b981)',
    impressions: 38200,
    clicks: 1450,
    ctr: 3.8,
    monthlyRevenue: 14200,
    deviceTargeting: 'all',
    status: 'active',
    createdAt: '2026-10-25'
  },
  {
    id: 'ad-slot-4',
    name: 'Site-wide Footer Banner',
    placement: 'sitewide-footer',
    placementLabel: 'Above site footer',
    zone: 'sitewide',
    dimensions: '970x90',
    type: 'sponsored',
    sponsorName: 'Myntra',
    sponsorLogoText: 'M',
    sponsorColor: '#E91E63',
    campaignName: 'End of Reason Fashion Sale',
    targetUrl: 'https://myntra.com/sale',
    creativeType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&auto=format&fit=crop&q=80',
    gradientBg: 'linear-gradient(135deg, #FDD221, #f59e0b)',
    impressions: 31800,
    clicks: 890,
    ctr: 2.8,
    monthlyRevenue: 9800,
    deviceTargeting: 'all',
    status: 'active',
    createdAt: '2026-11-01'
  },
  {
    id: 'ad-slot-5',
    name: 'Store Page Header Banner',
    placement: 'store-header',
    placementLabel: 'Top of individual store pages',
    zone: 'stores',
    dimensions: '728x90',
    type: 'sponsored',
    sponsorName: 'Samsung India',
    sponsorLogoText: 'S',
    sponsorColor: '#1428A0',
    campaignName: 'Galaxy S26 5G Flagship Launch',
    targetUrl: 'https://samsung.com/in',
    creativeType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&auto=format&fit=crop&q=80',
    gradientBg: 'linear-gradient(135deg, #475569, #334155)',
    impressions: 14200,
    clicks: 310,
    ctr: 2.2,
    monthlyRevenue: 5500,
    deviceTargeting: 'all',
    status: 'paused',
    createdAt: '2026-11-05'
  },
  {
    id: 'ad-slot-6',
    name: 'Mobile Sticky Bottom',
    placement: 'mobile-sticky',
    placementLabel: 'Bottom of screen on mobile',
    zone: 'sitewide',
    dimensions: '320x50',
    type: 'affiliate',
    sponsorName: 'Swiggy',
    sponsorLogoText: 'SW',
    sponsorColor: '#FC8019',
    campaignName: 'Flat 50% Off On First 3 Orders',
    targetUrl: 'https://swiggy.com',
    creativeType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=80',
    gradientBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    impressions: 62500,
    clicks: 1880,
    ctr: 3.0,
    monthlyRevenue: 8200,
    deviceTargeting: 'mobile',
    status: 'active',
    createdAt: '2026-11-10'
  },
  {
    id: 'ad-slot-7',
    name: 'Coupons Header Leaderboard',
    placement: 'coupons-header',
    placementLabel: 'Above coupon discovery grid',
    zone: 'coupons',
    dimensions: '728x90',
    type: 'adsense',
    sponsorName: 'Google AdSense',
    sponsorLogoText: 'G',
    sponsorColor: '#4285F4',
    campaignName: 'Auto Responsive AdSense Unit',
    targetUrl: 'https://google.com/adsense',
    creativeType: 'code',
    adCode: '<div style="background:#f8fafc;border:1px dashed #cbd5e1;padding:18px;text-align:center;font-weight:700;color:#64748b;">Google AdSense Responsive Unit [728x90]</div>',
    gradientBg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    impressions: 88400,
    clicks: 1680,
    ctr: 1.9,
    monthlyRevenue: 12400,
    deviceTargeting: 'all',
    status: 'active',
    createdAt: '2026-11-12'
  },
  {
    id: 'ad-slot-8',
    name: 'Nykaa Beauty Interstitial',
    placement: 'homepage-interstitial',
    placementLabel: 'Homepage middle showcase',
    zone: 'homepage',
    dimensions: '300x250',
    type: 'sponsored',
    sponsorName: 'Nykaa',
    sponsorLogoText: 'N',
    sponsorColor: '#e91e63',
    campaignName: 'Hot Pink Sale 50% Off Cosmetics',
    targetUrl: 'https://nykaa.com',
    creativeType: 'image',
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80',
    gradientBg: 'linear-gradient(135deg, #ec4899, #be185d)',
    impressions: 19600,
    clicks: 410,
    ctr: 2.1,
    monthlyRevenue: 4200,
    deviceTargeting: 'all',
    status: 'expired',
    createdAt: '2026-09-01'
  }
];

export const ADS_STORAGE_KEY = 'dealstry_ad_slots';

export function getStoredAdSlots(): AdSlot[] {
  if (typeof window === 'undefined') return JSON.parse(JSON.stringify(DEFAULT_AD_SLOTS));
  try {
    const raw = localStorage.getItem(ADS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((s) => {
          // Normalize programmatic placements if previously saved with dimensions
          if (s.id === 'ad-slot-1') {
            s.placement = 'homepage-hero';
            // If ad-slot-1 had stale test code snippet from browser test, revert to image creative
            if (s.creativeType === 'code' && s.adCode && s.adCode.includes('Supercharge your team')) {
              s.creativeType = 'image';
              s.adCode = undefined;
              if (!s.imageUrl) {
                s.imageUrl = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&auto=format&fit=crop&q=80';
              }
            }
          }
          if (s.id === 'ad-slot-3' && s.placement !== 'deals-feed') {
            s.placement = 'deals-feed';
          }
          if (s.id === 'ad-slot-4' && s.placement !== 'sitewide-footer') {
            s.placement = 'sitewide-footer';
          }
          if (s.imageUrl && s.imageUrl.includes('photo-1556742049-0a67c5574f73')) {
            s.imageUrl = 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600&auto=format&fit=crop&q=80';
          }
          return s;
        });
      }
    }
  } catch (_) {}
  return JSON.parse(JSON.stringify(DEFAULT_AD_SLOTS));
}

export function saveStoredAdSlots(slots: AdSlot[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(slots));
    window.dispatchEvent(new CustomEvent('dealstry_ads_updated', { detail: slots }));
  } catch (_) {}
}

export function resetStoredAdSlots(): AdSlot[] {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(ADS_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent('dealstry_ads_updated', { detail: DEFAULT_AD_SLOTS }));
    } catch (_) {}
  }
  return JSON.parse(JSON.stringify(DEFAULT_AD_SLOTS));
}
