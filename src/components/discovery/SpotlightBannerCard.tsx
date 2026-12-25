'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ThumbsUp,
  ThumbsDown,
  Check,
  ChevronDown,
  ChevronUp,
  Flame,
  Tag
} from 'lucide-react';
import { SpotlightDeal } from '@/data/store-landing-data';

interface SpotlightBannerCardProps {
  spotlight: SpotlightDeal;
  couponVotes: Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>;
  onVote: (id: string, type: 'yes' | 'no', defaultYes?: number, defaultNo?: number) =>void;
  onShowCode: (spotlight: SpotlightDeal) =>void;
  isHero?: boolean;
}

export function SpotlightBannerCard({
  spotlight,
  couponVotes,
  onVote,
  onShowCode,
  isHero = false,
}: SpotlightBannerCardProps) {
  const [showTerms, setShowTerms] = useState(false);

  const styling = spotlight.styling || {};
  const borderColor = styling.borderColor || '#ef4444';
  const bgFrom = styling.bgGradientFrom || 'rgba(239, 68, 68, 0.10)';
  const bgTo = styling.bgGradientTo || '#ffffff';
  const ribbonBg = styling.ribbonBg || 'linear-gradient(to left, #ef4444, #dc2626)';
  const ribbonText = styling.ribbonText || '#ffffff';
  const rawRibbon = styling.ribbonTitle || (isHero ? 'DEALSTRY HOMEPAGE HERO • EXCLUSIVE STAFF PICK' : 'DEALSTRY EXCLUSIVE • STAFF PICK');
  const ribbonTitle = rawRibbon.replace(/[\u{1F300}-\u{1FAFF}\uFE0F]/gu, '').trim();
  const badgeBg = styling.discountBadgeBg || borderColor;
  const badgeText = styling.discountBadgeText || '#ffffff';
  const btnBg = styling.btnBg || '#991b1b';
  const btnText = styling.btnText || '#ffffff';

  const currentVote = couponVotes[spotlight.id];
  const yesCount = currentVote ? currentVote.yesCount : (spotlight.yesVotes || 143);
  const noCount = currentVote ? currentVote.noCount : (spotlight.noVotes || 4);
  const totalVotes = yesCount + noCount;
  const percentSuccess = totalVotes >0 ? Math.round((yesCount / totalVotes) * 100) : 98;

  return (
    <div
      className={`relative rounded-deal-lg border-2 shadow-deal-md overflow-hidden transition-all duration-300 ${
        isHero ? 'p-6 sm:p-8' : 'p-5'
      }`}
      style={{
        borderColor: borderColor,
        background: `linear-gradient(135deg, ${bgFrom}, ${bgTo})`
      }}
    >
      {/* Top Ribbon Badge */}
      <div
        className="absolute top-0 right-0 text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-bl-deal-md flex items-center gap-1.5 shadow"
        style={{
          background: ribbonBg,
          color: ribbonText
        }}
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>{ribbonTitle}</span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mt-3 sm:mt-1">
        {/* Left Column: Offer Details */}
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-3 py-1 rounded font-black text-xs uppercase tracking-wide shadow-xs"
              style={{
                background: badgeBg,
                color: badgeText
              }}
            >
              {spotlight.discountBadge}
            </span>

            <span className="text-dealstry-success-700 text-xs font-bold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{spotlight.verifiedTime}</span>
            </span>

            {spotlight.category && (
              <span className="text-[11px] font-bold text-dealstry-neutral-600 bg-white/70 px-2.5 py-0.5 rounded border border-black/10 flex items-center gap-1">
                <Tag className="w-3 h-3 text-dealstry-neutral-500" />
                <span>{spotlight.category}</span>
              </span>
            )}
          </div>

          <h3
            className={`font-black text-dealstry-neutral-900 leading-tight tracking-tight ${
              isHero ? 'text-xl sm:text-2xl lg:text-3xl' : 'text-base sm:text-lg'
            }`}
          >
            {spotlight.title}
          </h3>

          <p className="text-xs sm:text-sm text-dealstry-neutral-600 leading-relaxed font-normal">
            Valid on minimum purchase of <strong>₹{spotlight.minOrder?.toLocaleString() || '1,999'}</strong>across trending collections. Instant activation with verified partner cashback.
          </p>
        </div>

        {/* Right Column: CTA & Code Teaser */}
        <div className="flex-shrink-0 flex flex-col items-start lg:items-end justify-center gap-2">
          <button
            type="button"
            onClick={() =>onShowCode(spotlight)}
            className="w-full sm:w-auto px-7 py-3.5 rounded-deal-sm font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-deal-md hover:scale-105 active:scale-95 transition-all group cursor-pointer"
            style={{
              background: btnBg,
              color: btnText
            }}
          >
            <span>{spotlight.offerType === 'deal' ? 'Claim This Deal' : 'Show Coupon Code'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>

          <div className="flex items-center justify-between w-full lg:w-auto gap-3 text-[11px] text-dealstry-neutral-500 font-medium">
            <span>Used <strong>{(spotlight.usedCount || 2341).toLocaleString()}</strong>times</span>
            {spotlight.code && (
              <span className="font-mono font-bold bg-white/80 px-2 py-0.5 rounded border border-black/10 text-dealstry-neutral-800">
                {spotlight.code.slice(0, 3)}••••
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Engagement Strip: Thumbs Up/Down + Success Rate */}
      <div className="mt-5 pt-3.5 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs sm:text-sm font-bold text-slate-800">
            {spotlight.code ? 'Did the coupon work?' : 'Did the deal work?'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>onVote(spotlight.id, 'yes', spotlight.yesVotes || 143, spotlight.noVotes || 4)}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                currentVote?.vote === 'yes'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-200'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              <ThumbsUp className={`w-3.5 h-3.5 ${currentVote?.vote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'}`} />
              <span>Yes</span>
            </button>
            <button
              type="button"
              onClick={() =>onVote(spotlight.id, 'no', spotlight.yesVotes || 143, spotlight.noVotes || 4)}
              className={`px-3.5 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                currentVote?.vote === 'no'
                  ? 'bg-rose-50 border-rose-500 text-rose-800 ring-2 ring-rose-200'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              <ThumbsDown className={`w-3.5 h-3.5 ${currentVote?.vote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'}`} />
              <span>No</span>
            </button>
          </div>
        </div>

        <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-emerald-600" />
          <span>{yesCount} people liked this ({percentSuccess}% success rate)</span>
          {currentVote?.vote && (
            <span className="text-dealstry-primary font-black animate-pulse">&bull; Vote saved!</span>
          )}
        </div>
      </div>

      {/* Expandable Terms & Conditions Accordion */}
      <div className="mt-3 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] text-dealstry-neutral-500">
        <button
          type="button"
          onClick={() =>setShowTerms(!showTerms)}
          className="flex items-center gap-1 font-bold text-dealstry-neutral-700 hover:text-dealstry-primary cursor-pointer transition-colors"
        >
          <span>Offer Terms &amp; Conditions</span>
          {showTerms ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
        <span className="text-dealstry-neutral-400">Expires: {spotlight.expiryDate || '30 Nov 2026'}</span>
      </div>

      {showTerms && (
        <ul className="mt-2.5 p-3 rounded-deal-sm bg-white/90 border border-black/10 text-xs text-dealstry-neutral-600 space-y-1.5 list-disc list-inside animate-in fade-in duration-150">
          {(spotlight.terms || [
            'Valid on minimum cart spend across participating stores.',
            'Offer cannot be combined with existing buy-1-get-1 clearance sales.',
            'Applicable once per registered Dealstry shopper account.'
          ]).map((t, idx) => (
            <li key={idx} className="leading-snug">{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
