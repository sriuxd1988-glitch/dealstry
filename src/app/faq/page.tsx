'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { HelpCircle, ChevronDown, ArrowRight, Sparkles } from 'lucide-react';

const FAQS = [
  {
    q: 'Are all coupon codes and deals on Dealstry free to use?',
    a: 'Yes! Browsing deals, copying verified coupon codes, and setting price-drop alerts on Dealstry is 100% free with no membership fee.',
  },
  {
    q: 'How does Dealstry verify coupon codes?',
    a: 'Our moderation team tests promo codes directly at merchant checkout and combines community thumbs-up/down feedback so expired codes are flagged quickly.',
  },
  {
    q: 'How do I earn ₹50 by submitting a deal?',
    a: 'Visit the Submit Deal page, share a verified price drop or working promo code with the store link, and once our moderators approve and publish it, your account earns ₹50 reward credit plus Karma points.',
  },
  {
    q: 'Why did a coupon say invalid on the merchant checkout page?',
    a: 'Merchants occasionally end flash codes early or restrict them to specific bank cards, minimum cart values, or new-user accounts. Check the Offer Terms & Conditions dropdown on the coupon card or report it so we can update it.',
  },
  {
    q: 'Can I stack bank offers with Dealstry coupon codes?',
    a: 'In most cases yes—apply the merchant promo code first in your cart, then pay with an eligible HDFC, SBI, ICICI, or Axis card to claim instant bank discounts on top.',
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" />
              Help &amp; Answers
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Frequently Asked Questions
            </h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl leading-relaxed">
              Quick answers on using verified coupon codes, stacking bank discounts, and earning ₹50 for community deal submissions.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-deal-md border border-dealstry-neutral-200 shadow-deal-sm overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-dealstry-neutral-50 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-dealstry-neutral-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-dealstry-neutral-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-dealstry-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-dealstry-neutral-600 leading-relaxed border-t border-dealstry-neutral-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dealstry-primary-50 text-dealstry-primary text-[11px] font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              Still Need Help?
            </div>
            <h2 className="text-lg font-extrabold text-dealstry-neutral-900">
              Can’t find what you’re looking for?
            </h2>
            <p className="text-xs text-dealstry-neutral-600 leading-relaxed">
              Reach out to our support team for broken links, merchant partnerships, or submission questions.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-xs font-extrabold transition-colors"
              >
                Contact Support
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/submit-deal"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-dealstry-neutral-800 text-xs font-extrabold transition-colors"
              >
                Submit a Deal (Earn ₹50)
              </Link>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}
