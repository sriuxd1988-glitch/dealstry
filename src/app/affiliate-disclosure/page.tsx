'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { ShieldCheck } from 'lucide-react';

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              Transparency
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white">Affiliate Disclosure</h1>
          </div>
        </section>
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm space-y-4 text-sm text-dealstry-neutral-600 leading-relaxed">
          <p>
            Dealstry is a consumer deals and verified coupons discovery platform. We participate in affiliate marketing programs with Amazon India, Flipkart, Myntra, Ajio, Croma, Cuelinks, EarnKaro, vCommission, and other retail partners.
          </p>
          <p>
            When you click an outbound deal link or redeem a coupon code through Dealstry and complete a purchase, we may earn a small affiliate commission at zero extra cost to you. This helps keep Dealstry free and powers our community verification rewards.
          </p>
          <Link href="/deals" className="inline-block px-4 py-2 rounded-deal-sm bg-dealstry-primary text-white text-xs font-extrabold">
            Explore Verified Deals
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
