'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Clock, Copy, Check, ShieldCheck, Flame, ArrowUpRight } from 'lucide-react';
import { formatINR } from '@/lib/utils';

interface DotdSpotlightHeroProps {
  storeName?: string;
  storeLogo?: string;
  headline?: string;
  subheadline?: string;
  currentPrice?: number;
  mrp?: number;
  couponCode?: string;
  claimedPercent?: number;
  productImage?: string;
  dealSlug?: string;
}

export function DotdSpotlightHero({
  storeName = 'Udemy Special Spotlight',
  storeLogo = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80',
  headline = 'Every Professional Tech & Design Course from ₹449 Only',
  subheadline = 'Includes Full-Stack Web Development, Machine Learning, UI/UX Design, and AWS Certification with lifetime access.',
  currentPrice = 449,
  mrp = 3999,
  couponCode = 'TECHDEAL2026',
  claimedPercent = 84,
  productImage = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
  dealSlug = 'sony-wh-1000xm5-headphones'
}: DotdSpotlightHeroProps) {
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 18 });

  // Simulated live countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const savings = mrp - currentPrice;
  const discountPercent = Math.round((savings / mrp) * 100);

  return (
    <section className="py-6">
      <div className="relative rounded-deal-lg overflow-hidden bg-gradient-to-br from-dealstry-neutral-950 via-dealstry-neutral-900 to-dealstry-secondary-900 text-white p-6 sm:p-8 lg:p-10 border border-white/10 shadow-deal-lg">
        
        {/* Background glow effects */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-dealstry-primary/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-dealstry-secondary/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Details & Value Proposition */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Spotlight Header Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-deal-full bg-dealstry-primary text-white font-black text-xs uppercase tracking-wider flex items-center gap-1 shadow-deal-glow">
                <Flame className="w-3.5 h-3.5" />
                <span>Deal of the Day</span>
              </span>
              <span className="px-3 py-1 rounded-deal-full bg-white/10 backdrop-blur-md text-dealstry-cta text-xs font-extrabold flex items-center gap-1 border border-white/15">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Verified Spotlight Loot</span>
              </span>
              <span className="text-dealstry-success text-xs font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> 100% Working Code
              </span>
            </div>

            {/* Headline & Description */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
              {headline}
            </h2>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-xl font-normal leading-relaxed">
              {subheadline}
            </p>

            {/* Price & Savings Stack */}
            <div className="flex flex-wrap items-baseline gap-3 pt-2">
              <span className="text-3xl sm:text-4xl font-black text-white">
                {formatINR(currentPrice)}
              </span>
              <span className="text-lg line-through text-dealstry-neutral-400">
                {formatINR(mrp)}
              </span>
              <span className="px-2.5 py-1 rounded-deal-sm bg-dealstry-success text-black font-black text-xs uppercase tracking-wider">
                {discountPercent}% OFF (Save {formatINR(savings)})
              </span>
            </div>

            {/* Countdown Clock & Claim Progress */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              
              {/* Countdown Timer */}
              <div className="bg-white/5 border border-white/10 rounded-deal-md p-3 backdrop-blur-sm">
                <span className="text-[11px] font-extrabold text-dealstry-neutral-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-dealstry-cta" /> Expiry Countdown
                </span>
                <div className="flex items-center gap-2 font-mono font-black text-lg text-white">
                  <span className="bg-white/10 px-2 py-0.5 rounded">{String(timeLeft.hours).padStart(2, '0')}h</span>
                  <span>:</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded">{String(timeLeft.minutes).padStart(2, '0')}m</span>
                  <span>:</span>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-dealstry-primary">{String(timeLeft.seconds).padStart(2, '0')}s</span>
                </div>
              </div>

              {/* Claimed % Progress Bar */}
              <div className="bg-white/5 border border-white/10 rounded-deal-md p-3 backdrop-blur-sm flex flex-col justify-between">
                <div className="flex justify-between items-center text-xs mb-1.5 font-bold">
                  <span className="text-dealstry-neutral-300">Limited Quantity</span>
                  <span className="text-dealstry-cta">{claimedPercent}% Claimed</span>
                </div>
                <div className="w-full h-2.5 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-dealstry-primary to-dealstry-cta rounded-full transition-all duration-500"
                    style={{ width: `${claimedPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Actions: Coupon Code + Direct Outbound */}
            <div className="pt-2 flex flex-wrap gap-3 items-center">
              {/* Coupon Box */}
              <button
                onClick={handleCopyCode}
                className="px-4 py-3 rounded-deal-md bg-white/10 hover:bg-white/15 border border-dashed border-white/30 text-white font-mono text-sm font-bold flex items-center gap-2 transition-all group"
              >
                <span>{couponCode}</span>
                {copied ? (
                  <span className="text-dealstry-success flex items-center gap-1 text-xs font-sans font-extrabold">
                    <Check className="w-4 h-4" /> Copied!
                  </span>
                ) : (
                  <Copy className="w-4 h-4 text-dealstry-neutral-400 group-hover:text-white transition-colors" />
                )}
              </button>

              {/* Primary Claim CTA */}
              <Link
                href={`/deals/${dealSlug}`}
                className="px-6 py-3 rounded-deal-md bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-sm flex items-center gap-2 shadow-deal-glow transition-all transform hover:translate-y-[-1px] active:scale-95"
              >
                <span>Claim Spotlight Deal</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

          {/* Right Column: Visual Product Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-deal-lg overflow-hidden border-2 border-white/15 shadow-2xl aspect-[4/3] bg-dealstry-neutral-800 group">
              <img
                src={productImage}
                alt={headline}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

              {/* Floating Verified Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-deal-full border border-white/20">
                <img src={storeLogo} alt={storeName} className="w-5 h-5 rounded-full object-cover" />
                <span className="text-xs font-bold text-white">{storeName}</span>
              </div>

              {/* Bottom Savings Callout */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-dealstry-neutral-900/90 backdrop-blur-md p-3 rounded-deal-md border border-white/15">
                <div>
                  <span className="text-[10px] text-dealstry-neutral-400 uppercase font-bold block">Lowest In 90 Days</span>
                  <span className="text-sm font-black text-white">{formatINR(currentPrice)} (Save {formatINR(savings)})</span>
                </div>
                <span className="px-2.5 py-1 rounded bg-dealstry-primary text-white font-black text-xs">
                  {discountPercent}% OFF
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
