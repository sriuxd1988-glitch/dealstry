'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DEALS } from '@/data/mock-data';
import { formatINR } from '@/lib/utils';
import { History, X, ArrowUpRight } from 'lucide-react';

export function RecentlyViewedStrip() {
  const [items, setItems] = useState(DEALS.slice(0, 4));

  if (items.length === 0) return null;

  return (
    <section className="py-6 border-t border-dealstry-neutral-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-dealstry-neutral-500" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-dealstry-neutral-800">
            Recently Viewed by You
          </h3>
        </div>
        <button
          onClick={() => setItems([])}
          className="text-xs text-dealstry-neutral-400 hover:text-dealstry-neutral-700 font-semibold"
        >
          Clear History
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {items.map(deal => (
          <Link
            key={deal.id}
            href={`/deals/${deal.slug}`}
            className="flex items-center gap-3 p-2.5 rounded-deal-md bg-white border border-dealstry-neutral-200 hover:border-dealstry-primary/30 shadow-deal-sm hover:shadow-deal-md transition-all group"
          >
            <img
              src={deal.image}
              alt={deal.title}
              className="w-12 h-12 rounded-deal-sm object-cover flex-shrink-0 border border-dealstry-neutral-100"
            />
            <div className="min-w-0 flex-1">
              <span className="text-[10px] font-bold text-dealstry-neutral-400 uppercase truncate block">
                {deal.store.name}
              </span>
              <h4 className="text-xs font-bold text-dealstry-neutral-900 group-hover:text-dealstry-primary truncate">
                {deal.title}
              </h4>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-xs font-black text-dealstry-neutral-900">
                  {formatINR(deal.currentPrice)}
                </span>
                <span className="text-[10px] text-dealstry-primary font-bold">
                  {deal.discountPercentage}% off
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
