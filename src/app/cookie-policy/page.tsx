'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { Cookie } from 'lucide-react';

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider mb-2">
            <Cookie className="w-3.5 h-3.5" />
            Legal
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Cookie Policy</h1>
        </section>
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm space-y-4 text-sm text-dealstry-neutral-600 leading-relaxed">
          <p>
            Dealstry uses essential cookies and browser storage (`localStorage`) to remember your saved deals, coupon vote history, recently viewed offers, and session preferences.
          </p>
          <p>
            You can clear or disable cookies anytime via your browser settings. Please see our <Link href="/privacy-policy" className="text-dealstry-primary font-bold hover:underline">Privacy Policy</Link> for full details.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
