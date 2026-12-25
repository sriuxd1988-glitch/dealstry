'use client';

import React, { useState, useMemo, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { BRANDS } from '@/data/mock-data';
import { getBrandLandingData, BrandVoucher } from '@/data/brand-landing-data';
import { DEFAULT_SPOTLIGHTS, SpotlightDeal } from '@/data/store-landing-data';
import { CardActionIcons } from '@/components/discovery/CardActionIcons';
import { ShareModal } from '@/components/discovery/ShareModal';
import {
  ShieldCheck,
  Check,
  Copy,
  ExternalLink,
  Star,
  Tag,
  Percent,
  ArrowRight,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Search,
  Share2,
  Heart,
  Info,
  CreditCard,
  Truck,
  Gift,
  Building2,
  HelpCircle,
  ThumbsUp,
  ThumbsDown,
  X,
  Award,
  ShoppingBag,
  Store,
  Layers,
  Compass,
  CheckCircle2,
  Zap,
  Flame,
  Send
} from 'lucide-react';

interface BrandLandingPageProps {
  params: Promise<{ slug: string }>;
}

export default function BrandLandingPage({ params }: BrandLandingPageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug.toLowerCase();

  const [customBrand, setCustomBrand] = useState<any>(null);
  const [shareVoucher, setShareVoucher] = useState<BrandVoucher | null>(null);

  // Load custom brand from localStorage if created from Admin Dashboard or in live preview
  React.useEffect(() => {
    try {
      const isPreviewQuery = typeof window !== 'undefined' && window.location.search.includes('preview=true');
      const previewData = localStorage.getItem('dealstry_preview_brand');
      if (previewData && (slug === 'preview' || isPreviewQuery)) {
        const parsed = JSON.parse(previewData);
        setCustomBrand(parsed);
        return;
      }

      const saved = localStorage.getItem('dealstry_custom_brands');
      if (saved) {
        const list = JSON.parse(saved);
        const found = list.find((b: any) =>b.slug?.toLowerCase() === slug);
        if (found) setCustomBrand(found);
      }
    } catch (_) {}
  }, [slug]);

  const baseBrand = BRANDS.find((b) =>b.slug.toLowerCase() === slug);
  const brandData = useMemo(() =>getBrandLandingData(slug, customBrand), [slug, customBrand]);

  // UI state
  const [activeTab, setActiveTab] = useState<'all' | 'code' | 'deal' | 'bank'>('all');
  const [selectedRetailers, setSelectedRetailers] = useState<string[]>(['All Stores']);
  const [retailerSearch, setRetailerSearch] = useState<string>('');
  
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);
  const [categorySearch, setCategorySearch] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [expandedBankTerms, setExpandedBankTerms] = useState<Record<number, boolean>>({});

  // Active Spotlights loaded dynamically from Admin Panel / LocalStorage
  const [activeSpotlights, setActiveSpotlights] = useState<SpotlightDeal[]>([]);

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('dealstry_spotlights');
      const all: SpotlightDeal[] = stored ? JSON.parse(stored) : DEFAULT_SPOTLIGHTS;
      const matching = all.filter((s) => {
        if (s.status !== 'active') return false;
        if (s.target === 'all_brands' || s.target === 'sitewide') return true;
        if (s.target === 'selected_brands' && s.targetBrands?.some((tb) =>tb.toLowerCase().trim() === slug.toLowerCase().trim())) return true;
        return false;
      }).sort((a, b) => (b.priority || 10) - (a.priority || 10));

      setActiveSpotlights(matching);
    } catch (_) {}
  }, [slug]);

  // Retailer / Stockist filter logic
  const allRetailersList = useMemo(() => {
    const list = brandData.retailers || [];
    return ['All Stores', ...list.map(r =>r.name)];
  }, [brandData.retailers]);

  const filteredRetailersList = useMemo(() => {
    if (!retailerSearch.trim()) return allRetailersList;
    const q = retailerSearch.toLowerCase();
    return allRetailersList.filter(r =>r.toLowerCase().includes(q));
  }, [allRetailersList, retailerSearch]);

  const toggleRetailer = (retName: string) => {
    if (retName === 'All Stores') {
      setSelectedRetailers(['All Stores']);
      return;
    }
    setSelectedRetailers((prev) => {
      const withoutAll = prev.filter(r =>r !== 'All Stores');
      const updated = withoutAll.includes(retName)
        ? withoutAll.filter(r =>r !== retName)
        : [...withoutAll, retName];
      return updated.length === 0 ? ['All Stores'] : updated;
    });
  };

  // Categories / Collections filter logic
  const allCategoriesList = useMemo(() => {
    const raw = brandData.categoriesList || ['Footwear', 'Sportswear', 'Sneakers'];
    const withoutAll = raw.filter(c =>c !== 'All Categories' && c !== 'All');
    return ['All', ...withoutAll];
  }, [brandData.categoriesList]);

  const filteredCategoriesList = useMemo(() => {
    if (!categorySearch.trim()) return allCategoriesList;
    const q = categorySearch.toLowerCase();
    return allCategoriesList.filter(c =>c.toLowerCase().includes(q));
  }, [allCategoriesList, categorySearch]);

  const toggleCategory = (cat: string) => {
    if (cat === 'All') {
      setSelectedCategories(['All']);
      return;
    }
    setSelectedCategories((prev) => {
      const withoutAll = prev.filter(c =>c !== 'All');
      const updated = withoutAll.includes(cat)
        ? withoutAll.filter(c =>c !== cat)
        : [...withoutAll, cat];
      return updated.length === 0 ? ['All'] : updated;
    });
  };

  const [expandedTerms, setExpandedTerms] = useState<Record<string, boolean>>({});
  const [expandedFaqs, setExpandedFaqs] = useState<Record<number, boolean>>({ 0: true });
  
  // "Did the coupon work?"persistent votes state
  const [couponVotes, setCouponVotes] = useState<Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>>({});
  const [activeModalVoucher, setActiveModalVoucher] = useState<BrandVoucher | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState<number>(3);

  // Load votes from localStorage
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('dealstry_brand_coupon_votes');
      if (saved) {
        setCouponVotes(JSON.parse(saved));
      }
    } catch (_) {}
  }, []);

  const handleVote = (voucherId: string, voteType: 'yes' | 'no', defaultYes = 142, defaultNo = 4) => {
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
        localStorage.setItem('dealstry_brand_coupon_votes', JSON.stringify(updated));
      } catch (_) {}

      return updated;
    });
  };

  // Handle countdown for modal redirect
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeModalVoucher) {
      setRedirectCountdown(3);
      setCopiedCode(false);
      timer = setInterval(() => {
        setRedirectCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            const targetUrl = activeModalVoucher.outboundUrl || brandData.websiteUrl;
            if (typeof window !== 'undefined') {
              window.open(targetUrl, '_blank', 'noopener,noreferrer');
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [activeModalVoucher, brandData.websiteUrl]);

  // Section visibility flags
  const visibility = brandData.sectionVisibility || {
    identity: true,
    categories: true,
    retailers: true,
    affiliate: true,
    bankOffers: true,
    similarBrands: true,
    about: true,
    faqs: true,
    customHtml: true,
    sidebarAds: true
  };

  // Filter vouchers based on Active Tab, Selected Retailers, Selected Categories, and Search Query
  const filteredVouchers = useMemo(() => {
    return brandData.vouchers.filter((v) => {
      // 1. Tab filter
      if (activeTab === 'code' && v.offerType !== 'code') return false;
      if (activeTab === 'deal' && v.offerType !== 'deal') return false;
      if (activeTab === 'bank' && v.offerType !== 'bank') return false;

      // 2. Retailer / Store filter
      if (!selectedRetailers.includes('All Stores')) {
        const matchesRetailer = selectedRetailers.some(
          sr =>v.storeName?.toLowerCase().includes(sr.toLowerCase()) || v.storeSlug?.toLowerCase().includes(sr.toLowerCase())
        );
        if (!matchesRetailer) return false;
      }

      // 3. Category / Collection filter
      if (!selectedCategories.includes('All')) {
        const matchesCategory = selectedCategories.some(
          sc =>v.category?.toLowerCase().includes(sc.toLowerCase())
        );
        if (!matchesCategory) return false;
      }

      // 4. Keyword search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = v.title.toLowerCase().includes(q);
        const matchesCode = v.code?.toLowerCase().includes(q);
        const matchesStore = v.storeName?.toLowerCase().includes(q);
        const matchesDiscount = v.discountBadge.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCode && !matchesStore && !matchesDiscount) return false;
      }

      return true;
    });
  }, [brandData.vouchers, activeTab, selectedRetailers, selectedCategories, searchQuery]);

  // Filter counts
  const codeCount = brandData.vouchers.filter((v) =>v.offerType === 'code').length;
  const dealCount = brandData.vouchers.filter((v) =>v.offerType === 'deal').length;
  const bankCount = (brandData.bankOffers?.length || 0) + brandData.vouchers.filter((v) =>v.offerType === 'bank').length;
  const totalCount = brandData.vouchers.length;

  const handleShowCode = (voucher: BrandVoucher, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveModalVoucher(voucher);
    if (voucher.code) {
      navigator.clipboard.writeText(voucher.code);
      setCopiedCode(true);
    }
  };

  const toggleTerms = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setExpandedTerms((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFaq = (index: number) => {
    setExpandedFaqs((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const clearAllFilters = () => {
    setSelectedRetailers(['All Stores']);
    setSelectedCategories(['All']);
    setSearchQuery('');
  };

  const hasActiveFilters = !selectedRetailers.includes('All Stores') || !selectedCategories.includes('All') || searchQuery.trim().length >0;

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-dealstry-neutral-900 font-sans antialiased selection:bg-dealstry-primary selection:text-white">
      {/* Top Notification Bar & Global Header */}
      <NotificationBars initialStyleId="notif-5" />
      <Header />

      {/* ============================================================ */}
      {/* 1. BREADCRUMBS & REAL-TIME VERIFICATION TICKER */}
      {/* ============================================================ */}
      <section className="bg-white border-b border-dealstry-neutral-200 py-3">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs">
          <nav className="flex items-center gap-2 text-dealstry-neutral-500 font-medium">
            <Link href="/"className="hover:text-dealstry-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/brands"className="hover:text-dealstry-primary transition-colors">
              Brands
            </Link>
            <span>/</span>
            <span className="text-dealstry-neutral-900 font-bold">{brandData.brandName} Coupons &amp; Offers</span>
          </nav>

          <div className="flex items-center gap-2 bg-dealstry-success-50 text-dealstry-success-800 px-2.5 py-1 rounded-full border border-dealstry-success-200 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-dealstry-success-800" />
            <span>Verified Today &bull; 100% Hand-Tested Vouchers Active</span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. BRAND HERO BANNER (IDENTICAL TO STORE HERO TREATMENT) */}
      {/* ============================================================ */}
      {visibility.identity !== false && (
        <section className="bg-white border-b border-dealstry-neutral-200 pt-8 pb-7 shadow-sm">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              {/* Left: Logo & Identity Info */}
              <div className="flex items-start sm:items-center gap-5">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-deal-md border-2 border-dealstry-neutral-200 bg-white p-2.5 shadow-deal-sm flex-shrink-0 flex items-center justify-center">
                  <img
                    src={brandData.logo}
                    alt={brandData.brandName}
                    className="w-full h-full object-contain rounded-deal-sm"
                  />
                  <span className="absolute -top-2 -right-2 bg-dealstry-primary text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider shadow">
                    Verified
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 tracking-tight">
                      {brandData.brandName} Deals &amp; Promo Codes
                    </h1>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
                      <Sparkles className="w-3 h-3 text-purple-600" />Brand in Multi Store
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-dealstry-neutral-500 max-w-2xl leading-relaxed">
                    {brandData.tagline}
                  </p>

                  {/* Rating & Social Proof Badges */}
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                    <div className="flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      <span>{brandData.rating}</span>
                      <span className="text-amber-700/70 font-normal">({brandData.ratingVotes.toLocaleString()} ratings)</span>
                    </div>

                    <span className="text-dealstry-neutral-300">&bull;</span>

                    <span className="text-dealstry-neutral-600 font-medium">
                      <strong className="text-dealstry-neutral-900 font-bold">{brandData.totalOffersCount}</strong>Offers Available
                    </span>

                    <span className="text-dealstry-neutral-300">&bull;</span>

                    <span className="text-dealstry-success-800 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {brandData.verifiedTodayCount} Verified Today
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Cashback Highlight & Direct Outbound + Save Buttons */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-4 md:pt-0 border-t sm:border-t-0 border-dealstry-neutral-100">
                <div className="bg-gradient-to-r from-dealstry-primary-50 to-dealstry-secondary-50 border border-dealstry-primary/20 rounded-deal-md px-3.5 py-2 text-left sm:text-right">
                  <div className="text-[11px] font-black uppercase text-dealstry-primary flex items-center sm:justify-end gap-1">
                    <Zap className="w-3 h-3 fill-dealstry-primary" />
                    <span>Dealstry Cashback Active</span>
                  </div>
                  <div className="text-sm font-black text-dealstry-neutral-900">
                    Up to 4.5% Real Cashback via Dealstry
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>setIsSaved(!isSaved)}
                    className={`p-2.5 rounded-deal-sm border transition-all flex items-center justify-center cursor-pointer ${
                      isSaved
                        ? 'bg-red-50 border-red-200 text-red-500'
                        : 'bg-white border-dealstry-neutral-200 text-dealstry-neutral-600 hover:bg-dealstry-neutral-50'
                    }`}
                    title={isSaved ? 'Remove from favorites' : 'Save brand'}
                  >
                    <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-red-500' : ''}`} />
                  </button>

                  <a
                    href={brandData.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-deal-sm bg-dealstry-neutral-950 hover:bg-dealstry-primary text-white text-xs font-black flex items-center gap-1.5 shadow-deal-sm transition-all hover:scale-105"
                    title={`Shop directly at ${brandData.brandName}`}
                  >
                    <span>Visit Official Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Quick Highlight Metrics Pills Bar */}
            <div className="mt-6 pt-4 border-t border-dealstry-neutral-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-dealstry-neutral-50 rounded-deal-sm p-2.5 border border-dealstry-neutral-200">
                <span className="text-dealstry-neutral-500 text-[11px] block">Best Discount Today</span>
                <strong className="text-dealstry-neutral-900 font-extrabold text-sm text-dealstry-primary block truncate">
                  {brandData.bestDiscountText}
                </strong>
              </div>
              <div className="bg-dealstry-neutral-50 rounded-deal-sm p-2.5 border border-dealstry-neutral-200">
                <span className="text-dealstry-neutral-500 text-[11px] block">Partner Stockists</span>
                <strong className="text-dealstry-neutral-900 font-extrabold text-sm block truncate">
                  Sold at {brandData.retailers.length} Stores
                </strong>
              </div>
              <div className="bg-dealstry-neutral-50 rounded-deal-sm p-2.5 border border-dealstry-neutral-200">
                <span className="text-dealstry-neutral-500 text-[11px] block">Verified Offers</span>
                <strong className="text-dealstry-neutral-900 font-extrabold text-sm text-dealstry-success-800 block truncate">
                  {brandData.verifiedTodayCount} Verified Today
                </strong>
              </div>
              <div className="bg-dealstry-neutral-50 rounded-deal-sm p-2.5 border border-dealstry-neutral-200">
                <span className="text-dealstry-neutral-500 text-[11px] block">Average Savings</span>
                <strong className="text-dealstry-neutral-900 font-extrabold text-sm block truncate">
                  Avg. ₹450 Saved
                </strong>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* 3. TWO-COLUMN LAYOUT (SIDEBAR + MAIN FEED) */}
      {/* ============================================================ */}
      <main className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ============================================================ */}
          {/* LEFT SIDEBAR (4 columns) */}
          {/* ============================================================ */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            
            {/* Widget 1: "Where to Buy" / Stockist Stores Filter */}
            {visibility.retailers !== false && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm space-y-3">
                <div className="flex items-center justify-between border-b border-dealstry-neutral-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-dealstry-primary" />
                    <h3 className="text-sm font-black text-dealstry-neutral-900">Where to Buy (Stockists)</h3>
                  </div>
                  <span className="text-[10px] font-black uppercase text-dealstry-neutral-400 bg-dealstry-neutral-100 px-1.5 py-0.5 rounded">
                    {brandData.retailers.length} Stores
                  </span>
                </div>
                <p className="text-[11px] text-dealstry-neutral-500">
                  Filter offers by the merchant store selling genuine {brandData.brandName} products:
                </p>

                {/* Stockist Search */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-dealstry-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={retailerSearch}
                    onChange={(e) =>setRetailerSearch(e.target.value)}
                    placeholder="Search stockists..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-deal-sm bg-dealstry-neutral-50 border border-dealstry-neutral-200 focus:outline-none focus:border-dealstry-primary"
                  />
                </div>

                {/* Stockist Checklist */}
                <div className="max-h-56 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                  {filteredRetailersList.map((retName) => {
                    const isChecked = selectedRetailers.includes(retName);
                    const matchingRetailer = brandData.retailers.find(r =>r.name === retName);
                    return (
                      <label
                        key={retName}
                        className={`flex items-center justify-between p-2 rounded-deal-sm cursor-pointer text-xs transition-all ${
                          isChecked ? 'bg-orange-50/70 border border-orange-200 font-bold text-dealstry-primary' : 'hover:bg-dealstry-neutral-50 text-dealstry-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleRetailer(retName)}
                            className="rounded border-dealstry-neutral-300 text-dealstry-primary focus:ring-dealstry-primary"
                          />
                          {matchingRetailer?.logo && (
                            <img src={matchingRetailer.logo} alt={retName} className="w-4 h-4 object-contain rounded" />
                          )}
                          <span>{retName}</span>
                          {matchingRetailer?.isOfficialD2C && (
                            <span className="text-[9px] px-1.5 py-0.2 bg-blue-100 text-blue-700 font-bold rounded">D2C Official</span>
                          )}
                        </div>
                        {matchingRetailer && (
                          <span className="text-[10px] text-dealstry-neutral-400 font-semibold">
                            {matchingRetailer.dealCount} deals
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Widget 2: Bank & Payment Discounts (Matching Store Page Design & Treatment 1-to-1) */}
            {visibility.bankOffers !== false && brandData.bankOffers && brandData.bankOffers.length >0 && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm space-y-3">
                <div className="flex items-center justify-between border-b border-dealstry-neutral-100 pb-3">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-dealstry-secondary" />
                    <h3 className="text-sm font-black text-dealstry-neutral-900">
                      Bank &amp; Payment Discounts
                    </h3>
                  </div>
                  <span className="text-[10px] font-black uppercase text-dealstry-neutral-400 bg-dealstry-neutral-100 px-1.5 py-0.5 rounded">
                    {brandData.bankOffers.length} Cards
                  </span>
                </div>

                <div className="space-y-2.5">
                  {brandData.bankOffers.map((b, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-deal-sm border border-dealstry-neutral-200 hover:border-dealstry-secondary/40 transition-all bg-dealstry-neutral-50/50"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-black text-dealstry-neutral-900">{b.labels?.bank || b.bank}</span>
                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded border ${b.badgeColor || 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                          {b.labels?.discount || b.discount}
                        </span>
                      </div>
                      <p className="text-xs text-dealstry-neutral-600 leading-snug">{b.labels?.title || b.title}</p>
                      <div className="mt-2 pt-2 border-t border-dealstry-neutral-100 flex items-center justify-between text-[11px] text-dealstry-neutral-500">
                        <span>{b.labels?.minSpend || 'Min Spend'}: <strong>{b.minSpend}</strong></span>
                        {b.code && (
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(b.code || '');
                              alert(`Copied ${b.code} to clipboard!`);
                            }}
                            className="font-mono font-bold text-dealstry-primary hover:underline cursor-pointer"
                          >
                            {b.labels?.code || 'Code'}: {b.code}
                          </button>
                        )}
                      </div>

                      {/* Expandable Terms & Conditions */}
                      <div className="mt-2 pt-2 border-t border-dealstry-neutral-100 flex items-center justify-between text-[10px] text-dealstry-neutral-400">
                        <button
                          type="button"
                          onClick={() =>setExpandedBankTerms(prev => ({ ...prev, [i]: !prev[i] }))}
                          className="flex items-center gap-1 font-semibold text-dealstry-neutral-600 hover:text-dealstry-primary cursor-pointer transition-colors"
                        >
                          <span style={{ fontSize: '13px', lineHeight: 1, fontWeight: 'bold' }}>
                            {expandedBankTerms[i] ? '−' : '+'}
                          </span>
                          <span>Terms &amp; Conditions</span>
                        </button>
                        <span>Verified Bank Partner</span>
                      </div>

                      {expandedBankTerms[i] && (
                        <div className="mt-2 p-2.5 rounded bg-white border border-dealstry-neutral-200 text-[11px] text-dealstry-neutral-600 space-y-1">
                          <p>{b.terms || `Valid on ${b.bank} ${b.cardType} transactions. Minimum spend ${b.minSpend}.`}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Widget 3: Product Collections / Categories Filter */}
            {visibility.categories !== false && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm space-y-3">
                <div className="flex items-center justify-between border-b border-dealstry-neutral-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-600" />
                    <h3 className="text-sm font-black text-dealstry-neutral-900">Product Collections</h3>
                  </div>
                  <span className="text-[10px] font-black uppercase text-dealstry-neutral-400 bg-dealstry-neutral-100 px-1.5 py-0.5 rounded">
                    {allCategoriesList.length - 1} Categories
                  </span>
                </div>

                {/* Category Search */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-dealstry-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={categorySearch}
                    onChange={(e) =>setCategorySearch(e.target.value)}
                    placeholder="Search collections..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-deal-sm bg-dealstry-neutral-50 border border-dealstry-neutral-200 focus:outline-none focus:border-dealstry-primary"
                  />
                </div>

                {/* Category Checklist */}
                <div className="max-h-56 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                  {filteredCategoriesList.map((cat) => {
                    const isChecked = selectedCategories.includes(cat);
                    return (
                      <label
                        key={cat}
                        className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-deal-sm text-xs font-semibold cursor-pointer transition-colors select-none ${
                          isChecked
                            ? 'bg-blue-50/70 text-blue-900 font-bold'
                            : 'hover:bg-dealstry-neutral-50 text-dealstry-neutral-700'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                            isChecked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'border-dealstry-neutral-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() =>toggleCategory(cat)}
                          className="sr-only"
                        />
                        <span className="flex-1 truncate">{cat}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Widget 4: Competing & Similar Alternative Brands */}
            {visibility.similarBrands !== false && brandData.similarBrands && brandData.similarBrands.length >0 && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm space-y-3">
                <h3 className="text-sm font-black text-dealstry-neutral-900 border-b border-dealstry-neutral-100 pb-2 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-dealstry-neutral-600" />
                  <span>Similar Brands You May Like</span>
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {brandData.similarBrands.map((sb, i) => (
                    <Link
                      key={i}
                      href={`/brands/${sb.slug}`}
                      className="p-2.5 rounded-deal-sm border border-dealstry-neutral-200 hover:border-dealstry-primary/40 hover:shadow-sm transition-all flex flex-col items-center text-center bg-white"
                    >
                      <img
                        src={sb.logo}
                        alt={sb.name}
                        className="w-10 h-10 object-contain rounded-deal-sm border border-dealstry-neutral-100 mb-1.5"
                      />
                      <strong className="text-xs font-bold text-dealstry-neutral-900 line-clamp-1">{sb.name}</strong>
                      <span className="text-[10px] font-bold text-dealstry-primary line-clamp-1">{sb.discountHighlight || 'Top Deals'}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Widget 5: Left Sidebar Custom HTML Widget */}
            {visibility.customHtml !== false && brandData.customHtml && brandData.customHtmlPlacement === 'sidebar' && (
              <div
                className="rounded-deal-md overflow-hidden"
                dangerouslySetInnerHTML={{ __html: brandData.customHtml }}
              />
            )}

            {/* Widget 6: Left Sidebar Promotional Ads & Banners */}
            {visibility.sidebarAds !== false && brandData.sidebarAd?.enabled !== false && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 overflow-hidden shadow-deal-sm">
                {brandData.sidebarAd?.format === 'html' && brandData.sidebarAd.htmlCode ? (
                  <div className="p-3"dangerouslySetInnerHTML={{ __html: brandData.sidebarAd.htmlCode }} />
                ) : (
                  <a
                    href={brandData.sidebarAd?.clickUrl || brandData.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="relative aspect-16/9 bg-gradient-to-br from-orange-500 to-amber-500 p-5 text-white overflow-hidden">
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-white text-[9px] font-black uppercase tracking-wider">
                        {brandData.sidebarAd?.badge || 'EXCLUSIVE PROMO'}
                      </span>
                      <h4 className="font-black text-sm text-white mt-4 mb-1">
                        {brandData.sidebarAd?.title || `Exclusive ${brandData.brandName} Pass`}
                      </h4>
                      <p className="text-[11px] text-orange-100">
                        Unlock extra savings across official D2C and verified stockist partners.
                      </p>
                    </div>
                  </a>
                )}
              </div>
            )}

          </aside>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: MAIN OFFERS STREAM (8 columns) */}
          {/* ============================================================ */}
          <section className="lg:col-span-8 space-y-6">

            {/* Custom HTML Placement: Above Deals */}
            {visibility.customHtml !== false && brandData.customHtml && brandData.customHtmlPlacement === 'above-deals' && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm overflow-hidden"dangerouslySetInnerHTML={{ __html: brandData.customHtml }} />
            )}

            {/* 1. Filter Tabs Bar, Search Box & Active Filter Chips (Exact Store Treatment) */}
            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  <button
                    onClick={() =>setActiveTab('all')}
                    className={`px-3.5 py-2 rounded-deal-sm text-xs font-black whitespace-nowrap transition-colors ${
                      activeTab === 'all'
                        ? 'bg-dealstry-neutral-900 text-white'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-600 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    All Offers ({totalCount})
                  </button>

                  <button
                    onClick={() =>setActiveTab('code')}
                    className={`px-3.5 py-2 rounded-deal-sm text-xs font-black whitespace-nowrap flex items-center gap-1 transition-colors ${
                      activeTab === 'code'
                        ? 'bg-dealstry-primary text-white'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-600 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupons ({codeCount})</span>
                  </button>

                  <button
                    onClick={() =>setActiveTab('deal')}
                    className={`px-3.5 py-2 rounded-deal-sm text-xs font-black whitespace-nowrap flex items-center gap-1 transition-colors ${
                      activeTab === 'deal'
                        ? 'bg-dealstry-primary text-white'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-600 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    <Percent className="w-3.5 h-3.5" />
                    <span>Offers ({dealCount})</span>
                  </button>

                  <button
                    onClick={() =>setActiveTab('bank')}
                    className={`px-3.5 py-2 rounded-deal-sm text-xs font-black whitespace-nowrap flex items-center gap-1 transition-colors ${
                      activeTab === 'bank'
                        ? 'bg-dealstry-secondary text-white'
                        : 'bg-dealstry-neutral-100 text-dealstry-neutral-600 hover:bg-dealstry-neutral-200'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Bank Offers ({bankCount})</span>
                  </button>
                </div>

                {/* Search in Brand */}
                <div className="relative min-w-[200px]">
                  <Search className="w-3.5 h-3.5 text-dealstry-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={`Search in ${brandData.brandName}...`}
                    value={searchQuery}
                    onChange={(e) =>setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-deal-sm bg-dealstry-neutral-50 border border-dealstry-neutral-200 focus:outline-none focus:border-dealstry-primary"
                  />
                  {searchQuery && (
                    <button
                      onClick={() =>setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-dealstry-neutral-400 hover:text-dealstry-neutral-700"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              {/* Active Filter Chips (Categories & Stores) */}
              {(selectedCategories.filter((c) =>c !== 'All').length >0 || selectedRetailers.filter((r) =>r !== 'All Stores').length >0 || searchQuery.trim()) && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-dealstry-neutral-100 animate-in fade-in duration-150">
                  <span className="text-xs font-bold text-dealstry-neutral-500">Filters:</span>
                  {selectedCategories.filter((c) =>c !== 'All').map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>toggleCategory(cat)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-deal-sm bg-white border border-dealstry-neutral-300 text-xs font-bold text-dealstry-neutral-800 hover:border-dealstry-primary hover:text-dealstry-primary shadow-xs transition-colors group cursor-pointer"
                    >
                      <span>Category: {cat}</span>
                      <X className="w-3 h-3 text-dealstry-neutral-400 group-hover:text-dealstry-primary" />
                    </button>
                  ))}
                  {selectedRetailers.filter((r) =>r !== 'All Stores').map((ret) => (
                    <button
                      key={ret}
                      type="button"
                      onClick={() =>toggleRetailer(ret)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-deal-sm bg-orange-50 border border-orange-300 text-xs font-bold text-dealstry-primary hover:border-dealstry-primary shadow-xs transition-colors group cursor-pointer"
                    >
                      <span>Store: {ret}</span>
                      <X className="w-3 h-3 text-dealstry-primary" />
                    </button>
                  ))}
                  {searchQuery.trim() && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-deal-sm bg-dealstry-neutral-100 text-dealstry-neutral-800 text-xs font-bold">
                      Search: &ldquo;{searchQuery}&rdquo;
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-black text-rose-600 hover:text-rose-700 hover:underline transition-colors cursor-pointer"
                  >
                    <span>Clear All</span>
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Sort By Tags Row */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-dealstry-neutral-100 text-xs">
                <span className="text-[11px] font-bold text-dealstry-neutral-500 mr-1">Sort By Tags:</span>
                {['All', ...allCategoriesList.filter(c =>c !== 'All').slice(0, 5), 'Bank/Wallet Offers'].map((tag) => {
                  const isActive =
                    (tag === 'All' && selectedCategories.length === 1 && selectedCategories[0] === 'All' && activeTab !== 'bank') ||
                    (tag === 'Bank/Wallet Offers' && activeTab === 'bank') ||
                    (selectedCategories.includes(tag));
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        if (tag === 'All') {
                          setSelectedCategories(['All']);
                          if (activeTab === 'bank') setActiveTab('all');
                        } else if (tag === 'Bank/Wallet Offers') {
                          setActiveTab('bank');
                        } else {
                          toggleCategory(tag);
                        }
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-dealstry-neutral-100 text-dealstry-neutral-700 hover:bg-dealstry-neutral-200'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Spotlight Deals for Brands (if any targeting all_brands or this brand) */}
            {activeSpotlights.length >0 && (
              <div className="space-y-4">
                {activeSpotlights.map((spotlight) => {
                  const styling = spotlight.styling || {};
                  const borderColor = styling.borderColor || '#f59e0b';
                  const bgFrom = styling.bgGradientFrom || 'rgba(245, 158, 11, 0.10)';
                  const bgTo = styling.bgGradientTo || '#ffffff';
                  const ribbonBg = styling.ribbonBg || 'linear-gradient(to left, #f59e0b, #d97706)';
                  const ribbonText = styling.ribbonText || '#ffffff';
                  const ribbonTitle = styling.ribbonTitle || 'DEALSTRY EXCLUSIVE • BRAND SPOTLIGHT';
                  const badgeBg = styling.discountBadgeBg || '#f59e0b';
                  const badgeText = styling.discountBadgeText || '#000000';
                  const btnBg = styling.btnBg || '#090d16';
                  const btnText = styling.btnText || '#ffffff';

                  const spVote = couponVotes[spotlight.id];
                  const spYes = spVote ? spVote.yesCount : (spotlight.yesVotes || 143);
                  const spNo = spVote ? spVote.noCount : (spotlight.noVotes || 4);
                  const spTotal = spYes + spNo;
                  const spPercent = spTotal >0 ? Math.round((spYes / spTotal) * 100) : 98;

                  return (
                    <div
                      key={spotlight.id}
                      className="relative rounded-deal-md border-2 p-5 shadow-deal-md overflow-hidden transition-all"
                      style={{
                        borderColor: borderColor,
                        background: `linear-gradient(to right, ${bgFrom}, ${bgTo})`
                      }}
                    >
                      {/* Top Ribbon Badge */}
                      <div
                        className="absolute top-0 right-0 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-bl-deal-md flex items-center gap-1 shadow"
                        style={{
                          background: ribbonBg,
                          color: ribbonText
                        }}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{ribbonTitle}</span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mt-2">
                        {/* Offer Details */}
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider"
                              style={{
                                background: badgeBg,
                                color: badgeText
                              }}
                            >
                              {spotlight.discountBadge}
                            </span>

                            <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              {spotlight.verifiedTime}
                            </span>
                          </div>

                          <h3 className="text-base font-black text-dealstry-neutral-900 leading-snug">
                            {spotlight.title}
                          </h3>

                          <p className="text-xs text-dealstry-neutral-600">
                            Valid on genuine {brandData.brandName} catalog across authorized partner stores.
                          </p>
                        </div>

                        {/* CTA Button */}
                        <div className="sm:text-right flex-shrink-0">
                          {spotlight.offerType === 'code' ? (
                            <button
                              onClick={() =>handleShowCode({
                                id: spotlight.id,
                                title: spotlight.title,
                                code: spotlight.code || 'BRANDVIP',
                                discountBadge: spotlight.discountBadge,
                                offerType: 'code',
                                category: spotlight.category || 'Footwear & Sportswear',
                                storeName: `${brandData.brandName} Official`,
                                storeSlug: `${brandData.brandSlug}-official`,
                                storeLogo: brandData.logo,
                                verifiedTime: spotlight.verifiedTime,
                                usedCount: spotlight.usedCount,
                                expiryDate: spotlight.expiryDate,
                                outboundUrl: spotlight.outboundUrl || brandData.websiteUrl,
                                terms: spotlight.terms
                              })}
                              className="w-full sm:w-auto px-6 py-2.5 rounded-deal-sm font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-105"
                              style={{
                                background: btnBg,
                                color: btnText
                              }}
                            >
                              <Tag className="w-3.5 h-3.5" />
                              <span>SHOW COUPON CODE</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <a
                              href={spotlight.outboundUrl || brandData.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto px-6 py-2.5 rounded-deal-sm font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-105"
                              style={{
                                background: btnBg,
                                color: btnText
                              }}
                            >
                              <span>ACTIVATE DEAL</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <span className="text-[10px] text-dealstry-neutral-400 block mt-1">
                            Used {spotlight.usedCount?.toLocaleString()} times
                          </span>
                        </div>
                      </div>

                      {/* Voter & Terms */}
                      <div className="mt-4 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs sm:text-sm font-bold text-slate-800">
                            {spotlight.code ? 'Did the coupon work?' : 'Did the deal work?'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>handleVote(spotlight.id, 'yes', spotlight.yesVotes || 143, spotlight.noVotes || 4)}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                spVote?.vote === 'yes'
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm ring-1 ring-emerald-300'
                                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                              }`}
                            >
                              <ThumbsUp className={`w-3.5 h-3.5 ${spVote?.vote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'}`} />
                              <span>Yes</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>handleVote(spotlight.id, 'no', spotlight.yesVotes || 143, spotlight.noVotes || 4)}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                spVote?.vote === 'no'
                                  ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-sm ring-1 ring-rose-300'
                                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                              }`}
                            >
                              <ThumbsDown className={`w-3.5 h-3.5 ${spVote?.vote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'}`} />
                              <span>No</span>
                            </button>
                          </div>
                        </div>
                        <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{spYes} people liked this ({spPercent}% success rate)</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 3. Vouchers & Deals Feed Stream (Matching Store Treatment Exactly) */}
            <div className="space-y-4">
              {filteredVouchers.length === 0 ? (
                <div className="p-12 text-center bg-white rounded-deal-md border border-dealstry-neutral-200">
                  <Search className="w-10 h-10 text-dealstry-neutral-300 mx-auto mb-3" />
                  <h4 className="text-sm font-bold text-dealstry-neutral-900 mb-1">
                    No offers matched your search criteria
                  </h4>
                  <p className="text-xs text-dealstry-neutral-500 mb-4">
                    Try switching filters or clearing your search term.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="px-4 py-2 bg-dealstry-neutral-900 text-white rounded-deal-sm text-xs font-bold"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                filteredVouchers.map((v) => {
                  const isCode = v.offerType === 'code' || !!v.code;
                  const cardVote = couponVotes[v.id];
                  const cardYes = cardVote ? cardVote.yesCount : (v.yesVotes || 142);
                  const cardNo = cardVote ? cardVote.noCount : (v.noVotes || 4);
                  const cardTotal = cardYes + cardNo;
                  const cardPercent = cardTotal >0 ? Math.round((cardYes / cardTotal) * 100) : 97;

                  return (
                    <div
                      key={v.id}
                      className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm hover:shadow-deal-md hover:border-dealstry-primary/30 transition-all flex flex-col justify-between"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        
                        {/* Offer Details */}
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider ${
                                v.offerType === 'bank'
                                  ? 'bg-blue-100 text-blue-800'
                                  : isCode
                                  ? 'bg-dealstry-primary-50 text-dealstry-primary border border-dealstry-primary/20'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {v.discountBadge}
                            </span>

                            <span className="text-[11px] font-bold text-dealstry-success-800 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-dealstry-success-800" />
                              {v.verifiedTime}
                            </span>

                            {/* Store Stockist attribution badge */}
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-dealstry-neutral-100 text-dealstry-neutral-800 font-bold text-[10px] border border-dealstry-neutral-200">
                              {v.storeLogo && (
                                <img src={v.storeLogo} alt={v.storeName} className="w-3.5 h-3.5 object-contain rounded" />
                              )}
                              <span>Sold by {v.storeName}</span>
                            </span>

                            <span className="text-[11px] text-dealstry-neutral-400">
                              &bull; Used {v.usedCount.toLocaleString()} times
                            </span>
                          </div>

                          <h3 className="text-base font-black text-dealstry-neutral-900 leading-snug">
                            {v.title}
                          </h3>

                          {v.minOrder ? (
                            <p className="text-xs text-dealstry-neutral-500">
                              Minimum Cart Value: <strong>₹{v.minOrder.toLocaleString()}</strong> &bull; Collection: {v.category}
                            </p>
                          ) : (
                            <p className="text-xs text-dealstry-neutral-500">
                              Valid on genuine {brandData.brandName} &bull; Collection: {v.category}
                            </p>
                          )}
                        </div>

                        {/* CTA Action Button */}
                        <div className="sm:text-right flex-shrink-0 flex flex-col items-stretch sm:items-end gap-1.5">
                          {isCode ? (
                            <button
                              onClick={() =>handleShowCode(v)}
                              className="w-full sm:w-auto px-5 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-105 cursor-pointer"
                            >
                              <Tag className="w-3.5 h-3.5" />
                              <span>Show Coupon Code</span>
                            </button>
                          ) : (
                            <a
                              href={v.outboundUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto px-5 py-2.5 rounded-deal-sm bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-105"
                            >
                              <span>Activate Deal</span>
                              <ExternalLink className="w-3.5 h-3.5 text-dealstry-cta" />
                            </a>
                          )}

                          {/* Action Icons: Bookmark, Heart, Share */}
                          <CardActionIcons
                            id={v.id}
                            type="coupon"
                            onShare={() =>setShareVoucher(v)}
                            className="w-full justify-center sm:justify-end"
                          />

                          <span className="text-[10px] text-dealstry-neutral-400 block mt-0.5">
                            Expires: {v.expiryDate}
                          </span>
                        </div>

                      </div>

                      {/* Expandable Terms Accordion */}
                      <div className="mt-3 pt-3 border-t border-dealstry-neutral-100 flex items-center justify-between text-[11px] text-dealstry-neutral-500">
                        <button
                          onClick={() =>toggleTerms(v.id)}
                          className="flex items-center gap-1 font-bold text-dealstry-neutral-700 hover:text-dealstry-primary transition-colors cursor-pointer"
                        >
                          <span>Terms &amp; Details</span>
                          {expandedTerms[v.id] ? (
                            <ChevronUp className="w-3 h-3" />
                          ) : (
                            <ChevronDown className="w-3 h-3" />
                          )}
                        </button>
                        <span className="text-[11px] text-dealstry-neutral-400">100% Guaranteed Working</span>
                      </div>

                      {expandedTerms[v.id] && v.terms && (
                        <div className="mt-2 p-3 bg-dealstry-neutral-50 rounded-deal-sm border border-dealstry-neutral-200 text-xs text-dealstry-neutral-600 space-y-1">
                          <p className="font-bold text-dealstry-neutral-900 text-[11px] uppercase tracking-wide">
                            Coupon Rules &amp; Restrictions:
                          </p>
                          <ul className="list-disc list-inside space-y-0.5">
                            {v.terms.map((t, idx) => (
                              <li key={idx}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* "Did the coupon work?"Widget */}
                      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs sm:text-sm font-bold text-slate-800">
                            {v.code ? 'Did the coupon work?' : 'Did the deal work?'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>handleVote(v.id, 'yes', v.yesVotes || 142, v.noVotes || 4)}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                cardVote?.vote === 'yes'
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm ring-1 ring-emerald-300'
                                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                              }`}
                            >
                              <ThumbsUp className={`w-3.5 h-3.5 ${cardVote?.vote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'}`} />
                              <span>Yes</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>handleVote(v.id, 'no', v.yesVotes || 142, v.noVotes || 4)}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                cardVote?.vote === 'no'
                                  ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-sm ring-1 ring-rose-300'
                                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                              }`}
                            >
                              <ThumbsDown className={`w-3.5 h-3.5 ${cardVote?.vote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'}`} />
                              <span>No</span>
                            </button>
                          </div>
                        </div>

                        <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{cardYes} people liked this ({cardPercent}% success rate)</span>
                          {cardVote?.vote && <span className="text-dealstry-primary font-black">&bull; Vote saved!</span>}
                        </div>
                      </div>

                    </div>
                  );
                })
              )}
            </div>

            {/* Custom HTML Placement: Below Deals */}
            {visibility.customHtml !== false && brandData.customHtml && brandData.customHtmlPlacement === 'below-deals' && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm overflow-hidden"dangerouslySetInnerHTML={{ __html: brandData.customHtml }} />
            )}

            {/* About Brand, Sizing Guide & Authenticity Verification */}
            {visibility.about !== false && brandData.about && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-4">
                <div>
                  <h3 className="text-lg font-black text-dealstry-neutral-900 mb-2">
                    {brandData.about.headline}
                  </h3>
                  <p className="text-xs text-dealstry-neutral-600 leading-relaxed">
                    {brandData.about.summary}
                  </p>
                </div>

                {brandData.about.sizingAndFitTips && brandData.about.sizingAndFitTips.length >0 && (
                  <div className="p-4 rounded-deal-sm bg-orange-50/50 border border-orange-200">
                    <h4 className="font-bold text-dealstry-neutral-900 text-xs mb-2 flex items-center gap-1.5 text-dealstry-primary">
                      <Tag className="w-4 h-4 text-dealstry-primary" />Sizing &amp; Fit Recommendations
                    </h4>
                    <ul className="space-y-1 text-xs text-dealstry-neutral-700">
                      {brandData.about.sizingAndFitTips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-dealstry-primary font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {brandData.about.howToSpotAuthentic && brandData.about.howToSpotAuthentic.length >0 && (
                  <div className="p-4 rounded-deal-sm bg-emerald-50/50 border border-emerald-200">
                    <h4 className="font-bold text-dealstry-neutral-900 text-xs mb-2 flex items-center gap-1.5 text-emerald-700">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />How to Verify 100% Genuine Products
                    </h4>
                    <ul className="space-y-1 text-xs text-dealstry-neutral-700">
                      {brandData.about.howToSpotAuthentic.map((tip, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Brand FAQs Accordion */}
            {visibility.faqs !== false && brandData.faqs && brandData.faqs.length >0 && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-3">
                <div className="flex items-center gap-2 border-b border-dealstry-neutral-100 pb-3">
                  <HelpCircle className="w-4 h-4 text-dealstry-primary" />
                  <h3 className="text-base font-black text-dealstry-neutral-900">
                    Frequently Asked Questions about {brandData.brandName} Deals
                  </h3>
                </div>

                <div className="divide-y divide-dealstry-neutral-100">
                  {brandData.faqs.map((faq, idx) => (
                    <div key={idx} className="py-3">
                      <button
                        onClick={() =>toggleFaq(idx)}
                        className="w-full flex items-center justify-between text-left text-xs font-bold text-dealstry-neutral-900 hover:text-dealstry-primary transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        {expandedFaqs[idx] ? (
                          <ChevronUp className="w-4 h-4 text-dealstry-neutral-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-dealstry-neutral-400" />
                        )}
                      </button>
                      {expandedFaqs[idx] && (
                        <p className="mt-2 text-xs text-dealstry-neutral-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </section>

        </div>
      </main>

      {/* Show Coupon Code Modal with Auto-Redirect */}
      {activeModalVoucher && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() =>setActiveModalVoucher(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-orange-100 text-dealstry-primary mx-auto flex items-center justify-center mb-3">
                <Sparkles className="w-8 h-8 text-dealstry-primary" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />Code Verified &amp; Ready
              </div>

              <h3 className="text-lg font-black text-slate-900 leading-snug mb-1">
                {activeModalVoucher.title}
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Sold by <strong className="text-slate-800">{activeModalVoucher.storeName}</strong>
              </p>

              {/* Coupon Code Copy Box */}
              {activeModalVoucher.code && (
                <div className="bg-slate-50 border-2 border-dashed border-orange-300 rounded-2xl p-4 mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono font-black text-xl text-dealstry-primary tracking-wider">
                    {activeModalVoucher.code}
                  </span>
                  <button
                    onClick={() => {
                      if (activeModalVoucher.code) {
                        navigator.clipboard.writeText(activeModalVoucher.code);
                        setCopiedCode(true);
                      }
                    }}
                    className="px-4 py-2 bg-dealstry-primary text-white rounded-xl text-xs font-bold hover:bg-dealstry-primary-600 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedCode ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              )}

              {/* Auto Redirect Banner */}
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 text-xs text-orange-800 mb-5 flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-dealstry-primary animate-spin" />
                <span>Redirecting to <strong>{activeModalVoucher.storeName}</strong>in <strong>{redirectCountdown}</strong>seconds...</span>
              </div>

              <a
                href={activeModalVoucher.outboundUrl || brandData.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>setActiveModalVoucher(null)}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-black text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to {activeModalVoucher.storeName} Now</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      <ShareModal
        isOpen={!!shareVoucher}
        onClose={() =>setShareVoucher(null)}
        title={shareVoucher?.title || ''}
        shareUrl={shareVoucher ? (typeof window !== 'undefined' ? `${window.location.origin}/coupons/${shareVoucher.id}` : `/coupons/${shareVoucher.id}`) : ''}
        storeName={shareVoucher?.storeName || brandData.brandName}
        couponCode={shareVoucher?.code}
      />

      <Footer />
    </div>
  );
}
