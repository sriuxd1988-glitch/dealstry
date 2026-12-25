'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Flame, Copy, Check, Clock, ArrowUpRight } from 'lucide-react';
import { formatINR } from '@/lib/utils';

interface DotdSidebarWidgetProps {
  storeName?: string;
  storeLogo?: string;
  title?: string;
  currentPrice?: number;
  mrp?: number;
  couponCode?: string;
  claimedPercent?: number;
  dealSlug?: string;
}

export function DotdSidebarWidget({
  storeName = 'Spotify Premium',
  storeLogo = 'https://images.unsplash.com/photo-1611339555312-e607c8352fd7?w=120&auto=format&fit=crop&q=80',
  title = '3 Months Premium for ₹59 — Introductory Loot Offer',
  currentPrice = 59,
  mrp = 357,
  couponCode = 'SPOTIFY3M',
  claimedPercent = 89,
  dealSlug = 'sony-wh-1000xm5-headphones'
}: DotdSidebarWidgetProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const discount = Math.round(((mrp - currentPrice) / mrp) * 100);

  return (
    <div className="bg-white rounded-deal-md border-2 border-dealstry-primary/30 p-4 shadow-deal-sm relative overflow-hidden">
      
      {/* Top Tag */}
      <div className="flex items-center justify-between mb-3">
        <span className="px-2.5 py-0.5 rounded-full bg-dealstry-primary text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
          <Flame className="w-3 h-3" /> DEAL OF THE DAY
        </span>
        <span className="text-[11px] font-bold text-dealstry-primary flex items-center gap-1">
          <Clock className="w-3 h-3" /> Ends Today
        </span>
      </div>

      {/* Store Header */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <img src={storeLogo} alt={storeName} className="w-8 h-8 rounded-full object-cover border border-dealstry-neutral-200" />
        <div>
          <h4 className="text-xs font-bold text-dealstry-neutral-900">{storeName}</h4>
          <span className="text-[10px] text-dealstry-neutral-500">Verified Partner Offer</span>
        </div>
      </div>

      <h3 className="text-xs font-bold text-dealstry-neutral-900 leading-snug mb-3">
        {title}
      </h3>

      {/* Price & Discount */}
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <span className="text-lg font-black text-dealstry-neutral-900">{formatINR(currentPrice)}</span>
          <span className="text-xs line-through text-dealstry-neutral-400 ml-1.5">{formatINR(mrp)}</span>
        </div>
        <span className="px-2 py-0.5 rounded bg-dealstry-success-50 text-dealstry-success-800 text-xs font-black">
          {discount}% OFF
        </span>
      </div>

      {/* Claimed Bar */}
      <div className="space-y-1 mb-3">
        <div className="flex justify-between text-[10px] font-bold text-dealstry-neutral-500">
          <span>Claimed</span>
          <span className="text-dealstry-primary">{claimedPercent}%</span>
        </div>
        <div className="w-full h-1.5 bg-dealstry-neutral-100 rounded-full overflow-hidden">
          <div className="h-full bg-dealstry-primary rounded-full" style={{ width: `${claimedPercent}%` }}></div>
        </div>
      </div>

      {/* Code Button & CTA */}
      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className="flex-1 py-1.5 px-2 rounded-deal-sm bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-900 font-mono text-[11px] font-bold flex items-center justify-center gap-1 transition-colors"
        >
          <span>{copied ? 'COPIED!' : couponCode}</span>
          {copied ? <Check className="w-3 h-3 text-dealstry-success-800" /> : <Copy className="w-3 h-3" />}
        </button>

        <Link
          href={`/deals/${dealSlug}`}
          className="py-1.5 px-3 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-bold text-xs flex items-center gap-1 shadow-sm transition-colors"
        >
          <span>Get Deal</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

    </div>
  );
}
