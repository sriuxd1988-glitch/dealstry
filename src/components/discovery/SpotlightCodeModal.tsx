'use client';

import React, { useState, useEffect } from 'react';
import { X, Copy, Check, ShieldCheck, ThumbsUp, ThumbsDown, CheckCircle2, ExternalLink } from 'lucide-react';
import { SpotlightDeal } from '@/data/store-landing-data';

interface SpotlightCodeModalProps {
  spotlight: SpotlightDeal | null;
  onClose: () => void;
  couponVotes: Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>;
  onVote: (id: string, type: 'yes' | 'no', defaultYes?: number, defaultNo?: number) => void;
  storeName?: string;
  storeLogo?: string;
}

export function SpotlightCodeModal({
  spotlight,
  onClose,
  couponVotes,
  onVote,
  storeName = 'Dealstry Partner Store',
  storeLogo = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=120&auto=format&fit=crop&q=80',
}: SpotlightCodeModalProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [redirected, setRedirected] = useState(false);

  useEffect(() => {
    setCopiedCode(false);
    setCountdown(null);
    setRedirected(false);
  }, [spotlight]);

  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      if (spotlight?.outboundUrl) {
        window.open(spotlight.outboundUrl, '_blank', 'noopener,noreferrer');
      }
      setRedirected(true);
    }
  }, [countdown, spotlight]);

  if (!spotlight) return null;

  const handleCopyCodeWithCountdown = () => {
    if (spotlight.code) {
      navigator.clipboard.writeText(spotlight.code);
      setCopiedCode(true);
      setCountdown(3);
      setRedirected(false);
    }
  };

  const handleDirectRedirect = () => {
    if (spotlight.outboundUrl) {
      window.open(spotlight.outboundUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const currentVote = couponVotes[spotlight.id];
  const yesCount = currentVote ? currentVote.yesCount : (spotlight.yesVotes || 143);
  const noCount = currentVote ? currentVote.noCount : (spotlight.noVotes || 4);
  const totalVotes = yesCount + noCount;
  const percentSuccess = totalVotes > 0 ? Math.round((yesCount / totalVotes) * 100) : 98;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-deal-lg max-w-lg w-full p-6 shadow-2xl relative space-y-5 animate-in zoom-in-95 duration-200 border border-dealstry-neutral-200 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-600 hover:text-dealstry-neutral-900 transition-colors"
          title="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Store & Header */}
        <div className="flex items-center gap-3 pr-8">
          <div className="w-12 h-12 rounded-deal-sm border border-dealstry-neutral-200 p-1 flex-shrink-0 flex items-center justify-center bg-white shadow-xs">
            <img
              src={storeLogo}
              alt={storeName}
              className="w-full h-full object-contain rounded"
            />
          </div>
          <div>
            <h4 className="text-sm font-black text-dealstry-neutral-900">{storeName}</h4>
            <span className="text-[11px] font-bold text-dealstry-success-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Hand-Tested &amp; Verified
            </span>
          </div>
        </div>

        {/* Title & Badges */}
        <div>
          <span
            className="inline-block px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider mb-1.5 shadow-xs"
            style={{
              background: spotlight.styling?.discountBadgeBg || '#ef4444',
              color: spotlight.styling?.discountBadgeText || '#ffffff'
            }}
          >
            {spotlight.discountBadge}
          </span>
          <h3 className="text-base font-black text-dealstry-neutral-900 leading-snug">
            {spotlight.title}
          </h3>
        </div>

        {/* Coupon Box or Deal Claim Box */}
        {spotlight.offerType === 'code' && spotlight.code ? (
          <div className="p-4 rounded-deal-md bg-dealstry-neutral-50 border-2 border-dashed border-dealstry-primary/40 text-center space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-dealstry-neutral-400 block">
              Copy Coupon Code Below
            </span>
            <div className="font-mono text-2xl font-black text-dealstry-primary tracking-widest select-all">
              {spotlight.code}
            </div>
            <button
              type="button"
              onClick={handleCopyCodeWithCountdown}
              className={`w-full py-2.5 rounded-deal-sm font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                copiedCode
                  ? 'bg-dealstry-success text-black shadow-sm'
                  : 'bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white shadow'
              }`}
            >
              {copiedCode ? (
                <>
                  <Check className="w-4 h-4 text-dealstry-neutral-950 font-bold" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Click to Copy Code</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-deal-md bg-dealstry-neutral-50 border-2 border-dashed border-dealstry-secondary/40 text-center space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-dealstry-neutral-400 block">
              Direct Deal Activated
            </span>
            <button
              type="button"
              onClick={handleDirectRedirect}
              className="w-full py-2.5 rounded-deal-sm font-black text-xs bg-dealstry-secondary hover:bg-dealstry-secondary-700 text-white flex items-center justify-center gap-2 transition-all cursor-pointer shadow"
            >
              <span>Go to Deal Page</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 3-Second Auto-Redirect Countdown Indicator (Vibrant Distinct Color) */}
        {countdown !== null && countdown > 0 && (
          <div className="p-3.5 rounded-deal-md bg-gradient-to-r from-pink-50 via-amber-50 to-orange-50 border-2 border-dealstry-primary shadow-sm animate-pulse flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-dealstry-primary text-white font-black text-xs flex items-center justify-center shadow animate-bounce">
                {countdown}
              </span>
              <span className="text-xs sm:text-sm font-black text-dealstry-primary tracking-wide">
                Redirecting to deal page in {countdown} {countdown === 1 ? 'second' : 'seconds'}..
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCountdown(null)}
              className="text-[11px] font-bold text-dealstry-neutral-600 hover:text-dealstry-neutral-900 underline px-1.5 py-0.5 rounded hover:bg-white/60 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}

        {redirected && (
          <div className="p-3 rounded-deal-md bg-emerald-50 border border-emerald-300 text-center text-xs font-black text-emerald-800 flex items-center justify-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Redirected to deal page in new window! Happy savings on {storeName}.</span>
          </div>
        )}

        {/* "Did the coupon work?" Widget matching user's screenshot */}
        <div className="pt-4 border-t border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-sm font-bold text-slate-800">
              {spotlight.code ? 'Did the coupon work?' : 'Did the deal work?'}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onVote(spotlight.id, 'yes', spotlight.yesVotes || 143, spotlight.noVotes || 4)}
                className={`px-4 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer ${
                  currentVote?.vote === 'yes'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-200'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <ThumbsUp
                  className={`w-3.5 h-3.5 ${
                    currentVote?.vote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'
                  }`}
                />
                <span>Yes</span>
              </button>

              <button
                type="button"
                onClick={() => onVote(spotlight.id, 'no', spotlight.yesVotes || 143, spotlight.noVotes || 4)}
                className={`px-4 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer ${
                  currentVote?.vote === 'no'
                    ? 'bg-rose-50 border-rose-500 text-rose-800 ring-2 ring-rose-200'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <ThumbsDown
                  className={`w-3.5 h-3.5 ${
                    currentVote?.vote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'
                  }`}
                />
                <span>No</span>
              </button>
            </div>
          </div>

          {/* Social Proof Count Display */}
          <div className="text-[11px] text-slate-500 flex items-center justify-between">
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>{yesCount} people liked this ({percentSuccess}% success rate)</span>
            </span>
            {currentVote?.vote && (
              <span className="text-dealstry-primary font-black animate-pulse">
                &bull; Vote recorded!
              </span>
            )}
          </div>
        </div>

        {/* Terms preview in modal */}
        {spotlight.terms && spotlight.terms.length > 0 && (
          <div className="pt-3 border-t border-slate-200 text-xs text-dealstry-neutral-500 space-y-1">
            <strong className="text-dealstry-neutral-700 block text-[11px]">Key Terms &amp; Conditions:</strong>
            <ul className="list-disc list-inside space-y-0.5 text-[11px] text-dealstry-neutral-600">
              {spotlight.terms.slice(0, 3).map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
