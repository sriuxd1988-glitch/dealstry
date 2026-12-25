'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Header } from '@/components/layout/Header';
import { DealStoriesRow } from '@/components/discovery/DealStoriesRow';
import { TrendingNowStrip } from '@/components/discovery/TrendingNowStrip';
import { DotdSpotlightHero } from '@/components/discovery/DotdSpotlightHero';
import { DealCard } from '@/components/discovery/DealCard';
import { TopStoresWidget } from '@/components/discovery/TopStoresWidget';
import { SidebarWidgets } from '@/components/discovery/SidebarWidgets';
import { DotdSidebarWidget } from '@/components/discovery/DotdSidebarWidget';
import { RecentlyViewedStrip } from '@/components/discovery/RecentlyViewedStrip';
import { NewsletterBanner } from '@/components/discovery/NewsletterBanner';
import { CtaLinksMatrix } from '@/components/discovery/CtaLinksMatrix';
import { Footer } from '@/components/layout/Footer';
import { CouponModal } from '@/components/discovery/CouponModal';
import { DealKarmaModal } from '@/components/discovery/DealKarmaModal';
import { PriceDropAlertModal } from '@/components/discovery/PriceDropAlertModal';
import { SpotlightBannerCard } from '@/components/discovery/SpotlightBannerCard';
import { SpotlightCodeModal } from '@/components/discovery/SpotlightCodeModal';
import { AdSlotBanner } from '@/components/common/AdSlotBanner';
import { DEALS } from '@/data/mock-data';
import { DEFAULT_SPOTLIGHTS, SpotlightDeal } from '@/data/store-landing-data';
import { Deal } from '@/types';
import { Flame, Tag, Sparkles, Clock, AlertTriangle, Filter } from 'lucide-react';

const getDefaultHomepageSpotlights = (): SpotlightDeal[] => {
  return DEFAULT_SPOTLIGHTS
    .filter((s) => s.status === 'active' && (s.target === 'homepage' || s.target === 'sitewide'))
    .sort((a, b) => (b.priority || 10) - (a.priority || 10));
};

export default function HomePage() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'loot' | 'coupon' | 'glitch'>('all');
  const [activeCouponDeal, setActiveCouponDeal] = useState<Deal | null>(null);
  const [activeAlertDeal, setActiveAlertDeal] = useState<Deal | null>(null);
  const [isKarmaModalOpen, setIsKarmaModalOpen] = useState(false);

  // Dynamic Homepage Spotlight Deals & Voting state (pre-initialized to eliminate SSR / reload flicker)
  const [activeSpotlights, setActiveSpotlights] = useState<SpotlightDeal[]>(getDefaultHomepageSpotlights);
  const [selectedHeroIdx, setSelectedHeroIdx] = useState<number>(0);
  const [activeSpotlightModal, setActiveSpotlightModal] = useState<SpotlightDeal | null>(null);
  const [couponVotes, setCouponVotes] = useState<Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem('dealstry_spotlights');
      if (stored) {
        const all: SpotlightDeal[] = JSON.parse(stored);
        if (Array.isArray(all)) {
          const matching = all
            .filter((s) => s.status === 'active' && (s.target === 'homepage' || s.target === 'sitewide'))
            .sort((a, b) => (b.priority || 10) - (a.priority || 10));
          setActiveSpotlights(matching);
        }
      }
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

  const filteredDeals = selectedFilter === 'all'
    ? DEALS
    : selectedFilter === 'loot'
    ? DEALS.filter(d => d.isLoot)
    : selectedFilter === 'coupon'
    ? DEALS.filter(d => !!d.couponCode)
    : DEALS.filter(d => d.dealType === 'glitch' || d.discountPercentage > 75);

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      
      {/* 1. Notification Top Bar */}
      <NotificationBars initialStyleId="notif-1" allowSwitching={true} />

      {/* 2. Main Header */}
      <Header
        onOpenKarmaModal={() => setIsKarmaModalOpen(true)}
      />

      <main className="flex-1 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6 sm:space-y-8">
        
        {/* 3. Daily Loot Stories (Shorts / Instagram Format) */}
        <DealStoriesRow />

        {/* 4. Deal of the Day / Admin Configured Spotlight Hero Banner */}
        {activeSpotlights.length > 0 ? (
          <div className="space-y-3">
            {activeSpotlights.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <span className="text-[11px] font-black uppercase text-dealstry-neutral-500 tracking-wider">
                  Featured Spotlights:
                </span>
                {activeSpotlights.map((spl, idx) => (
                  <button
                    key={spl.id}
                    onClick={() => setSelectedHeroIdx(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      selectedHeroIdx === idx
                        ? 'bg-dealstry-neutral-900 text-white shadow-xs'
                        : 'bg-white border border-dealstry-neutral-200 text-dealstry-neutral-600 hover:bg-dealstry-neutral-100'
                    }`}
                  >
                    {spl.name || spl.title.slice(0, 24) + '...'}
                  </button>
                ))}
              </div>
            )}
            <SpotlightBannerCard
              spotlight={activeSpotlights[selectedHeroIdx] || activeSpotlights[0]}
              couponVotes={couponVotes}
              onVote={handleSpotlightVote}
              onShowCode={(spl) => setActiveSpotlightModal(spl)}
              isHero={true}
            />
          </div>
        ) : (
          <DotdSpotlightHero />
        )}

        {/* 4.1 Live Ad Slot: Homepage Hero Banner (Admin Configurable) */}
        <AdSlotBanner placement="homepage-hero" />

        {/* 5. Trending Deals Now Carousel */}
        <TrendingNowStrip limit={5} />

        {/* 6. Main 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Feed Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Filter Tabs Bar */}
            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-2 sm:p-2.5 flex items-center justify-between gap-2 overflow-x-auto shadow-deal-sm">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setSelectedFilter('all')}
                  className={`px-3 py-1.5 rounded-deal-sm text-xs font-bold transition-all ${
                    selectedFilter === 'all'
                      ? 'bg-dealstry-neutral-900 text-white shadow-sm'
                      : 'text-dealstry-neutral-600 hover:bg-dealstry-neutral-100'
                  }`}
                >
                  All Deals ({DEALS.length})
                </button>
                <button
                  onClick={() => setSelectedFilter('loot')}
                  className={`px-3 py-1.5 rounded-deal-sm text-xs font-bold transition-all flex items-center gap-1 ${
                    selectedFilter === 'loot'
                      ? 'bg-dealstry-primary text-white shadow-sm'
                      : 'text-dealstry-neutral-600 hover:bg-dealstry-primary-50 hover:text-dealstry-primary'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Loot Drops</span>
                </button>
                <button
                  onClick={() => setSelectedFilter('coupon')}
                  className={`px-3 py-1.5 rounded-deal-sm text-xs font-bold transition-all flex items-center gap-1 ${
                    selectedFilter === 'coupon'
                      ? 'bg-dealstry-secondary text-white shadow-sm'
                      : 'text-dealstry-neutral-600 hover:bg-dealstry-secondary-50 hover:text-dealstry-secondary'
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>Coupons</span>
                </button>
                <button
                  onClick={() => setSelectedFilter('glitch')}
                  className={`px-3 py-1.5 rounded-deal-sm text-xs font-bold transition-all flex items-center gap-1 ${
                    selectedFilter === 'glitch'
                      ? 'bg-dealstry-error text-white shadow-sm'
                      : 'text-dealstry-neutral-600 hover:bg-dealstry-error-50 hover:text-dealstry-error'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Glitch Deals</span>
                </button>
              </div>

              <Link
                href="/deals"
                className="text-xs font-bold text-dealstry-primary hover:underline flex items-center gap-1 pr-2"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filters</span>
              </Link>
            </div>

            {/* Bento Grid Deal Cards with Steal-or-Deal Community Polls */}
            <div className="space-y-4">
              {filteredDeals.map((deal, idx) => (
                <React.Fragment key={deal.id}>
                  <DealCard
                    deal={deal}
                    onOpenCouponModal={(d) => setActiveCouponDeal(d)}
                    onOpenPriceAlertModal={(d) => setActiveAlertDeal(d)}
                  />
                  {idx === 2 && (
                    <AdSlotBanner placement="deals-feed" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Top Stores Quick Navigation Grid */}
            <TopStoresWidget limit={8} />

            {/* Recently Viewed Strip */}
            <RecentlyViewedStrip />

            {/* High-Conversion Newsletter Banner */}
            <NewsletterBanner />

          </div>

          {/* Right Sidebar Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Deal of the Day Spotify Sidebar Card */}
            <DotdSidebarWidget />

            {/* Sidebar Widgets (Categories, Live Activity, Telegram Alerts) */}
            <SidebarWidgets onOpenPriceAlertModal={() => setActiveAlertDeal(DEALS[0])} />

          </div>

        </div>

        {/* 7. CTA Links Discovery Matrix */}
        <CtaLinksMatrix />

      </main>

      {/* Sitewide Footer Banner */}
      <AdSlotBanner placement="sitewide-footer" className="px-4 sm:px-6 lg:px-8 max-w-[1480px] mx-auto" />

      {/* 8. Global Multi-Column Footer */}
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

      <DealKarmaModal
        isOpen={isKarmaModalOpen}
        onClose={() => setIsKarmaModalOpen(false)}
      />

      {/* Spotlight Coupon Code Modal with 3s Auto-Redirect & Voting */}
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
