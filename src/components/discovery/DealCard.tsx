'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Deal } from '@/types';
import { formatINR } from '@/lib/utils';
import { Flame, ShieldCheck, Heart, Copy, Check, ArrowUpRight, Clock, Bell, ThumbsUp, ThumbsDown, Sparkles, Tag } from 'lucide-react';
import { CardActionIcons } from './CardActionIcons';
import { ShareModal } from './ShareModal';

interface DealCardProps {
  deal: Deal;
  variant?: 'vertical' | 'horizontal' | 'coupon';
  onOpenCouponModal?: (deal: Deal) => void;
  onOpenPriceAlertModal?: (deal: Deal) => void;
}

export function DealCard({
  deal,
  variant = 'horizontal',
  onOpenCouponModal,
  onOpenPriceAlertModal
}: DealCardProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [hasVoted, setHasVoted] = useState<'steal' | 'meh' | null>(null);
  const [stealCount, setStealCount] = useState(deal.stealVotes);
  const [mehCount, setMehCount] = useState(deal.mehVotes);
  const [copied, setCopied] = useState(false);

  // Voting handler for Steal-or-Deal community poll
  const handleVote = (type: 'steal' | 'meh') => {
    if (hasVoted) return; // Prevent double voting
    setHasVoted(type);
    if (type === 'steal') {
      setStealCount(prev => prev + 1);
    } else {
      setMehCount(prev => prev + 1);
    }
  };

  const totalVotes = stealCount + mehCount;
  const stealPercentage = totalVotes > 0 ? Math.round((stealCount / totalVotes) * 100) : 92;

  const handleCopyCode = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!deal.couponCode) return;
    navigator.clipboard.writeText(deal.couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    if (onOpenCouponModal) {
      onOpenCouponModal(deal);
    }
  };

  // COMPACT VERTICAL GRID VARIANT (Used when explicitly requested)
  if (variant === 'vertical') {
    return (
      <div className="group bg-white rounded-xl border border-dealstry-neutral-200 hover:border-dealstry-primary/40 shadow-deal-sm hover:shadow-deal-lg transition-all duration-200 flex flex-col justify-between overflow-hidden relative">
        {/* Top Floating Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-wrap gap-1.5">
          {deal.isLoot && (
            <span className="px-2 py-0.5 rounded-full bg-dealstry-primary text-white text-[10px] font-black uppercase tracking-wider shadow-sm flex items-center gap-0.5">
              <Flame className="w-3 h-3" /> LOOT
            </span>
          )}
          {deal.allTimeLow && (
            <span className="px-2 py-0.5 rounded-full bg-dealstry-neutral-900 text-dealstry-cta text-[10px] font-extrabold uppercase">
              ★ LOWEST
            </span>
          )}
        </div>

        {/* Product Image Thumbnail */}
        <div className="relative w-full aspect-[4/3] bg-dealstry-neutral-100 overflow-hidden">
          <img
            src={deal.image}
            alt={deal.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Link
            href={`/stores/${deal.store.slug}`}
            className="absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm shadow-sm border border-dealstry-neutral-200 hover:bg-white transition-colors z-10"
          >
            <img src={deal.store.logo} alt={deal.store.name} className="w-4 h-4 rounded-full object-cover" />
            <span className="text-[10px] font-bold text-dealstry-neutral-700">{deal.store.name}</span>
          </Link>
        </div>

        {/* Card Content Body */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="font-bold text-dealstry-neutral-500 uppercase tracking-wider">
                {deal.brand?.name || deal.category}
              </span>
              <span className="text-dealstry-success-800 font-extrabold flex items-center gap-0.5">
                <ShieldCheck className="w-3.5 h-3.5" /> {deal.trustScore}% Verified
              </span>
            </div>

            <Link href={`/deals/${deal.slug}`} className="block">
              <h3 className="text-sm font-bold text-dealstry-neutral-900 group-hover:text-dealstry-primary line-clamp-2 transition-colors">
                {deal.title}
              </h3>
            </Link>

            <div className="flex items-baseline justify-between mt-2.5">
              <div>
                <span className="text-lg font-black text-dealstry-neutral-900">
                  {formatINR(deal.currentPrice)}
                </span>
                <span className="text-xs line-through text-dealstry-neutral-400 ml-2">
                  {formatINR(deal.mrp)}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-sm bg-dealstry-primary-50 text-dealstry-primary text-xs font-black">
                {deal.discountPercentage}% OFF
              </span>
            </div>
          </div>

          <div className="mt-3 flex gap-2">
            {deal.couponCode ? (
              <button
                onClick={handleCopyCode}
                className="flex-1 py-2 px-3 rounded-lg bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{copied ? 'CODE COPIED!' : 'SHOW COUPON CODE'}</span>
                <Copy className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Link
                href={`/deals/${deal.slug}`}
                className="flex-1 py-2 px-3 rounded-lg bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>GRAB DEAL</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-dealstry-cta" />
              </Link>
            )}
          </div>

          <CardActionIcons
            id={deal.slug || deal.id}
            type="deal"
            onShare={() => setIsShareOpen(true)}
            className="mt-2.5 pt-2 border-t border-dealstry-neutral-100"
          />
        </div>

        <ShareModal
          isOpen={isShareOpen}
          onClose={() => setIsShareOpen(false)}
          title={deal.title}
          shareUrl={typeof window !== 'undefined' ? `${window.location.origin}/deals/${deal.slug || deal.id}` : `/deals/${deal.slug || deal.id}`}
          storeName={deal.store.name}
          couponCode={deal.couponCode}
        />
      </div>
    );
  }

  // WIDE HORIZONTAL DEAL CARD (Same design & layout as Coupon Card)
  return (
    <div className="w-full bg-white rounded-xl border border-dealstry-neutral-200 shadow-deal-sm hover:shadow-deal-md hover:border-dealstry-primary/30 transition-all p-5 relative overflow-hidden group">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left Block: Product Thumbnail, Store Logo, Badges, Title, Pricing */}
        <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
          
          {/* Product Thumbnail with Store Logo badge */}
          <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
            <Link
              href={`/deals/${deal.slug}`}
              className="block w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-dealstry-neutral-100 border border-dealstry-neutral-200 shadow-xs group-hover:scale-105 transition-transform relative"
            >
              <img
                src={deal.image}
                alt={deal.title}
                className="w-full h-full object-cover"
              />
            </Link>
            <Link
              href={`/stores/${deal.store.slug}`}
              className="text-[10px] font-bold text-dealstry-neutral-500 hover:text-dealstry-primary text-center max-w-[70px] truncate transition-colors"
              title={deal.store.name}
            >
              {deal.store.name}
            </Link>
          </div>

          {/* Details, Badges, Title & Pricing */}
          <div className="space-y-1.5 flex-1 min-w-0">
            
            {/* Badges Row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider bg-dealstry-secondary-50 text-dealstry-secondary border border-dealstry-secondary/20">
                {deal.discountPercentage}% OFF
              </span>

              {deal.isLoot && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-dealstry-primary text-white shadow-xs">
                  <Flame className="w-3 h-3" /> LOOT DROP
                </span>
              )}

              {deal.allTimeLow && (
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-slate-900 text-dealstry-cta">
                  ★ LOWEST
                </span>
              )}

              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                <ShieldCheck className="w-3.5 h-3.5" />
                {deal.trustScore}% Verified
              </span>

              {deal.claimedPercent && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  {deal.claimedPercent}% Claimed
                </span>
              )}

              <span className="text-[11px] text-dealstry-neutral-400">
                &bull; {deal.brand?.name || deal.store.name} &bull; {deal.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-base font-extrabold text-dealstry-neutral-900 hover:text-dealstry-primary transition-colors leading-snug">
              <Link href={`/deals/${deal.slug}`} className="hover:underline">
                {deal.title}
              </Link>
            </h3>

            {/* Price Stack & Savings */}
            <div className="flex flex-wrap items-baseline gap-2.5 pt-0.5">
              <span className="text-lg sm:text-xl font-black text-dealstry-neutral-900">
                {formatINR(deal.currentPrice)}
              </span>
              <span className="text-xs line-through text-dealstry-neutral-400">
                {formatINR(deal.mrp)}
              </span>
              <span className="text-xs font-bold text-emerald-600">
                Save {formatINR(deal.mrp - deal.currentPrice)}
              </span>
              {deal.description && (
                <span className="text-xs text-dealstry-neutral-500 hidden sm:inline truncate max-w-sm">
                  &bull; {deal.description}
                </span>
              )}
            </div>

          </div>

        </div>

        {/* Right Block: Action Button & Consistent Action Icons */}
        <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end justify-center gap-2 flex-shrink-0 min-w-[210px]">
          
          {deal.couponCode ? (
            <div className="w-full space-y-2">
              <button
                onClick={handleCopyCode}
                className="w-full py-2.5 px-4 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-xs shadow-xs transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>COPIED: {deal.couponCode}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>SHOW COUPON CODE</span>
                  </>
                )}
              </button>

              {/* Action Icons: Bookmark, Heart, Share */}
              <CardActionIcons
                id={deal.slug || deal.id}
                type="deal"
                onShare={() => setIsShareOpen(true)}
              />
            </div>
          ) : (
            <div className="w-full space-y-2">
              <Link
                href={`/deals/${deal.slug}`}
                className="w-full py-2.5 px-4 rounded-xl bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white font-black text-xs shadow-xs transition-all flex items-center justify-center gap-2 group"
              >
                <span>GRAB DEAL</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-dealstry-cta" />
              </Link>

              {/* Action Icons: Bookmark, Heart, Share */}
              <CardActionIcons
                id={deal.slug || deal.id}
                type="deal"
                onShare={() => setIsShareOpen(true)}
              />
            </div>
          )}

        </div>

      </div>

      {/* Bottom Utility Bar: Did it work? + Price Alert & Deal Details Link */}
      <div className="mt-4 pt-3 border-t border-dealstry-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-dealstry-neutral-500">
        
        {/* Community feedback voting matching exact design */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs sm:text-sm font-bold text-slate-800">
            {deal.couponCode ? 'Did the coupon work?' : 'Did the deal work?'}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleVote('steal')}
              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                hasVoted === 'steal'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm ring-1 ring-emerald-300'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              <ThumbsUp className={`w-3.5 h-3.5 ${hasVoted === 'steal' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'}`} />
              <span>Yes ({stealCount})</span>
            </button>

            <button
              type="button"
              onClick={() => handleVote('meh')}
              className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                hasVoted === 'meh'
                  ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-sm ring-1 ring-rose-300'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              <ThumbsDown className={`w-3.5 h-3.5 ${hasVoted === 'meh' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'}`} />
              <span>No ({mehCount})</span>
            </button>
          </div>

          <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1 ml-1">
            <span>✓ {stealPercentage}% people recommend this deal</span>
            {hasVoted && <span className="text-dealstry-primary font-black">&bull; Vote saved!</span>}
          </div>
        </div>

        {/* Details link & Price Alert button */}
        <div className="flex items-center gap-4">
          {onOpenPriceAlertModal && (
            <button
              onClick={() => onOpenPriceAlertModal(deal)}
              className="inline-flex items-center gap-1 text-xs font-bold text-dealstry-neutral-600 hover:text-dealstry-neutral-900 bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              title="Set Price Drop Alert"
            >
              <Bell className="w-3.5 h-3.5 text-amber-600" />
              <span>Price Alert</span>
            </button>
          )}

          <Link
            href={`/deals/${deal.slug}`}
            className="inline-flex items-center gap-1 font-bold text-dealstry-primary hover:underline"
          >
            <span>Deal Details &rarr;</span>
          </Link>
        </div>

      </div>

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={deal.title}
        shareUrl={typeof window !== 'undefined' ? `${window.location.origin}/deals/${deal.slug || deal.id}` : `/deals/${deal.slug || deal.id}`}
        storeName={deal.store.name}
        couponCode={deal.couponCode}
        heading="Share this Deal"
      />

    </div>
  );
}
