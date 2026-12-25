'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ExternalLink, Sparkles, Tag, ShieldCheck } from 'lucide-react';
import { AdSlot, getStoredAdSlots, saveStoredAdSlots } from '@/data/ad-settings';

interface AdSlotBannerProps {
  placement: string;
  className?: string;
}

export function AdSlotBanner({ placement, className = '' }: AdSlotBannerProps) {
  const [slot, setSlot] = useState<AdSlot | null>(null);
  const [mounted, setMounted] = useState(false);

  const loadSlot = useCallback(() => {
    const slots = getStoredAdSlots();
    // Match active slot by placement, id, or normalized placement alias
    const found = slots.find(
      (s) =>
        s.status === 'active' &&
        (s.placement === placement ||
          s.id === placement ||
          (placement === 'homepage-hero' && (s.placement === 'homepage-hero' || s.id === 'ad-slot-1' || s.placement.startsWith('homepage-728'))) ||
          (placement === 'deals-feed' && (s.placement === 'deals-feed' || s.id === 'ad-slot-3' || s.placement.startsWith('deals-728'))) ||
          (placement === 'sitewide-footer' && (s.placement === 'sitewide-footer' || s.id === 'ad-slot-4' || s.placement.startsWith('sitewide-728'))))
    );
    setSlot(found || null);
  }, [placement]);

  useEffect(() => {
    setMounted(true);
    loadSlot();

    const handleUpdate = () => {
      loadSlot();
    };

    window.addEventListener('dealstry_ads_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('dealstry_ads_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [loadSlot]);

  // Record click count in local state & storage
  const handleClick = (e: React.MouseEvent) => {
    if (!slot) return;
    try {
      const allSlots = getStoredAdSlots();
      const updated = allSlots.map((s) => {
        if (s.id === slot.id) {
          const newClicks = (s.clicks || 0) + 1;
          const newCtr = s.impressions > 0 ? parseFloat(((newClicks / s.impressions) * 100).toFixed(1)) : s.ctr;
          return { ...s, clicks: newClicks, ctr: newCtr };
        }
        return s;
      });
      saveStoredAdSlots(updated);
    } catch (_) {}
  };

  if (!mounted || !slot) {
    return null;
  }

  // Device targeting visibility classes
  const deviceClass =
    slot.deviceTargeting === 'desktop'
      ? 'hidden md:block'
      : slot.deviceTargeting === 'mobile'
      ? 'block md:hidden'
      : 'block';

  // If custom code creative
  if (slot.creativeType === 'code' && slot.adCode) {
    return (
      <div className={`w-full my-4 ${deviceClass} ${className}`}>
        <div className="relative mx-auto max-w-5xl rounded-xl border border-dealstry-neutral-200 bg-white p-2 shadow-xs overflow-hidden">
          <div className="flex items-center justify-between pb-1.5 px-2 text-[10px] font-black uppercase tracking-wider text-dealstry-neutral-400">
            <span>Sponsored Advertisement</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-dealstry-neutral-400" /> Verified Partner
            </span>
          </div>
          <div dangerouslySetInnerHTML={{ __html: slot.adCode }} />
        </div>
      </div>
    );
  }

  // Determine badge label
  const isHouse = slot.type === 'house';
  const badgeLabel = isHouse ? 'DEALSTRY SPECIAL' : `${slot.sponsorName.toUpperCase()} · SPONSORED`;

  return (
    <div className={`w-full my-4 sm:my-6 ${deviceClass} ${className}`} data-ad-slot-id={slot.id} data-ad-placement={slot.placement}>
      <div className="relative mx-auto max-w-[1480px] rounded-2xl border border-dealstry-neutral-200/90 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
        
        {/* Background Image / Gradient */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          style={{
            background: slot.imageUrl
              ? `url('${slot.imageUrl}') center/cover no-repeat`
              : slot.gradientBg || 'linear-gradient(135deg, #FF5F2E, #e64a19)',
          }}
        />

        {/* Dynamic Multi-layered Overlay for optimal readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-900/40 backdrop-blur-[0.5px]" />
        
        {/* Banner Content Container */}
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 md:px-7 md:py-4.5">
          
          {/* Left: Sponsor Identity & Campaign Title */}
          <div className="flex items-center gap-3.5 sm:gap-4.5 min-w-0 flex-1">
            {/* Sponsor Avatar / Logo text */}
            <div
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-black text-white text-lg sm:text-xl shadow-md shrink-0 border border-white/20"
              style={{
                backgroundColor: slot.sponsorColor || '#FF5F2E',
              }}
            >
              {slot.sponsorLogoText || slot.sponsorName.charAt(0)}
            </div>

            {/* Texts */}
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  <Sparkles className="w-2.5 h-2.5" />
                  {badgeLabel}
                </span>
                <span className="text-[10px] text-white/60 font-semibold hidden md:inline">
                  Verified Campaign
                </span>
              </div>

              <h3 className="text-base sm:text-lg md:text-xl font-black text-white tracking-tight truncate drop-shadow-xs">
                {slot.campaignName}
              </h3>

              <p className="text-xs text-white/80 font-medium truncate hidden sm:block">
                Exclusive offers curated by {slot.sponsorName} for Dealstry community
              </p>
            </div>
          </div>

          {/* Right: CTA Button & Sponsored tag */}
          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
            <span className="text-[11px] font-bold text-white/50 sm:hidden">
              Ad · {slot.sponsorName}
            </span>

            <a
              href={slot.targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs md:text-sm text-slate-900 bg-white hover:bg-dealstry-primary hover:text-white shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 group/btn cursor-pointer whitespace-nowrap"
            >
              <span>Claim Deal</span>
              <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Discreet "Ad" pill on top-right */}
        <div className="absolute top-2 right-2 sm:top-2.5 sm:right-3 z-10 hidden sm:block">
          <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/40 text-white/60 border border-white/10">
            Ad
          </span>
        </div>
      </div>
    </div>
  );
}
