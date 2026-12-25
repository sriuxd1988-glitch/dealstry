'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { FileText, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

const SECTIONS = [
  {
    title: '1. Platform Role & Deal Accuracy',
    body: 'Dealstry curates and verifies public promotional codes, bank offers, and price drops across Indian e-commerce merchants. Prices, stock availability, and coupon validity are controlled by third-party merchants and may change without prior notice.',
  },
  {
    title: '2. Affiliate Links & Transparency',
    body: 'When you click outbound deal buttons or store links on Dealstry and complete a qualifying purchase, Dealstry may earn an affiliate commission at zero extra cost to you. Sponsored placements are always clearly labeled.',
  },
  {
    title: '3. Community Submissions & Rewards',
    body: 'Users submitting deals or coupons agree to share accurate, non-spam listings. Verified community submissions eligible for ₹50 rewards or Karma points are reviewed by Dealstry moderators before publication.',
  },
  {
    title: '4. Acceptable Use',
    body: 'Automated scraping, fake voting, spam submissions, or attempts to bypass merchant or platform rate limits are strictly prohibited and may result in account suspension.',
  },
];

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Contained Dealstry Hero Banner */}
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              Legal &amp; Governance
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl leading-relaxed">
              Last updated December 2026. Please review these terms governing your use of Dealstry’s deals feed, verified coupon codes, and community submissions.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-4">
            {SECTIONS.map((sec) => (
              <div
                key={sec.title}
                className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm"
              >
                <h2 className="text-lg font-extrabold text-dealstry-neutral-900">{sec.title}</h2>
                <p className="mt-2 text-sm text-dealstry-neutral-600 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          <aside className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-deal-sm bg-dealstry-primary-50 text-dealstry-primary flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-dealstry-neutral-900">Key Highlights</h3>
            </div>
            <ul className="space-y-2.5 text-xs text-dealstry-neutral-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0 mt-0.5" />
                <span>Free to browse deals and verified coupon codes.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0 mt-0.5" />
                <span>Purchases occur directly on official merchant websites.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0 mt-0.5" />
                <span>Questions? Reach our team anytime via Contact Us.</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-col gap-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-xs font-extrabold transition-colors"
              >
                Contact Legal / Support
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/deals"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-dealstry-neutral-800 text-xs font-extrabold transition-colors"
              >
                Back to Live Deals
              </Link>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}
