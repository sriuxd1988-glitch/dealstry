'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import {
  BookOpen,
  Clock,
  Flame,
  Search,
  Sparkles,
  Tag,
  TrendingUp,
  ArrowRight,
  X,
  CheckCircle2,
} from 'lucide-react';

interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  category: 'Shopping Hacks' | 'Bank Offers' | 'Sale Calendars' | 'Tech & Gadgets' | 'Fashion & Beauty';
  author: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  tags: string[];
  highlights: string[];
  body: string[];
}

const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'india-sale-calendar-2026',
    title: 'Amazon Great Indian Festival vs Flipkart Big Billion Days: 2026 Price-Drop Playbook',
    excerpt:
      'Learn how to track historical 90-day prices, stack SBI/HDFC instant bank discounts, and time lightning deals without falling for inflated MRP tags.',
    category: 'Sale Calendars',
    author: 'Dealstry Editorial',
    publishedAt: 'Dec 20, 2026',
    readTime: '6 min read',
    featured: true,
    tags: ['Amazon India', 'Flipkart', 'Price Tracking'],
    highlights: [
      'Check 90-day lowest price before adding flagship electronics to cart',
      'Combine exchange bonus + 10% instant bank discount + SuperCoins/Amazon Pay cashback',
      'Enable Dealstry Price Drop Alerts 48 hours before Prime/Plus early access',
    ],
    body: [
      'Every major Indian festive sale promises up to 80% off, yet real savings depend on timing and payment stacking rather than headline banners. Across smartphones, laptops, and audio gear, the steepest net drops usually happen during the first 6 hours of Prime and Flipkart Plus early access.',
      'Before checking out, compare the effective cart price after bank offers across both marketplaces. Often a flat ₹3,000–₹5,000 instant credit card discount beats a higher headline percentage discount.',
      'Bookmark your target products on Dealstry and check our verified coupon directory for extra merchant-level promo codes that stack cleanly at checkout.',
    ],
  },
  {
    id: 'credit-card-stacking-india',
    title: 'How to Stack Bank Offers, Gift Vouchers & Promo Codes for Maximum Cashback',
    excerpt:
      'Step-by-step guide to combining discounted brand gift cards, portal promo codes, and reward credit cards across Myntra, Ajio, and Swiggy.',
    category: 'Bank Offers',
    author: 'Ananya Verma',
    publishedAt: 'Dec 18, 2026',
    readTime: '5 min read',
    tags: ['Cashback', 'Myntra', 'HDFC', 'SBI'],
    highlights: [
      'Buy discounted gift vouchers when card instant-discount caps are already exhausted',
      'Apply store promo codes before selecting wallet/UPI cashback offers',
      'Track minimum cart value thresholds to avoid losing ₹500–₹1,000 tier bonuses',
    ],
    body: [
      'Most shoppers stop after applying a single coupon code, leaving an extra 5% to 12% on the table. In India, merchant promo codes and payment-gateway offers sit in two separate layers of checkout.',
      'First, apply the highest-value verified coupon from Dealstry to lower the net payable bill. Second, verify whether an instant card discount or discounted brand voucher yields a lower final outflow.',
      'For frequent orders on Swiggy, Zomato, or Myntra, keep an eye on weekend UPI and co-branded card caps so your savings stay consistent all month.',
    ],
  },
  {
    id: 'spot-fake-discounts',
    title: '5 Ways to Spot Inflated MRPs & Fake Sale Discounts Before Clicking Buy',
    excerpt:
      'Protect your wallet from pre-sale price hikes with our quick checklist on seller ratings, variant pricing, and genuine verified loot drops.',
    category: 'Shopping Hacks',
    author: 'Rohan Mehta',
    publishedAt: 'Dec 15, 2026',
    readTime: '4 min read',
    tags: ['Smart Shopping', 'Loot Alerts', 'Verification'],
    highlights: [
      'Verify whether the discount is calculated on a genuine street price or an inflated MRP',
      'Inspect seller fulfilment badges (Prime / F-Assured) on high-ticket electronics',
      'Look for community upvote ratios on Dealstry before rushing into flash deals',
    ],
    body: [
      'A classic e-commerce trick before major weekend sales is raising a listing price for 72 hours so a regular ₹1,499 item suddenly displays "65% OFF".',
      'At Dealstry, our moderators verify historical deal pricing and community feedback before marking an offer as verified.',
      'Always double-check model numbers—especially on TWS earbuds, monitors, and appliances—to ensure you are comparing identical variants.',
    ],
  },
  {
    id: 'myntra-eors-coupon-strategy',
    title: 'Myntra EORS & Ajio Mania: Best Time to Buy Sneakers, Denim & Ethnic Wear',
    excerpt:
      'When do top fashion brands hit 60%–75% off? Here is the exact coupon and wishlist playbook for Indian fashion shoppers.',
    category: 'Fashion & Beauty',
    author: 'Priya Nair',
    publishedAt: 'Dec 12, 2026',
    readTime: '5 min read',
    tags: ['Myntra', 'Ajio', 'Fashion'],
    highlights: [
      'Add sizes to wishlist early—popular UK 8–10 sneakers sell out within 20 minutes',
      'Use extra ₹300–₹500 Insider/VIP cart coupons during midnight flash windows',
      'Check brand store pages for parallel discounts on Tata CLiQ Fashion and Nykaa Fashion',
    ],
    body: [
      'Fashion sales move faster on inventory than on electronics. Once common shoe sizes and medium/large apparel sell out in the opening slot, restocks rarely carry the same coupon eligibility.',
      'Compare Myntra and Ajio cart totals side-by-side using Dealstry store pages—often the exact same Nike or Puma SKU qualifies for a steeper extra code on one platform.',
    ],
  },
  {
    id: 'budget-tws-laptops-2026',
    title: 'Best Tech & Audio Deals Under ₹2,000 and ₹50,000 Worth Waiting For',
    excerpt:
      'Curated benchmarks for ANC headphones, mechanical keyboards, and thin-and-light laptops so you know a true steal the second it drops.',
    category: 'Tech & Gadgets',
    author: 'Vikram Singh',
    publishedAt: 'Dec 09, 2026',
    readTime: '7 min read',
    tags: ['Electronics', 'Audio', 'Laptops'],
    highlights: [
      'Target flagship ANC headphones when bank-adjusted prices dip below historical lows',
      'Watch Croma & Reliance Digital clearance bundles for MacBook and OLED TVs',
      'Set alerts on Dealstry for sub-₹1,500 TWS and GaN fast chargers',
    ],
    body: [
      'Knowing a product’s real target price makes deal hunting effortless. Instead of browsing thousands of listings, set mental benchmarks for the gear you actually need.',
      'Whenever a verified price glitch or flash drop hits those benchmarks, our community flags it immediately in the Deals feed.',
    ],
  },
];

const CATEGORIES: Array<'All' | BlogArticle['category']> = [
  'All',
  'Sale Calendars',
  'Bank Offers',
  'Shopping Hacks',
  'Fashion & Beauty',
  'Tech & Gadgets',
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogArticle['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((art) => {
      const catOk = selectedCategory === 'All' || art.category === selectedCategory;
      const qOk =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [selectedCategory, searchQuery]);

  const featured = BLOG_ARTICLES.find((a) => a.featured) || BLOG_ARTICLES[0];

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars />
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Contained Dealstry Hero Header */}
        <section className="bg-gradient-to-br from-dealstry-neutral-900 via-dealstry-neutral-950 to-dealstry-neutral-900 text-white rounded-deal-lg p-6 sm:p-10 shadow-deal-md relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-dealstry-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dealstry-primary/20 border border-dealstry-primary/40 text-dealstry-primary-300 text-xs font-extrabold uppercase tracking-wider mb-4">
                  <BookOpen className="w-3.5 h-3.5" />
                  Dealstry Savings Journal
                </div>
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  Smart Shopping Guides, Bank Hacks &amp; Sale Playbooks
                </h1>
                <p className="mt-3 text-sm sm:text-base text-dealstry-neutral-300 leading-relaxed">
                  Actionable guides from India’s sharpest deal hunters to help you stack promo codes, catch real price drops, and save more every day.
                </p>
              </div>

              <div className="w-full lg:w-80">
                <div className="relative">
                  <Search className="w-4 h-4 text-dealstry-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search guides, stores, cards..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-deal-sm bg-white/10 border border-white/15 text-sm text-white placeholder:text-dealstry-neutral-400 focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                  />
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-7">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-deal-sm text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-dealstry-primary text-white shadow-sm'
                        : 'bg-white/10 text-dealstry-neutral-300 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <div className="space-y-8">
          {/* Featured Article */}
          {selectedCategory === 'All' && !searchQuery.trim() && (
            <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row gap-8 items-start justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 text-[11px] font-extrabold uppercase tracking-wide">
                    <Flame className="w-3.5 h-3.5" />
                    Featured Guide
                  </span>
                  <span className="text-xs font-bold text-dealstry-neutral-500">{featured.category}</span>
                  <span className="text-dealstry-neutral-300">•</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-dealstry-neutral-500">
                    <Clock className="w-3.5 h-3.5" />
                    {featured.readTime}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 leading-snug">
                  {featured.title}
                </h2>
                <p className="mt-3 text-dealstry-neutral-600 text-sm sm:text-base leading-relaxed">
                  {featured.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-dealstry-neutral-100 text-dealstry-neutral-700 text-xs font-bold"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(featured)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white text-sm font-extrabold transition-colors cursor-pointer"
                  >
                    Read Full Playbook
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/deals"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-dealstry-neutral-700 hover:text-dealstry-primary transition-colors"
                  >
                    <TrendingUp className="w-4 h-4" />
                    Browse Live Deals
                  </Link>
                </div>
              </div>

              <div className="w-full lg:w-80 bg-dealstry-neutral-50 border border-dealstry-neutral-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-dealstry-neutral-800">
                  <Sparkles className="w-4 h-4 text-dealstry-primary" />
                  Key Takeaways
                </div>
                <ul className="space-y-2.5">
                  {featured.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-dealstry-neutral-600 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Articles Grid */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-black text-dealstry-neutral-900">
                {selectedCategory === 'All' ? 'Latest Savings Guides' : `${selectedCategory} Guides`}
                <span className="ml-2 text-xs font-bold text-dealstry-neutral-500">({filteredArticles.length})</span>
              </h3>
              <Link
                href="/coupons"
                className="text-xs font-extrabold text-dealstry-primary hover:underline flex items-center gap-1"
              >
                <Tag className="w-3.5 h-3.5" />
                Explore Verified Coupons
              </Link>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-12 text-center">
                <p className="text-dealstry-neutral-600 font-bold">No guides match your search.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-3 px-4 py-2 rounded-lg bg-dealstry-neutral-900 text-white text-xs font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((art) => (
                  <article
                    key={art.id}
                    className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-full bg-dealstry-neutral-100 text-dealstry-neutral-700 text-[11px] font-extrabold">
                          {art.category}
                        </span>
                        <span className="text-[11px] font-semibold text-dealstry-neutral-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {art.readTime}
                        </span>
                      </div>
                      <h4 className="text-lg font-extrabold text-dealstry-neutral-900 leading-snug">
                        {art.title}
                      </h4>
                      <p className="mt-2.5 text-sm text-dealstry-neutral-600 leading-relaxed">{art.excerpt}</p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-dealstry-neutral-100 flex items-center justify-between">
                      <div className="text-xs text-dealstry-neutral-500 font-semibold">
                        {art.author} • {art.publishedAt}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(art)}
                        className="text-xs font-extrabold text-dealstry-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        Read Guide
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-deal-md max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-extrabold">
                  {activeArticle.category}
                </span>
                <h2 className="mt-3 text-2xl font-black text-dealstry-neutral-900 leading-snug">
                  {activeArticle.title}
                </h2>
                <p className="mt-1.5 text-xs font-semibold text-dealstry-neutral-500">
                  By {activeArticle.author} • {activeArticle.publishedAt} • {activeArticle.readTime}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-lg bg-dealstry-neutral-100 hover:bg-slate-200 text-dealstry-neutral-600 cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 p-4 rounded-xl bg-dealstry-neutral-50 border border-dealstry-neutral-200 space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-dealstry-neutral-700">
                Quick Summary
              </div>
              {activeArticle.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2 text-xs text-dealstry-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-4 text-sm text-dealstry-neutral-700 leading-relaxed">
              {activeArticle.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-dealstry-neutral-100 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex flex-wrap gap-2">
                {activeArticle.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-md bg-dealstry-neutral-100 text-dealstry-neutral-700 text-xs font-bold">
                    #{t}
                  </span>
                ))}
              </div>
              <Link
                href="/deals"
                className="px-4 py-2 rounded-xl bg-dealstry-primary text-white text-xs font-extrabold hover:bg-dealstry-primary-600"
              >
                Explore Today’s Deals →
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
