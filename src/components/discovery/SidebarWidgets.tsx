'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES, LIVE_RADAR_EVENTS } from '@/data/mock-data';
import { formatINR } from '@/lib/utils';
import { Layers, Activity, Bell, Check, Sparkles, ArrowRight } from 'lucide-react';

interface SidebarWidgetsProps {
  onOpenPriceAlertModal?: () => void;
}

export function SidebarWidgets({ onOpenPriceAlertModal }: SidebarWidgetsProps) {
  const [alertPhone, setAlertPhone] = useState('');
  const [alertSubmitted, setAlertSubmitted] = useState(false);

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertPhone) return;
    setAlertSubmitted(true);
  };

  return (
    <aside className="space-y-6">
      
      {/* Widget 1: Categories List with Deal Counters */}
      <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-dealstry-primary" />
            <h3 className="text-sm font-extrabold text-dealstry-neutral-900 tracking-tight uppercase">
              Top Categories
            </h3>
          </div>
          <span className="text-[11px] font-bold text-dealstry-neutral-400">8 Active</span>
        </div>

        <div className="space-y-1">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.id}
              href={`/deals?category=${cat.slug}`}
              className="flex items-center justify-between p-2 rounded-deal-sm hover:bg-dealstry-neutral-50 transition-colors group text-xs font-semibold text-dealstry-neutral-700"
            >
              <span className="group-hover:text-dealstry-primary transition-colors">
                {cat.name}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-dealstry-neutral-100 text-dealstry-neutral-600 text-[10px] font-mono font-bold group-hover:bg-dealstry-primary-50 group-hover:text-dealstry-primary">
                {cat.dealCount}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Widget 2: Live Activity Feed (Recent Claims) */}
      <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-dealstry-success animate-pulse-glow"></span>
            <h3 className="text-sm font-extrabold text-dealstry-neutral-900 tracking-tight uppercase flex items-center gap-1.5">
              <span>Live Savings Activity</span>
            </h3>
          </div>
          <span className="text-[10px] font-bold text-dealstry-success-800 uppercase">Active</span>
        </div>

        <div className="space-y-3">
          {LIVE_RADAR_EVENTS.slice(0, 4).map(event => (
            <div key={event.id} className="text-xs p-2.5 rounded-deal-sm bg-dealstry-neutral-50 border border-dealstry-neutral-100">
              <div className="flex items-center justify-between font-bold text-dealstry-neutral-900 mb-0.5">
                <span>{event.userName} from {event.userCity}</span>
                <span className="text-[10px] text-dealstry-neutral-400 font-normal">{event.timestamp}</span>
              </div>
              <p className="text-dealstry-neutral-600 line-clamp-1">
                Grabbed <strong className="text-dealstry-neutral-900">{event.dealTitle}</strong> on {event.storeName}
              </p>
              <div className="mt-1 text-[11px] font-extrabold text-dealstry-success-800">
                Saved {formatINR(event.savings)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Widget 3: Instant Loot Drop Alerts (Telegram / WhatsApp) */}
      <div className="bg-gradient-to-br from-dealstry-neutral-900 to-dealstry-neutral-950 text-white rounded-deal-md p-5 border border-white/10 shadow-deal-md">
        <div className="flex items-center gap-2 mb-2">
          <Bell className="w-4 h-4 text-dealstry-cta" />
          <h3 className="text-sm font-black text-white uppercase tracking-tight">
            Instant Loot Radar
          </h3>
        </div>
        <p className="text-xs text-dealstry-neutral-300 leading-relaxed mb-3">
          Get notified within 30 seconds when a price glitch or 80%+ flash discount drops.
        </p>

        {alertSubmitted ? (
          <div className="p-2.5 rounded-deal-sm bg-dealstry-success text-black text-xs font-bold flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Alerts enabled! You will receive verified loot pings.</span>
          </div>
        ) : (
          <form onSubmit={handleAlertSubmit} className="space-y-2">
            <input
              type="text"
              placeholder="WhatsApp No. or Telegram @"
              value={alertPhone}
              onChange={(e) => setAlertPhone(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-deal-sm bg-white/10 border border-white/20 text-white text-xs placeholder-dealstry-neutral-400 focus:outline-none focus:ring-1 focus:ring-dealstry-primary"
            />
            <button
              type="submit"
              className="w-full py-2 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Join Free Telegram / WA</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>

    </aside>
  );
}
