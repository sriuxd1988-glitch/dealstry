'use client';

import React, { useState, useEffect } from 'react';
import { Deal } from '@/types';
import { formatINR } from '@/lib/utils';
import { X, Copy, Check, ExternalLink, ShieldCheck, Tag, ThumbsUp, ThumbsDown, CheckCircle2 } from 'lucide-react';

interface CouponModalProps {
  deal: Deal | null;
  onClose: () => void;
}

export function CouponModal({ deal, onClose }: CouponModalProps) {
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [redirected, setRedirected] = useState(false);

  // Voting state: { [dealId]: { vote: 'yes' | 'no', yesCount: number, noCount: number } }
  const [votes, setVotes] = useState<Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('dealstry_coupon_votes');
      if (saved) {
        setVotes(JSON.parse(saved));
      }
    } catch (_) {}
  }, []);

  // 3-second Countdown timer for auto-redirect
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => (prev !== null ? prev - 1 : null));
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      if (deal?.outboundUrl) {
        window.open(deal.outboundUrl, '_blank', 'noopener,noreferrer');
      }
      setRedirected(true);
    }
  }, [countdown, deal]);

  if (!deal || !deal.couponCode) return null;

  const handleCopyAndCountdown = () => {
    navigator.clipboard.writeText(deal.couponCode || '');
    setCopied(true);
    setCountdown(3);
    setRedirected(false);
  };

  const handleVote = (voteType: 'yes' | 'no') => {
    setVotes((prev) => {
      const current = prev[deal.id] || { yesCount: 142, noCount: 4 };
      if (current.vote === voteType) return prev;

      let newYes = current.yesCount;
      let newNo = current.noCount;

      if (voteType === 'yes') {
        newYes += 1;
        if (current.vote === 'no') newNo = Math.max(0, newNo - 1);
      } else {
        newNo += 1;
        if (current.vote === 'yes') newYes = Math.max(0, newYes - 1);
      }

      const updated = {
        ...prev,
        [deal.id]: {
          vote: voteType,
          yesCount: newYes,
          noCount: newNo,
        },
      };

      try {
        localStorage.setItem('dealstry_coupon_votes', JSON.stringify(updated));
      } catch (_) {}

      return updated;
    });
  };

  const handleGoToStore = () => {
    window.open(deal.outboundUrl, '_blank', 'noopener,noreferrer');
  };

  const currentVote = votes[deal.id];
  const yesCount = currentVote ? currentVote.yesCount : 142;
  const noCount = currentVote ? currentVote.noCount : 4;
  const totalVotes = yesCount + noCount;
  const successPercent = totalVotes > 0 ? Math.round((yesCount / totalVotes) * 100) : 98;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="relative w-full max-w-lg bg-white rounded-deal-lg overflow-hidden shadow-2xl border border-dealstry-neutral-200 p-6 space-y-4 animate-in zoom-in-95 duration-150">
        
        {/* Close Button */}
        <button
          onClick={() => {
            setCountdown(null);
            onClose();
          }}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-dealstry-neutral-100 text-dealstry-neutral-400 hover:text-dealstry-neutral-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Store & Verification Header */}
        <div className="flex items-center gap-3">
          <img
            src={deal.store.logo}
            alt={deal.store.name}
            className="w-12 h-12 rounded-deal-sm object-cover border border-dealstry-neutral-200"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-black text-dealstry-neutral-900">{deal.store.name}</h3>
              <span className="text-dealstry-success-800 flex items-center text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified
              </span>
            </div>
            <span className="text-xs text-dealstry-primary font-bold">
              {deal.discountPercentage}% Discount Voucher
            </span>
          </div>
        </div>

        {/* Deal Title */}
        <div>
          <h4 className="text-sm font-bold text-dealstry-neutral-900 leading-snug">
            {deal.title}
          </h4>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-lg font-black text-dealstry-neutral-900">{formatINR(deal.currentPrice)}</span>
            <span className="text-xs line-through text-dealstry-neutral-400">{formatINR(deal.mrp)}</span>
          </div>
        </div>

        {/* Coupon Code Display Box */}
        <div className="p-4 rounded-deal-md bg-dealstry-neutral-50 border-2 border-dashed border-dealstry-primary/50 text-center space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-dealstry-neutral-500 block">
            Click Code to Copy &amp; Open Store
          </span>
          <div className="flex items-center justify-center gap-2">
            <span className="font-mono text-2xl font-black text-dealstry-primary tracking-widest select-all">
              {deal.couponCode}
            </span>
          </div>
          <button
            onClick={handleCopyAndCountdown}
            className={`w-full py-2.5 rounded-deal-sm font-bold text-xs flex items-center justify-center gap-2 transition-all ${
              copied
                ? 'bg-dealstry-success text-black'
                : 'bg-dealstry-neutral-900 hover:bg-dealstry-neutral-800 text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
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

        {/* 3-Second Auto-Redirect Countdown Indicator (Distinct Standout Color) */}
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
              className="text-[11px] font-bold text-dealstry-neutral-600 hover:text-dealstry-neutral-900 underline px-1.5 py-0.5 rounded hover:bg-white/60 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}

        {redirected && (
          <div className="p-3 rounded-deal-md bg-emerald-50 border border-emerald-300 text-center text-xs font-black text-emerald-800 flex items-center justify-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Redirected to deal page in new window!</span>
          </div>
        )}

        {/* "Did the coupon work?" Widget matching user's screenshot */}
        <div className="pt-3 border-t border-slate-200 space-y-2">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-sm font-bold text-slate-800">
              {deal.couponCode ? 'Did the coupon work?' : 'Did the deal work?'}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleVote('yes')}
                className={`px-4 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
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
                onClick={() => handleVote('no')}
                className={`px-4 py-1.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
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

          <div className="text-[11px] text-slate-500 flex items-center justify-between">
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              <span>{yesCount} people liked this ({successPercent}% success rate)</span>
            </span>
            {currentVote?.vote && (
              <span className="text-dealstry-primary font-bold">
                &bull; Your vote was saved!
              </span>
            )}
          </div>
        </div>

        {/* Terms & Conditions */}
        {deal.terms && deal.terms.length > 0 && (
          <div className="space-y-1 text-[11px] text-dealstry-neutral-600 bg-dealstry-neutral-50 p-3 rounded-deal-sm">
            <span className="font-extrabold text-dealstry-neutral-800 uppercase block mb-1">
              Coupon Terms &amp; Rules:
            </span>
            {deal.terms.map((term, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <span className="text-dealstry-primary font-bold">•</span>
                <span>{term}</span>
              </div>
            ))}
          </div>
        )}

        {/* Outbound CTA */}
        <button
          onClick={handleGoToStore}
          className="w-full py-3 rounded-deal-md bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-deal-sm transition-all transform hover:translate-y-[-1px]"
        >
          <span>Continue to {deal.store.name}</span>
          <ExternalLink className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
}
