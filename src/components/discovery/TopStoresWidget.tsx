'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { STORES } from '@/data/mock-data';
import { Store as StoreIcon, ArrowRight, Check, Plus } from 'lucide-react';

interface TopStoresWidgetProps {
  title?: string;
  limit?: number;
}

export function TopStoresWidget({ title = 'Popular Indian Stores', limit = 8 }: TopStoresWidgetProps) {
  const [followedStores, setFollowedStores] = useState<Record<string, boolean>>({
    'store-myntra': true
  });

  const toggleFollow = (storeId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFollowedStores(prev => ({
      ...prev,
      [storeId]: !prev[storeId]
    }));
  };

  const stores = STORES.slice(0, limit);

  return (
    <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-5 shadow-deal-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <StoreIcon className="w-4 h-4 text-dealstry-secondary" />
          <h3 className="text-base font-extrabold text-dealstry-neutral-900 tracking-tight">
            {title}
          </h3>
        </div>
        <Link
          href="/stores"
          className="text-xs font-bold text-dealstry-primary hover:underline flex items-center gap-0.5"
        >
          <span>All Stores</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stores.map(store => {
          const isFollowing = !!followedStores[store.id];
          return (
            <Link
              key={store.id}
              href={`/stores/${store.slug}`}
              className="p-3 rounded-deal-sm border border-dealstry-neutral-200 hover:border-dealstry-primary/40 hover:bg-dealstry-neutral-50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <img
                    src={store.logo}
                    alt={store.name}
                    className="w-8 h-8 rounded-full object-cover border border-dealstry-neutral-200 group-hover:scale-105 transition-transform"
                  />
                  <button
                    onClick={(e) => toggleFollow(store.id, e)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-0.5 transition-colors ${
                      isFollowing
                        ? 'bg-dealstry-neutral-100 text-dealstry-neutral-700'
                        : 'bg-dealstry-primary-50 text-dealstry-primary hover:bg-dealstry-primary-100'
                    }`}
                  >
                    {isFollowing ? <Check className="w-3 h-3 text-dealstry-success-800" /> : <Plus className="w-3 h-3" />}
                    <span>{isFollowing ? 'Following' : 'Follow'}</span>
                  </button>
                </div>

                <h4 className="text-xs font-bold text-dealstry-neutral-900 group-hover:text-dealstry-primary truncate">
                  {store.name}
                </h4>
                <span className="text-[10px] text-dealstry-neutral-500 block truncate">
                  {store.category}
                </span>
              </div>

              <div className="mt-2 pt-2 border-t border-dealstry-neutral-100 flex items-center justify-between text-[11px]">
                <span className="font-extrabold text-dealstry-primary-600">
                  {store.dealCount} Deals
                </span>
                {store.cashbackText && (
                  <span className="text-[9px] font-bold text-dealstry-success-800 bg-dealstry-success-50 px-1 rounded">
                    Cashback
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
