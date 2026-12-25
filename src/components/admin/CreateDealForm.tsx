'use client';

import React, { useState } from 'react';
import { STORES, BRANDS, CATEGORIES } from '@/data/mock-data';
import { calculateDiscount, formatINR } from '@/lib/utils';
import { PlusCircle, Sparkles, Check, Image as ImageIcon, Flame, Tag, ShieldCheck, ArrowRight } from 'lucide-react';

interface CreateDealFormProps {
  initialData?: {
    title?: string;
    storeSlug?: string;
    currentPrice?: number;
    originalPrice?: number;
    couponCode?: string;
    image?: string;
    url?: string;
    category?: string;
  };
}

export function CreateDealForm({ initialData }: CreateDealFormProps = {}) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [storeId, setStoreId] = useState(
    initialData?.storeSlug ? STORES.find(s =>s.slug === initialData.storeSlug)?.id || STORES[0].id : STORES[0].id
  );
  const [brandId, setBrandId] = useState(BRANDS[0].id);
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].slug);
  const [dealType, setDealType] = useState<'deal' | 'coupon' | 'loot' | 'glitch'>('deal');
  const [currentPrice, setCurrentPrice] = useState<number>(initialData?.currentPrice || 1499);
  const [mrp, setMrp] = useState<number>(initialData?.originalPrice || 3999);
  const [couponCode, setCouponCode] = useState(initialData?.couponCode || '');
  const [imageUrl, setImageUrl] = useState(
    initialData?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80'
  );
  const [outboundUrl, setOutboundUrl] = useState(initialData?.url || 'https://www.myntra.com');
  const [isLoot, setIsLoot] = useState(false);
  const [allTimeLow, setAllTimeLow] = useState(false);
  const [trustScore, setTrustScore] = useState(98);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Synchronize when initialData changes
  React.useEffect(() => {
    if (initialData) {
      if (initialData.title) setTitle(initialData.title);
      if (initialData.storeSlug) {
        const found = STORES.find(s =>s.slug === initialData.storeSlug);
        if (found) setStoreId(found.id);
      }
      if (initialData.currentPrice) setCurrentPrice(initialData.currentPrice);
      if (initialData.originalPrice) setMrp(initialData.originalPrice);
      if (initialData.couponCode) setCouponCode(initialData.couponCode);
      if (initialData.image) setImageUrl(initialData.image);
      if (initialData.url) setOutboundUrl(initialData.url);
    }
  }, [initialData]);

  const discountPercent = calculateDiscount(currentPrice, mrp);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() =>setSavedSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-6 shadow-deal-sm">
      <div className="border-b border-dealstry-neutral-200 pb-4 mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-dealstry-primary block mb-1">
            DealHive Spec Engine · Master Form
          </span>
          <h2 className="text-xl font-black text-dealstry-neutral-900 tracking-tight">
            Create / Edit Deal Form (Sections A–O)
          </h2>
          <p className="text-xs text-dealstry-neutral-500 mt-0.5">
            Strict mathematical discount verification and live preview binding.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-dealstry-primary-50 text-dealstry-primary text-xs font-black">
          Sections A–O Active
        </span>
      </div>

      {savedSuccess && (
        <div className="mb-6 p-4 rounded-deal-md bg-dealstry-success-50 border border-dealstry-success flex items-center gap-3 text-xs font-bold text-dealstry-neutral-900 animate-in fade-in">
          <Check className="w-5 h-5 text-dealstry-success-600 flex-shrink-0" />
          <span>Deal created successfully and published to Dealstry discovery feed!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* SECTION A & B: Product & Store Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Section A: Product Title &amp; Headline *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Sony WH-1000XM5 Wireless Headphones (Black)"
              value={title}
              onChange={(e) =>setTitle(e.target.value)}
              className="w-full px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Section B: Merchant Store *
            </label>
            <select
              value={storeId}
              onChange={(e) =>setStoreId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            >
              {STORES.map(s => (
                <option key={s.id} value={s.id}>{s.name} ({s.cashbackText || 'Standard'})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Brand / Manufacturer
            </label>
            <select
              value={brandId}
              onChange={(e) =>setBrandId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            >
              {BRANDS.map(b => (
                <option key={b.id} value={b.id}>{b.name} ({b.category})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Department Category
            </label>
            <select
              value={categoryId}
              onChange={(e) =>setCategoryId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            >
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Section C: Deal Type
            </label>
            <select
              value={dealType}
              onChange={(e) =>setDealType(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            >
              <option value="deal">Standard Deal</option>
              <option value="coupon">Coupon Code Voucher</option>
              <option value="loot">Loot Drop (&gt; 50% Off)</option>
              <option value="glitch">Price Glitch Alert</option>
            </select>
          </div>
        </div>

        {/* SECTION D: Pricing Engine & Automatic MRP Discount Verification */}
        <div className="p-4 rounded-deal-md bg-dealstry-neutral-50 border border-dealstry-neutral-200">
          <span className="text-xs font-black uppercase tracking-wider text-dealstry-neutral-900 block mb-3">
            Section D: Pricing Engine &amp; Mathematical Verification
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-extrabold uppercase text-dealstry-neutral-600 mb-1">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                required
                value={currentPrice}
                onChange={(e) =>setCurrentPrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 font-mono text-sm font-bold text-dealstry-neutral-900 focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
              />
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-dealstry-neutral-600 mb-1">
                Original MRP (₹) *
              </label>
              <input
                type="number"
                required
                value={mrp}
                onChange={(e) =>setMrp(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 font-mono text-sm font-bold text-dealstry-neutral-900 focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
              />
            </div>

            <div>
              <label className="block text-[11px] font-extrabold uppercase text-dealstry-neutral-600 mb-1">
                Auto Calculated Discount
              </label>
              <div className="px-3 py-2 rounded-deal-sm bg-dealstry-primary-50 border border-dealstry-primary/30 flex items-center justify-between">
                <span className="text-sm font-black text-dealstry-primary">{discountPercent}% OFF</span>
                <span className="text-[11px] font-bold text-dealstry-neutral-600">Save {formatINR(mrp - currentPrice)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION E: Coupon & Code Configuration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Section E: Promo / Coupon Code (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. EXTRA500"
              value={couponCode}
              onChange={(e) =>setCouponCode(e.target.value)}
              className="w-full px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-300 font-mono text-xs font-bold uppercase focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Section I: Verification Trust Score (1-100)
            </label>
            <input
              type="number"
              min={50}
              max={100}
              value={trustScore}
              onChange={(e) =>setTrustScore(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-deal-sm border border-dealstry-neutral-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>
        </div>

        {/* SECTION J & M: Image URL & Outbound Affiliate Link */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Section J: Product Image URL (Unsplash / CDN) *
            </label>
            <input
              type="url"
              required
              value={imageUrl}
              onChange={(e) =>setImageUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 text-xs text-dealstry-neutral-800 focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-700 mb-1">
              Section M: Destination / Outbound Affiliate URL *
            </label>
            <input
              type="url"
              required
              value={outboundUrl}
              onChange={(e) =>setOutboundUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 text-xs text-dealstry-neutral-800 focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>
        </div>

        {/* SECTION F: Badges & Toggles */}
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isLoot}
              onChange={(e) =>setIsLoot(e.target.checked)}
              className="rounded text-dealstry-primary focus:ring-dealstry-primary w-4 h-4"
            />
            <span className="text-xs font-bold text-dealstry-neutral-800 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-dealstry-primary" />Mark as Loot Drop
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={allTimeLow}
              onChange={(e) =>setAllTimeLow(e.target.checked)}
              className="rounded text-dealstry-primary focus:ring-dealstry-primary w-4 h-4"
            />
            <span className="text-xs font-bold text-dealstry-neutral-800 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-dealstry-cta" />Mark as All-Time Lowest Price
            </span>
          </label>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-dealstry-neutral-200 flex justify-end gap-3">
          <button
            type="submit"
            className="px-6 py-3 rounded-deal-md bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-sm flex items-center gap-2 shadow-deal-sm transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Publish Deal to Dealstry</span>
          </button>
        </div>

      </form>
    </div>
  );
}
