'use client';

import React, { useState, useMemo, use } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  Percent,
  Search,
  Tag,
  Star,
  CreditCard,
  Heart,
  Store,
  Layers,
  Laptop,
  Shirt,
  Utensils,
  Home,
  Plane,
  ShoppingBag,
  HelpCircle,
  TrendingUp,
  Zap
} from 'lucide-react';
import { getCategoryBySlug, getCategoryLandingData, CATEGORY_LANDING_DATA, CategoryLandingDetails } from '@/data/category-landing-data';
import { DEFAULT_SPOTLIGHTS, SpotlightDeal } from '@/data/store-landing-data';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { CardActionIcons } from '@/components/discovery/CardActionIcons';
import { ShareModal } from '@/components/discovery/ShareModal';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default function CategoryDetailPage({ params }: CategoryPageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [activeTab, setActiveTab] = useState<'all' | 'codes' | 'deals' | 'bank'>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [expandedTermsId, setExpandedTermsId] = useState<string | null>(null);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  const [userVotes, setUserVotes] = useState<Record<string, 'yes' | 'no'>>({});
  const [isCategorySaved, setIsCategorySaved] = useState(false);
  const [customCategory, setCustomCategory] = useState<CategoryLandingDetails | null>(null);
  const [activeSpotlights, setActiveSpotlights] = useState<SpotlightDeal[]>([]);
  const [shareVoucher, setShareVoucher] = useState<any | null>(null);

  // Load custom category from localStorage if created from Admin Dashboard
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('dealstry_admin_custom_categories_v1');
      if (stored) {
        const list: CategoryLandingDetails[] = JSON.parse(stored);
        const found = list.find(
          (c) =>c.categorySlug === slug.toLowerCase() || c.categorySlug === slug.replace(/-+/g, '')
        );
        if (found) {
          setCustomCategory(found);
        }
      }
    } catch (_) {}
  }, [slug]);

  // Load category from dynamic storage or static definitions
  const categoryData: CategoryLandingDetails = useMemo(() => {
    return getCategoryLandingData(slug, customCategory);
  }, [slug, customCategory]);

  // Active spotlights for category or sitewide loaded on client mount
  React.useEffect(() => {
    try {
      let spotlights = DEFAULT_SPOTLIGHTS;
      const stored = localStorage.getItem('dealstry_spotlights');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          spotlights = parsed.map((s: any) => ({
            ...s,
            targetCategories: (s.targetCategories || []).filter((tc: any) =>tc && tc !== 'undefined')
          }));
        }
      }
      const filtered = spotlights.filter((spl) => {
        if (spl.status !== 'active') return false;
        if (spl.target === 'sitewide') return true;
        if (spl.target === 'all_categories') return true;
        if (spl.target === 'selected_categories') {
          if (!spl.targetCategories || spl.targetCategories.length === 0) return true;
          return spl.targetCategories.some(
            (c) =>
              c.toLowerCase() === categoryData.categorySlug.toLowerCase() ||
              c.toLowerCase() === slug.toLowerCase()
          );
        }
        if (spl.target === 'category') {
          if (!spl.targetCategory || spl.targetCategory === 'all') return true;
          return (
            spl.targetCategory.toLowerCase() === categoryData.categorySlug.toLowerCase() ||
            spl.targetCategory.toLowerCase() === slug.toLowerCase()
          );
        }
        if (
          spl.category &&
          (spl.category.toLowerCase() === categoryData.categoryName.toLowerCase() ||
            spl.category.toLowerCase().includes(slug.toLowerCase()) ||
            categoryData.categoryName.toLowerCase().includes(spl.category.toLowerCase()))
        ) {
          return true;
        }
        return false;
      }).sort((a, b) => (b.priority || 10) - (a.priority || 10));

      setActiveSpotlights(filtered);
    } catch (_) {}
  }, [categoryData.categorySlug, categoryData.categoryName, slug]);

  const copyCode = (voucherId: string, code?: string) => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopiedCodeId(voucherId);
    setTimeout(() => {
      setCopiedCodeId((prev) => (prev === voucherId ? null : prev));
    }, 3000);
  };

  const handleVote = (id: string, vote: 'yes' | 'no') => {
    setUserVotes((prev) => ({ ...prev, [id]: vote }));
  };

  // Filtered vouchers
  const filteredVouchers = useMemo(() => {
    let list = categoryData.vouchers || [];

    // Filter by tab
    if (activeTab === 'codes') list = list.filter((v) =>v.offerType === 'code');
    else if (activeTab === 'deals') list = list.filter((v) =>v.offerType === 'deal');
    else if (activeTab === 'bank') list = list.filter((v) =>v.offerType === 'bank');

    // Filter by subcategory
    if (selectedSubcategory !== 'all') {
      list = list.filter(
        (v) =>
          v.subcategory?.toLowerCase().includes(selectedSubcategory.toLowerCase()) ||
          v.title.toLowerCase().includes(selectedSubcategory.toLowerCase())
      );
    }

    // Filter by stores
    if (selectedStores.length >0) {
      list = list.filter((v) =>selectedStores.includes(v.storeSlug));
    }

    // Filter by brands
    if (selectedBrands.length >0) {
      list = list.filter((v) =>v.brandSlug && selectedBrands.includes(v.brandSlug));
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.storeName.toLowerCase().includes(q) ||
          (v.code && v.code.toLowerCase().includes(q)) ||
          v.discountBadge.toLowerCase().includes(q) ||
          (v.subcategory && v.subcategory.toLowerCase().includes(q))
      );
    }

    return list;
  }, [categoryData.vouchers, activeTab, selectedSubcategory, selectedStores, selectedBrands, searchQuery]);

  // Color mapping
  const themeClasses = useMemo(() => {
    switch (categoryData.colorPreset) {
      case 'purple':
        return { badge: 'bg-purple-50 text-purple-700 border-purple-200', bg: 'from-purple-500 to-indigo-600' };
      case 'rose':
        return { badge: 'bg-rose-50 text-rose-700 border-rose-200', bg: 'from-pink-500 to-rose-600' };
      case 'orange':
        return { badge: 'bg-orange-50 text-orange-700 border-orange-200', bg: 'from-orange-500 to-amber-600' };
      case 'emerald':
        return { badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', bg: 'from-emerald-500 to-teal-600' };
      case 'amber':
        return { badge: 'bg-amber-50 text-amber-700 border-amber-200', bg: 'from-amber-500 to-yellow-600' };
      case 'blue':
      default:
        return { badge: 'bg-blue-50 text-blue-700 border-blue-200', bg: 'from-blue-600 to-indigo-600' };
    }
  }, [categoryData.colorPreset]);

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-800 font-sans">
      <NotificationBars initialStyleId="notif-3" />
      <Header />

      <main className="flex-1 pb-20">
        {/* Top verified trust ticker */}
        <div className="bg-white border-b border-dealstry-neutral-200 py-1.5 px-4 text-center text-xs text-dealstry-neutral-600 font-medium">
          <div className="max-w-[1480px] mx-auto flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>
              Verified Today &bull; 100% Hand-Tested Vouchers Active for <strong>{categoryData.categoryName}</strong>
            </span>
          </div>
        </div>

      {/* Breadcrumb */}
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-dealstry-neutral-500 flex items-center gap-2">
        <Link href="/"className="hover:text-dealstry-primary">Home</Link>
        <span>/</span>
        <Link href="/categories"className="hover:text-dealstry-primary">Categories</Link>
        <span>/</span>
        <span className="text-dealstry-neutral-800 font-bold">{categoryData.categoryName}</span>
      </div>

      {/* Hero Section */}
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="bg-white border border-dealstry-neutral-200 rounded-deal-md shadow-sm p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              {/* Category Icon Box */}
              <div className="relative">
                <div className={`w-20 h-20 rounded-deal-md bg-gradient-to-br ${themeClasses.bg} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
                  <Layers className="w-10 h-10" />
                </div>
                <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow border border-dealstry-neutral-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h1 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 tracking-tight">
                    {categoryData.categoryName} Deals &amp; Promo Codes
                  </h1>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${themeClasses.badge}`}>
                    <Sparkles className="w-3 h-3" />Catalog Taxonomy
                  </span>
                </div>

                <p className="text-sm text-dealstry-neutral-600 max-w-2xl mb-3">
                  {categoryData.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-dealstry-neutral-500 font-medium">
                  <span className="flex items-center gap-1 text-amber-600 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {categoryData.rating || 4.9} ({categoryData.votesCount?.toLocaleString() || '6,120'} ratings)
                  </span>
                  <span>&bull;</span>
                  <span className="font-semibold text-dealstry-neutral-700">
                    {categoryData.activeDealsCount || 42} Offers Available
                  </span>
                  <span>&bull;</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> {categoryData.verifiedCount || 28} Verified Today
                  </span>
                </div>
              </div>
            </div>

            {/* Right Hero: Cashback Box & CTA */}
            <div className="flex flex-col items-start md:items-end gap-3 flex-shrink-0">
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/80 rounded-xl px-4 py-3 text-left md:text-right">
                <div className="flex items-center md:justify-end gap-1.5 text-xs font-extrabold text-dealstry-primary uppercase tracking-wide">
                  <Zap className="w-3.5 h-3.5 fill-dealstry-primary text-dealstry-primary" />
                  {categoryData.cashbackHeadline || 'Up to 9.5% Real Cashback via Dealstry'}
                </div>
                <div className="text-xs text-dealstry-neutral-600 mt-0.5">
                  {categoryData.cashbackSubtext || 'Transfers directly to your UPI/Bank Account with zero fees'}
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() =>setIsCategorySaved(!isCategorySaved)}
                  className={`p-2.5 rounded-xl border transition-all ${
                    isCategorySaved
                      ? 'border-red-200 bg-red-50 text-red-500'
                      : 'border-dealstry-neutral-200 bg-white text-dealstry-neutral-400 hover:text-dealstry-neutral-600 hover:border-slate-300'
                  }`}
                  title="Save Category to Favorites"
                >
                  <Heart className={`w-4 h-4 ${isCategorySaved ? 'fill-red-500' : ''}`} />
                </button>

                <a
                  href="#deals-stream"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-dealstry-neutral-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-all"
                >
                  Browse {categoryData.categoryName} Deals
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* 4 Quick Metric Pills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-dealstry-neutral-100">
            <div className="bg-dealstry-neutral-50/80 rounded-xl p-3 border border-dealstry-neutral-100">
              <div className="text-xs text-dealstry-neutral-400 font-semibold uppercase tracking-wider">Best Discount Today</div>
              <div className="text-sm font-extrabold text-dealstry-primary mt-0.5">
                {categoryData.badgePromo || 'Up to 80% OFF'}
              </div>
            </div>
            <div className="bg-dealstry-neutral-50/80 rounded-xl p-3 border border-dealstry-neutral-100">
              <div className="text-xs text-dealstry-neutral-400 font-semibold uppercase tracking-wider">Partner Stores</div>
              <div className="text-sm font-extrabold text-dealstry-neutral-800 mt-0.5">
                {categoryData.partnerStores?.length || 8} Authorized Stores
              </div>
            </div>
            <div className="bg-dealstry-neutral-50/80 rounded-xl p-3 border border-dealstry-neutral-100">
              <div className="text-xs text-dealstry-neutral-400 font-semibold uppercase tracking-wider">Verified Offers</div>
              <div className="text-sm font-extrabold text-emerald-600 mt-0.5">
                {categoryData.verifiedCount || 36} Hand-Tested Codes
              </div>
            </div>
            <div className="bg-dealstry-neutral-50/80 rounded-xl p-3 border border-dealstry-neutral-100">
              <div className="text-xs text-dealstry-neutral-400 font-semibold uppercase tracking-wider">Average Savings</div>
              <div className="text-sm font-extrabold text-dealstry-neutral-800 mt-0.5">
                Avg. ₹650 Saved
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subcategories Horizontal Bar */}
      {categoryData.subcategories && categoryData.subcategories.length >0 && (
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="bg-white border border-dealstry-neutral-200 rounded-xl p-3 flex items-center gap-2 overflow-x-auto shadow-xs">
            <span className="text-xs font-bold text-dealstry-neutral-400 uppercase tracking-wider mr-2 flex items-center gap-1 flex-shrink-0">
              <Tag className="w-3.5 h-3.5" />Subcategories:
            </span>
            <button
              type="button"
              onClick={() =>setSelectedSubcategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex-shrink-0 ${
                selectedSubcategory === 'all'
                  ? 'bg-dealstry-primary text-white shadow-xs'
                  : 'bg-dealstry-neutral-100 hover:bg-slate-200 text-dealstry-neutral-700'
              }`}
            >
              All Subcategories
            </button>
            {categoryData.subcategories.map((sub, i) => {
              const isSelected = selectedSubcategory.toLowerCase() === sub.toLowerCase();
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() =>setSelectedSubcategory(isSelected ? 'all' : sub)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex-shrink-0 ${
                    isSelected
                      ? 'bg-dealstry-primary text-white shadow-xs'
                      : 'bg-dealstry-neutral-100 hover:bg-slate-200 text-dealstry-neutral-700'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main 2-Column Content */}
      <div id="deals-stream"className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Left Column: Sidebars & Filters */}
          <div className="lg:col-span-1 space-y-6">

            {/* Filter by Stores */}
            {categoryData.partnerStores && categoryData.partnerStores.length >0 && (
              <div className="bg-white border border-dealstry-neutral-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-extrabold text-xs text-dealstry-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Store className="w-3.5 h-3.5 text-dealstry-primary" />
                    Top Stores
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-dealstry-neutral-100 text-dealstry-neutral-600">
                    {categoryData.partnerStores.length} Stores
                  </span>
                </div>
                <div className="space-y-2">
                  {categoryData.partnerStores.map((store) => {
                    const isChecked = selectedStores.includes(store.slug);
                    return (
                      <label
                        key={store.slug}
                        className="flex items-center justify-between text-xs text-dealstry-neutral-700 hover:text-dealstry-neutral-900 cursor-pointer p-1.5 rounded-lg hover:bg-dealstry-neutral-50 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedStores([...selectedStores, store.slug]);
                              else setSelectedStores(selectedStores.filter((s) =>s !== store.slug));
                            }}
                            className="rounded border-slate-300 text-dealstry-primary focus:ring-dealstry-primary"
                          />
                          <span className="font-medium">{store.name}</span>
                        </span>
                        <span className="text-dealstry-neutral-400 text-[11px] font-mono">{store.dealCount} deals</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Filter by Brands */}
            {categoryData.partnerBrands && categoryData.partnerBrands.length >0 && (
              <div className="bg-white border border-dealstry-neutral-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-extrabold text-xs text-dealstry-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-purple-600" />
                    Top Brands
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-dealstry-neutral-100 text-dealstry-neutral-600">
                    {categoryData.partnerBrands.length} Brands
                  </span>
                </div>
                <div className="space-y-2">
                  {categoryData.partnerBrands.map((brand) => {
                    const isChecked = selectedBrands.includes(brand.slug);
                    return (
                      <label
                        key={brand.slug}
                        className="flex items-center justify-between text-xs text-dealstry-neutral-700 hover:text-dealstry-neutral-900 cursor-pointer p-1.5 rounded-lg hover:bg-dealstry-neutral-50 transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) setSelectedBrands([...selectedBrands, brand.slug]);
                              else setSelectedBrands(selectedBrands.filter((b) =>b !== brand.slug));
                            }}
                            className="rounded border-slate-300 text-dealstry-primary focus:ring-dealstry-primary"
                          />
                          <span className="font-medium">{brand.name}</span>
                        </span>
                        <span className="text-dealstry-neutral-400 text-[11px] font-mono">{brand.dealCount} deals</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bank & Payment Discounts Card (Matched to Store & Brand layout) */}
            {categoryData.bankOffers && categoryData.bankOffers.length >0 && (
              <div className="bg-white border border-dealstry-neutral-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-extrabold text-xs text-dealstry-neutral-900 uppercase tracking-wider flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-dealstry-primary" />
                    Bank &amp; Payment Discounts
                  </div>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">
                    {categoryData.bankOffers.length} CARDS
                  </span>
                </div>
                <div className="space-y-3">
                  {categoryData.bankOffers.map((bo, i) => (
                    <div key={i} className="p-3 bg-dealstry-neutral-50/80 rounded-xl border border-dealstry-neutral-200/80">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-dealstry-neutral-900">{bo.bank}</span>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                          {bo.discount}
                        </span>
                      </div>
                      <p className="text-xs text-dealstry-neutral-600 mb-2 leading-relaxed">{bo.title}</p>
                      <div className="flex items-center justify-between text-[11px] text-dealstry-neutral-500 pt-2 border-t border-dealstry-neutral-200/60">
                        <span>Min Spend: <strong>{bo.minSpend}</strong></span>
                        {bo.code && (
                          <span className="font-mono font-bold text-dealstry-primary bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200">
                            {bo.code}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Filter Tabs, Spotlights & Deal Cards */}
          <div className="lg:col-span-3 space-y-6">

            {/* Filter bar */}
            <div className="bg-white border border-dealstry-neutral-200 rounded-xl p-3 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                <button
                  type="button"
                  onClick={() =>setActiveTab('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all flex items-center gap-1.5 flex-shrink-0 ${
                    activeTab === 'all'
                      ? 'bg-dealstry-neutral-900 text-white shadow-xs'
                      : 'bg-dealstry-neutral-100 text-dealstry-neutral-600 hover:bg-slate-200'
                  }`}
                >
                  All Offers ({categoryData.vouchers?.length || 0})
                </button>
                <button
                  type="button"
                  onClick={() =>setActiveTab('codes')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 ${
                    activeTab === 'codes'
                      ? 'bg-dealstry-neutral-900 text-white shadow-xs'
                      : 'bg-dealstry-neutral-100 text-dealstry-neutral-600 hover:bg-slate-200'
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  Coupons
                </button>
                <button
                  type="button"
                  onClick={() =>setActiveTab('deals')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0 ${
                    activeTab === 'deals'
                      ? 'bg-dealstry-neutral-900 text-white shadow-xs'
                      : 'bg-dealstry-neutral-100 text-dealstry-neutral-600 hover:bg-slate-200'
                  }`}
                >
                  <Percent className="w-3.5 h-3.5" />
                  Deals
                </button>
              </div>

              {/* Search bar */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-dealstry-neutral-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder={`Search in ${categoryData.categoryName}...`}
                  value={searchQuery}
                  onChange={(e) =>setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-dealstry-neutral-50 border border-dealstry-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-dealstry-primary focus:bg-white"
                />
              </div>
            </div>

            {/* Active Spotlight Cards */}
            {activeSpotlights.length >0 && (
              <div className="space-y-4">
                {activeSpotlights.map((spotlight) => {
                  const styling = spotlight.styling || {};
                  const borderColor = styling.borderColor || '#f59e0b';
                  const bgFrom = styling.bgGradientFrom || 'rgba(245, 158, 11, 0.10)';
                  const bgTo = styling.bgGradientTo || '#ffffff';
                  const ribbonBg = styling.ribbonBg || 'linear-gradient(to left, #f59e0b, #d97706)';
                  const ribbonText = styling.ribbonText || '#ffffff';
                  const ribbonTitle = styling.ribbonTitle || 'DEALSTRY EXCLUSIVE • CATEGORY SPOTLIGHT';
                  const badgeBg = styling.discountBadgeBg || '#f59e0b';
                  const badgeText = styling.discountBadgeText || '#000000';
                  const btnBg = styling.btnBg || '#090d16';
                  const btnText = styling.btnText || '#ffffff';

                  const isCopied = copiedCodeId === spotlight.id;
                  const isTermsExpanded = expandedTermsId === spotlight.id;
                  const userVote = userVotes[spotlight.id];

                  return (
                    <div
                      key={spotlight.id}
                      className="relative rounded-deal-md border-2 p-5 shadow-sm overflow-hidden transition-all"
                      style={{
                        borderColor: borderColor,
                        background: `linear-gradient(to right, ${bgFrom}, ${bgTo})`
                      }}
                    >
                      {/* Top Ribbon Badge */}
                      <div
                        className="absolute top-0 right-0 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-bl-xl flex items-center gap-1 shadow-xs"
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
                            <span className="text-emerald-700 text-xs font-bold flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {spotlight.verifiedTime}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-black text-dealstry-neutral-900 leading-snug">
                            {spotlight.title}
                          </h3>

                          <p className="text-xs text-dealstry-neutral-600">
                            Valid on authentic products across authorized partner stores.
                          </p>
                        </div>

                        {/* Action Button */}
                        <div className="flex-shrink-0">
                          {spotlight.code ? (
                            <button
                              type="button"
                              onClick={() =>copyCode(spotlight.id, spotlight.code)}
                              className="w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm hover:scale-105 transition-all group"
                              style={{
                                background: btnBg,
                                color: btnText
                              }}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-4 h-4" />
                                  <span>COPIED: {spotlight.code}</span>
                                </>
                              ) : (
                                <>
                                  <span>SHOW COUPON CODE</span>
                                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                              )}
                            </button>
                          ) : (
                            <a
                              href={spotlight.outboundUrl || '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm hover:scale-105 transition-all group"
                              style={{
                                background: btnBg,
                                color: btnText
                              }}
                            >
                              <span>ACTIVATE DEAL</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                          )}
                          <span className="text-[10px] text-dealstry-neutral-400 block text-center sm:text-right mt-1">
                            Used {(spotlight.usedCount || 1200).toLocaleString()} times
                          </span>
                        </div>
                      </div>

                      {/* Footer: "Did the coupon work?"Widget & Terms toggle */}
                      <div className="mt-4 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-xs text-dealstry-neutral-500">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs sm:text-sm font-bold text-dealstry-neutral-800">
                            {spotlight.code ? 'Did the coupon work?' : 'Did the deal work?'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>handleVote(spotlight.id, 'yes')}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                userVote === 'yes'
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm ring-1 ring-emerald-300'
                                  : 'bg-white border-slate-300 text-dealstry-neutral-700 hover:border-slate-400 hover:bg-dealstry-neutral-50'
                              }`}
                            >
                              <ThumbsUp className={`w-3.5 h-3.5 ${userVote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-dealstry-neutral-600'}`} />
                              <span>Yes</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>handleVote(spotlight.id, 'no')}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                userVote === 'no'
                                  ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-sm ring-1 ring-rose-300'
                                  : 'bg-white border-slate-300 text-dealstry-neutral-700 hover:border-slate-400 hover:bg-dealstry-neutral-50'
                              }`}
                            >
                              <ThumbsDown className={`w-3.5 h-3.5 ${userVote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-dealstry-neutral-600'}`} />
                              <span>No</span>
                            </button>
                          </div>
                          <span className="text-emerald-800 text-[11px] font-bold flex items-center gap-1 ml-1">
                            ✔ {spotlight.yesVotes || 98} people liked this (96% success rate)
                          </span>
                        </div>

                        {spotlight.terms && (
                          <button
                            type="button"
                            onClick={() =>setExpandedTermsId(isTermsExpanded ? null : spotlight.id)}
                            className="text-dealstry-neutral-600 hover:text-dealstry-neutral-900 font-semibold flex items-center gap-1"
                          >
                            <span>Offer Terms &amp; Conditions</span>
                            {isTermsExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </button>
                        )}
                      </div>

                      {isTermsExpanded && spotlight.terms && (
                        <div className="mt-3 pt-3 border-t border-black/10 bg-black/5 -mx-5 -mb-5 p-5 text-xs text-dealstry-neutral-700">
                          <div className="font-bold text-dealstry-neutral-900 mb-1.5">Offer Terms &amp; Conditions:</div>
                          <ul className="list-disc list-inside space-y-1">
                            {spotlight.terms.map((t, i) => (
                              <li key={i}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Deal Cards Stream (Exact Dealstry / GrabOn styling) */}
            <div className="space-y-4">
              {filteredVouchers.length === 0 ? (
                <div className="bg-white border border-dealstry-neutral-200 rounded-xl p-12 text-center">
                  <Tag className="w-10 h-10 text-dealstry-neutral-300 mx-auto mb-3" />
                  <div className="text-sm font-bold text-dealstry-neutral-800 mb-1">No offers found</div>
                  <div className="text-xs text-dealstry-neutral-500 mb-4">
                    No active vouchers match your current filters. Try resetting your search or subcategory.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('all');
                      setSelectedSubcategory('all');
                      setSelectedStores([]);
                      setSelectedBrands([]);
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 rounded-lg bg-dealstry-primary text-white text-xs font-bold shadow-xs hover:bg-orange-600"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                filteredVouchers.map((voucher) => {
                  const isCopied = copiedCodeId === voucher.id;
                  const isExpanded = expandedTermsId === voucher.id;
                  const userVote = userVotes[voucher.id];

                  return (
                    <div
                      key={voucher.id}
                      className="bg-white border border-dealstry-neutral-200 rounded-deal-md p-5 shadow-xs hover:shadow-md transition-all relative overflow-hidden"
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex-1">
                          {/* Badges row */}
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-2.5 py-1 rounded-md text-xs font-black bg-amber-50 text-amber-700 border border-amber-200/80">
                              {voucher.discountBadge}
                            </span>
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                              <CheckCircle2 className="w-3 h-3" /> {voucher.verifiedTime}
                            </span>
                            <span className="text-[11px] font-semibold text-dealstry-neutral-600 bg-dealstry-neutral-100 px-2 py-0.5 rounded-full">
                              Sold by {voucher.storeName}
                            </span>
                            {voucher.subcategory && (
                              <span className="text-[11px] font-medium text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
                                {voucher.subcategory}
                              </span>
                            )}
                          </div>

                          {/* Title */}
                          <h3 className="text-base font-extrabold text-dealstry-neutral-900 leading-snug mb-2">
                            {voucher.title}
                          </h3>

                          {/* Metadata */}
                          <div className="flex flex-wrap items-center gap-3 text-xs text-dealstry-neutral-500">
                            {voucher.minOrder ? (
                              <span>Min Cart Value: <strong>₹{voucher.minOrder.toLocaleString()}</strong></span>
                            ) : (
                              <span>No minimum purchase required</span>
                            )}
                            <span>&bull;</span>
                            <span className="text-dealstry-neutral-400">Used {voucher.usedCount.toLocaleString()} times</span>
                          </div>
                        </div>

                        {/* CTA Button */}
                        <div className="w-full md:w-auto flex flex-col items-stretch md:items-end gap-1.5 flex-shrink-0">
                          {voucher.offerType === 'code' && voucher.code ? (
                            <button
                              type="button"
                              onClick={() =>copyCode(voucher.id, voucher.code)}
                              className="px-6 py-3 rounded-xl bg-dealstry-primary hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 transition-transform active:scale-95"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-4 h-4" />
                                  <span>COPIED: {voucher.code}</span>
                                </>
                              ) : (
                                <>
                                  <Tag className="w-3.5 h-3.5" />
                                  <span>SHOW COUPON CODE</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </>
                              )}
                            </button>
                          ) : (
                            <a
                              href={voucher.outboundUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-6 py-3 rounded-xl bg-dealstry-neutral-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 transition-transform active:scale-95"
                            >
                              <span>ACTIVATE DEAL</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <span className="text-[10px] text-dealstry-neutral-400 text-center md:text-right">
                            {voucher.offerType === 'code' ? '100% Guaranteed Working' : 'Prices already slashed'}
                          </span>

                          {/* Action Icons: Bookmark, Heart, Share */}
                          <CardActionIcons
                            id={voucher.id}
                            type="coupon"
                            onShare={() =>setShareVoucher(voucher)}
                            className="w-full justify-center md:justify-end"
                          />
                        </div>
                      </div>

                      {/* Card Footer: Terms Accordion & Did it work voter */}
                      <div className="mt-4 pt-4 border-t border-dealstry-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-dealstry-neutral-500">
                        {/* Did it work */}
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs sm:text-sm font-bold text-dealstry-neutral-800">
                            {voucher.code ? 'Did the coupon work?' : 'Did the deal work?'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>handleVote(voucher.id, 'yes')}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                userVote === 'yes'
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm ring-1 ring-emerald-300'
                                  : 'bg-white border-slate-300 text-dealstry-neutral-700 hover:border-slate-400 hover:bg-dealstry-neutral-50'
                              }`}
                            >
                              <ThumbsUp className={`w-3.5 h-3.5 ${userVote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-dealstry-neutral-600'}`} />
                              <span>Yes</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>handleVote(voucher.id, 'no')}
                              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                                userVote === 'no'
                                  ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-sm ring-1 ring-rose-300'
                                  : 'bg-white border-slate-300 text-dealstry-neutral-700 hover:border-slate-400 hover:bg-dealstry-neutral-50'
                              }`}
                            >
                              <ThumbsDown className={`w-3.5 h-3.5 ${userVote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-dealstry-neutral-600'}`} />
                              <span>No</span>
                            </button>
                          </div>
                          {userVote && (
                            <span className="text-emerald-700 font-bold text-[11px] ml-1">
                              &bull; Vote recorded!
                            </span>
                          )}
                        </div>

                        {/* Terms toggle */}
                        {voucher.terms && voucher.terms.length >0 && (
                          <div>
                            <button
                              type="button"
                              onClick={() =>setExpandedTermsId(isExpanded ? null : voucher.id)}
                              className="text-dealstry-neutral-500 hover:text-dealstry-neutral-800 font-semibold flex items-center gap-1"
                            >
                              <span>Terms &amp; Details</span>
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Expandable Terms Drawer */}
                      {isExpanded && voucher.terms && (
                        <div className="mt-3 pt-3 border-t border-dealstry-neutral-100 bg-dealstry-neutral-50/80 -mx-5 -mb-5 p-5 text-xs text-dealstry-neutral-600">
                          <div className="font-bold text-dealstry-neutral-800 mb-1.5">Offer Terms &amp; Conditions:</div>
                          <ul className="list-disc list-inside space-y-1">
                            {voucher.terms.map((t, i) => (
                              <li key={i}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Buying Guide & FAQs Accordion */}
            {categoryData.buyingGuide && (
              <div className="bg-white border border-dealstry-neutral-200 rounded-deal-md p-6 sm:p-8 shadow-xs mt-8">
                <div className="mb-6">
                  <h2 className="text-xl font-black text-dealstry-neutral-900 tracking-tight mb-2">
                    {categoryData.buyingGuide.headline}
                  </h2>
                  <p className="text-sm text-dealstry-neutral-600 leading-relaxed">
                    {categoryData.buyingGuide.summary}
                  </p>
                </div>

                {/* 3 Step Savings Guide */}
                {categoryData.buyingGuide.howToSteps && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {categoryData.buyingGuide.howToSteps.map((step) => (
                      <div key={step.step} className="p-4 rounded-xl bg-dealstry-neutral-50 border border-dealstry-neutral-100">
                        <div className="w-7 h-7 rounded-full bg-dealstry-primary text-white font-extrabold text-xs flex items-center justify-center mb-2.5">
                          {step.step}
                        </div>
                        <div className="text-xs font-bold text-dealstry-neutral-900 mb-1">{step.title}</div>
                        <div className="text-xs text-dealstry-neutral-500 leading-relaxed">{step.desc}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* FAQs */}
                {categoryData.buyingGuide.faqs && categoryData.buyingGuide.faqs.length >0 && (
                  <div>
                    <h3 className="text-sm font-extrabold text-dealstry-neutral-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-dealstry-primary" />
                      Frequently Asked Questions
                    </h3>
                    <div className="space-y-3">
                      {categoryData.buyingGuide.faqs.map((faq, idx) => {
                        const isOpen = expandedFaqIndex === idx;
                        return (
                          <div
                            key={idx}
                            className="border border-dealstry-neutral-200 rounded-xl overflow-hidden transition-colors"
                          >
                            <button
                              type="button"
                              onClick={() =>setExpandedFaqIndex(isOpen ? null : idx)}
                              className="w-full text-left px-4 py-3.5 bg-dealstry-neutral-50/60 hover:bg-dealstry-neutral-50 flex items-center justify-between gap-3 text-xs font-bold text-dealstry-neutral-800"
                            >
                              <span>{faq.question}</span>
                              {isOpen ? <ChevronUp className="w-4 h-4 text-dealstry-neutral-400" /> : <ChevronDown className="w-4 h-4 text-dealstry-neutral-400" />}
                            </button>
                            {isOpen && (
                              <div className="px-4 py-3 bg-white text-xs text-dealstry-neutral-600 leading-relaxed border-t border-dealstry-neutral-100">
                                {faq.answer}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      </div>
      </main>

      {/* Share Modal */}
      <ShareModal
        isOpen={!!shareVoucher}
        onClose={() =>setShareVoucher(null)}
        title={shareVoucher?.title || ''}
        shareUrl={shareVoucher ? (typeof window !== 'undefined' ? `${window.location.origin}/coupons/${shareVoucher.id}` : `/coupons/${shareVoucher.id}`) : ''}
        storeName={shareVoucher?.storeName || categoryData.categoryName}
        couponCode={shareVoucher?.code}
      />

      <Footer />
    </div>
  );
}
