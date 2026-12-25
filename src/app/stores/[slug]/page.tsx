'use client';

import React, { useState, useMemo, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { STORES } from '@/data/mock-data';
import { getStoreLandingData, StoreVoucher, DEFAULT_SPOTLIGHTS, SpotlightDeal } from '@/data/store-landing-data';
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
  Send,
  Flame,
  Zap,
  CheckCircle2,
  TrendingUp,
  ThumbsUp,
  ThumbsDown,
  X,
  Award
} from 'lucide-react';

interface StoreLandingPageProps {
  params: Promise<{ slug: string }>;
}

export default function StoreLandingPage({ params }: StoreLandingPageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug.toLowerCase();

  const [customStore, setCustomStore] = useState<any>(null);
  const [shareVoucher, setShareVoucher] = useState<StoreVoucher | null>(null);

  // Load custom store from localStorage if created from Admin Dashboard or in live preview
  React.useEffect(() => {
    try {
      const isPreviewQuery = typeof window !== 'undefined' && window.location.search.includes('preview=true');
      const previewData = localStorage.getItem('dealstry_preview_store');
      if (previewData && (slug === 'preview' || isPreviewQuery)) {
        const parsed = JSON.parse(previewData);
        setCustomStore(parsed);
        return;
      }

      const saved = localStorage.getItem('dealstry_custom_stores');
      if (saved) {
        const list = JSON.parse(saved);
        const found = list.find((s: any) =>s.slug?.toLowerCase() === slug);
        if (found) setCustomStore(found);
      }
    } catch (_) {}
  }, [slug]);

  const baseStore = STORES.find((s) =>s.slug.toLowerCase() === slug);
  const storeData = useMemo(() =>getStoreLandingData(slug, customStore), [slug, customStore]);

  // UI state
  const [activeTab, setActiveTab] = useState<'all' | 'code' | 'deal' | 'bank'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['All']);
  const [categorySearch, setCategorySearch] = useState<string>('');
  const toggleCategory = (cat: string) => {
    if (cat === 'All') {
      setSelectedCategories(['All']);
      return;
    }
    setSelectedCategories((prev) => {
      const withoutAll = prev.filter((c) =>c !== 'All');
      const updated = withoutAll.includes(cat)
        ? withoutAll.filter((c) =>c !== cat)
        : [...withoutAll, cat];
      return updated.length === 0 ? ['All'] : updated;
    });
  };

  // Brand & Department Assignment State
  const [selectedBrands, setSelectedBrands] = useState<string[]>(['All Brands']);
  const [brandSearch, setBrandSearch] = useState<string>('');

  const rawBrandsList: string[] = useMemo(() => {
    if (customStore?.brandsList && customStore.brandsList.length >0) return customStore.brandsList;
    if (storeData.brandsList && storeData.brandsList.length >0) return storeData.brandsList;
    return ['All Brands'];
  }, [customStore?.brandsList, storeData.brandsList]);

  const isOfficialBrandStore = useMemo(() => {
    if (storeData.storeType === 'official-brand' || customStore?.storeType === 'official-brand') return true;
    if (storeData.storeType === 'multi-brand' || customStore?.storeType === 'multi-brand') return false;
    return slug.includes('official') || rawBrandsList.filter((b) =>b !== 'All Brands' && b !== 'All').length === 0;
  }, [storeData.storeType, customStore?.storeType, slug, rawBrandsList]);

  const showBrandsFilterWidget =
    storeData.sectionVisibility?.brands !== false &&
    !isOfficialBrandStore &&
    rawBrandsList.filter((b) =>b !== 'All Brands' && b !== 'All').length >0;

  const fullBrandList = useMemo(() => {
    const listWithoutAll = rawBrandsList.filter((b) =>b !== 'All Brands' && b !== 'All');
    return ['All Brands', ...listWithoutAll];
  }, [rawBrandsList]);

  const filteredBrandList = useMemo(() => {
    if (!brandSearch.trim()) return fullBrandList;
    const q = brandSearch.toLowerCase();
    return fullBrandList.filter((b) =>b.toLowerCase().includes(q));
  }, [fullBrandList, brandSearch]);

  const toggleBrand = (brand: string) => {
    if (brand === 'All Brands' || brand === 'All') {
      setSelectedBrands(['All Brands']);
      return;
    }
    setSelectedBrands((prev) => {
      const withoutAll = prev.filter((b) =>b !== 'All Brands' && b !== 'All');
      const updated = withoutAll.includes(brand)
        ? withoutAll.filter((b) =>b !== brand)
        : [...withoutAll, brand];
      return updated.length === 0 ? ['All Brands'] : updated;
    });
  };
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedTerms, setExpandedTerms] = useState<Record<string, boolean>>({});
  const [expandedBankTerms, setExpandedBankTerms] = useState<Record<number, boolean>>({});
  const toggleBankTerms = (idx: number) => {
    setExpandedBankTerms((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };
  const [expandedFaqs, setExpandedFaqs] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const [showExpired, setShowExpired] = useState<boolean>(false);

  // Modal state for "Show Coupon Code"
  const [activeModalVoucher, setActiveModalVoucher] = useState<StoreVoucher | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [isStoreSaved, setIsStoreSaved] = useState<boolean>(false);

  // Countdown & auto-redirect state
  const [countdown, setCountdown] = useState<number | null>(null);
  const [redirected, setRedirected] = useState<boolean>(false);

  // "Did the coupon work?"persistent votes state: { [voucherId]: { vote: 'yes'|'no', yesCount: number, noCount: number } }
  const [couponVotes, setCouponVotes] = useState<Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>>({});

  // Active Spotlights loaded dynamically from Admin Panel / LocalStorage
  const [activeSpotlights, setActiveSpotlights] = useState<SpotlightDeal[]>([]);

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('dealstry_spotlights');
      const all: SpotlightDeal[] = stored ? JSON.parse(stored) : DEFAULT_SPOTLIGHTS;
      const matching = all.filter((s) => {
        if (s.status !== 'active') return false;
        if (s.target === 'all_stores' || s.target === 'sitewide') return true;
        if (s.target === 'selected_stores' && s.targetStores?.some((ts) =>ts.toLowerCase().trim() === slug.toLowerCase().trim())) return true;
        return false;
      }).sort((a, b) => (b.priority || 10) - (a.priority || 10));

      if (matching.length >0) {
        setActiveSpotlights(matching);
      } else if (!stored && storeData.exclusiveSpotlight) {
        setActiveSpotlights([{
          id: storeData.exclusiveSpotlight.id,
          name: storeData.exclusiveSpotlight.title,
          title: storeData.exclusiveSpotlight.title,
          code: storeData.exclusiveSpotlight.code,
          discountBadge: storeData.exclusiveSpotlight.discountBadge,
          offerType: (storeData.exclusiveSpotlight.offerType as any) || 'code',
          category: storeData.exclusiveSpotlight.category,
          verifiedTime: storeData.exclusiveSpotlight.verifiedTime,
          usedCount: storeData.exclusiveSpotlight.usedCount,
          expiryDate: storeData.exclusiveSpotlight.expiryDate,
          minOrder: storeData.exclusiveSpotlight.minOrder,
          terms: storeData.exclusiveSpotlight.terms,
          outboundUrl: storeData.exclusiveSpotlight.outboundUrl,
          yesVotes: storeData.exclusiveSpotlight.yesVotes,
          noVotes: storeData.exclusiveSpotlight.noVotes,
          target: 'all_stores',
          status: 'active',
          styling: {
            themePreset: 'amber',
            borderColor: '#f59e0b',
            bgGradientFrom: 'rgba(245, 158, 11, 0.10)',
            bgGradientTo: '#ffffff',
            ribbonBg: 'linear-gradient(to left, #f59e0b, #d97706)',
            ribbonText: '#ffffff',
            ribbonTitle: 'DEALSTRY EXCLUSIVE • STAFF PICK',
            discountBadgeBg: '#f59e0b',
            discountBadgeText: '#000000',
            btnBg: '#090d16',
            btnText: '#ffffff'
          }
        }]);
      } else {
        setActiveSpotlights([]);
      }
    } catch (_) {}
  }, [slug, storeData.exclusiveSpotlight]);

  // Load votes from localStorage on client mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('dealstry_coupon_votes');
      if (saved) {
        setCouponVotes(JSON.parse(saved));
      }
    } catch (_) {}
  }, []);

  // Handle voting (Yes / No) with persistence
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
        localStorage.setItem('dealstry_coupon_votes', JSON.stringify(updated));
      } catch (_) {}

      return updated;
    });
  };

  // 3-second Countdown timer for auto-redirect
  React.useEffect(() => {
    if (countdown === null) return;

    if (countdown >0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);
      return () =>clearTimeout(timer);
    } else if (countdown === 0) {
      // Reached 0 - redirect to deal/store page in new window!
      if (activeModalVoucher?.outboundUrl) {
        window.open(activeModalVoucher.outboundUrl, '_blank', 'noopener,noreferrer');
      }
      setRedirected(true);
    }
  }, [countdown, activeModalVoucher]);

  // Deal alert, rating & sorting state
  const [sortBy, setSortBy] = useState<'recommended' | 'most-used' | 'most-liked'>('recommended');
  const [alertContact, setAlertContact] = useState<string>('');
  const [alertSubmitted, setAlertSubmitted] = useState<boolean>(false);
  const [userRating, setUserRating] = useState<number>(0);
  const [ratingSubmitted, setRatingSubmitted] = useState<boolean>(false);
  const [hoverRating, setHoverRating] = useState<number>(0);

  React.useEffect(() => {
    try {
      const savedAlerts = localStorage.getItem('dealstry_store_alerts');
      if (savedAlerts) {
        const parsedAlerts = JSON.parse(savedAlerts);
        if (parsedAlerts[slug]) {
          setAlertContact(parsedAlerts[slug]);
          setAlertSubmitted(true);
        }
      }
      const savedRatings = localStorage.getItem('dealstry_store_ratings');
      if (savedRatings) {
        const parsedRatings = JSON.parse(savedRatings);
        if (parsedRatings[slug]) {
          setUserRating(parsedRatings[slug]);
          setRatingSubmitted(true);
        }
      }
    } catch (_) {}
  }, [slug]);

  // Toggle Terms accordion
  const toggleTerms = (id: string) => {
    setExpandedTerms((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Toggle FAQ accordion
  const toggleFaq = (idx: number) => {
    setExpandedFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Handle opening Show Coupon Code modal
  const handleShowCode = (voucher: StoreVoucher) => {
    setActiveModalVoucher(voucher);
    setCopiedCode(false);
    setCountdown(null);
    setRedirected(false);
  };

  // Handle "Click to Copy Code"inside modal (copies & triggers 3s countdown)
  const handleCopyCodeWithCountdown = () => {
    if (activeModalVoucher?.code) {
      navigator.clipboard.writeText(activeModalVoucher.code);
      setCopiedCode(true);
      setCountdown(3);
      setRedirected(false);
    }
  };

  // Handle closing modal cleanly
  const handleCloseModal = () => {
    setActiveModalVoucher(null);
    setCopiedCode(false);
    setCountdown(null);
    setRedirected(false);
  };

  // Filter vouchers
  const filteredVouchers = useMemo(() => {
    return storeData.vouchers.filter((v) => {
      // Tab filter
      if (activeTab === 'code' && v.offerType !== 'code') return false;
      if (activeTab === 'deal' && v.offerType !== 'deal') return false;
      if (activeTab === 'bank' && v.offerType !== 'bank') return false;

      // Category filter (Single tab & Multi-select Checkboxes)
      if (selectedCategory !== 'All Categories' && v.category !== selectedCategory && v.category !== 'All Categories') {
        return false;
      }

      // Multi-select Category filter (GrabOn style matching screenshot)
      const specificCats = selectedCategories.filter((c) =>c !== 'All');
      if (specificCats.length >0) {
        const matchesMulti = specificCats.some(
          (cat) =>
            v.category?.toLowerCase() === cat.toLowerCase() ||
            v.category?.toLowerCase().includes(cat.toLowerCase()) ||
            v.title?.toLowerCase().includes(cat.toLowerCase()) ||
            v.terms?.some((t) =>t.toLowerCase().includes(cat.toLowerCase()))
        );
        if (!matchesMulti && v.category !== 'All Categories') {
          return false;
        }
      }

      // Multi-select Brand filter (Brand & Department Assignment)
      const specificBrands = selectedBrands.filter((b) =>b !== 'All Brands' && b !== 'All');
      if (specificBrands.length >0) {
        const matchesBrand = specificBrands.some(
          (b) =>
            v.title?.toLowerCase().includes(b.toLowerCase()) ||
            v.category?.toLowerCase().includes(b.toLowerCase()) ||
            v.terms?.some((t) =>t.toLowerCase().includes(b.toLowerCase()))
        );
        if (!matchesBrand) {
          return false;
        }
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = v.title.toLowerCase().includes(query);
        const matchesCode = v.code?.toLowerCase().includes(query);
        const matchesBadge = v.discountBadge.toLowerCase().includes(query);
        const matchesCat = v.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCode && !matchesBadge && !matchesCat) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'most-used') {
        return (b.usedCount || 0) - (a.usedCount || 0);
      }
      if (sortBy === 'most-liked') {
        const aVotes = couponVotes[a.id]?.yesCount ?? a.yesVotes ?? 0;
        const bVotes = couponVotes[b.id]?.yesCount ?? b.yesVotes ?? 0;
        return bVotes - aVotes;
      }
      return 0;
    });
  }, [storeData.vouchers, activeTab, selectedCategory, searchQuery, selectedCategories, selectedBrands, sortBy, couponVotes]);

  // Counts for tabs
  const codeCount = storeData.vouchers.filter((v) =>v.offerType === 'code').length + 1; // +1 for exclusive
  const dealCount = storeData.vouchers.filter((v) =>v.offerType === 'deal').length;
  const bankCount = storeData.vouchers.filter((v) =>v.offerType === 'bank').length;
  const totalCount = storeData.vouchers.length + 1;

  const availableCategories = useMemo(() => {
    const voucherCats = Array.from(
      new Set(
        storeData.vouchers
          .map((v) =>v.category)
          .filter((c) =>Boolean(c) && c !== 'All Categories' && c !== 'All')
      )
    );
    const raw = (storeData.categoriesList && storeData.categoriesList.length >0)
      ? storeData.categoriesList
      : (voucherCats.length >0 ? voucherCats : ['Top Deals', 'Bank Offers', 'Price Drops']);
    const cleaned = raw.filter((c) =>c.toLowerCase() !== 'all' && c.toLowerCase() !== 'all categories');
    return ['All', ...cleaned];
  }, [storeData.categoriesList, storeData.vouchers]);

  const sortByTags = useMemo(() => {
    const dynamicCats = availableCategories.filter((c) =>c !== 'All' && c !== 'Bank Offers').slice(0, 4);
    return ['All', 'Bank/Wallet Offers', ...dynamicCats];
  }, [availableCategories]);

  const filteredCategoryList = useMemo(() => {
    if (!categorySearch.trim()) return availableCategories;
    const q = categorySearch.toLowerCase().trim();
    return availableCategories.filter((c) =>c.toLowerCase().includes(q));
  }, [availableCategories, categorySearch]);

  const formattedSlugName = slug
    .split('-')
    .map((w) =>w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  const storeName = customStore?.name || baseStore?.name || formattedSlugName;
  const storeLogo = customStore?.logo || baseStore?.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';
  const storeWebsite = customStore?.websiteUrl || baseStore?.websiteUrl || `https://www.google.com/search?q=${encodeURIComponent(storeName + 'India')}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-dealstry-neutral-900 font-sans antialiased selection:bg-dealstry-primary selection:text-white">
      {/* Top Notification Bar & Global Header */}
      <NotificationBars initialStyleId="notif-1" />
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
            <Link href="/stores"className="hover:text-dealstry-primary transition-colors">
              Stores
            </Link>
            <span>/</span>
            <span className="text-dealstry-neutral-900 font-bold">{storeName} Coupons &amp; Offers</span>
          </nav>

          <div className="flex items-center gap-2 bg-dealstry-success-50 text-dealstry-success-800 px-2.5 py-1 rounded-full border border-dealstry-success-200 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-dealstry-success-800" />
            <span>Verified Today &bull; 100% Hand-Tested Vouchers Active</span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. STORE HERO BANNER (MERCHANT IDENTITY & SOCIAL PROOF) */}
      {/* ============================================================ */}
      <section className="bg-white border-b border-dealstry-neutral-200 pt-8 pb-7 shadow-sm">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Left: Logo & Identity Info */}
            <div className="flex items-start sm:items-center gap-5">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-deal-md border-2 border-dealstry-neutral-200 bg-white p-2.5 shadow-deal-sm flex-shrink-0 flex items-center justify-center">
                <img
                  src={storeLogo}
                  alt={storeName}
                  className="w-full h-full object-contain rounded-deal-sm"
                />
                <span className="absolute -top-2 -right-2 bg-dealstry-primary text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider shadow">
                  Verified
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 tracking-tight">
                    {storeName} Coupons &amp; Promo Codes
                  </h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
                    <Sparkles className="w-3 h-3 text-purple-600" /> {isOfficialBrandStore ? 'Official Brand Store' : 'Multi-Brand Store'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-dealstry-neutral-500 max-w-2xl leading-relaxed">
                  {storeData.tagline}
                </p>

                {/* Rating & Social Proof Badges */}
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>{storeData.rating}</span>
                    <span className="text-amber-700/70 font-normal">({storeData.ratingVotes.toLocaleString()} ratings)</span>
                  </div>

                  <span className="text-dealstry-neutral-300">&bull;</span>

                  <span className="text-dealstry-neutral-600 font-medium">
                    <strong className="text-dealstry-neutral-900 font-bold">{storeData.totalOffersCount}</strong>Offers Available
                  </span>

                  <span className="text-dealstry-neutral-300">&bull;</span>

                  <span className="text-dealstry-success-800 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {storeData.verifiedTodayCount} Verified Today
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Top Deal Highlight & Direct Outbound Button */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-4 md:pt-0 border-t sm:border-t-0 border-dealstry-neutral-100">
              <div className="bg-gradient-to-r from-dealstry-primary-50 to-dealstry-secondary-50 border border-dealstry-primary/20 rounded-deal-md px-3.5 py-2 text-left sm:text-right">
                <div className="text-[11px] font-black uppercase text-dealstry-primary flex items-center sm:justify-end gap-1">
                  <Zap className="w-3 h-3 fill-dealstry-primary" />
                  <span>Verified Store Deals</span>
                </div>
                <div className="text-sm font-black text-dealstry-neutral-900">
                  {storeData.bestDiscountText}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/admin?page=submit-deal-coupon"
                  className="px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 bg-white hover:border-dealstry-primary hover:text-dealstry-primary text-dealstry-neutral-700 text-xs font-bold transition-colors"
                  title={`Submit a deal or coupon for ${storeName}`}
                >
                  + Submit Deal
                </Link>
                <button
                  type="button"
                  onClick={() =>setIsStoreSaved(!isStoreSaved)}
                  className={`p-2.5 rounded-deal-sm border transition-all flex items-center justify-center cursor-pointer ${
                    isStoreSaved
                      ? 'bg-red-50 border-red-200 text-red-500'
                      : 'bg-white border-dealstry-neutral-200 text-dealstry-neutral-600 hover:bg-dealstry-neutral-50'
                  }`}
                  title={isStoreSaved ? 'Remove from favorites' : 'Save store'}
                >
                  <Heart className={`w-4 h-4 ${isStoreSaved ? 'fill-current text-red-500' : ''}`} />
                </button>

                <a
                  href={storeWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-deal-sm bg-dealstry-neutral-950 hover:bg-dealstry-primary text-white text-xs font-black flex items-center gap-1.5 shadow-deal-sm transition-all hover:scale-105"
                  title={`Shop directly at ${storeName}`}
                >
                  <span>Visit {storeName}</span>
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
                {storeData.bestDiscountText}
              </strong>
            </div>
            <div className="bg-dealstry-neutral-50 rounded-deal-sm p-2.5 border border-dealstry-neutral-200">
              <span className="text-dealstry-neutral-500 text-[11px] block">Verified Promo Codes</span>
              <strong className="text-dealstry-neutral-900 font-extrabold text-sm block">
                {codeCount} Hand-Tested Codes
              </strong>
            </div>
            <div className="bg-dealstry-neutral-50 rounded-deal-sm p-2.5 border border-dealstry-neutral-200">
              <span className="text-dealstry-neutral-500 text-[11px] block">Bank &amp; Wallet Offers</span>
              <strong className="text-dealstry-neutral-900 font-extrabold text-sm block">
                {storeData.bankOffers.length} Active Card Tie-ups
              </strong>
            </div>
            <div className="bg-dealstry-neutral-50 rounded-deal-sm p-2.5 border border-dealstry-neutral-200">
              <span className="text-dealstry-neutral-500 text-[11px] block">Verification Status</span>
              <strong className="text-dealstry-neutral-900 font-extrabold text-sm text-dealstry-success-800 block">
                Hand-Tested Daily
              </strong>
            </div>
          </div>

        </div>
      </section>

      {/* Custom HTML Placement: Hero */}
      {storeData.sectionVisibility?.customHtml !== false && storeData.customHtml && storeData.customHtmlPlacement === 'hero' && (
        <section className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm overflow-hidden"dangerouslySetInnerHTML={{ __html: storeData.customHtml }} />
        </section>
      )}

      {/* ============================================================ */}
      {/* 3. TWO-COLUMN HIGH-CONVERTING LAYOUT (SIDEBAR + MAIN FEED) */}
      {/* ============================================================ */}
      <main className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ============================================================ */}
          {/* LEFT SIDEBAR: WIDGETS & INTELLIGENCE (Lg: 4 columns) */}
          {/* ============================================================ */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
            
            {/* Widget 1: Today's Best Offers Summary Table (Signature GrabOn widget) */}
            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm space-y-3">
              <div className="flex items-center gap-2 border-b border-dealstry-neutral-100 pb-3">
                <Flame className="w-4 h-4 text-dealstry-primary fill-dealstry-primary" />
                <h3 className="text-sm font-black text-dealstry-neutral-900">
                  Today&apos;s Top {storeName} Offers
                </h3>
              </div>
              <p className="text-[11px] text-dealstry-neutral-500">
                Curated highlight table of top discounts active today:
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-dealstry-neutral-200 text-dealstry-neutral-500 text-[10px] uppercase font-black">
                      <th className="py-2 pr-2">Offer Detail</th>
                      <th className="py-2 px-2">Discount</th>
                      <th className="py-2 pl-2">Promo Code</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dealstry-neutral-100">
                    {storeData.highlightsTable.map((h, i) => (
                      <tr key={i} className="hover:bg-dealstry-neutral-50/60 transition-colors">
                        <td className="py-2.5 pr-2 font-medium text-dealstry-neutral-800 leading-tight">
                          {h.title}
                        </td>
                        <td className="py-2.5 px-2 font-black text-dealstry-primary whitespace-nowrap">
                          {h.discount}
                        </td>
                        <td className="py-2.5 pl-2 font-mono font-bold text-dealstry-neutral-700 whitespace-nowrap text-[11px]">
                          {h.code ? (
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText(h.code || '');
                                alert(`Copied ${h.code} to clipboard!`);
                              }}
                              className="px-1.5 py-0.5 rounded bg-dealstry-primary-50 border border-dealstry-primary/30 text-dealstry-primary hover:bg-dealstry-primary hover:text-white transition-colors cursor-pointer"
                              title="Click to copy promo code"
                            >
                              {h.code.slice(0, 3)}•••
                            </button>
                          ) : (
                            <span className="text-dealstry-neutral-400">Activated</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Widget 2: Bank & Wallet Offers Card */}
            {storeData.sectionVisibility?.bankOffers !== false && storeData.bankOffers.length >0 && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm space-y-3">
                <div className="flex items-center justify-between border-b border-dealstry-neutral-100 pb-3">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-dealstry-secondary" />
                    <h3 className="text-sm font-black text-dealstry-neutral-900">
                      Bank &amp; Payment Discounts
                    </h3>
                  </div>
                  <span className="text-[10px] font-black uppercase text-dealstry-neutral-400 bg-dealstry-neutral-100 px-1.5 py-0.5 rounded">
                    {storeData.bankOffers.length} Cards
                  </span>
                </div>

                <div className="space-y-2.5">
                  {storeData.bankOffers.map((b, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-deal-sm border border-dealstry-neutral-200 hover:border-dealstry-secondary/40 transition-all bg-dealstry-neutral-50/50"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-black text-dealstry-neutral-900">{b.labels?.bank || b.bank}</span>
                        <span className={`text-[10px] font-black px-1.5 py-0.5 rounded border ${b.badgeColor || 'bg-blue-50 text-blue-700'}`}>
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

                      {/* Expandable Terms & Conditions (Default Closed with '+'Icon) */}
                      {b.terms && (
                        <div className="mt-2.5 pt-2 border-t border-dashed border-dealstry-neutral-200">
                          <button
                            type="button"
                            onClick={() =>toggleBankTerms(i)}
                            className="w-full flex items-center justify-between text-[11px] font-bold text-dealstry-neutral-600 hover:text-dealstry-secondary transition-colors group cursor-pointer"
                            title="Click to view terms and conditions"
                          >
                            <span className="flex items-center gap-1.5">
                              <span className="w-4 h-4 rounded bg-dealstry-neutral-200/80 group-hover:bg-dealstry-secondary/10 group-hover:text-dealstry-secondary flex items-center justify-center text-xs font-black transition-colors">
                                {expandedBankTerms[i] ? '−' : '+'}
                              </span>
                              <span>{b.labels?.terms || 'Terms & Conditions'}</span>
                            </span>
                            <span className="text-[10px] font-semibold text-dealstry-neutral-400 group-hover:text-dealstry-secondary">
                              {expandedBankTerms[i] ? 'Hide Details' : 'View Details'}
                            </span>
                          </button>

                          {expandedBankTerms[i] && (
                            <div className="mt-2 p-2.5 rounded-deal-sm bg-white border border-dealstry-neutral-200 text-[11px] text-dealstry-neutral-600 leading-relaxed font-normal whitespace-pre-line shadow-xs animate-in fade-in duration-150">
                              {b.terms}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Widget 2.5: Multi-Select Brands Card (Only for Multi-Brand Stores) */}
            {showBrandsFilterWidget && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-dealstry-neutral-100">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-dealstry-secondary" />
                    <h3 className="text-sm font-black text-dealstry-neutral-900">Featured Brands</h3>
                  </div>
                  {selectedBrands.filter((b) =>b !== 'All Brands' && b !== 'All').length >0 && (
                    <button
                      type="button"
                      onClick={() =>setSelectedBrands(['All Brands'])}
                      className="text-[11px] font-bold text-dealstry-primary hover:underline cursor-pointer"
                    >
                      Reset ({selectedBrands.filter((b) =>b !== 'All Brands' && b !== 'All').length})
                    </button>
                  )}
                </div>

                {/* Search Brands Input */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-dealstry-neutral-400" />
                  <input
                    type="text"
                    value={brandSearch}
                    onChange={(e) =>setBrandSearch(e.target.value)}
                    placeholder="Search Brands..."
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-dealstry-neutral-50 border border-dealstry-neutral-200 rounded-deal-sm focus:outline-none focus:border-dealstry-primary focus:bg-white transition-colors"
                  />
                  {brandSearch && (
                    <button
                      onClick={() =>setBrandSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-dealstry-neutral-400 hover:text-dealstry-neutral-700 cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>

                {/* Multi-Select Brand Checkboxes */}
                <div className="max-h-52 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                  {filteredBrandList.map((brand) => {
                    const isChecked = selectedBrands.includes(brand);
                    return (
                      <label
                        key={brand}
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
                          onChange={() =>toggleBrand(brand)}
                          className="sr-only"
                        />
                        <span className="flex-1 truncate">{brand}</span>
                      </label>
                    );
                  })}
                  {filteredBrandList.length === 0 && (
                    <p className="text-xs text-dealstry-neutral-400 py-2 text-center">No matching brands</p>
                  )}
                </div>
              </div>
            )}

            {/* Widget 3: Multi-Select Categories Card (Matching GrabOn Screenshot) */}
            {storeData.sectionVisibility?.categories !== false && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-dealstry-neutral-100">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-dealstry-primary" />
                    <h3 className="text-sm font-black text-dealstry-neutral-900">Categories</h3>
                  </div>
                  {selectedCategories.length >0 && (
                    <button
                      type="button"
                      onClick={() =>setSelectedCategories([])}
                      className="text-[11px] font-bold text-dealstry-primary hover:underline cursor-pointer"
                    >
                      Reset ({selectedCategories.length})
                    </button>
                  )}
                </div>

                {/* Search Filters Input */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-dealstry-neutral-400" />
                  <input
                    type="text"
                    value={categorySearch}
                    onChange={(e) =>setCategorySearch(e.target.value)}
                    placeholder="Search Filters"
                    className="w-full pl-8 pr-7 py-1.5 text-xs bg-dealstry-neutral-50 border border-dealstry-neutral-200 rounded-deal-sm focus:outline-none focus:border-dealstry-primary focus:bg-white transition-colors"
                  />
                  {categorySearch && (
                    <button
                      onClick={() =>setCategorySearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-dealstry-neutral-400 hover:text-dealstry-neutral-700"
                    >
                      ×
                    </button>
                  )}
                </div>

                {/* Multi-Select Category Checkboxes */}
                <div className="max-h-56 overflow-y-auto space-y-1 pr-1 custom-scrollbar">
                  {filteredCategoryList.map((cat) => {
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
                  {filteredCategoryList.length === 0 && (
                    <p className="text-xs text-dealstry-neutral-400 py-2 text-center">No matching categories</p>
                  )}
                </div>
              </div>
            )}

            {/* Widget 4: Left Sidebar Promotional Ads & Banners (Section 9) */}
            {storeData.sectionVisibility?.sidebarAds !== false && storeData.sidebarAd && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 overflow-hidden shadow-deal-sm">
                {storeData.sidebarAd.format === 'html' && storeData.sidebarAd.htmlCode ? (
                  <div className="p-3"dangerouslySetInnerHTML={{ __html: storeData.sidebarAd.htmlCode }} />
                ) : storeData.sidebarAd.imageUrl ? (
                  <a
                    href={storeData.sidebarAd.clickUrl || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="relative aspect-16/9 bg-dealstry-neutral-100 overflow-hidden">
                      <img
                        src={storeData.sidebarAd.imageUrl}
                        alt={storeData.sidebarAd.title || 'Sponsored Promo'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-white text-[9px] font-black uppercase tracking-wider">
                        {storeData.sidebarAd.badge || 'SPONSORED'}
                      </span>
                    </div>
                    {storeData.sidebarAd.title && (
                      <div className="p-3 bg-white">
                        <p className="text-xs font-bold text-dealstry-neutral-800 line-clamp-2 group-hover:text-dealstry-primary transition-colors">
                          {storeData.sidebarAd.title}
                        </p>
                        <span className="text-[11px] font-black text-dealstry-primary mt-1 inline-flex items-center gap-1">
                          Claim Exclusive Deal →
                        </span>
                      </div>
                    )}
                  </a>
                ) : null}
              </div>
            )}

            {/* Widget 5: Custom HTML Embed (Section 8 - Sidebar Placement) */}
            {storeData.sectionVisibility?.customHtml !== false && storeData.customHtml && (!storeData.customHtmlPlacement || storeData.customHtmlPlacement === 'sidebar') && (
              <div
                className="rounded-deal-md overflow-hidden"
                dangerouslySetInnerHTML={{ __html: storeData.customHtml }}
              />
            )}

            {/* Widget 4: Similar & Competitor Stores */}
            {storeData.sectionVisibility?.similarStores !== false && storeData.similarStores && storeData.similarStores.length >0 && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm space-y-3">
                <h3 className="text-sm font-black text-dealstry-neutral-900 border-b border-dealstry-neutral-100 pb-2 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-dealstry-neutral-600" />
                  <span>Similar Stores You May Like</span>
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {storeData.similarStores.map((s, i) => (
                    <Link
                      key={i}
                      href={`/stores/${s.slug}`}
                      className="p-2.5 rounded-deal-sm border border-dealstry-neutral-200 hover:border-dealstry-primary/40 hover:shadow-sm transition-all flex flex-col items-center text-center bg-white"
                    >
                      <img
                        src={s.logo}
                        alt={s.name}
                        className="w-10 h-10 object-contain rounded-deal-sm border border-dealstry-neutral-100 mb-1.5"
                      />
                      <strong className="text-xs font-bold text-dealstry-neutral-900 line-clamp-1">{s.name}</strong>
                      <span className="text-[10px] font-bold text-dealstry-primary line-clamp-1">{s.discountHighlight}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Widget 5: WhatsApp / Telegram Deal Alert Box */}
            <div className="bg-gradient-to-br from-dealstry-neutral-900 to-dealstry-neutral-950 text-white rounded-deal-md p-5 shadow-deal-md space-y-3">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-dealstry-cta fill-dealstry-cta" />
                <h4 className="text-xs font-black uppercase tracking-wider text-dealstry-cta">
                  Instant Deal Alerts
                </h4>
              </div>
              <h3 className="text-sm font-black leading-snug">
                Never Miss a {storeName} Glitch Drop or Secret Promo Code!
              </h3>
              <p className="text-[11px] text-white/70">
                Join 45,000+ smart shoppers receiving immediate flash sale notifications on WhatsApp.
              </p>

              {alertSubmitted ? (
                <div className="p-3 bg-dealstry-success-500/20 border border-dealstry-success-500/40 rounded-deal-sm text-xs font-bold text-dealstry-success-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-dealstry-success-400" />
                  <span>Subscribed! You will get alerts for {storeName}.</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!alertContact.trim()) return;
                    try {
                      const saved = JSON.parse(localStorage.getItem('dealstry_store_alerts') || '{}');
                      saved[slug] = alertContact.trim();
                      localStorage.setItem('dealstry_store_alerts', JSON.stringify(saved));
                    } catch (_) {}
                    setAlertSubmitted(true);
                  }}
                  className="space-y-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="WhatsApp No. or Email"
                    value={alertContact}
                    onChange={(e) =>setAlertContact(e.target.value)}
                    className="w-full px-3 py-2 rounded-deal-sm bg-white/10 border border-white/20 text-xs text-white placeholder-white/40 focus:outline-none focus:border-dealstry-cta"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-deal-sm bg-dealstry-cta hover:bg-dealstry-cta-400 text-black font-black text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Get Free Alerts</span>
                  </button>
                </form>
              )}
            </div>

            {/* Widget 6: Interactive Rate this Merchant Widget */}
            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm text-center space-y-2">
              <h4 className="text-xs font-black text-dealstry-neutral-900">
                Did these {storeName} coupons work for you?
              </h4>
              <p className="text-[11px] text-dealstry-neutral-500">
                Vote to keep our coupon accuracy score at 100%
              </p>

              {ratingSubmitted ? (
                <div className="text-xs font-bold text-dealstry-success-800 py-1">
                  &check; Thank you for your feedback!
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1.5 py-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() =>setHoverRating(star)}
                      onMouseLeave={() =>setHoverRating(0)}
                      onClick={() => {
                        setUserRating(star);
                        setRatingSubmitted(true);
                        try {
                          const saved = JSON.parse(localStorage.getItem('dealstry_store_ratings') || '{}');
                          saved[slug] = star;
                          localStorage.setItem('dealstry_store_ratings', JSON.stringify(saved));
                        } catch (_) {}
                      }}
                      className="p-1 text-dealstry-neutral-300 hover:scale-125 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          (hoverRating || userRating) >= star
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-dealstry-neutral-200'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

          </aside>

          {/* ============================================================ */}
          {/* RIGHT COLUMN: MAIN OFFERS STREAM & EDITORIAL (Lg: 8 columns) */}
          {/* ============================================================ */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* Custom HTML Placement: Above Deals */}
            {storeData.sectionVisibility?.customHtml !== false && storeData.customHtml && storeData.customHtmlPlacement === 'above-deals' && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm overflow-hidden"dangerouslySetInnerHTML={{ __html: storeData.customHtml }} />
            )}

            {/* 1. Filter Tabs Bar, Search Box & Active Filter Chips (GrabOn Inspired) */}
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

                {/* Search & Sort in Store */}
                <div className="flex items-center gap-2">
                  <div className="relative min-w-[180px] flex-1">
                    <Search className="w-3.5 h-3.5 text-dealstry-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={`Search in ${storeName}...`}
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
                  <select
                    aria-label="Sort offers"
                    value={sortBy}
                    onChange={(e) =>setSortBy(e.target.value as 'recommended' | 'most-used' | 'most-liked')}
                    className="py-1.5 px-2.5 text-xs font-bold rounded-deal-sm bg-dealstry-neutral-50 border border-dealstry-neutral-200 text-dealstry-neutral-700 focus:outline-none focus:border-dealstry-primary cursor-pointer"
                  >
                    <option value="recommended">Sort: Recommended</option>
                    <option value="most-used">Sort: Most Used</option>
                    <option value="most-liked">Sort: Highest Rated</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Chips (Categories & Brands) */}
              {(selectedCategories.filter((c) =>c !== 'All').length >0 || selectedBrands.filter((b) =>b !== 'All Brands' && b !== 'All').length >0) && (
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
                  {selectedBrands.filter((b) =>b !== 'All Brands' && b !== 'All').map((brand) => (
                    <button
                      key={brand}
                      type="button"
                      onClick={() =>toggleBrand(brand)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-deal-sm bg-blue-50 border border-blue-300 text-xs font-bold text-blue-900 hover:border-dealstry-primary hover:text-dealstry-primary shadow-xs transition-colors group cursor-pointer"
                    >
                      <span>Brand: {brand}</span>
                      <X className="w-3 h-3 text-blue-500 group-hover:text-dealstry-primary" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategories(['All']);
                      setSelectedBrands(['All Brands']);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-black text-rose-600 hover:text-rose-700 hover:underline transition-colors cursor-pointer"
                  >
                    <span>Clear All</span>
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Sort By Tags Row (Dynamically derived per store) */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-dealstry-neutral-100 text-xs">
                <span className="text-[11px] font-bold text-dealstry-neutral-500 mr-1">Quick Filters:</span>
                {sortByTags.map((tag) => {
                  const isActive =
                    (tag === 'All' && selectedCategory === 'All Categories' && activeTab !== 'bank') ||
                    (tag === 'Bank/Wallet Offers' && activeTab === 'bank') ||
                    (selectedCategory === tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        if (tag === 'All') {
                          setSelectedCategory('All Categories');
                          if (activeTab === 'bank') setActiveTab('all');
                        } else if (tag === 'Bank/Wallet Offers') {
                          setActiveTab('bank');
                        } else {
                          setSelectedCategory(tag);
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

            {/* 2. Configurable Spotlight Deals / Coupons (Multiple Spotlights with Custom Colors) */}
            {activeSpotlights.length >0 && (
              <div className="space-y-4">
                {activeSpotlights.map((spotlight) => {
                  const styling = spotlight.styling || {};
                  const borderColor = styling.borderColor || '#f59e0b';
                  const bgFrom = styling.bgGradientFrom || 'rgba(245, 158, 11, 0.10)';
                  const bgTo = styling.bgGradientTo || '#ffffff';
                  const ribbonBg = styling.ribbonBg || 'linear-gradient(to left, #f59e0b, #d97706)';
                  const ribbonText = styling.ribbonText || '#ffffff';
                  const ribbonTitle = styling.ribbonTitle || 'DEALSTRY EXCLUSIVE • STAFF PICK';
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

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mt-2">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="px-2.5 py-1 rounded font-black text-xs uppercase tracking-wide"
                              style={{
                                background: badgeBg,
                                color: badgeText
                              }}
                            >
                              {spotlight.discountBadge}
                            </span>
                            <span className="text-dealstry-success-800 text-xs font-bold flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {spotlight.verifiedTime}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-black text-dealstry-neutral-900 leading-snug">
                            {spotlight.title}
                          </h3>

                          <p className="text-xs text-dealstry-neutral-600">
                            Valid on minimum purchase of <strong>₹{spotlight.minOrder?.toLocaleString() || '1,999'}</strong>across trending collections.
                          </p>
                        </div>

                        {/* Show Code / Claim Deal Button */}
                        <div className="flex-shrink-0">
                          <button
                            onClick={() =>handleShowCode({
                              id: spotlight.id,
                              title: spotlight.title,
                              code: spotlight.code || 'DEALSTRY500',
                              discountBadge: spotlight.discountBadge,
                              offerType: (spotlight.offerType as any) || 'code',
                              category: spotlight.category || 'Fashion & Apparel',
                              verifiedTime: spotlight.verifiedTime,
                              usedCount: spotlight.usedCount,
                              expiryDate: spotlight.expiryDate,
                              minOrder: spotlight.minOrder || 1999,
                              terms: spotlight.terms || [],
                              outboundUrl: spotlight.outboundUrl || customStore?.websiteUrl || storeData.exclusiveSpotlight?.outboundUrl || 'https://www.google.com'
                            })}
                            className="w-full sm:w-auto px-6 py-3 rounded-deal-sm font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-deal-md hover:scale-105 transition-all group"
                            style={{
                              background: btnBg,
                              color: btnText
                            }}
                          >
                            <span>{spotlight.offerType === 'deal' ? 'Claim This Deal' : 'Show Coupon Code'}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </button>
                          <span className="text-[10px] text-dealstry-neutral-400 block text-center sm:text-right mt-1">
                            Used {spotlight.usedCount.toLocaleString()} times
                          </span>
                        </div>
                      </div>

                      {/* "Did the coupon work?"Widget on Spotlight */}
                      <div className="mt-4 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-slate-800">
                            {spotlight.code ? 'Did the coupon work?' : 'Did the deal work?'}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>handleVote(spotlight.id, 'yes', spotlight.yesVotes || 143, spotlight.noVotes || 4)}
                              className={`px-3.5 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all ${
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
                              className={`px-3.5 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all ${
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
                          {spVote?.vote && <span className="text-dealstry-primary font-black">&bull; Vote saved!</span>}
                        </div>
                      </div>

                      {/* Collapsible Terms */}
                      <div className="mt-3 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] text-dealstry-neutral-500">
                        <button
                          onClick={() =>toggleTerms(spotlight.id)}
                          className="flex items-center gap-1 font-bold text-dealstry-neutral-700 hover:text-dealstry-primary"
                        >
                          <span>Offer Terms &amp; Conditions</span>
                          {expandedTerms[spotlight.id] ? (
                            <ChevronUp className="w-3 h-3" />
                          ) : (
                            <ChevronDown className="w-3 h-3" />
                          )}
                        </button>
                        <span className="text-dealstry-neutral-400">Expires: {spotlight.expiryDate}</span>
                      </div>

                      {expandedTerms[spotlight.id] && (
                        <ul className="mt-2.5 p-3 rounded-deal-sm bg-white/80 border border-black/10 text-xs text-dealstry-neutral-600 space-y-1 list-disc list-inside">
                          {spotlight.terms.map((t, idx) => (
                            <li key={idx}>{t}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* 3. Vouchers & Deals Feed Stream */}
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
                    onClick={() => {
                      setActiveTab('all');
                      setSelectedCategory('All Categories');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 bg-dealstry-neutral-900 text-white rounded-deal-sm text-xs font-bold"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                filteredVouchers.map((v) => {
                  const isCode = v.offerType === 'code' || !!v.code;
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

                            <span className="text-[11px] text-dealstry-neutral-400">
                              &bull; Used {v.usedCount.toLocaleString()} times
                            </span>
                          </div>

                          <h3 className="text-base font-black text-dealstry-neutral-900 leading-snug">
                            {v.title}
                          </h3>

                          {v.minOrder ? (
                            <p className="text-xs text-dealstry-neutral-500">
                              Minimum Cart Value: <strong>₹{v.minOrder.toLocaleString()}</strong> &bull; Category: {v.category}
                            </p>
                          ) : (
                            <p className="text-xs text-dealstry-neutral-500">
                              No minimum purchase required &bull; Category: {v.category}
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
                          className="flex items-center gap-1 font-bold text-dealstry-neutral-700 hover:text-dealstry-primary transition-colors"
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

                      {expandedTerms[v.id] && (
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

                      {/* "Did the coupon work?"Widget matching user's screenshot */}
                      {(() => {
                        const cardVote = couponVotes[v.id];
                        const cardYes = cardVote ? cardVote.yesCount : (v.yesVotes || 142);
                        const cardNo = cardVote ? cardVote.noCount : (v.noVotes || 4);
                        const cardTotal = cardYes + cardNo;
                        const cardPercent = cardTotal >0 ? Math.round((cardYes / cardTotal) * 100) : 97;

                        return (
                          <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                            <div className="flex items-center gap-2.5">
                              <span className="text-xs sm:text-sm font-bold text-slate-800">
                                {v.code ? 'Did the coupon work?' : 'Did the deal work?'}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>handleVote(v.id, 'yes', v.yesVotes || 142, v.noVotes || 4)}
                                  className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all ${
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
                                  className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all ${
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
                              <span> {cardYes} people liked this ({cardPercent}% worked)</span>
                              {cardVote?.vote && <span className="text-dealstry-primary font-black">&bull; Vote saved!</span>}
                            </div>
                          </div>
                        );
                      })()}

                    </div>
                  );
                })
              )}
            </div>

            {/* 4. Collapsible Recently Expired Coupons (Signature GrabOn feature) */}
            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 overflow-hidden shadow-deal-sm">
              <button
                onClick={() =>setShowExpired(!showExpired)}
                className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-dealstry-neutral-50 transition-colors"
              >
                <div>
                  <h4 className="text-xs font-black text-dealstry-neutral-700 uppercase tracking-wider flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-dealstry-neutral-400" />
                    <span>Recently Expired {storeName} Coupons ({storeData.expiredVouchers.length})</span>
                  </h4>
                  <p className="text-[11px] text-dealstry-neutral-400">
                    Sometimes retailer servers still accept these codes or extend grace periods.
                  </p>
                </div>
                {showExpired ? (
                  <ChevronUp className="w-4 h-4 text-dealstry-neutral-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-dealstry-neutral-500" />
                )}
              </button>

              {showExpired && (
                <div className="p-5 border-t border-dealstry-neutral-100 bg-dealstry-neutral-50/50 space-y-3">
                  {storeData.expiredVouchers.map((exp) => (
                    <div
                      key={exp.id}
                      className="p-3 bg-white rounded-deal-sm border border-dealstry-neutral-200 flex items-center justify-between opacity-75"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="line-through text-xs font-bold text-dealstry-neutral-500">{exp.title}</span>
                          <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-200">
                            {exp.expiredOn}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-bold text-dealstry-neutral-600 bg-dealstry-neutral-100 px-2 py-0.5 rounded">
                          {exp.code}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(exp.code);
                          alert(`Copied expired code ${exp.code} to try on ${storeName}!`);
                        }}
                        className="text-xs font-bold text-dealstry-primary hover:underline"
                      >
                        Try Code
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Custom HTML Placement: Below Deals */}
            {storeData.sectionVisibility?.customHtml !== false && storeData.customHtml && storeData.customHtmlPlacement === 'below-deals' && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm overflow-hidden"dangerouslySetInnerHTML={{ __html: storeData.customHtml }} />
            )}

            {/* 5. About Store & Shopping Hacks Guide (Rich SEO & Editorial Content) */}
            {storeData.sectionVisibility?.about !== false && storeData.sectionVisibility?.aboutStore !== false && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-6">
                <div>
                  <h2 className="text-xl font-black text-dealstry-neutral-900 tracking-tight mb-2">
                    {storeData.about.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-dealstry-neutral-600 leading-relaxed">
                    {storeData.about.summary}
                  </p>
                </div>

                {/* Step-by-Step How to Use Promo Codes */}
                <div className="bg-dealstry-neutral-50 rounded-deal-sm p-4 border border-dealstry-neutral-200 space-y-3">
                  <h3 className="text-sm font-black text-dealstry-neutral-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-dealstry-primary" />
                    <span>How to Apply {storeName} Promo Codes on Dealstry</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {storeData.about.howToSteps.map((st) => (
                      <div key={st.step} className="bg-white p-3 rounded-deal-sm border border-dealstry-neutral-200">
                        <div className="w-6 h-6 rounded-full bg-dealstry-primary text-white font-black text-xs flex items-center justify-center mb-2">
                          {st.step}
                        </div>
                        <strong className="text-xs font-bold text-dealstry-neutral-900 block mb-1">
                          {st.title}
                        </strong>
                        <p className="text-[11px] text-dealstry-neutral-500 leading-snug">
                          {st.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sale Events Calendar */}
                <div>
                  <h3 className="text-sm font-black text-dealstry-neutral-900 mb-2.5 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-dealstry-primary" />
                    <span>Top Annual {storeName} Sale Events to Watch Out For</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {storeData.about.saleEvents.map((sale, i) => (
                      <div key={i} className="p-3 rounded-deal-sm border border-dealstry-neutral-200 bg-white">
                        <div className="flex items-center justify-between mb-1">
                          <strong className="text-xs font-black text-dealstry-neutral-900">{sale.name}</strong>
                          <span className="text-[10px] font-bold text-dealstry-primary bg-dealstry-primary-50 px-1.5 py-0.5 rounded">
                            {sale.dates}
                          </span>
                        </div>
                        <p className="text-xs text-dealstry-neutral-500">{sale.highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pro Shopping Tips */}
                <div>
                  <h3 className="text-sm font-black text-dealstry-neutral-900 mb-2">
                    Pro Shopping Tips &amp; Hacks for {storeName}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-dealstry-neutral-600 list-disc list-inside">
                    {storeData.about.shoppingTips.map((tip, i) => (
                      <li key={i} className="leading-relaxed">
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Shipping & Returns (Only rendered if store has explicit policy text) */}
                {storeData.about.shippingAndReturns && (
                  <div className="pt-4 border-t border-dealstry-neutral-100 flex items-start gap-3">
                    <Truck className="w-5 h-5 text-dealstry-neutral-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-black text-dealstry-neutral-900 mb-0.5">Store Terms &amp; Redemption Notes</h4>
                      <p className="text-xs text-dealstry-neutral-500 leading-relaxed">
                        {storeData.about.shippingAndReturns}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 6. Frequently Asked Questions (FAQ) Accordion */}
            {storeData.sectionVisibility?.faqs !== false && (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-4">
                <div className="border-b border-dealstry-neutral-100 pb-3">
                  <h2 className="text-lg font-black text-dealstry-neutral-900 tracking-tight flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-dealstry-primary" />
                    <span>Frequently Asked Questions &bull; {storeName} Coupons</span>
                  </h2>
                  <p className="text-xs text-dealstry-neutral-500 mt-1">
                    Everything you need to know about applying vouchers, bank offers, and saving on {storeName}.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {storeData.faqs.map((faq, idx) => {
                    const isOpen = !!expandedFaqs[idx];
                    return (
                      <div
                        key={idx}
                        className="border border-dealstry-neutral-200 rounded-deal-sm overflow-hidden transition-colors"
                      >
                        <button
                          onClick={() =>toggleFaq(idx)}
                          className="w-full px-4 py-3 text-left font-black text-xs text-dealstry-neutral-900 flex items-center justify-between hover:bg-dealstry-neutral-50 transition-colors"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-dealstry-primary flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-dealstry-neutral-400 flex-shrink-0" />
                          )}
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-3.5 pt-1 text-xs text-dealstry-neutral-600 leading-relaxed border-t border-dealstry-neutral-100 bg-dealstry-neutral-50/40">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </section>

        </div>
      </main>

      {/* ============================================================ */}
      {/* 4. CLEAN SHOW COUPON CODE MODAL (Standard & Non-Intrusive) */}
      {/* ============================================================ */}
      {activeModalVoucher && activeModalVoucher.code && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="relative w-full max-w-md bg-white rounded-deal-lg shadow-2xl border border-dealstry-neutral-200 p-6 space-y-4 animate-in zoom-in-95 duration-150">
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-dealstry-neutral-100 text-dealstry-neutral-400 hover:text-dealstry-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Store & Header */}
            <div className="flex items-center gap-3">
              <img
                src={storeLogo}
                alt={storeName}
                className="w-12 h-12 object-contain rounded-deal-sm border border-dealstry-neutral-200 p-1"
              />
              <div>
                <h4 className="text-sm font-black text-dealstry-neutral-900">{storeName}</h4>
                <span className="text-[11px] font-bold text-dealstry-success-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />100% Hand-Tested &amp; Verified
                </span>
              </div>
            </div>

            {/* Title */}
            <div>
              <span className="inline-block px-2 py-0.5 rounded bg-dealstry-primary-50 text-dealstry-primary text-[10px] font-black uppercase tracking-wider mb-1">
                {activeModalVoucher.discountBadge}
              </span>
              <h3 className="text-sm font-bold text-dealstry-neutral-900 leading-snug">
                {activeModalVoucher.title}
              </h3>
            </div>

            {/* Coupon Box */}
            <div className="p-4 rounded-deal-md bg-dealstry-neutral-50 border-2 border-dashed border-dealstry-primary/40 text-center space-y-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-dealstry-neutral-400 block">
                Copy Coupon Code Below
              </span>
              <div className="font-mono text-2xl font-black text-dealstry-primary tracking-widest select-all">
                {activeModalVoucher.code}
              </div>
              <button
                onClick={handleCopyCodeWithCountdown}
                className={`w-full py-2.5 rounded-deal-sm font-black text-xs flex items-center justify-center gap-2 transition-all ${
                  copiedCode
                    ? 'bg-dealstry-success text-black'
                    : 'bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white'
                }`}
              >
                {copiedCode ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Click to Copy Code</span>
                  </>
                )}
              </button>
            </div>

            {/* 3-Second Auto-Redirect Countdown Indicator (Vibrant Distinct Color) */}
            {countdown !== null && countdown >0 && (
              <div className="p-3.5 rounded-deal-md bg-gradient-to-r from-pink-50 via-amber-50 to-orange-50 border-2 border-dealstry-primary shadow-sm animate-pulse flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-dealstry-primary text-white font-black text-xs flex items-center justify-center shadow animate-bounce">
                    {countdown}
                  </span>
                  <span className="text-xs sm:text-sm font-black text-dealstry-primary tracking-wide">
                    Redirecting to deal page in {countdown} {countdown === 1 ? 'second' : 'seconds'}..
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>setCountdown(null)}
                  className="text-[11px] font-bold text-dealstry-neutral-600 hover:text-dealstry-neutral-900 underline px-1.5 py-0.5 rounded hover:bg-white/60 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}

            {redirected && (
              <div className="p-3 rounded-deal-md bg-emerald-50 border border-emerald-300 text-center text-xs font-black text-emerald-800 flex items-center justify-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Redirected to deal page in new window! Happy savings on {storeName}.</span>
              </div>
            )}

            {/* "Did the coupon work?"Widget matching user's screenshot */}
            {(() => {
              const modalVote = couponVotes[activeModalVoucher.id];
              const modalYes = modalVote ? modalVote.yesCount : (activeModalVoucher.yesVotes || 142);
              const modalNo = modalVote ? modalVote.noCount : (activeModalVoucher.noVotes || 4);
              const modalTotal = modalYes + modalNo;
              const modalPercent = modalTotal >0 ? Math.round((modalYes / modalTotal) * 100) : 98;

              return (
                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-sm font-bold text-slate-800">
                      {activeModalVoucher.code ? 'Did the coupon work?' : 'Did the deal work?'}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>handleVote(activeModalVoucher.id, 'yes', activeModalVoucher.yesVotes || 142, activeModalVoucher.noVotes || 4)}
                        className={`px-4 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                          modalVote?.vote === 'yes'
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-200'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                        }`}
                      >
                        <ThumbsUp
                          className={`w-3.5 h-3.5 ${
                            modalVote?.vote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'
                          }`}
                        />
                        <span>Yes</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>handleVote(activeModalVoucher.id, 'no', activeModalVoucher.yesVotes || 142, activeModalVoucher.noVotes || 4)}
                        className={`px-4 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                          modalVote?.vote === 'no'
                            ? 'bg-rose-50 border-rose-500 text-rose-800 ring-2 ring-rose-200'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                        }`}
                      >
                        <ThumbsDown
                          className={`w-3.5 h-3.5 ${
                            modalVote?.vote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'
                          }`}
                        />
                        <span>No</span>
                      </button>
                    </div>
                  </div>

                  {/* Social Proof Count Display */}
                  <div className="text-[11px] text-slate-500 flex items-center justify-between">
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{modalYes} people liked this ({modalPercent}% success rate)</span>
                    </span>
                    {modalVote?.vote && (
                      <span className="text-dealstry-primary font-bold">
                        &bull; Your vote was saved!
                      </span>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Outbound Link */}
            <div className="pt-2 flex items-center justify-between text-xs">
              <a
                href={activeModalVoucher.outboundUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition-all text-center"
              >
                <span>Go to {storeName} Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-[11px] text-dealstry-neutral-400 text-center">
              Paste this code during checkout on {storeName} to claim your discount.
            </p>
          </div>
        </div>
      )}

      {/* Share Modal */}
      <ShareModal
        isOpen={!!shareVoucher}
        onClose={() =>setShareVoucher(null)}
        title={shareVoucher?.title || ''}
        shareUrl={shareVoucher ? (typeof window !== 'undefined' ? `${window.location.origin}/coupons/${shareVoucher.id}` : `/coupons/${shareVoucher.id}`) : ''}
        storeName={storeName}
        couponCode={shareVoucher?.code}
      />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
