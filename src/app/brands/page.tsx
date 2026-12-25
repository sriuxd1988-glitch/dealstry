'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { BRANDS } from '@/data/mock-data';
import { BRAND_LANDING_DATA } from '@/data/brand-landing-data';
import { Sparkles, ShieldCheck, ArrowRight, Search, Building2, Store, Tag } from 'lucide-react';

const ALPHABETS = ['ALL', '0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

export default function BrandsDirectoryPage() {
  const [selectedLetter, setSelectedLetter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [customBrands, setCustomBrands] = useState<any[]>([]);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('dealstry_custom_brands');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCustomBrands(parsed);
        }
      }
    } catch (_) {}
  }, []);

  const allBrands = useMemo(() => {
    const customSlugs = new Set(customBrands.map((c) => c.slug?.toLowerCase()));
    const merged = [...customBrands];

    BRANDS.forEach((b) => {
      if (!customSlugs.has(b.slug.toLowerCase())) {
        const landing = BRAND_LANDING_DATA[b.slug];
        merged.push({
          id: b.id || b.slug,
          name: b.name,
          slug: b.slug,
          logo: b.logo,
          category: b.category,
          verified: b.verified !== false,
          dealCount: b.dealCount || 24,
          description: landing?.description || `${b.name} genuine deals and multi-store coupons.`,
          retailers: landing?.retailers || [
            { name: `${b.name} Official` },
            { name: 'Myntra' },
            { name: 'Amazon' }
          ]
        });
      }
    });

    return merged;
  }, [customBrands]);

  // Categories list
  const categories = useMemo(() => {
    const set = new Set<string>();
    allBrands.forEach((b) => {
      if (b.category) set.add(b.category);
    });
    return ['ALL', ...Array.from(set)];
  }, [allBrands]);

  // Filtered brands
  const filteredBrands = useMemo(() => {
    return allBrands.filter((b) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = b.name?.toLowerCase().includes(q);
        const matchCat = b.category?.toLowerCase().includes(q);
        const matchSlug = b.slug?.toLowerCase().includes(q);
        if (!matchName && !matchCat && !matchSlug) return false;
      }

      // 2. Alphabet Filter
      if (selectedLetter !== 'ALL') {
        const firstChar = b.name?.trim().charAt(0).toUpperCase() || '';
        if (selectedLetter === '0-9') {
          if (!/^[0-9]/.test(firstChar)) return false;
        } else {
          if (firstChar !== selectedLetter) return false;
        }
      }

      // 3. Category Filter
      if (selectedCategory !== 'ALL') {
        if (b.category !== selectedCategory) return false;
      }

      return true;
    });
  }, [allBrands, searchQuery, selectedLetter, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-800">
      <NotificationBars initialStyleId="notif-5" />
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700">
              Multi-Store Price Engine
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 tracking-tight">
            Brands &amp; Manufacturers Directory
          </h1>
          <p className="text-xs sm:text-sm text-dealstry-neutral-500 mt-1 max-w-3xl">
            Compare verified deals, authentic stockist prices, and promo codes for India&apos;s leading brands across Nike, Samsung, Apple, boAt, and partner stores.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-dealstry-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brands by name, category, or keyword (e.g. Nike, Footwear, Audio)..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-dealstry-neutral-200 focus:outline-none focus:border-dealstry-primary focus:ring-1 focus:ring-dealstry-primary"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 text-xs rounded-xl border border-dealstry-neutral-200 bg-white font-semibold text-dealstry-neutral-700 focus:outline-none focus:border-dealstry-primary"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'ALL' ? 'All Categories' : c}
                </option>
              ))}
            </select>
          </div>

          {/* Alphabetical Filter Bar (ALL, 0-9, A-Z) */}
          <div className="flex items-center gap-1 overflow-x-auto pt-3 border-t border-dealstry-neutral-100 pb-1">
            {ALPHABETS.map((letter) => {
              const isActive = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(letter)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-dealstry-primary text-white shadow-sm'
                      : 'text-dealstry-neutral-600 hover:bg-dealstry-neutral-100'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBrands.length === 0 ? (
            <div className="col-span-full bg-white rounded-deal-md border border-dealstry-neutral-200 p-12 text-center">
              <Tag className="w-10 h-10 mx-auto mb-3 text-dealstry-neutral-400" />
              <h3 className="font-bold text-dealstry-neutral-900 text-base mb-1">No brands found</h3>
              <p className="text-xs text-dealstry-neutral-500 max-w-sm mx-auto mb-4">
                Try adjusting your search query or choosing another alphabet letter.
              </p>
              <button
                onClick={() => {
                  setSelectedLetter('ALL');
                  setSearchQuery('');
                  setSelectedCategory('ALL');
                }}
                className="px-4 py-2 bg-dealstry-primary text-white rounded-xl text-xs font-bold hover:bg-dealstry-primary/95 transition-colors shadow-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredBrands.map((brand) => (
              <div
                key={brand.id || brand.slug}
                className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-sm hover:shadow-md hover:border-dealstry-primary/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-14 h-14 rounded-xl bg-dealstry-neutral-50 border border-dealstry-neutral-200 p-1.5 flex items-center justify-center flex-shrink-0">
                      {brand.logo ? (
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          className="max-w-full max-h-full object-contain rounded"
                        />
                      ) : (
                        <span className="text-lg font-black text-dealstry-primary">{brand.name.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    {brand.verified !== false && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                        <ShieldCheck className="w-3 h-3" /> Genuine Brand
                      </span>
                    )}
                  </div>

                  <Link href={`/brands/${brand.slug}`}>
                    <h3 className="text-base font-black text-dealstry-neutral-900 mb-1 hover:text-dealstry-primary transition-colors">
                      {brand.name}
                    </h3>
                  </Link>

                  <span className="text-xs font-bold text-dealstry-primary block mb-2">
                    {brand.category}
                  </span>

                  <p className="text-xs text-dealstry-neutral-500 line-clamp-2 mb-3">
                    {brand.description}
                  </p>

                  {/* Stockists badges */}
                  {brand.retailers && brand.retailers.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap mb-2">
                      <span className="text-[10px] font-bold text-dealstry-neutral-400">Sold at:</span>
                      {brand.retailers.slice(0, 3).map((r: any, idx: number) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 bg-dealstry-neutral-100 rounded text-dealstry-neutral-600 font-semibold">
                          {r.name}
                        </span>
                      ))}
                      {brand.retailers.length > 3 && (
                        <span className="text-[10px] text-dealstry-neutral-400 font-semibold">
                          +{brand.retailers.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-dealstry-neutral-100 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-dealstry-neutral-700">
                    {brand.dealCount || 20} Active Deals
                  </span>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="px-3.5 py-1.5 rounded-xl bg-dealstry-neutral-900 hover:bg-dealstry-primary text-white text-xs font-bold flex items-center gap-1 transition-colors shadow-sm"
                  >
                    <span>View Brand</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
