'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { Flag, CheckCircle2, Send } from 'lucide-react';

export default function ReportDealPage() {
  const [dealUrl, setDealUrl] = useState('');
  const [reason, setReason] = useState('Coupon Code Not Working');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dealUrl.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider">
              <Flag className="w-3.5 h-3.5" />
              Moderation Report
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">Report an Issue</h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl">
              Help keep Dealstry accurate—let us know if a deal expired, price increased, or a coupon stopped working.
            </p>
          </div>
        </section>

        <section className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-dealstry-success-800 mx-auto" />
              <h2 className="text-xl font-black text-dealstry-neutral-900">Report Submitted</h2>
              <p className="text-sm text-dealstry-neutral-600">Thank you! Our moderation team will review and update this listing shortly.</p>
              <Link href="/deals" className="inline-block px-5 py-2.5 rounded-deal-sm bg-dealstry-primary text-white text-xs font-extrabold">
                Back to Deals
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-dealstry-neutral-700 mb-1.5">Deal / Coupon URL or Title</label>
                <input
                  type="text"
                  required
                  value={dealUrl}
                  onChange={(e) => setDealUrl(e.target.value)}
                  placeholder="e.g. /deals/sony-wh-1000xm5-headphones"
                  className="w-full px-3.5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-dealstry-neutral-700 mb-1.5">Issue Type</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                >
                  <option>Coupon Code Not Working</option>
                  <option>Deal Expired / Out of Stock</option>
                  <option>Price Mismatch</option>
                  <option>Broken Outbound Link</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-dealstry-neutral-700 mb-1.5">Additional Notes</label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share any helpful details..."
                  className="w-full px-3.5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-sm font-extrabold cursor-pointer">
                <Send className="w-4 h-4" /> Submit Report
              </button>
            </form>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
