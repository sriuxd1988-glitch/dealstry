'use client';

import React, { useState } from 'react';
import { Mail, Gift, Check, ShieldCheck, ArrowRight } from 'lucide-react';

interface NewsletterBannerProps {
  title?: string;
  subtitle?: string;
}

export function NewsletterBanner({
  title = 'Never Miss a Loot Deal Again',
  subtitle = 'Get curated price drops, exclusive glitch alerts, and verified promo codes delivered straight to your inbox.'
}: NewsletterBannerProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !clean.includes('@')) return;
    try {
      const existing = JSON.parse(localStorage.getItem('dealstry_nl_subscribers') || '[]');
      if (Array.isArray(existing) && !existing.some((s: any) => s.email?.toLowerCase() === clean.toLowerCase())) {
        const name = clean.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        existing.unshift({ id: 's' + Date.now(), name, email: clean, segment: 'VIP', subscribedAt: 'Dec 25, 2026', status: 'active' });
        localStorage.setItem('dealstry_nl_subscribers', JSON.stringify(existing));
      }
    } catch (_) {}
    fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: clean, source: 'banner' }),
    }).catch(() => {});
    setSubscribed(true);
  };

  return (
    <section className="py-8">
      <div className="rounded-deal-lg bg-gradient-to-r from-dealstry-secondary-900 via-dealstry-neutral-900 to-dealstry-primary-900 text-white p-6 sm:p-10 border border-white/10 shadow-deal-lg relative overflow-hidden">
        
        {/* Glow circles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-dealstry-primary/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-dealstry-cta text-xs font-black uppercase tracking-wider border border-white/15">
            <Gift className="w-3.5 h-3.5" />
            <span>Exclusive Dealstry VIP Club</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          {/* Subscription Form */}
          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-deal-md bg-dealstry-success text-black font-extrabold text-sm animate-in zoom-in-95">
              <Check className="w-5 h-5" />
              <span>You are on the VIP Loot list! Check your inbox for your welcome coupon.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-dealstry-neutral-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-deal-md bg-white/10 border border-white/20 text-white placeholder-dealstry-neutral-400 text-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary focus:bg-white/15"
                />
              </div>
              <button
                type="submit"
                className="py-3 px-6 rounded-deal-md bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-sm flex items-center justify-center gap-2 shadow-deal-glow transition-all transform active:scale-95"
              >
                <span>Subscribe Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="flex flex-wrap justify-center items-center gap-4 text-[11px] text-dealstry-neutral-400 pt-2 font-medium">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-dealstry-success" /> Over 45,000 smart Indian shoppers
            </span>
            <span>•</span>
            <span>Zero spam. Unsubscribe anytime in 1 click.</span>
          </div>

        </div>

      </div>
    </section>
  );
}
