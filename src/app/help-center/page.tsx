'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { LifeBuoy, Tag, Flag, MessageSquare, ArrowRight } from 'lucide-react';

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <LifeBuoy className="w-3.5 h-3.5" />
              Support Hub
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Dealstry Help Center</h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl leading-relaxed">
              Need help redeeming a promo code, checking submission rewards, or reporting an expired offer? Choose a topic below.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/faq" className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm hover:border-dealstry-primary/40 transition-all space-y-2 block">
            <Tag className="w-6 h-6 text-dealstry-primary" />
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">Coupons &amp; Deal FAQs</h2>
            <p className="text-sm text-dealstry-neutral-600">Learn how codes are verified, stacked with bank offers, and redeemed.</p>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-dealstry-primary pt-1">Read FAQs <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
          <Link href="/report-deal" className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm hover:border-dealstry-primary/40 transition-all space-y-2 block">
            <Flag className="w-6 h-6 text-dealstry-secondary" />
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">Report an Expired Deal</h2>
            <p className="text-sm text-dealstry-neutral-600">Flag broken links, out-of-stock listings, or invalid voucher codes.</p>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-dealstry-primary pt-1">Report Issue <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
          <Link href="/contact-us" className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm hover:border-dealstry-primary/40 transition-all space-y-2 block">
            <MessageSquare className="w-6 h-6 text-dealstry-success-800" />
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">Contact Support</h2>
            <p className="text-sm text-dealstry-neutral-600">Message our moderation or merchant partnerships team directly.</p>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-dealstry-primary pt-1">Contact Us <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
