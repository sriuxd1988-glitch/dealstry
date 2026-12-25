'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { Search, Tag, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

const STEPS = [
  { step: '01', title: 'Discover Verified Drops', desc: 'Browse real-time price drops, flash sales, and verified coupon codes across 500+ Indian stores.', icon: Search },
  { step: '02', title: 'Copy & Stack Offers', desc: 'Copy verified promo codes and pair them with HDFC, SBI, ICICI, or Axis instant bank discounts.', icon: Tag },
  { step: '03', title: 'Submit Deals & Earn ₹50', desc: 'Spot a great deal first? Submit it for moderator review to earn ₹50 UPI rewards plus Karma points.', icon: ShieldCheck },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Platform Guide
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">How Dealstry Works</h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl leading-relaxed">
              Save smarter in three simple steps—from finding verified price drops to earning ₹50 rewards for community deal submissions.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.step} className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-deal-sm bg-dealstry-primary-50 text-dealstry-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-black text-dealstry-neutral-400">STEP {s.step}</span>
                </div>
                <h2 className="text-lg font-extrabold text-dealstry-neutral-900">{s.title}</h2>
                <p className="text-sm text-dealstry-neutral-600 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/deals" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-sm font-extrabold">
            Browse Today&apos;s Deals <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/submit-deal" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-dealstry-neutral-800 text-sm font-extrabold">
            Submit a Deal (Earn ₹50)
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
