'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Layers,
  ArrowRight,
  Search,
  ShieldCheck,
  Tag,
  Star,
  Zap,
  TrendingUp,
  Percent
} from 'lucide-react';
import { DEFAULT_CATEGORIES_DIRECTORY, CategoryLandingDetails } from '@/data/category-landing-data';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';

export default function CategoriesDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [allCategories, setAllCategories] = useState<CategoryLandingDetails[]>(DEFAULT_CATEGORIES_DIRECTORY);

  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('dealstry_admin_custom_categories_v1');
      if (stored) {
        const list: CategoryLandingDetails[] = JSON.parse(stored);
        if (list && list.length > 0) setAllCategories(list);
      }
    } catch (_) {}
  }, []);

  const departments = useMemo(() => {
    const set = new Set<string>();
    allCategories.forEach((c) => {
      if (c.department) set.add(c.department);
    });
    return Array.from(set);
  }, [allCategories]);

  const filteredCategories = useMemo(() => {
    let list = allCategories;

    if (selectedDept !== 'all') {
      list = list.filter((c) => c.department.toLowerCase() === selectedDept.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.categoryName.toLowerCase().includes(q) ||
          c.department.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q) ||
          (c.subcategories && c.subcategories.some((s) => s.toLowerCase().includes(q)))
      );
    }

    return list;
  }, [allCategories, selectedDept, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-800 font-sans">
      <NotificationBars initialStyleId="notif-3" />
      <Header />

      <main className="flex-1 pb-20">
        {/* Top Banner */}
        <div className="bg-white border-b border-dealstry-neutral-200 py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-orange-50 text-dealstry-primary border border-orange-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> All Product Taxonomies
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-dealstry-neutral-900 tracking-tight mb-3">
            Browse Coupons by Category
          </h1>
          <p className="text-sm text-dealstry-neutral-600 max-w-2xl mx-auto mb-6">
            Find verified coupons, promo codes, bank tie-up deals, and real UPI cashback across India&apos;s leading online shopping categories.
          </p>

          {/* Search bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="w-5 h-5 text-dealstry-neutral-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search category, department, or subcategory (e.g. Mobiles, Fashion, Flights)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-sm bg-dealstry-neutral-50 border border-dealstry-neutral-200 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-dealstry-primary focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Department Filter Pills */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setSelectedDept('all')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex-shrink-0 ${
              selectedDept === 'all'
                ? 'bg-dealstry-neutral-900 text-white shadow-xs'
                : 'bg-white border border-dealstry-neutral-200 text-dealstry-neutral-700 hover:bg-dealstry-neutral-50'
            }`}
          >
            All Departments ({allCategories.length})
          </button>
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
                selectedDept === dept
                  ? 'bg-dealstry-neutral-900 text-white shadow-xs'
                  : 'bg-white border border-dealstry-neutral-200 text-dealstry-neutral-700 hover:bg-dealstry-neutral-50'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => (
            <Link
              key={cat.categorySlug}
              href={`/categories/${cat.categorySlug}`}
              className="group bg-white border border-dealstry-neutral-200 rounded-deal-md p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-dealstry-primary flex items-center justify-center font-extrabold group-hover:scale-105 transition-transform">
                    <Layers className="w-6 h-6" />
                  </div>
                  {cat.badgePromo && (
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-wider bg-orange-100 text-dealstry-primary">
                      {cat.badgePromo}
                    </span>
                  )}
                </div>

                <div className="text-xs font-bold text-dealstry-neutral-400 uppercase tracking-wider mb-1">
                  {cat.department}
                </div>
                <h3 className="text-lg font-black text-dealstry-neutral-900 tracking-tight group-hover:text-dealstry-primary transition-colors mb-1.5">
                  {cat.categoryName}
                </h3>
                <p className="text-xs text-dealstry-neutral-500 line-clamp-2 mb-4 leading-relaxed">
                  {cat.tagline}
                </p>

                {/* Subcategories tags preview */}
                {cat.subcategories && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cat.subcategories.slice(0, 3).map((sub, i) => (
                      <span key={i} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-dealstry-neutral-50 text-dealstry-neutral-600 border border-dealstry-neutral-100">
                        {sub}
                      </span>
                    ))}
                    {cat.subcategories.length > 3 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-dealstry-neutral-100 text-dealstry-neutral-500">
                        +{cat.subcategories.length - 3} more
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom footer */}
              <div className="pt-4 border-t border-dealstry-neutral-100 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-dealstry-neutral-900">
                    {cat.activeDealsCount || 42} Offers Available
                  </div>
                  <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> {cat.cashbackHeadline || 'Up to 8.5% Cashback'}
                  </div>
                </div>

                <span className="w-8 h-8 rounded-full bg-dealstry-neutral-50 group-hover:bg-dealstry-primary group-hover:text-white text-dealstry-neutral-400 flex items-center justify-center transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      </main>

      <Footer />
    </div>
  );
}
