'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { AlertCircle } from 'lucide-react';

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider mb-2">
            <AlertCircle className="w-3.5 h-3.5" />
            Legal
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Disclaimer</h1>
        </section>
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm space-y-4 text-sm text-dealstry-neutral-600 leading-relaxed">
          <p>
            Product prices, discounts, bank offers, and coupon availability displayed on Dealstry are accurate at the time of posting and verification, but remain subject to change by the respective merchants without notice.
          </p>
          <p>
            All trademarks, brand logos, and product names belong to their respective owners. Final checkout pricing is always determined on the merchant&apos;s website.
          </p>
          <Link href="/terms-conditions" className="inline-block text-dealstry-primary font-bold hover:underline">
            Read Full Terms &amp; Conditions →
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
