'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Header } from '@/components/layout/Header';
import { TrendingNowStrip } from '@/components/discovery/TrendingNowStrip';
import { DealCard } from '@/components/discovery/DealCard';
import { RecentlyViewedStrip } from '@/components/discovery/RecentlyViewedStrip';
import { NewsletterBanner } from '@/components/discovery/NewsletterBanner';
import { TopStoresWidget } from '@/components/discovery/TopStoresWidget';
import { SidebarWidgets } from '@/components/discovery/SidebarWidgets';
import { DotdSidebarWidget } from '@/components/discovery/DotdSidebarWidget';
import { DotdSpotlightHero } from '@/components/discovery/DotdSpotlightHero';
import { CtaLinksMatrix } from '@/components/discovery/CtaLinksMatrix';
import { Footer } from '@/components/layout/Footer';
import { DEALS } from '@/data/mock-data';
import { Sparkles, Sliders, Smartphone, Tablet, Monitor, Sun, Moon, ArrowLeft, Check, Layers } from 'lucide-react';

export function ComponentStudio() {
  const [selectedComp, setSelectedComp] = useState<string>('dotd-hero');
  const [viewportWidth, setViewportWidth] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Live Interactive State Customizers
  const [heroHeadline, setHeroHeadline] = useState('Udemy Special: Every Course from ₹449 Only');
  const [heroPrice, setHeroPrice] = useState(449);
  const [heroMrp, setHeroMrp] = useState(3999);
  const [heroClaimed, setHeroClaimed] = useState(84);
  const [heroCoupon, setHeroCoupon] = useState('TECHDEAL2026');

  const [cardVariant, setCardVariant] = useState<'vertical' | 'coupon'>('vertical');
  const [notifStyle, setNotifStyle] = useState('notif-1');
  const [trendingLimit, setTrendingLimit] = useState(5);

  const componentsList = [
    { id: 'notif-bars', name: '1. Notification Bars (8 Styles)' },
    { id: 'header', name: '2. Header & Search Bar' },
    { id: 'trending-now', name: '3. Trending Now Strip' },
    { id: 'deal-cards', name: '4. Deal & Coupon Cards (Polls)' },
    { id: 'recently-viewed', name: '5. Recently Viewed Strip' },
    { id: 'newsletter', name: '6. Newsletter Banner' },
    { id: 'top-stores', name: '7. Top Stores Widget' },
    { id: 'sidebar-widgets', name: '8. Sidebar Widgets Canvas' },
    { id: 'dotd-sidebar', name: '9. Deal of the Day (Card)' },
    { id: 'dotd-hero', name: '10. Deal of the Day (Spotlight Hero)' },
    { id: 'cta-links', name: '11. CTA-Links Discovery Matrix' },
    { id: 'footer', name: '12. Footer Component' }
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-dealstry-neutral-950 text-white' : 'bg-dealstry-neutral-50 text-dealstry-neutral-900'}`}>
      
      {/* Studio Header Toolbar */}
      <div className="sticky top-0 z-50 bg-white border-b border-dealstry-neutral-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-1.5 rounded-full hover:bg-dealstry-neutral-100 text-dealstry-neutral-600 transition-colors"
            title="Back to App"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-8 h-8 rounded-deal-sm bg-dealstry-primary flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-black text-dealstry-neutral-900 tracking-tight flex items-center gap-2">
              <span>Dealstry Component Studio &amp; Playground</span>
              <span className="px-2 py-0.5 rounded-full bg-dealstry-cta-100 text-amber-900 text-[10px] font-extrabold uppercase">
                Interactive
              </span>
            </h1>
            <span className="text-[11px] text-dealstry-neutral-500">
              Customize, test props, and play with all components from Components.html
            </span>
          </div>
        </div>

        {/* Viewport & Theme Controls */}
        <div className="flex items-center gap-2 bg-dealstry-neutral-100 p-1 rounded-deal-sm">
          <button
            onClick={() => setViewportWidth('desktop')}
            className={`p-1.5 rounded text-xs font-bold flex items-center gap-1 ${
              viewportWidth === 'desktop' ? 'bg-white text-black shadow-sm' : 'text-dealstry-neutral-500'
            }`}
            title="Desktop 100%"
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button
            onClick={() => setViewportWidth('tablet')}
            className={`p-1.5 rounded text-xs font-bold flex items-center gap-1 ${
              viewportWidth === 'tablet' ? 'bg-white text-black shadow-sm' : 'text-dealstry-neutral-500'
            }`}
            title="Tablet 768px"
          >
            <Tablet className="w-4 h-4" />
            <span className="hidden sm:inline">Tablet</span>
          </button>
          <button
            onClick={() => setViewportWidth('mobile')}
            className={`p-1.5 rounded text-xs font-bold flex items-center gap-1 ${
              viewportWidth === 'mobile' ? 'bg-white text-black shadow-sm' : 'text-dealstry-neutral-500'
            }`}
            title="Mobile 390px"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
          <div className="w-[1px] h-4 bg-dealstry-neutral-300 mx-1"></div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1.5 rounded text-xs font-bold text-dealstry-neutral-600 hover:text-dealstry-neutral-900"
            title="Toggle Light/Dark"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-dealstry-cta" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Studio Workspace Layout */}
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Component Navigation & Customization Controls */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Component Selector */}
          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm">
            <span className="text-xs font-extrabold text-dealstry-neutral-400 uppercase tracking-wider block mb-2.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-dealstry-primary" /> Select Component
            </span>
            <div className="space-y-1">
              {componentsList.map(comp => (
                <button
                  key={comp.id}
                  onClick={() => setSelectedComp(comp.id)}
                  className={`w-full text-left px-3 py-2 rounded-deal-sm text-xs font-bold transition-all ${
                    selectedComp === comp.id
                      ? 'bg-dealstry-primary text-white shadow-sm'
                      : 'text-dealstry-neutral-700 hover:bg-dealstry-neutral-100'
                  }`}
                >
                  {comp.name}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Property Controls Panel */}
          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-4 shadow-deal-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-dealstry-neutral-100">
              <Sliders className="w-4 h-4 text-dealstry-secondary" />
              <h3 className="text-xs font-black uppercase tracking-wider text-dealstry-neutral-800">
                Live Customizer Props
              </h3>
            </div>

            {/* Customizer for Deal of the Day Hero */}
            {selectedComp === 'dotd-hero' && (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-dealstry-neutral-500 font-bold mb-1">Headline Text</label>
                  <input
                    type="text"
                    value={heroHeadline}
                    onChange={(e) => setHeroHeadline(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-dealstry-neutral-300 font-medium"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-dealstry-neutral-500 font-bold mb-1">Price (₹)</label>
                    <input
                      type="number"
                      value={heroPrice}
                      onChange={(e) => setHeroPrice(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded border border-dealstry-neutral-300 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-dealstry-neutral-500 font-bold mb-1">MRP (₹)</label>
                    <input
                      type="number"
                      value={heroMrp}
                      onChange={(e) => setHeroMrp(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded border border-dealstry-neutral-300 font-bold"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-dealstry-neutral-500 font-bold mb-1">Claimed % ({heroClaimed}%)</label>
                  <input
                    type="range"
                    min="10"
                    max="99"
                    value={heroClaimed}
                    onChange={(e) => setHeroClaimed(Number(e.target.value))}
                    className="w-full accent-dealstry-primary"
                  />
                </div>
                <div>
                  <label className="block text-dealstry-neutral-500 font-bold mb-1">Coupon Code</label>
                  <input
                    type="text"
                    value={heroCoupon}
                    onChange={(e) => setHeroCoupon(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-dealstry-neutral-300 font-mono font-bold uppercase"
                  />
                </div>
              </div>
            )}

            {/* Customizer for Notification Bars */}
            {selectedComp === 'notif-bars' && (
              <div className="space-y-2 text-xs">
                <label className="block text-dealstry-neutral-500 font-bold">Pick Style (1 to 8):</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <button
                      key={num}
                      onClick={() => setNotifStyle(`notif-${num}`)}
                      className={`py-1.5 rounded font-bold ${
                        notifStyle === `notif-${num}` ? 'bg-dealstry-primary text-white' : 'bg-dealstry-neutral-100 text-dealstry-neutral-700'
                      }`}
                    >
                      Style #{num}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customizer for Deal Cards */}
            {selectedComp === 'deal-cards' && (
              <div className="space-y-3 text-xs">
                <label className="block text-dealstry-neutral-500 font-bold">Card Variant:</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCardVariant('vertical')}
                    className={`flex-1 py-1.5 rounded font-bold ${
                      cardVariant === 'vertical' ? 'bg-dealstry-primary text-white' : 'bg-dealstry-neutral-100'
                    }`}
                  >
                    Vertical (Polls)
                  </button>
                  <button
                    onClick={() => setCardVariant('coupon')}
                    className={`flex-1 py-1.5 rounded font-bold ${
                      cardVariant === 'coupon' ? 'bg-dealstry-primary text-white' : 'bg-dealstry-neutral-100'
                    }`}
                  >
                    Coupon (Scissor)
                  </button>
                </div>
              </div>
            )}

            {/* Customizer for Trending Now */}
            {selectedComp === 'trending-now' && (
              <div className="space-y-2 text-xs">
                <label className="block text-dealstry-neutral-500 font-bold">Items Display Count: {trendingLimit}</label>
                <input
                  type="range"
                  min="2"
                  max="5"
                  value={trendingLimit}
                  onChange={(e) => setTrendingLimit(Number(e.target.value))}
                  className="w-full accent-dealstry-primary"
                />
              </div>
            )}

          </div>

        </div>

        {/* Right Side: Responsive Canvas Stage */}
        <div className="lg:col-span-9">
          <div className="bg-dealstry-neutral-200/60 p-4 sm:p-6 rounded-deal-lg border border-dealstry-neutral-300 min-h-[700px] flex justify-center items-start overflow-x-auto">
            
            <div
              className={`transition-all duration-300 bg-white rounded-deal-md shadow-lg overflow-hidden ${
                viewportWidth === 'desktop' ? 'w-full' :
                viewportWidth === 'tablet' ? 'w-[768px]' :
                'w-[390px]'
              }`}
            >
              
              {/* Component Canvas Render */}
              <div className="p-4 sm:p-6">
                
                {selectedComp === 'notif-bars' && (
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-dealstry-neutral-400 uppercase">Active Notification Bar Preview:</h3>
                    <NotificationBars initialStyleId={notifStyle} allowSwitching={true} />
                  </div>
                )}

                {selectedComp === 'header' && (
                  <Header />
                )}

                {selectedComp === 'trending-now' && (
                  <TrendingNowStrip limit={trendingLimit} />
                )}

                {selectedComp === 'deal-cards' && (
                  <div>
                    <h3 className="text-xs font-bold text-dealstry-neutral-400 uppercase mb-4">
                      {cardVariant === 'vertical' ? 'Vertical Grid with Steal-or-Deal Polls' : 'Coupon Card Variant with Scissor Cutouts'}:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {DEALS.slice(0, 3).map(deal => (
                        <DealCard key={deal.id} deal={deal} variant={cardVariant} />
                      ))}
                    </div>
                  </div>
                )}

                {selectedComp === 'recently-viewed' && (
                  <RecentlyViewedStrip />
                )}

                {selectedComp === 'newsletter' && (
                  <NewsletterBanner />
                )}

                {selectedComp === 'top-stores' && (
                  <TopStoresWidget />
                )}

                {selectedComp === 'sidebar-widgets' && (
                  <div className="max-w-xs mx-auto">
                    <SidebarWidgets />
                  </div>
                )}

                {selectedComp === 'dotd-sidebar' && (
                  <div className="max-w-xs mx-auto">
                    <DotdSidebarWidget />
                  </div>
                )}

                {selectedComp === 'dotd-hero' && (
                  <DotdSpotlightHero
                    headline={heroHeadline}
                    currentPrice={heroPrice}
                    mrp={heroMrp}
                    claimedPercent={heroClaimed}
                    couponCode={heroCoupon}
                  />
                )}

                {selectedComp === 'cta-links' && (
                  <CtaLinksMatrix />
                )}

                {selectedComp === 'footer' && (
                  <Footer />
                )}

              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
