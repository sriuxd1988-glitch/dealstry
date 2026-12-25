'use client';

import React from 'react';
import { RetailerPrice } from '@/types';
import { formatINR } from '@/lib/utils';
import { X, Check, ArrowUpRight, ShieldCheck, ShoppingBag } from 'lucide-react';

interface PriceComparisonDrawerProps {
  productTitle: string;
  retailerPrices?: RetailerPrice[];
  isOpen: boolean;
  onClose: () => void;
}

export function PriceComparisonDrawer({
  productTitle,
  retailerPrices = [],
  isOpen,
  onClose
}: PriceComparisonDrawerProps) {
  if (!isOpen) return null;

  const sortedPrices = [...retailerPrices].sort((a, b) => a.price - b.price);
  const cheapestPrice = sortedPrices[0]?.price || 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-in slide-in-from-right duration-200">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-dealstry-neutral-200">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-dealstry-primary" />
              <h3 className="text-base font-black text-dealstry-neutral-900 tracking-tight">
                Live Store Price Comparison
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-dealstry-neutral-400 hover:text-dealstry-neutral-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-4">
            <h4 className="text-sm font-bold text-dealstry-neutral-900 leading-snug">
              {productTitle}
            </h4>
            <span className="text-xs text-dealstry-neutral-500 mt-1 block">
              Prices updated in the last 2 hours. Verified in-stock across top retailers.
            </span>
          </div>

          {/* Comparison Cards */}
          <div className="space-y-3">
            {sortedPrices.map((rp, index) => {
              const isCheapest = rp.price === cheapestPrice;
              const diffFromCheapest = rp.price - cheapestPrice;

              return (
                <div
                  key={rp.retailer}
                  className={`p-4 rounded-deal-md border transition-all ${
                    isCheapest
                      ? 'border-2 border-dealstry-primary bg-dealstry-primary-50/40 shadow-sm'
                      : 'border-dealstry-neutral-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <img
                        src={rp.logo}
                        alt={rp.retailer}
                        className="w-7 h-7 rounded-full object-cover border border-dealstry-neutral-200"
                      />
                      <span className="text-xs font-black text-dealstry-neutral-900">{rp.retailer}</span>
                    </div>
                    {isCheapest ? (
                      <span className="px-2 py-0.5 rounded-full bg-dealstry-primary text-white text-[10px] font-black uppercase tracking-wider">
                        ★ Cheapest
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-dealstry-neutral-500">
                        +{formatINR(diffFromCheapest)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between mt-2">
                    <span className="text-xl font-black text-dealstry-neutral-900">
                      {formatINR(rp.price)}
                    </span>
                    <a
                      href={rp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`py-1.5 px-3 rounded-deal-sm text-xs font-bold flex items-center gap-1 transition-colors ${
                        isCheapest
                          ? 'bg-dealstry-primary hover:bg-dealstry-primary-600 text-white shadow-sm'
                          : 'bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white'
                      }`}
                    >
                      <span>Visit Store</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-6 border-t border-dealstry-neutral-200 text-center text-xs text-dealstry-neutral-400">
          <ShieldCheck className="w-4 h-4 text-dealstry-success-800 inline mr-1" />
          <span>Guaranteed lowest price verification engine</span>
        </div>

      </div>
    </div>
  );
}
