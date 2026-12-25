'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { Lock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

const PRIVACY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you subscribe to Dealstry newsletters, submit a deal, or contact our team, we collect only the details you explicitly provide—such as your email address, display name, and submission notes.',
  },
  {
    title: '2. Cookies & Local Preferences',
    body: 'Dealstry uses lightweight browser storage and essential cookies to remember your saved deals, coupon vote history, and display preferences. We never sell personal browsing profiles to third-party data brokers.',
  },
  {
    title: '3. Outbound Merchant Links',
    body: 'Clicking a deal or coupon code opens the official partner merchant store (such as Amazon India, Flipkart, or Myntra). Once on a merchant site, your order and payment information are governed by that merchant’s privacy policy.',
  },
  {
    title: '4. Your Data Rights',
    body: 'You can unsubscribe from email alerts at any time with a single click or request deletion of your Dealstry account data by emailing privacy@dealstry.in.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              Privacy &amp; Data Protection
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl leading-relaxed">
              Last updated December 2026. Learn how Dealstry handles subscriber emails, community submissions, and essential site preferences.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-4">
            {PRIVACY_SECTIONS.map((sec) => (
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
              <div className="w-9 h-9 rounded-deal-sm bg-dealstry-secondary-50 text-dealstry-secondary flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-dealstry-neutral-900">Privacy Commitments</h3>
            </div>
            <ul className="space-y-2.5 text-xs text-dealstry-neutral-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0 mt-0.5" />
                <span>Zero spam—only deal alerts you opt into.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0 mt-0.5" />
                <span>No payment card data is ever collected by Dealstry.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-dealstry-success-800 shrink-0 mt-0.5" />
                <span>One-click opt-out on every newsletter email.</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-col gap-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-xs font-extrabold transition-colors"
              >
                Privacy Questions? Contact Us
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/terms-conditions"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-dealstry-neutral-800 text-xs font-extrabold transition-colors"
              >
                View Terms &amp; Conditions
              </Link>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}
