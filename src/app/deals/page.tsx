'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { DealCard } from '@/components/discovery/DealCard';
import { CouponModal } from '@/components/discovery/CouponModal';
import { PriceDropAlertModal } from '@/components/discovery/PriceDropAlertModal';
import { SpotlightBannerCard } from '@/components/discovery/SpotlightBannerCard';
import { SpotlightCodeModal } from '@/components/discovery/SpotlightCodeModal';
import { DEALS, STORES, CATEGORIES } from '@/data/mock-data';
import { DEFAULT_SPOTLIGHTS, SpotlightDeal } from '@/data/store-landing-data';
import { Deal } from '@/types';
import { Filter, Sliders, X, Flame, Tag, Check, Sparkles, ArrowUpDown } from 'lucide-react';

export default function DealsCatalogPage() {
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterMode, setFilterMode] = useState<string>('');
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<'discount' | 'price-asc' | 'price-desc' | 'popular'>('popular');

  const [activeCouponDeal, setActiveCouponDeal] = useState<Deal | null>(null);
  const [activeAlertDeal, setActiveAlertDeal] = useState<Deal | null>(null);
  const [allDealsList, setAllDealsList] = useState<Deal[]>(DEALS);

  // Sitewide Spotlights & Voting state
  const [sitewideSpotlights, setSitewideSpotlights] = useState<SpotlightDeal[]>([]);
  const [activeSpotlightModal, setActiveSpotlightModal] = useState<SpotlightDeal | null>(null);
  const [couponVotes, setCouponVotes] = useState<Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>>({});

  useEffect(() => {
    try {
      const savedDeals = localStorage.getItem('dealstry_admin_custom_deals');
      if (savedDeals) {
        const custom = JSON.parse(savedDeals);
        if (Array.isArray(custom) && custom.length > 0) {
          const formatted: Deal[] = custom
            .filter((c: any) => !c.status || c.status === 'published' || c.status === 'active')
            .map((c: any) => ({
            id: c.id,
            title: c.title,
            slug: c.slug || c.id,
            store: {
              id: 'store-' + (c.storeSlug || 'store'),
              name: c.storeName || 'Amazon India',
              slug: c.storeSlug || 'amazon',
              logo: c.storeLogo || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
              dealCount: 15,
              category: c.category || 'Shopping',
              websiteUrl: c.outboundUrl || 'https://www.google.com',
            },
            brand: c.brandName ? {
              id: 'brand-' + (c.brandSlug || 'brand'),
              name: c.brandName,
              slug: c.brandSlug || c.brandName.toLowerCase(),
              logo: c.image,
              category: c.category,
              verified: true,
              dealCount: 10,
            } : undefined,
            category: c.category,
            image: c.image,
            currentPrice: Number(c.currentPrice) || 0,
            mrp: Number(c.mrp) || Number(c.currentPrice) || 0,
            discountPercentage: Number(c.discountPercentage) || 0,
            couponCode: c.couponCode,
            dealType: c.dealType || 'deal',
            status: c.status === 'published' ? 'active' : c.status === 'expired' ? 'expired' : 'scheduled',
            verified: true,
            trustScore: c.trustScore || 98,
            stealVotes: 120,
            mehVotes: 5,
            savesCount: 45,
            clicksCount: 88,
            isLoot: c.dealType === 'loot',
            isGlitch: c.dealType === 'glitch',
            outboundUrl: c.outboundUrl || 'https://www.google.com',
            description: c.description || '',
            createdAt: c.createdAt || '2026-11-12',
          }));
          setAllDealsList(formatted);
        }
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('dealstry_spotlights');
      const all: SpotlightDeal[] = stored ? JSON.parse(stored) : DEFAULT_SPOTLIGHTS;
      const matching = all
        .filter((s) => s.status === 'active' && s.target === 'sitewide')
        .sort((a, b) => (b.priority || 10) - (a.priority || 10));
      setSitewideSpotlights(matching);
    } catch (_) {}

    try {
      const sp = new URLSearchParams(window.location.search);
      const qSearch = sp.get('search') || '';
      const qStore = sp.get('store') || '';
      const qCat = sp.get('category') || '';
      const qFilter = sp.get('filter') || '';
      if (qSearch) setSearchTerm(qSearch);
      if (qStore) setSelectedStores([qStore]);
      if (qCat) {
        const matchedCat = CATEGORIES.find((c) => c.slug.toLowerCase() === qCat.toLowerCase() || c.name.toLowerCase() === qCat.toLowerCase());
        setSelectedCategories([matchedCat ? matchedCat.name : qCat]);
      }
      if (qFilter) setFilterMode(qFilter);
    } catch (_) {}

    try {
      const savedVotes = localStorage.getItem('dealstry_coupon_votes');
      if (savedVotes) {
        setCouponVotes(JSON.parse(savedVotes));
      }
    } catch (_) {}
  }, []);

  const handleSpotlightVote = (voucherId: string, voteType: 'yes' | 'no', defaultYes = 143, defaultNo = 4) => {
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

  const toggleStore = (slug: string) => {
    setSelectedStores(prev =>
      prev.includes(slug) ? prev.filter(s => s !== slug) : [...prev, slug]
    );
  };

  const toggleCategory = (slug: string) => {
    setSelectedCategories(prev =>
      prev.includes(slug) ? prev.filter(c => c !== slug) : [...prev, slug]
    );
  };

  const resetFilters = () => {
    setSelectedStores([]);
    setSelectedCategories([]);
    setSearchTerm('');
    setFilterMode('');
    setMinDiscount(0);
    setMaxPrice(100000);
  };

  // Filter deals
  let filtered = allDealsList.filter(deal => {
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      const hit =
        deal.title.toLowerCase().includes(q) ||
        deal.store.name.toLowerCase().includes(q) ||
        deal.category.toLowerCase().includes(q) ||
        (deal.brand?.name || '').toLowerCase().includes(q);
      if (!hit) return false;
    }
    if (filterMode === 'loot' && !deal.isLoot) return false;
    if (filterMode === 'glitch' && !deal.isGlitch) return false;
    if (filterMode === 'coupon' && !deal.couponCode) return false;
    if (selectedStores.length > 0 && !selectedStores.includes(deal.store.slug)) return false;
    if (selectedCategories.length > 0 && !selectedCategories.includes(deal.category)) return false;
    if (deal.discountPercentage < minDiscount) return false;
    if (deal.currentPrice > maxPrice) return false;
    return true;
  });

  // Sort deals
  filtered.sort((a, b) => {
    if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
    if (sortBy === 'price-asc') return a.currentPrice - b.currentPrice;
    if (sortBy === 'price-desc') return b.currentPrice - a.currentPrice;
    return (b.stealVotes + b.clicksCount) - (a.stealVotes + a.clicksCount);
  });

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      
      <NotificationBars initialStyleId="notif-3" />
      <Header />

      <main className="flex-1 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Page Title & Active Count */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-dealstry-neutral-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 tracking-tight">
              All Verified Deals &amp; Coupons
            </h1>
            <p className="text-xs sm:text-sm text-dealstry-neutral-500 mt-1">
              Showing <strong>{filtered.length}</strong> active offers across India&apos;s leading shopping destinations.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-dealstry-neutral-500">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 rounded-deal-sm border border-dealstry-neutral-300 bg-white text-xs font-bold text-dealstry-neutral-800"
            >
              <option value="popular">Most Popular / Steal Votes</option>
              <option value="discount">Highest Discount %</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* 2-Column Layout: Sidebar Filters + Deal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Faceted Filter Panel (3 cols) */}
          <div className="lg:col-span-3 space-y-6 bg-white p-5 rounded-deal-md border border-dealstry-neutral-200 shadow-deal-sm">
            <div className="flex items-center justify-between pb-3 border-b border-dealstry-neutral-100">
              <span className="text-xs font-black uppercase tracking-wider text-dealstry-neutral-900 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-dealstry-primary" /> Filter Offers
              </span>
              {(selectedStores.length > 0 || selectedCategories.length > 0 || minDiscount > 0) && (
                <button
                  onClick={resetFilters}
                  className="text-xs font-bold text-dealstry-primary hover:underline"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* Filter: Discount Tier */}
            <div>
              <span className="text-xs font-bold text-dealstry-neutral-700 block mb-2">
                Minimum Discount
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {[0, 30, 50, 70].map(disc => (
                  <button
                    key={disc}
                    onClick={() => setMinDiscount(disc)}
                    className={`py-1.5 px-2 rounded-deal-sm text-xs font-bold transition-colors ${
                      minDiscount === disc
                        ? 'bg-dealstry-primary text-white shadow-sm'
                        : 'bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-700'
                    }`}
                  >
                    {disc === 0 ? 'Any Discount' : `${disc}%+ Off`}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter: Stores */}
            <div>
              <span className="text-xs font-bold text-dealstry-neutral-700 block mb-2">
                Filter by Store
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {STORES.map(store => (
                  <label key={store.id} className="flex items-center gap-2 text-xs font-medium text-dealstry-neutral-700 cursor-pointer hover:text-dealstry-neutral-900">
                    <input
                      type="checkbox"
                      checked={selectedStores.includes(store.slug)}
                      onChange={() => toggleStore(store.slug)}
                      className="rounded text-dealstry-primary focus:ring-dealstry-primary w-4 h-4"
                    />
                    <span className="truncate">{store.name}</span>
                    <span className="text-[10px] text-dealstry-neutral-400 ml-auto">({store.dealCount})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Filter: Categories */}
            <div>
              <span className="text-xs font-bold text-dealstry-neutral-700 block mb-2">
                Department
              </span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {CATEGORIES.map(cat => (
                  <label key={cat.id} className="flex items-center gap-2 text-xs font-medium text-dealstry-neutral-700 cursor-pointer hover:text-dealstry-neutral-900">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.slug)}
                      onChange={() => toggleCategory(cat.slug)}
                      className="rounded text-dealstry-primary focus:ring-dealstry-primary w-4 h-4"
                    />
                    <span className="truncate">{cat.name}</span>
                    <span className="text-[10px] text-dealstry-neutral-400 ml-auto">({cat.dealCount})</span>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Deal Cards Grid (9 cols) */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Sitewide Pinned Spotlight Offer */}
            {sitewideSpotlights.length > 0 && (
              <SpotlightBannerCard
                spotlight={sitewideSpotlights[0]}
                couponVotes={couponVotes}
                onVote={handleSpotlightVote}
                onShowCode={(spl) => setActiveSpotlightModal(spl)}
                isHero={false}
              />
            )}

            {filtered.length === 0 ? (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-dealstry-neutral-100 mx-auto flex items-center justify-center text-dealstry-neutral-400">
                  <Filter className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black text-dealstry-neutral-900">No Deals Match Your Filters</h3>
                <p className="text-xs text-dealstry-neutral-500 max-w-sm mx-auto">
                  Try lowering your minimum discount or clearing store filters to discover more active loot drops.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-deal-sm bg-dealstry-primary text-white font-bold text-xs"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map(deal => (
                  <DealCard
                    key={deal.id}
                    deal={deal}
                    onOpenCouponModal={(d) => setActiveCouponDeal(d)}
                    onOpenPriceAlertModal={(d) => setActiveAlertDeal(d)}
                  />
                ))}
              </div>
            )}

          </div>

        </div>

      </main>

      <Footer />

      {/* Modals */}
      <CouponModal
        deal={activeCouponDeal}
        onClose={() => setActiveCouponDeal(null)}
      />

      <PriceDropAlertModal
        deal={activeAlertDeal}
        onClose={() => setActiveAlertDeal(null)}
      />

      {/* Sitewide Spotlight Deal Modal */}
      <SpotlightCodeModal
        spotlight={activeSpotlightModal}
        onClose={() => setActiveSpotlightModal(null)}
        couponVotes={couponVotes}
        onVote={handleSpotlightVote}
        storeName={activeSpotlightModal?.name || 'Dealstry Verified Partner'}
      />

    </div>
  );
}
