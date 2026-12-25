'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { SpotlightCodeModal } from '@/components/discovery/SpotlightCodeModal';
import { CardActionIcons } from '@/components/discovery/CardActionIcons';
import { ShareModal } from '@/components/discovery/ShareModal';
import { DEALS, STORES, CATEGORIES } from '@/data/mock-data';
import { STORE_LANDING_DATA, SpotlightDeal, StoreVoucher } from '@/data/store-landing-data';
import {
  Tag,
  Search,
  Sliders,
  Flame,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Store as StoreIcon,
  Layers,
  ArrowUpDown,
  ThumbsUp,
  ThumbsDown,
  Clock,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Percent,
  CheckCircle2,
  Gift,
  X,
  Bookmark,
  Heart,
  Share2
} from 'lucide-react';

interface UnifiedCoupon {
  id: string;
  title: string;
  code?: string;
  discountBadge: string;
  storeName: string;
  storeSlug: string;
  storeLogo: string;
  category: string;
  verifiedTime: string;
  usedCount: number;
  expiryDate: string;
  minOrder?: number;
  terms: string[];
  isExclusive?: boolean;
  outboundUrl: string;
  yesVotes: number;
  noVotes: number;
  offerType: 'code' | 'deal' | 'bank';
}

// Exact stores matching sidebar design with live counts
const FILTER_STORES = [
  { name: 'Myntra', slug: 'myntra', count: 142 },
  { name: 'Amazon India', slug: 'amazon', count: 384 },
  { name: 'Flipkart', slug: 'flipkart', count: 295 },
  { name: 'Croma', slug: 'croma', count: 68 },
  { name: 'Ajio', slug: 'ajio', count: 110 },
  { name: 'Swiggy', slug: 'swiggy', count: 52 },
  { name: 'Zomato', slug: 'zomato', count: 47 },
  { name: 'Nykaa', slug: 'nykaa', count: 74 },
];

// Exact departments matching sidebar design with live counts
const FILTER_DEPARTMENTS = [
  { name: 'Electronics & Gadgets', slug: 'electronics', count: 340 },
  { name: 'Men & Women Fashion', slug: 'fashion', count: 520 },
  { name: 'Headphones & Audio', slug: 'audio', count: 180 },
  { name: 'Sneakers & Shoes', slug: 'footwear', count: 210 },
  { name: 'Beauty & Skincare', slug: 'beauty', count: 145 },
  { name: 'Food & Dining', slug: 'food', count: 95 },
  { name: 'Home & Kitchen', slug: 'home', count: 160 },
  { name: 'Travel & Flights', slug: 'travel', count: 82 },
];

export default function AllCouponsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [minDiscount, setMinDiscount] = useState<number>(0); // 0 = Any Discount, 30 = 30%+, 50 = 50%+, 70 = 70%+
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [selectedOfferType, setSelectedOfferType] = useState<'all' | 'code' | 'deal' | 'bank'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'discount' | 'newest'>('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Spotlight Modal & Voting state
  const [activeModalCoupon, setActiveModalCoupon] = useState<SpotlightDeal | null>(null);
  const [activeModalStoreName, setActiveModalStoreName] = useState<string>('Dealstry Partner');
  const [couponVotes, setCouponVotes] = useState<Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedTerms, setExpandedTerms] = useState<Record<string, boolean>>({});
  const [customAdminCoupons, setCustomAdminCoupons] = useState<UnifiedCoupon[]>([]);

  // Bookmark, Heart, and Share Modal States
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [shareModalCoupon, setShareModalCoupon] = useState<UnifiedCoupon | null>(null);
  const [shareUrlCopied, setShareUrlCopied] = useState<boolean>(false);

  useEffect(() => {
    try {
      const savedVotes = localStorage.getItem('dealstry_coupon_votes');
      if (savedVotes) {
        setCouponVotes(JSON.parse(savedVotes));
      }
    } catch (_) {}

    try {
      const savedBookmarks = localStorage.getItem('dealstry_bookmarked_coupons');
      if (savedBookmarks) {
        setBookmarkedIds(JSON.parse(savedBookmarks));
      }
    } catch (_) {}

    try {
      const savedLikes = localStorage.getItem('dealstry_liked_coupons');
      if (savedLikes) {
        setLikedIds(JSON.parse(savedLikes));
      }
    } catch (_) {}

    try {
      const savedCoupons = localStorage.getItem('dealstry_admin_custom_coupons');
      if (savedCoupons) {
        const parsed = JSON.parse(savedCoupons);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomAdminCoupons(parsed.map((c: any) => ({
            id: c.id,
            title: c.title,
            code: c.code,
            discountBadge: c.discountBadge || 'FLAT ₹500 OFF',
            storeName: c.storeName || 'Myntra',
            storeSlug: c.storeSlug || 'myntra',
            storeLogo: c.storeLogo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
            category: c.category || 'Fashion',
            verifiedTime: 'Verified Today',
            usedCount: c.usedCount || 120,
            expiryDate: c.expiryDate || '30 Nov 2026',
            minOrder: c.minOrder,
            terms: Array.isArray(c.terms) ? c.terms : ['Valid on orders above minimum spend.'],
            isExclusive: c.isExclusive,
            outboundUrl: c.outboundUrl || 'https://www.google.com',
            yesVotes: 142,
            noVotes: 4,
            offerType: c.offerType || (c.code ? 'code' : 'deal'),
          })));
        }
      }
    } catch (_) {}
  }, []);

  const handleVote = (voucherId: string, voteType: 'yes' | 'no', defaultYes = 143, defaultNo = 4) => {
    setCouponVotes((prev) => {
      const current = prev[voucherId] || { yesCount: defaultYes, noCount: defaultNo };
      if (current.vote === voteType) return prev;

      let newYes = current.yesCount;
      let newNo = current.noCount;

      if (voteType === 'yes') {
        newYes += 1;
        if (current.vote === 'no') newNo = Math.max(0, newNo - 1);
      } else {
        newNo += 1;
        if (current.vote === 'yes') newYes = Math.max(0, newYes - 1);
      }

      const updated = {
        ...prev,
        [voucherId]: {
          vote: voteType,
          yesCount: newYes,
          noCount: newNo,
        },
      };

      try {
        localStorage.setItem('dealstry_coupon_votes', JSON.stringify(updated));
      } catch (_) {}

      return updated;
    });
  };

  const handleCopyCode = (coupon: UnifiedCoupon) => {
    if (!coupon.code) return;
    navigator.clipboard.writeText(coupon.code);
    setCopiedId(coupon.id);
    setTimeout(() => setCopiedId(null), 2500);

    // Open spotlight modal to show full details and auto-redirect countdown
    const modalPayload: SpotlightDeal = {
      id: coupon.id,
      title: coupon.title,
      code: coupon.code,
      discountBadge: coupon.discountBadge,
      offerType: coupon.offerType === 'deal' ? 'deal' : 'code',
      verifiedTime: coupon.verifiedTime,
      usedCount: coupon.usedCount,
      expiryDate: coupon.expiryDate,
      minOrder: coupon.minOrder,
      terms: coupon.terms,
      outboundUrl: coupon.outboundUrl,
      target: 'sitewide',
      status: 'active',
      priority: 10,
    };
    setActiveModalStoreName(coupon.storeName);
    setActiveModalCoupon(modalPayload);
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('dealstry_bookmarked_coupons', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const handleToggleHeart = (id: string) => {
    setLikedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('dealstry_liked_coupons', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const handleOpenShare = (coupon: UnifiedCoupon) => {
    setShareModalCoupon(coupon);
    setShareUrlCopied(false);
  };

  const handleCloseShare = () => {
    setShareModalCoupon(null);
    setShareUrlCopied(false);
  };

  const handleCopyShareUrl = () => {
    if (!shareModalCoupon) return;
    const url = typeof window !== 'undefined'
      ? `${window.location.origin}/coupons/${shareModalCoupon.id}`
      : `/coupons/${shareModalCoupon.id}`;
    navigator.clipboard.writeText(url);
    setShareUrlCopied(true);
    setTimeout(() => setShareUrlCopied(false), 2500);
  };

  // Helper to extract numerical discount value for filtering & sorting
  const getDiscountPercentage = (badge: string): number => {
    const pctMatch = badge.match(/(\d+)\s*%/);
    if (pctMatch) return parseInt(pctMatch[1], 10);
    const numMatch = badge.match(/₹?\s*(\d+)/);
    if (numMatch) {
      const val = parseInt(numMatch[1], 10);
      if (val <= 100) return val;
      if (val >= 500) return 40;
      if (val >= 300) return 30;
      if (val >= 200) return 20;
    }
    return 15;
  };

  const toggleStore = (slug: string) => {
    setSelectedStores((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleDepartment = (slug: string) => {
    setSelectedDepartments((prev) =>
      prev.includes(slug) ? prev.filter((d) => d !== slug) : [...prev, slug]
    );
  };

  const resetAllFilters = () => {
    setMinDiscount(0);
    setSelectedStores([]);
    setSelectedDepartments([]);
    setSelectedOfferType('all');
    setSearchQuery('');
  };

  const hasActiveFilters =
    minDiscount > 0 ||
    selectedStores.length > 0 ||
    selectedDepartments.length > 0 ||
    searchQuery.trim() !== '' ||
    selectedOfferType !== 'all';

  const activeFilterCount =
    (minDiscount > 0 ? 1 : 0) +
    selectedStores.length +
    selectedDepartments.length +
    (searchQuery.trim() ? 1 : 0) +
    (selectedOfferType !== 'all' ? 1 : 0);

  // Aggregate all coupons from admin storage + store landing data + mock deals
  const allCoupons: UnifiedCoupon[] = useMemo(() => {
    const list: UnifiedCoupon[] = [...customAdminCoupons];
    const seenIds = new Set<string>(customAdminCoupons.map((c) => c.id));

    // 1. Collect from STORE_LANDING_DATA vouchers
    Object.entries(STORE_LANDING_DATA).forEach(([storeSlug, storeData]) => {
      const storeObj = STORES.find((s) => s.slug === storeSlug);
      const storeName = storeObj?.name || storeSlug.charAt(0).toUpperCase() + storeSlug.slice(1);
      const storeLogo = storeObj?.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';

      if (storeData.vouchers && Array.isArray(storeData.vouchers)) {
        storeData.vouchers.forEach((v) => {
          if (!seenIds.has(v.id)) {
            seenIds.add(v.id);
            list.push({
              id: v.id,
              title: v.title,
              code: v.code,
              discountBadge: v.discountBadge || 'UP TO 50% OFF',
              storeName,
              storeSlug,
              storeLogo,
              category: v.category || storeObj?.category || 'Shopping',
              verifiedTime: v.verifiedTime || 'Verified Today',
              usedCount: v.usedCount || 120,
              expiryDate: v.expiryDate || '30 Nov 2026',
              minOrder: v.minOrder,
              terms: v.terms || ['Valid on select categories and full-priced styles.'],
              isExclusive: v.isExclusive,
              outboundUrl: v.outboundUrl || storeObj?.websiteUrl || 'https://www.google.com',
              yesVotes: v.yesVotes || 142,
              noVotes: v.noVotes || 6,
              offerType: v.offerType || (v.code ? 'code' : 'deal'),
            });
          }
        });
      }

      // Also collect bank offers as coupons
      if (storeData.bankOffers && Array.isArray(storeData.bankOffers)) {
        storeData.bankOffers.forEach((b, idx) => {
          const bankId = `bank-${storeSlug}-${idx}`;
          if (!seenIds.has(bankId)) {
            seenIds.add(bankId);
            list.push({
              id: bankId,
              title: `${b.bank}: ${b.title}`,
              code: b.code,
              discountBadge: b.discount,
              storeName,
              storeSlug,
              storeLogo,
              category: 'Bank Tie-Up',
              verifiedTime: 'Verified Today',
              usedCount: 88,
              expiryDate: 'Ongoing',
              terms: b.terms ? [b.terms] : [`Applicable on ${b.bank} ${b.cardType}. Min spend: ${b.minSpend}`],
              outboundUrl: storeObj?.websiteUrl || 'https://www.google.com',
              yesVotes: 89,
              noVotes: 2,
              offerType: 'bank',
            });
          }
        });
      }
    });

    // 2. Collect from DEALS with coupon codes
    DEALS.forEach((deal) => {
      if (deal.couponCode && !seenIds.has(deal.id)) {
        seenIds.add(deal.id);
        list.push({
          id: deal.id,
          title: deal.title,
          code: deal.couponCode,
          discountBadge: `FLAT ${deal.discountPercentage}% OFF`,
          storeName: deal.store.name,
          storeSlug: deal.store.slug,
          storeLogo: deal.store.logo,
          category: deal.category,
          verifiedTime: 'Verified Today',
          usedCount: deal.clicksCount || 95,
          expiryDate: deal.expiryDate || '30 Nov 2026',
          terms: deal.terms || ['Valid while stocks last.'],
          isExclusive: deal.isLoot,
          outboundUrl: deal.outboundUrl,
          yesVotes: deal.stealVotes || 110,
          noVotes: deal.mehVotes || 4,
          offerType: 'code',
        });
      }
    });

    return list;
  }, [customAdminCoupons]);

  // Filtered coupons
  const filtered = useMemo(() => {
    let result = allCoupons;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.storeName.toLowerCase().includes(q) ||
          (c.code && c.code.toLowerCase().includes(q)) ||
          c.discountBadge.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }

    // Minimum Discount filter
    if (minDiscount > 0) {
      result = result.filter((c) => getDiscountPercentage(c.discountBadge) >= minDiscount);
    }

    // Store filter (multi-select)
    if (selectedStores.length > 0) {
      result = result.filter((c) => {
        return selectedStores.some((slug) => {
          if (c.storeSlug === slug) return true;
          if (slug === 'amazon' && (c.storeSlug.includes('amazon') || c.storeName.toLowerCase().includes('amazon'))) return true;
          return c.storeName.toLowerCase().includes(slug.toLowerCase()) || c.storeSlug.includes(slug);
        });
      });
    }

    // Department filter (multi-select)
    if (selectedDepartments.length > 0) {
      result = result.filter((c) => {
        const cat = c.category.toLowerCase();
        return selectedDepartments.some((dept) => {
          if (dept === 'electronics') {
            return (
              cat.includes('electronic') ||
              cat.includes('gadget') ||
              cat.includes('mobile') ||
              cat.includes('laptop') ||
              cat.includes('display')
            );
          }
          if (dept === 'fashion') {
            return (
              cat.includes('fashion') ||
              cat.includes('cloth') ||
              cat.includes('men') ||
              cat.includes('women') ||
              cat.includes('apparel') ||
              cat.includes('luxe') ||
              cat.includes('shopping')
            );
          }
          if (dept === 'audio') {
            return (
              cat.includes('audio') ||
              cat.includes('headphone') ||
              cat.includes('speaker') ||
              cat.includes('earbud')
            );
          }
          if (dept === 'footwear') {
            return (
              cat.includes('footwear') ||
              cat.includes('shoe') ||
              cat.includes('sneaker')
            );
          }
          if (dept === 'beauty') {
            return (
              cat.includes('beauty') ||
              cat.includes('skin') ||
              cat.includes('cosmetic') ||
              cat.includes('wellness')
            );
          }
          if (dept === 'food') {
            return (
              cat.includes('food') ||
              cat.includes('dining') ||
              cat.includes('grocer') ||
              cat.includes('restaurant')
            );
          }
          if (dept === 'home') {
            return (
              cat.includes('home') ||
              cat.includes('kitchen') ||
              cat.includes('appliance')
            );
          }
          if (dept === 'travel') {
            return (
              cat.includes('travel') ||
              cat.includes('flight') ||
              cat.includes('hotel') ||
              cat.includes('backpack') ||
              cat.includes('bag')
            );
          }
          return cat.includes(dept);
        });
      });
    }

    // Offer type filter
    if (selectedOfferType !== 'all') {
      result = result.filter((c) => c.offerType === selectedOfferType);
    }

    // Sorting
    return [...result].sort((a, b) => {
      if (sortBy === 'discount') {
        return getDiscountPercentage(b.discountBadge) - getDiscountPercentage(a.discountBadge);
      }
      if (sortBy === 'newest') {
        return b.id.localeCompare(a.id);
      }
      // popular by default
      return b.usedCount + b.yesVotes - (a.usedCount + a.yesVotes);
    });
  }, [allCoupons, searchQuery, minDiscount, selectedStores, selectedDepartments, selectedOfferType, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars initialStyleId="notif-3" />
      <Header />

      <main className="flex-1 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Breadcrumb */}
        <div className="text-xs text-dealstry-neutral-500 flex items-center gap-2">
          <Link href="/" className="hover:text-dealstry-primary font-medium">Home</Link>
          <span>/</span>
          <span className="text-dealstry-neutral-800 font-bold">All Verified Coupons &amp; Promo Codes</span>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="max-w-3xl relative z-10 space-y-4">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-dealstry-success" />
              <span>100% Hand-Tested &amp; Guaranteed Working Codes</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              All Verified Coupons &amp; Promo Codes
            </h1>

            <p className="text-sm sm:text-base text-dealstry-neutral-300 leading-relaxed max-w-2xl">
              Unlock exclusive instant promo codes, sitewide checkout coupons, and bank tie-up savings across Myntra, Amazon, Flipkart, Ajio, Croma, and India&apos;s leading online stores.
            </p>

            {/* Quick Search */}
            <div className="pt-2 max-w-xl">
              <div className="relative">
                <Search className="w-5 h-5 text-dealstry-neutral-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  placeholder="Search coupons by store (e.g. Myntra), coupon code, or product..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white/10 hover:bg-white/15 focus:bg-white focus:text-dealstry-neutral-900 border border-white/20 focus:border-dealstry-primary rounded-xl text-sm placeholder-dealstry-neutral-400 focus:outline-none transition-all shadow-inner"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3 text-xs text-dealstry-neutral-400 hover:text-white px-2 py-0.5"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Key Trust Stats */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-dealstry-neutral-400 border-t border-white/10">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success" />
                <span><strong>{allCoupons.length}</strong> Live Active Vouchers</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Verified Today by Editorial Staff</span>
              </div>
              <div className="flex items-center gap-2">
                <Percent className="w-4 h-4 text-dealstry-primary" />
                <span>Up to <strong>80% Instant Savings</strong></span>
              </div>
            </div>

          </div>
        </div>

        {/* Mobile Filter Toggle Button */}
        <div className="lg:hidden flex items-center justify-between bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="flex items-center gap-2 text-xs font-bold text-slate-800"
          >
            <Sliders className="w-4 h-4 text-orange-500" />
            <span>Filter Offers {hasActiveFilters ? `(${activeFilterCount} active)` : ''}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`} />
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-bold text-orange-500 hover:text-orange-600"
            >
              Reset All
            </button>
          )}
        </div>

        {/* 2-Column Responsive Feed Layout: Left Filter Sidebar & Right Coupon Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: FILTER OFFERS Sidebar Card */}
          <aside className={`lg:col-span-4 xl:col-span-3.5 space-y-6 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'} lg:sticky lg:top-24`}>
            
            {/* The FILTER OFFERS card matching media_1794934956569_dd699fa6.png */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-6">
              
              {/* Header: Sliders Icon + FILTER OFFERS */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {/* Equalizer / Slider icon */}
                    <svg className="w-5 h-5 text-orange-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="4" y1="21" x2="4" y2="14" />
                      <line x1="4" y1="10" x2="4" y2="3" />
                      <line x1="12" y1="21" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12" y2="3" />
                      <line x1="20" y1="21" x2="20" y2="16" />
                      <line x1="20" y1="12" x2="20" y2="3" />
                      <line x1="1" y1="14" x2="7" y2="14" />
                      <line x1="9" y1="8" x2="15" y2="8" />
                      <line x1="17" y1="16" x2="23" y2="16" />
                    </svg>
                    <h2 className="text-base font-extrabold text-slate-900 tracking-wide uppercase">
                      FILTER OFFERS
                    </h2>
                  </div>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="text-xs font-bold text-orange-500 hover:text-orange-600 transition-colors"
                    >
                      Reset
                    </button>
                  )}
                </div>
                <div className="h-px bg-slate-100 w-full mt-4"></div>
              </div>

              {/* Section 1: Minimum Discount */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">
                  Minimum Discount
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setMinDiscount(0)}
                    className={`py-2.5 px-3 rounded-xl text-center text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      minDiscount === 0
                        ? 'bg-[#f97316] text-white shadow-xs'
                        : 'bg-[#f0f4f9] hover:bg-[#e2e8f0] text-slate-800'
                    }`}
                  >
                    Any Discount
                  </button>

                  <button
                    type="button"
                    onClick={() => setMinDiscount(30)}
                    className={`py-2.5 px-3 rounded-xl text-center text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      minDiscount === 30
                        ? 'bg-[#f97316] text-white shadow-xs'
                        : 'bg-[#f0f4f9] hover:bg-[#e2e8f0] text-slate-800'
                    }`}
                  >
                    30%+ Off
                  </button>

                  <button
                    type="button"
                    onClick={() => setMinDiscount(50)}
                    className={`py-2.5 px-3 rounded-xl text-center text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      minDiscount === 50
                        ? 'bg-[#f97316] text-white shadow-xs'
                        : 'bg-[#f0f4f9] hover:bg-[#e2e8f0] text-slate-800'
                    }`}
                  >
                    50%+ Off
                  </button>

                  <button
                    type="button"
                    onClick={() => setMinDiscount(70)}
                    className={`py-2.5 px-3 rounded-xl text-center text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      minDiscount === 70
                        ? 'bg-[#f97316] text-white shadow-xs'
                        : 'bg-[#f0f4f9] hover:bg-[#e2e8f0] text-slate-800'
                    }`}
                  >
                    70%+ Off
                  </button>
                </div>
              </div>

              {/* Section 2: Filter by Store */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2.5">
                  Filter by Store
                </h3>
                <div className="space-y-1">
                  {FILTER_STORES.map((store) => {
                    const isChecked = selectedStores.includes(store.slug);
                    return (
                      <label
                        key={store.slug}
                        className="flex items-center justify-between py-1.5 cursor-pointer group select-none"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleStore(store.slug)}
                            className="w-4 h-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500 focus:ring-offset-0 cursor-pointer accent-orange-500"
                          />
                          <span
                            className={`text-sm transition-colors ${
                              isChecked
                                ? 'font-bold text-slate-900'
                                : 'font-medium text-slate-700 group-hover:text-slate-900'
                            }`}
                          >
                            {store.name}
                          </span>
                        </div>
                        <span className="text-sm text-slate-400 font-normal">
                          ({store.count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Section 3: Department */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2.5">
                  Department
                </h3>
                <div className="space-y-1">
                  {FILTER_DEPARTMENTS.map((dept) => {
                    const isChecked = selectedDepartments.includes(dept.slug);
                    return (
                      <label
                        key={dept.slug}
                        className="flex items-center justify-between py-1.5 cursor-pointer group select-none"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleDepartment(dept.slug)}
                            className="w-4 h-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500 focus:ring-offset-0 cursor-pointer accent-orange-500"
                          />
                          <span
                            className={`text-sm transition-colors ${
                              isChecked
                                ? 'font-bold text-slate-900'
                                : 'font-medium text-slate-700 group-hover:text-slate-900'
                            }`}
                          >
                            {dept.name}
                          </span>
                        </div>
                        <span className="text-sm text-slate-400 font-normal">
                          ({dept.count})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>

          </aside>

          {/* Right Column: Top Bar, Coupons List & Bank Offers */}
          <div className="lg:col-span-8 xl:col-span-8.5 space-y-6">
            
            {/* Top Bar: Offer Type Tabs & Sort Dropdown */}
            <div className="bg-white rounded-xl border border-dealstry-neutral-200 p-4 sm:p-5 shadow-deal-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                
                {/* Offer Type Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  <button
                    onClick={() => setSelectedOfferType('all')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 ${
                      selectedOfferType === 'all'
                        ? 'bg-dealstry-primary text-white shadow-xs'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-700 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>All Offers ({allCoupons.length})</span>
                  </button>

                  <button
                    onClick={() => setSelectedOfferType('code')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      selectedOfferType === 'code'
                        ? 'bg-dealstry-primary text-white shadow-xs'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-700 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Coupon Codes ({allCoupons.filter((c) => c.offerType === 'code').length})</span>
                  </button>

                  <button
                    onClick={() => setSelectedOfferType('deal')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      selectedOfferType === 'deal'
                        ? 'bg-dealstry-primary text-white shadow-xs'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-700 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Store Deals ({allCoupons.filter((c) => c.offerType === 'deal').length})</span>
                  </button>

                  <button
                    onClick={() => setSelectedOfferType('bank')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      selectedOfferType === 'bank'
                        ? 'bg-dealstry-primary text-white shadow-xs'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-700 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Bank Tie-Ups ({allCoupons.filter((c) => c.offerType === 'bank').length})</span>
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-dealstry-neutral-500 flex items-center gap-1">
                    <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-3 py-1.5 bg-dealstry-neutral-50 border border-dealstry-neutral-200 rounded-lg text-xs font-bold text-dealstry-neutral-800 focus:outline-none focus:ring-1 focus:ring-dealstry-primary"
                  >
                    <option value="popular">Most Popular &amp; Tested</option>
                    <option value="discount">Highest Discount Value</option>
                    <option value="newest">Recently Added</option>
                  </select>
                </div>

              </div>

              {/* Active Filter Chips */}
              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-dealstry-neutral-100">
                  <span className="text-xs font-bold text-dealstry-neutral-400">Active Filters:</span>
                  
                  {minDiscount > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-700 border border-orange-200">
                      <span>Min {minDiscount}% Off</span>
                      <button onClick={() => setMinDiscount(0)} className="hover:text-orange-950 font-black cursor-pointer">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}

                  {selectedStores.map((slug) => {
                    const st = FILTER_STORES.find((s) => s.slug === slug);
                    return (
                      <span key={slug} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200">
                        <span>{st?.name || slug}</span>
                        <button onClick={() => toggleStore(slug)} className="hover:text-black font-black cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}

                  {selectedDepartments.map((slug) => {
                    const dp = FILTER_DEPARTMENTS.find((d) => d.slug === slug);
                    return (
                      <span key={slug} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200">
                        <span>{dp?.name || slug}</span>
                        <button onClick={() => toggleDepartment(slug)} className="hover:text-black font-black cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  })}

                  {searchQuery && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200">
                      <span>&ldquo;{searchQuery}&rdquo;</span>
                      <button onClick={() => setSearchQuery('')} className="hover:text-black font-black cursor-pointer">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}

                  <button
                    onClick={resetAllFilters}
                    className="text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline ml-1 cursor-pointer"
                  >
                    Clear all filters
                  </button>
                </div>
              )}

            </div>

            {/* Coupons List / Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-dealstry-neutral-900 tracking-tight">
                  Active Promo Codes &amp; Vouchers
                </h2>
                <span className="text-xs font-bold text-dealstry-neutral-500">
                  Showing <strong>{filtered.length}</strong> verified offers
                </span>
              </div>

              {filtered.length === 0 ? (
                <div className="bg-white rounded-xl border border-dealstry-neutral-200 p-12 text-center space-y-3">
                  <Tag className="w-12 h-12 text-dealstry-neutral-300 mx-auto" />
                  <h3 className="text-base font-bold text-dealstry-neutral-800">No matching coupons found</h3>
                  <p className="text-xs text-dealstry-neutral-500 max-w-sm mx-auto">
                    We couldn&apos;t find any promo codes matching your current search or sidebar filters. Try resetting the filters to explore all offers.
                  </p>
                  <button
                    onClick={resetAllFilters}
                    className="px-4 py-2 bg-dealstry-primary text-white rounded-lg text-xs font-bold hover:bg-dealstry-primary-600 transition-colors cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((coupon) => {
                    const votes = couponVotes[coupon.id] || {
                      vote: undefined,
                      yesCount: coupon.yesVotes,
                      noCount: coupon.noVotes,
                    };
                    const isTermsOpen = !!expandedTerms[coupon.id];

                    return (
                      <div
                        key={coupon.id}
                        className="bg-white rounded-xl border border-dealstry-neutral-200 shadow-deal-sm hover:shadow-deal-md transition-all p-5 relative overflow-hidden"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          
                          {/* Left Block: Store Logo, Discount Badge, Title, Terms */}
                          <div className="flex items-start gap-4 flex-1">
                            
                            {/* Store Avatar & Discount Notch */}
                            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                              <Link href={`/stores/${coupon.storeSlug}`}>
                                <img
                                  src={coupon.storeLogo}
                                  alt={coupon.storeName}
                                  className="w-12 h-12 rounded-xl object-cover border border-dealstry-neutral-200 shadow-xs hover:scale-105 transition-transform"
                                />
                              </Link>
                              <span className="text-[10px] font-bold text-dealstry-neutral-500 text-center max-w-[60px] truncate">
                                {coupon.storeName}
                              </span>
                            </div>

                            {/* Title, Badges & Details */}
                            <div className="space-y-1.5 flex-1">
                              
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider bg-dealstry-secondary-50 text-dealstry-secondary border border-dealstry-secondary/20">
                                  {coupon.discountBadge}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  {coupon.verifiedTime}
                                </span>
                                {coupon.isExclusive && (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                                    Dealstry Exclusive
                                  </span>
                                )}
                                <span className="text-[11px] text-dealstry-neutral-400">
                                  &bull; {coupon.category}
                                </span>
                              </div>

                              <h3 className="text-base font-extrabold text-dealstry-neutral-900 hover:text-dealstry-primary transition-colors leading-snug">
                                <Link href={`/coupons/${coupon.id}`} className="hover:underline">
                                  {coupon.title}
                                </Link>
                              </h3>

                              {coupon.minOrder && (
                                <p className="text-xs text-dealstry-neutral-500 font-medium">
                                  Min. Cart Value: ₹{coupon.minOrder.toLocaleString('en-IN')} &bull; {coupon.usedCount} people redeemed today
                                </p>
                              )}

                            </div>

                          </div>

                          {/* Right Block: Code Box / Action Button */}
                          <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end justify-center gap-2 flex-shrink-0 min-w-[210px]">
                            
                            {coupon.code ? (
                              <div className="w-full space-y-2">
                                <button
                                  onClick={() => handleCopyCode(coupon)}
                                  className="w-full py-2.5 px-4 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-xs shadow-xs transition-all flex items-center justify-center gap-2 group cursor-pointer"
                                >
                                  {copiedId === coupon.id ? (
                                    <>
                                      <Check className="w-4 h-4 text-emerald-300" />
                                      <span>COPIED: {coupon.code}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                      <span>SHOW COUPON CODE</span>
                                    </>
                                  )}
                                </button>

                                {/* Action Icons: Bookmark, Heart, Share */}
                                <CardActionIcons
                                  id={coupon.id}
                                  type="coupon"
                                  onShare={() => handleOpenShare(coupon)}
                                />
                              </div>
                            ) : (
                              <div className="w-full space-y-2">
                                <a
                                  href={coupon.outboundUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full py-2.5 px-4 rounded-xl bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white font-black text-xs shadow-xs transition-all flex items-center justify-center gap-2"
                                >
                                  <span>ACTIVATE DEAL</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>

                                {/* Action Icons: Bookmark, Heart, Share */}
                                <CardActionIcons
                                  id={coupon.id}
                                  type="coupon"
                                  onShare={() => handleOpenShare(coupon)}
                                />
                              </div>
                            )}

                          </div>

                        </div>

                        {/* Bottom Utility Bar: Did it work? + Terms dropdown */}
                        <div className="mt-4 pt-3 border-t border-dealstry-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-dealstry-neutral-500">
                          
                          {/* Community feedback voting matching exact design */}
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs sm:text-sm font-bold text-slate-800">
                              {coupon.code ? 'Did the coupon work?' : 'Did the deal work?'}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleVote(coupon.id, 'yes', coupon.yesVotes, coupon.noVotes)}
                                className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                  votes.vote === 'yes'
                                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm ring-1 ring-emerald-300'
                                    : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                                }`}
                              >
                                <ThumbsUp className={`w-3.5 h-3.5 ${votes.vote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'}`} />
                                <span>Yes</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleVote(coupon.id, 'no', coupon.yesVotes, coupon.noVotes)}
                                className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                  votes.vote === 'no'
                                    ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-sm ring-1 ring-rose-300'
                                    : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                                }`}
                              >
                                <ThumbsDown className={`w-3.5 h-3.5 ${votes.vote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'}`} />
                                <span>No</span>
                              </button>
                            </div>

                            <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1 ml-1">
                              <span>✓ {votes.yesCount} people used this today</span>
                              {votes.vote && <span className="text-dealstry-primary font-black">&bull; Vote saved!</span>}
                            </div>
                          </div>

                          {/* Details link & Terms toggle */}
                          <div className="flex items-center gap-4">
                            <Link
                              href={`/coupons/${coupon.id}`}
                              className="inline-flex items-center gap-1 font-bold text-dealstry-primary hover:underline"
                            >
                              <span>Coupon Details &rarr;</span>
                            </Link>

                            {coupon.terms && coupon.terms.length > 0 && (
                              <button
                                onClick={() =>
                                  setExpandedTerms((prev) => ({
                                    ...prev,
                                    [coupon.id]: !prev[coupon.id],
                                  }))
                                }
                                className="inline-flex items-center gap-1 font-bold text-dealstry-neutral-600 hover:text-dealstry-primary cursor-pointer"
                              >
                                <span>Offer Terms</span>
                                {isTermsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                              </button>
                            )}
                          </div>

                        </div>

                        {/* Expandable Terms Drawer */}
                        {isTermsOpen && coupon.terms && (
                          <div className="mt-3 p-3 bg-dealstry-neutral-50 rounded-lg text-xs text-dealstry-neutral-600 space-y-1 border border-dealstry-neutral-200/60 animate-in fade-in duration-150">
                            <strong className="block text-dealstry-neutral-800">Coupon Terms &amp; Conditions:</strong>
                            <ul className="list-disc pl-4 space-y-0.5">
                              {coupon.terms.map((t, idx) => (
                                <li key={idx}>{t}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              )}

            </div>

            {/* Bank & Payment Discount Section */}
            <div className="bg-white rounded-xl border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-dealstry-primary" />
                  <h2 className="text-lg font-black text-dealstry-neutral-900 tracking-tight">
                    Bank &amp; Payment Wallet Tie-Up Discounts
                  </h2>
                </div>
                <span className="text-xs font-bold text-dealstry-neutral-500">
                  Stackable with instant coupons
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-dealstry-neutral-200 bg-dealstry-neutral-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-dealstry-neutral-800">HDFC Bank Credit Cards</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-blue-100 text-blue-700">10% INSTANT</span>
                  </div>
                  <p className="text-xs text-dealstry-neutral-600">
                    10% Instant Discount up to ₹1,500 on fashion &amp; electronics checkouts. Min spend: ₹3,000.
                  </p>
                  <div className="text-[11px] font-bold text-dealstry-neutral-400">Code: HDFCCARDS</div>
                </div>

                <div className="p-4 rounded-xl border border-dealstry-neutral-200 bg-dealstry-neutral-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-dealstry-neutral-800">ICICI Bank NetBanking</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-orange-100 text-orange-700">FLAT ₹300 OFF</span>
                  </div>
                  <p className="text-xs text-dealstry-neutral-600">
                    Flat ₹300 Instant Cashback on orders above ₹2,499 across Myntra, Ajio &amp; Flipkart.
                  </p>
                  <div className="text-[11px] font-bold text-dealstry-neutral-400">Code: ICICI300</div>
                </div>

                <div className="p-4 rounded-xl border border-dealstry-neutral-200 bg-dealstry-neutral-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-dealstry-neutral-800">SBI Credit Cards</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-700">FLAT ₹750 OFF</span>
                  </div>
                  <p className="text-xs text-dealstry-neutral-600">
                    Flat ₹750 instant discount on electronics, laptops &amp; smartphones. Min spend: ₹7,500.
                  </p>
                  <div className="text-[11px] font-bold text-dealstry-neutral-400">Code: SBISPECIAL</div>
                </div>
              </div>
            </div>

            {/* FAQs Section */}
            <div className="bg-white rounded-xl border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm space-y-4">
              <h2 className="text-lg sm:text-xl font-black text-dealstry-neutral-900 tracking-tight">
                Frequently Asked Questions about Dealstry Coupons
              </h2>

              <div className="space-y-3">
                <details className="group border border-dealstry-neutral-200 rounded-lg p-3.5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-xs sm:text-sm text-dealstry-neutral-800">
                    <span>How do I redeem a coupon code from Dealstry?</span>
                    <ChevronDown className="w-4 h-4 text-dealstry-neutral-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-2 text-xs text-dealstry-neutral-600 leading-relaxed">
                    Click on the &ldquo;SHOW COUPON CODE&rdquo; button. The code will be automatically copied to your clipboard, and you will be redirected to the official store. At checkout, paste the code in the &ldquo;Apply Promo / Coupon Code&rdquo; box to apply the discount.
                  </p>
                </details>

                <details className="group border border-dealstry-neutral-200 rounded-lg p-3.5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-xs sm:text-sm text-dealstry-neutral-800">
                    <span>Are all coupons on Dealstry free and verified?</span>
                    <ChevronDown className="w-4 h-4 text-dealstry-neutral-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-2 text-xs text-dealstry-neutral-600 leading-relaxed">
                    Yes! Every coupon code listed on Dealstry is 100% free to use. Our editorial team hand-tests codes daily, and our community votes in real-time to confirm working status.
                  </p>
                </details>

                <details className="group border border-dealstry-neutral-200 rounded-lg p-3.5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex items-center justify-between cursor-pointer font-bold text-xs sm:text-sm text-dealstry-neutral-800">
                    <span>Can I stack coupons with bank offers?</span>
                    <ChevronDown className="w-4 h-4 text-dealstry-neutral-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-2 text-xs text-dealstry-neutral-600 leading-relaxed">
                    In many stores (like Myntra, Tata CLiQ, and Croma), store promo codes can be combined with instant bank credit/debit card discounts at the payment gateway for double savings!
                  </p>
                </details>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Share Deal Modal */}
      {shareModalCoupon && (
        <ShareModal
          isOpen={!!shareModalCoupon}
          onClose={handleCloseShare}
          title={shareModalCoupon.title}
          shareUrl={typeof window !== 'undefined' ? `${window.location.origin}/coupons/${shareModalCoupon.id}` : `/coupons/${shareModalCoupon.id}`}
          storeName={shareModalCoupon.storeName}
          couponCode={shareModalCoupon.code}
          heading="Share this Deal"
        />
      )}

      {/* Spotlight Code Modal */}
      <SpotlightCodeModal
        spotlight={activeModalCoupon}
        onClose={() => setActiveModalCoupon(null)}
        couponVotes={couponVotes}
        onVote={handleVote}
        storeName={activeModalStoreName}
      />

      <Footer />
    </div>
  );
}
