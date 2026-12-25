'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { Megaphone, TrendingUp, Award, ArrowRight } from 'lucide-react';

export default function AdvertisePage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <Megaphone className="w-3.5 h-3.5" />
              Partner With Dealstry
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Advertise With Dealstry</h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl leading-relaxed">
              Reach high-intent Indian shoppers across homepage spotlights, verified store pages, and targeted newsletter campaigns.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-2">
            <TrendingUp className="w-6 h-6 text-dealstry-primary" />
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">Homepage &amp; Category Spotlights</h2>
            <p className="text-sm text-dealstry-neutral-600">Feature your flagship festive offer or exclusive coupon code in high-visibility spotlight placements.</p>
          </div>
          <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-2">
            <Award className="w-6 h-6 text-dealstry-secondary" />
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">Dedicated Merchant &amp; Brand Hubs</h2>
            <p className="text-sm text-dealstry-neutral-600">Showcase verified coupon feeds, bank offers, and curated brand collections directly to active buyers.</p>
          </div>
        </section>

        <Link href="/contact-us" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-sm font-extrabold">
          Request Media Kit <ArrowRight className="w-4 h-4" />
        </Link>
      </main>
      <Footer />
    </div>
  );
}
