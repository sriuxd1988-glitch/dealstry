'use client';

import React, { useState } from 'react';
import { Sparkles, X, Check, Flame, Award, Gift, ArrowRight } from 'lucide-react';

interface DealKarmaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DealKarmaModal({ isOpen, onClose }: DealKarmaModalProps) {
  const [checkedIn, setCheckedIn] = useState(false);
  const [karma, setKarma] = useState(420);

  if (!isOpen) return null;

  const handleCheckIn = () => {
    if (!checkedIn) {
      setCheckedIn(true);
      setKarma(prev => prev + 50);
    }
  };

  const streakDays = [
    { day: 'Day 1', points: '+10', completed: true },
    { day: 'Day 2', points: '+20', completed: true },
    { day: 'Day 3', points: '+30', completed: true },
    { day: 'Day 4', points: '+50', completed: checkedIn, today: true },
    { day: 'Day 5', points: '+60', completed: false },
    { day: 'Day 6', points: '+80', completed: false },
    { day: 'Day 7', points: 'VIP VAULT', completed: false, special: true }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-dealstry-neutral-900 rounded-deal-lg overflow-hidden border border-white/15 shadow-2xl p-6 text-white space-y-6 animate-in zoom-in-95 duration-150">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-dealstry-primary via-dealstry-cta to-dealstry-secondary mx-auto flex items-center justify-center shadow-deal-glow">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight">
            Deal Karma &amp; Daily Streaks
          </h3>
          <p className="text-xs text-dealstry-neutral-300 max-w-xs mx-auto">
            Check in daily, upvote genuine loot deals, and unlock the private Secret Vault.
          </p>
        </div>

        {/* Current Karma Card */}
        <div className="p-4 rounded-deal-md bg-white/5 border border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-extrabold uppercase text-dealstry-neutral-400 block">Total Balance</span>
            <span className="text-2xl font-black text-dealstry-cta">{karma} Karma Points</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-dealstry-primary text-white text-xs font-black uppercase tracking-wider">
            Silver Hunter
          </span>
        </div>

        {/* 7-Day Streak Rail */}
        <div>
          <span className="text-xs font-extrabold text-dealstry-neutral-400 uppercase tracking-wider block mb-2.5">
            Your 7-Day Streak Progress
          </span>
          <div className="grid grid-cols-7 gap-1.5">
            {streakDays.map((st, i) => (
              <div
                key={i}
                className={`p-2 rounded-deal-sm text-center flex flex-col items-center justify-between min-h-[64px] border ${
                  st.completed
                    ? 'bg-dealstry-success/20 border-dealstry-success/50 text-dealstry-success'
                    : st.today
                    ? 'bg-dealstry-primary/20 border-dealstry-primary text-white ring-2 ring-dealstry-primary/50'
                    : 'bg-white/5 border-white/10 text-dealstry-neutral-400'
                }`}
              >
                <span className="text-[10px] font-bold block">{st.day}</span>
                <span className="text-[10px] font-mono font-black">{st.points}</span>
                {st.completed && <Check className="w-3.5 h-3.5 text-dealstry-success mt-1" />}
              </div>
            ))}
          </div>
        </div>

        {/* Check-in CTA Button */}
        <button
          onClick={handleCheckIn}
          disabled={checkedIn}
          className={`w-full py-3.5 rounded-deal-md font-black text-sm flex items-center justify-center gap-2 shadow-deal-glow transition-all ${
            checkedIn
              ? 'bg-dealstry-success text-black'
              : 'bg-dealstry-primary hover:bg-dealstry-primary-600 text-white'
          }`}
        >
          {checkedIn ? (
            <>
              <Check className="w-4 h-4" />
              <span>Streak Claimed Today! (+50 Karma)</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Claim Today&apos;s +50 Karma Points</span>
            </>
          )}
        </button>

      </div>
    </div>
  );
}
