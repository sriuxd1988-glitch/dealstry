'use client';

import React, { useState } from 'react';
import { PricePoint } from '@/types';
import { formatINR } from '@/lib/utils';
import { TrendingDown, Sparkles, Clock, ShieldCheck } from 'lucide-react';

interface PriceHistoryScrubberProps {
  history: PricePoint[];
  currentPrice: number;
  mrp: number;
}

export function PriceHistoryScrubber({ history, currentPrice, mrp }: PriceHistoryScrubberProps) {
  const [activeRange, setActiveRange] = useState<'30' | '60' | '90'>('90');
  const [hoveredPoint, setHoveredPoint] = useState<PricePoint | null>(null);

  const lowestPrice = Math.min(...history.map(h => h.price), currentPrice);
  const highestPrice = Math.max(...history.map(h => h.price), mrp);
  const isAllTimeLow = currentPrice <= lowestPrice;

  return (
    <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-dealstry-success-600" />
            <h3 className="text-base font-black text-dealstry-neutral-900 tracking-tight">
              Interactive Price History Radar
            </h3>
            {isAllTimeLow && (
              <span className="px-2 py-0.5 rounded-full bg-dealstry-success-50 text-dealstry-success-700 text-xs font-black uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-dealstry-success-600" /> All-Time Low
              </span>
            )}
          </div>
          <p className="text-xs text-dealstry-neutral-500 mt-0.5">
            Verified historical prices tracked directly from retailer product pages.
          </p>
        </div>

        {/* Range switcher */}
        <div className="flex items-center bg-dealstry-neutral-100 p-1 rounded-deal-full text-xs font-bold text-dealstry-neutral-600">
          {(['30', '60', '90'] as const).map(range => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              className={`px-3 py-1 rounded-deal-full transition-colors ${
                activeRange === range ? 'bg-white text-dealstry-neutral-900 shadow-sm' : 'hover:text-dealstry-neutral-900'
              }`}
            >
              {range} Days
            </button>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-3 mb-5 p-3 rounded-deal-sm bg-dealstry-neutral-50 border border-dealstry-neutral-100 text-center">
        <div>
          <span className="text-[10px] font-extrabold uppercase text-dealstry-neutral-400 block">Current Price</span>
          <span className="text-sm font-black text-dealstry-neutral-900">{formatINR(currentPrice)}</span>
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase text-dealstry-neutral-400 block">Lowest Recorded</span>
          <span className="text-sm font-black text-dealstry-success-800">{formatINR(lowestPrice)}</span>
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase text-dealstry-neutral-400 block">Highest MRP</span>
          <span className="text-sm font-black text-dealstry-neutral-400 line-through">{formatINR(highestPrice)}</span>
        </div>
      </div>

      {/* Visual Chart / Interactive Timeline */}
      <div className="space-y-3">
        <div className="h-32 w-full flex items-end gap-3 pt-6 pb-2 px-2 bg-gradient-to-t from-dealstry-neutral-50 to-transparent rounded-deal-sm relative">
          {(activeRange === '30' ? history.slice(-2) : activeRange === '60' ? history.slice(-3) : history).map((pt, idx) => {
            const heightPercent = Math.max(20, Math.round(((pt.price - lowestPrice * 0.8) / (highestPrice - lowestPrice * 0.8)) * 100));
            const isLowest = pt.price === lowestPrice;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredPoint(pt)}
                onMouseLeave={() => setHoveredPoint(null)}
                className="flex-1 flex flex-col items-center justify-end h-full cursor-pointer group"
              >
                <div
                  className={`w-full max-w-[40px] rounded-t-sm transition-all duration-300 relative ${
                    isLowest
                      ? 'bg-dealstry-success hover:bg-dealstry-success-600'
                      : 'bg-dealstry-neutral-300 hover:bg-dealstry-primary'
                  }`}
                  style={{ height: `${heightPercent}%` }}
                >
                  {isLowest && (
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-dealstry-success whitespace-nowrap">
                      ★ Low
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold text-dealstry-neutral-500 mt-2 truncate w-full text-center">
                  {pt.date}
                </span>
              </div>
            );
          })}
        </div>

        {/* Hover Inspector Tooltip */}
        <div className="min-h-[28px] text-center">
          {hoveredPoint ? (
            <span className="inline-block px-3 py-1 rounded-full bg-dealstry-neutral-900 text-white text-xs font-bold shadow-sm">
              Recorded on {hoveredPoint.date}: <strong>{formatINR(hoveredPoint.price)}</strong>
            </span>
          ) : (
            <span className="text-xs text-dealstry-neutral-400">
              Hover over any timeline bar to inspect past verified price points.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
