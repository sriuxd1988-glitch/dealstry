'use client';

import React from 'react';
import Link from 'next/link';
import { DEALS } from '@/data/mock-data';
import { formatINR } from '@/lib/utils';
import { Flame, Clock, ShieldCheck, ArrowRight, ArrowUpRight } from 'lucide-react';

interface TrendingNowStripProps {
  title?: string;
  subtitle?: string;
  limit?: number;
}

export function TrendingNowStrip({
  title = 'Trending Deals Today',
  subtitle = 'Ranked by live claims and community upvotes in the last 2 hours',
  limit = 5
}: TrendingNowStripProps) {
  const trendingDeals = DEALS.slice(0, limit);

  return (
    <section className="py-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-dealstry-primary text-white">
              <Flame className="w-4 h-4 fill-white" />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-dealstry-neutral-900 tracking-tight">
              {title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-dealstry-neutral-500 mt-0.5">
            {subtitle}
          </p>
        </div>
        <Link
          href="/deals?filter=trending"
          className="text-xs sm:text-sm font-bold text-dealstry-primary hover:text-dealstry-primary-700 flex items-center gap-1 group"
        >
          <span>See All Ranked</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Horizontal Cards Rail */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {trendingDeals.map((deal, index) => (
          <div
            key={deal.id}
            className="group bg-white rounded-deal-md border border-dealstry-neutral-200 hover:border-dealstry-primary/40 shadow-deal-sm hover:shadow-deal-md transition-all duration-200 flex flex-col justify-between overflow-hidden relative"
          >
            {/* Rank Badge */}
            <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1">
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-black tracking-wider ${
                index === 0 ? 'bg-amber-400 text-black shadow-sm' :
                index === 1 ? 'bg-slate-300 text-slate-800' :
                index === 2 ? 'bg-amber-700 text-white' :
                'bg-dealstry-neutral-900 text-white'
              }`}>
                #{index + 1}
              </span>
              {deal.isLoot && (
                <span className="px-2 py-0.5 rounded-full bg-dealstry-primary text-white text-[10px] font-extrabold uppercase">
                  LOOT
                </span>
              )}
            </div>

            {/* Product Image */}
            <div className="relative w-full aspect-[4/3] bg-dealstry-neutral-100 overflow-hidden">
              <img
                src={deal.image}
                alt={deal.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-[10px] font-semibold text-white flex items-center gap-1">
                <Clock className="w-3 h-3 text-dealstry-cta" />
                <span>Ends soon</span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-3.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-dealstry-neutral-500 uppercase tracking-wider">
                    {deal.store.name}
                  </span>
                  <span className="text-dealstry-success-800 text-[11px] font-extrabold flex items-center gap-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> 98%
                  </span>
                </div>

                <Link href={`/deals/${deal.slug}`} className="block">
                  <h3 className="text-xs sm:text-sm font-bold text-dealstry-neutral-900 group-hover:text-dealstry-primary line-clamp-2 transition-colors">
                    {deal.title}
                  </h3>
                </Link>
              </div>

              {/* Price & CTA Stack */}
              <div className="mt-3 pt-3 border-t border-dealstry-neutral-100">
                <div className="flex items-baseline justify-between mb-2.5">
                  <div>
                    <span className="text-base font-black text-dealstry-neutral-900">
                      {formatINR(deal.currentPrice)}
                    </span>
                    <span className="text-[11px] line-through text-dealstry-neutral-400 ml-1.5">
                      {formatINR(deal.mrp)}
                    </span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded bg-dealstry-primary-50 text-dealstry-primary text-xs font-black">
                    {deal.discountPercentage}% OFF
                  </span>
                </div>

                <Link
                  href={`/deals/${deal.slug}`}
                  className="w-full py-2 rounded-deal-sm bg-dealstry-neutral-900 hover:bg-dealstry-primary text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Grab Deal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
