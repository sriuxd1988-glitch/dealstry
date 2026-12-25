'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { Mail, MessageSquare, Building2, CheckCircle2, Send, Clock } from 'lucide-react';

export default function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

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
              <MessageSquare className="w-3.5 h-3.5" />
              Contact Dealstry
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              We’d Love to Hear From You
            </h1>
            <p className="text-sm sm:text-base text-dealstry-neutral-300 max-w-2xl">
              Have a question about a deal, partner store listing, or advertising on Dealstry? Reach out and our team will respond within 24 hours.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="space-y-4">
            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-deal-sm bg-dealstry-primary-50 text-dealstry-primary flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-dealstry-neutral-900">Support &amp; Deal Issues</h2>
                  <p className="text-xs text-dealstry-neutral-500">support@dealstry.in</p>
                </div>
              </div>
              <p className="text-xs text-dealstry-neutral-600 leading-relaxed">
                Report expired coupons, broken merchant links, or account inquiries.
              </p>
            </div>

            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-deal-sm bg-dealstry-secondary-50 text-dealstry-secondary flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-dealstry-neutral-900">Brand Partnerships</h2>
                  <p className="text-xs text-dealstry-neutral-500">partners@dealstry.in</p>
                </div>
              </div>
              <p className="text-xs text-dealstry-neutral-600 leading-relaxed">
                List your merchant store, sponsor homepage spotlights, or run affiliate campaigns.
              </p>
            </div>

            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm flex items-center gap-3">
              <Clock className="w-5 h-5 text-dealstry-success-800 shrink-0" />
              <div className="text-xs text-dealstry-neutral-600">
                <span className="font-extrabold text-dealstry-neutral-900 block">Response Time</span>
                Mon–Sat, 10:00 AM – 7:00 PM IST (usually under 4 hours)
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-dealstry-success-50 text-dealstry-success-800 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-black text-dealstry-neutral-900">Message Received!</h2>
                <p className="text-sm text-dealstry-neutral-600 max-w-md mx-auto">
                  Thanks, <span className="font-bold text-dealstry-neutral-800">{name}</span>. Our team has logged your <span className="font-bold">{topic}</span> inquiry and will reply to <span className="font-bold">{email}</span> shortly.
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-4 py-2 rounded-deal-sm border border-dealstry-neutral-200 text-xs font-extrabold text-dealstry-neutral-700 hover:bg-dealstry-neutral-100 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <Link
                    href="/deals"
                    className="px-4 py-2 rounded-deal-sm bg-dealstry-primary text-white text-xs font-extrabold hover:bg-dealstry-primary-600"
                  >
                    Back to Deals
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-black text-dealstry-neutral-900">Send Us a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-dealstry-neutral-700 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-dealstry-neutral-700 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-dealstry-neutral-700 mb-1.5">Topic</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                  >
                    <option value="General Support">General Support</option>
                    <option value="Report Expired Deal / Code">Report Expired Deal / Code</option>
                    <option value="Merchant / Brand Partnership">Merchant / Brand Partnership</option>
                    <option value="Advertising & Spotlights">Advertising &amp; Spotlights</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-dealstry-neutral-700 mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you today?"
                    className="w-full px-3.5 py-2.5 rounded-deal-sm border border-dealstry-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-sm font-extrabold shadow-xs cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
