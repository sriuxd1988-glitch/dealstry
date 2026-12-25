'use client';

import React from 'react';
import Link from 'next/link';
import { STORES, BRANDS, CATEGORIES } from '@/data/mock-data';
import { Store, Tag, Sparkles, Layers, ArrowUpRight } from 'lucide-react';

export function CtaLinksMatrix() {
  const occasions = [
    { name: 'Diwali Mega Sale', slug: 'diwali' },
    { name: 'Big Billion Days', slug: 'bbd' },
    { name: 'Great Indian Festival', slug: 'gif' },
    { name: 'Republic Day Offers', slug: 'republic-day' },
    { name: 'Midnight Loot Hours', slug: 'midnight-loot' },
    { name: 'End of Season Sale', slug: 'eoss' },
    { name: 'Electronics Glitch Deals', slug: 'glitches' },
    { name: 'Fashion Clearance Under ₹499', slug: 'under-499' }
  ];

  return (
    <section className="py-10 border-t border-dealstry-neutral-200">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-black text-dealstry-neutral-900 tracking-tight">
          Explore Deals Across Your Favorite Places
        </h2>
        <p className="text-xs sm:text-sm text-dealstry-neutral-500 mt-1">
          Instant access to India&apos;s most popular merchant hubs, official brand stores, festive sales, and department categories.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Column 1: Epic Stores */}
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
          <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-dealstry-neutral-100">
            <Store className="w-4 h-4 text-dealstry-primary" />
            <h3 className="text-sm font-black text-dealstry-neutral-900 uppercase tracking-wider">
              Epic Stores
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STORES.map(store => (
              <Link
                key={store.id}
                href={`/deals?store=${store.slug}`}
                className="px-2.5 py-1.5 rounded-deal-sm bg-dealstry-neutral-100 hover:bg-dealstry-primary-50 text-dealstry-neutral-700 hover:text-dealstry-primary text-xs font-semibold transition-colors flex items-center gap-1 group"
              >
                <span>{store.name}</span>
                <span className="text-[10px] text-dealstry-neutral-400 group-hover:text-dealstry-primary">({store.dealCount})</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Column 2: Brands */}
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
          <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-dealstry-neutral-100">
            <Tag className="w-4 h-4 text-dealstry-secondary" />
            <h3 className="text-sm font-black text-dealstry-neutral-900 uppercase tracking-wider">
              Popular Brands
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BRANDS.map(brand => (
              <Link
                key={brand.id}
                href={`/deals?brand=${brand.slug}`}
                className="px-2.5 py-1.5 rounded-deal-sm bg-dealstry-neutral-100 hover:bg-dealstry-secondary-50 text-dealstry-neutral-700 hover:text-dealstry-secondary text-xs font-semibold transition-colors flex items-center gap-1 group"
              >
                <span>{brand.name}</span>
                <span className="text-[10px] text-dealstry-neutral-400 group-hover:text-dealstry-secondary">({brand.dealCount})</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Special Occasions */}
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
          <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-dealstry-neutral-100">
            <Sparkles className="w-4 h-4 text-dealstry-cta" />
            <h3 className="text-sm font-black text-dealstry-neutral-900 uppercase tracking-wider">
              Sale Occasions
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {occasions.map(occ => (
              <Link
                key={occ.slug}
                href={`/deals?occasion=${occ.slug}`}
                className="px-2.5 py-1.5 rounded-deal-sm bg-dealstry-neutral-100 hover:bg-amber-50 text-dealstry-neutral-700 hover:text-amber-700 text-xs font-semibold transition-colors flex items-center gap-1"
              >
                <span>{occ.name}</span>
                <ArrowUpRight className="w-3 h-3 text-dealstry-neutral-400" />
              </Link>
            ))}
          </div>
        </div>

        {/* Column 4: Deal Categories */}
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
          <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-dealstry-neutral-100">
            <Layers className="w-4 h-4 text-dealstry-success-600" />
            <h3 className="text-sm font-black text-dealstry-neutral-900 uppercase tracking-wider">
              Departments
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                href={`/deals?category=${cat.slug}`}
                className="px-2.5 py-1.5 rounded-deal-sm bg-dealstry-neutral-100 hover:bg-emerald-50 text-dealstry-neutral-700 hover:text-emerald-700 text-xs font-semibold transition-colors flex items-center gap-1 group"
              >
                <span>{cat.name}</span>
                <span className="text-[10px] text-dealstry-neutral-400 group-hover:text-emerald-600">({cat.dealCount})</span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
