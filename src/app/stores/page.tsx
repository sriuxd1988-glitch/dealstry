'use client';

import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { STORES } from '@/data/mock-data';
import { Store as StoreIcon, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';

export default function StoresDirectoryPage() {
  const [allStores, setAllStores] = React.useState(STORES);

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem('dealstry_custom_stores');
      if (saved) {
        const custom = JSON.parse(saved);
        if (Array.isArray(custom) && custom.length > 0) {
          // Merge custom stores without duplicates
          const customFormatted = custom.map((c: any) => ({
            id: c.id || c.slug,
            name: c.name,
            slug: c.slug,
            logo: c.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
            websiteUrl: c.websiteUrl || 'https://www.google.com',
            cashbackText: c.cashbackText || 'Up to 5% Cashback',
            category: c.category || 'Shopping',
            description: c.desc || 'Verified retail merchant on Dealstry',
            dealCount: 15,
            isFeatured: c.isFeatured ?? true
          }));

          const existingSlugs = new Set(customFormatted.map((c: any) => c.slug.toLowerCase()));
          const remaining = STORES.filter(s => !existingSlugs.has(s.slug.toLowerCase()));
          const combined = [...customFormatted, ...remaining];
          const activeOnly = combined.filter((s: any) => s.status !== 'inactive' && s.status !== 'draft');
          setAllStores(activeOnly);
        }
      }
    } catch (_) {}
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      
      <NotificationBars initialStyleId="notif-5" />
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 tracking-tight">
            Stores &amp; Retailers Directory
          </h1>
          <p className="text-xs sm:text-sm text-dealstry-neutral-500 mt-1">
            Browse verified coupons and discount codes across India&apos;s leading online shopping destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {allStores.map(store => (
            <div
              key={store.id}
              className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm hover:shadow-deal-md hover:border-dealstry-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <img
                    src={store.logo}
                    alt={store.name}
                    className="w-12 h-12 rounded-deal-sm object-cover border border-dealstry-neutral-200"
                  />
                  {store.cashbackText && (
                    <span className="px-2 py-0.5 rounded bg-dealstry-success-50 text-dealstry-success-800 text-[10px] font-black uppercase">
                      {store.cashbackText}
                    </span>
                  )}
                </div>

                <Link href={`/stores/${store.slug}`}>
                  <h3 className="text-base font-black text-dealstry-neutral-900 mb-1 hover:text-dealstry-primary transition-colors">
                    {store.name}
                  </h3>
                </Link>
                <span className="text-xs font-bold text-dealstry-primary block mb-2">
                  {store.category}
                </span>
                <p className="text-xs text-dealstry-neutral-500 line-clamp-2">
                  {store.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-dealstry-neutral-100 flex items-center justify-between">
                <span className="text-xs font-extrabold text-dealstry-neutral-700">
                  {store.dealCount} Active Deals
                </span>
                <Link
                  href={`/stores/${store.slug}`}
                  className="px-3 py-1.5 rounded-deal-sm bg-dealstry-neutral-900 hover:bg-dealstry-primary text-white text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </main>

      <Footer />

    </div>
  );
}
