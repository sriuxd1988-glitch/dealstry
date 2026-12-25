'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { ShieldCheck, Sparkles, Users, Flame, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Contained Dealstry Hero Banner */}
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              About Dealstry
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              India’s Community-First Deals &amp; Verified Coupons Platform
            </h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl leading-relaxed">
              Dealstry helps millions of Indian shoppers cut through fake MRP markups and expired promo codes—bringing together moderator-verified price drops, bank cashback stacks, and real-time loot alerts in one place.
            </p>
          </div>
        </section>

        {/* Value Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm hover:shadow-deal-md transition-all">
            <div className="w-11 h-11 rounded-deal-sm bg-dealstry-primary-50 text-dealstry-primary flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">100% Human-Verified Codes</h2>
            <p className="mt-2 text-sm text-dealstry-neutral-600 leading-relaxed">
              Every coupon and flash deal is checked against historical street pricing and live merchant checkout before it goes live.
            </p>
          </div>

          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm hover:shadow-deal-md transition-all">
            <div className="w-11 h-11 rounded-deal-sm bg-dealstry-secondary-50 text-dealstry-secondary flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">Powered by Deal Hunters</h2>
            <p className="mt-2 text-sm text-dealstry-neutral-600 leading-relaxed">
              Community members submit price glitches, vote on working codes, and earn ₹50 rewards plus Karma points for every verified tip.
            </p>
          </div>

          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm hover:shadow-deal-md transition-all">
            <div className="w-11 h-11 rounded-deal-sm bg-dealstry-success-50 text-dealstry-success-800 flex items-center justify-center mb-4">
              <Flame className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">500+ Partner Stores</h2>
            <p className="mt-2 text-sm text-dealstry-neutral-600 leading-relaxed">
              From Amazon India, Flipkart, and Myntra to Croma, Swiggy, and Ajio—compare net prices across stores in seconds.
            </p>
          </div>
        </section>

        {/* Trust & CTA Panel */}
        <section className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl font-black text-dealstry-neutral-900">How We Keep Dealstry Trustworthy</h2>
            <ul className="space-y-2 text-sm text-dealstry-neutral-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0" />
                Zero paid placement disguised as organic community upvotes.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0" />
                Real-time expiration tracking so dead codes are flagged immediately.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0" />
                Transparent bank offer + coupon stacking breakdowns in INR.
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/deals"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-sm font-extrabold shadow-xs transition-colors"
            >
              Explore Live Deals
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-dealstry-neutral-800 text-sm font-extrabold transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
