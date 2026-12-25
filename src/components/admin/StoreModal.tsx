'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Store,
  Globe,
  Tag,
  Check,
  Sparkles,
  Layers,
  Palette,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export interface StoreData {
  id?: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  websiteUrl: string;
  cashbackText?: string;
  avatarColor: string;
  featured: boolean;
  status: 'active' | 'inactive';
  dealsCount?: number;
  couponsCount?: number;
}

interface StoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (store: StoreData) => void;
  initialData?: StoreData | null;
}

const COLOR_PALETTE = [
  '#FF5F2E', // Dealstry Primary Orange
  '#3800FF', // Dealstry Secondary Blue
  '#FF9900', // Amazon Orange
  '#2874F0', // Flipkart Blue
  '#FF3F6C', // Myntra Pink
  '#00E9BF', // Croma Teal
  '#2C4152', // Ajio Navy
  '#FC2779', // Nykaa Rose
  '#10B981', // Emerald Green
  '#0F172A', // Slate Dark
];

export function StoreModal({ isOpen, onClose, onSave, initialData }: StoreModalProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [category, setCategory] = useState(initialData?.category || 'Electronics');
  const [websiteUrl, setWebsiteUrl] = useState(initialData?.websiteUrl || 'https://');
  const [cashbackText, setCashbackText] = useState(initialData?.cashbackText || 'Up to 5% Cashback');
  const [avatarColor, setAvatarColor] = useState(initialData?.avatarColor || '#FF5F2E');
  const [featured, setFeatured] = useState(initialData?.featured ?? true);
  const [status, setStatus] = useState<'active' | 'inactive'>(initialData?.status || 'active');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setSlug(initialData.slug);
      setDescription(initialData.description);
      setCategory(initialData.category);
      setWebsiteUrl(initialData.websiteUrl);
      setCashbackText(initialData.cashbackText || 'Up to 5% Cashback');
      setAvatarColor(initialData.avatarColor || '#FF5F2E');
      setFeatured(initialData.featured);
      setStatus(initialData.status);
    } else {
      setName('');
      setSlug('');
      setDescription('');
      setCategory('Electronics');
      setWebsiteUrl('https://');
      setCashbackText('Up to 5% Cashback');
      setAvatarColor('#FF5F2E');
      setFeatured(true);
      setStatus('active');
    }
  }, [initialData, isOpen]);

  // Auto-generate slug from name
  const handleNameChange = (val: string) => {
    setName(val);
    if (!initialData) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      id: initialData?.id || `store-${Date.now()}`,
      name: name.trim(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: description.trim() || 'Official retail merchant on Dealstry',
      category,
      websiteUrl: websiteUrl.trim(),
      cashbackText: cashbackText.trim(),
      avatarColor,
      featured,
      status,
      dealsCount: initialData?.dealsCount ?? 0,
      couponsCount: initialData?.couponsCount ?? 0,
    });
    onClose();
  };

  if (!isOpen) return null;

  const initialLetter = name.trim() ? name.trim().charAt(0).toUpperCase() : 'S';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-deal-lg shadow-deal-xl border border-dealstry-neutral-200 p-6 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-dealstry-neutral-100 text-dealstry-neutral-500 hover:text-dealstry-neutral-900 transition-colors z-10"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-4 mb-5 border-b border-dealstry-neutral-200">
          <div
            className="w-12 h-12 rounded-deal-sm flex items-center justify-center text-white font-black text-xl shadow-sm transition-all"
            style={{ backgroundColor: avatarColor }}
          >
            {initialLetter}
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-dealstry-primary block">
              Retailer Directory Operations
            </span>
            <h2 className="text-lg font-black text-dealstry-neutral-900 tracking-tight">
              {initialData ? `Edit Store: ${initialData.name}` : 'Add New Merchant Store'}
            </h2>
            <p className="text-xs text-dealstry-neutral-500 mt-0.5">
              Configure store profiles, affiliate tracking parameters, and display badges.
            </p>
          </div>
        </div>

        {/* Store Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Store Name & Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-black uppercase text-dealstry-neutral-700 mb-1">
                Store Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Tata CLiQ, JioMart, Blinkit"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 font-semibold text-dealstry-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase text-dealstry-neutral-700 mb-1">
                Store URL Slug *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. tata-cliq"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 font-mono text-dealstry-neutral-700 text-xs focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
              />
            </div>
          </div>

          {/* Website URL & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-black uppercase text-dealstry-neutral-700 mb-1">
                Store Website / Base URL *
              </label>
              <div className="relative">
                <Globe className="w-3.5 h-3.5 text-dealstry-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  required
                  placeholder="https://www.tatacliq.com"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 text-dealstry-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase text-dealstry-neutral-700 mb-1">
                Primary Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 font-semibold text-dealstry-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
              >
                <option value="Electronics">Electronics &amp; Gadgets</option>
                <option value="Fashion">Fashion &amp; Apparel</option>
                <option value="Home & Kitchen">Home &amp; Kitchen</option>
                <option value="Beauty">Beauty &amp; Personal Care</option>
                <option value="Grocery">Grocery &amp; Quick Commerce</option>
                <option value="Food & Dining">Food Delivery &amp; Dining</option>
                <option value="Entertainment">Entertainment &amp; Streaming</option>
              </select>
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-[11px] font-black uppercase text-dealstry-neutral-700 mb-1">
              Short Description &amp; Tagline
            </label>
            <input
              type="text"
              placeholder="e.g. India's luxury online shopping for high-end fashion and electronics"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 text-dealstry-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>

          {/* Cashback Tag & Brand Color */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-black uppercase text-dealstry-neutral-700 mb-1">
                Cashback / Reward Hook
              </label>
              <input
                type="text"
                placeholder="e.g. Up to 8.5% Cashback, Flat ₹200 Off"
                value={cashbackText}
                onChange={(e) => setCashbackText(e.target.value)}
                className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 text-dealstry-neutral-900 text-xs focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase text-dealstry-neutral-700 mb-1">
                Brand Accent Color
              </label>
              <div className="flex items-center gap-1.5 pt-1">
                {COLOR_PALETTE.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setAvatarColor(col)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      avatarColor === col ? 'scale-110 border-black shadow-sm' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: col }}
                    title={col}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Badges & Status Controls */}
          <div className="p-3 bg-dealstry-neutral-50 rounded-deal-sm border border-dealstry-neutral-200 flex flex-wrap items-center justify-between gap-4">
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-dealstry-primary focus:ring-dealstry-primary"
              />
              <span className="font-bold text-dealstry-neutral-800 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-dealstry-cta" />
                Featured Store (Showcase on Homepage)
              </span>
            </label>

            <div className="flex items-center gap-2">
              <span className="font-bold text-dealstry-neutral-600">Status:</span>
              <button
                type="button"
                onClick={() => setStatus('active')}
                className={`px-2.5 py-1 rounded text-[11px] font-black uppercase transition-colors ${
                  status === 'active'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-dealstry-neutral-100 text-dealstry-neutral-500'
                }`}
              >
                ● Active
              </button>
              <button
                type="button"
                onClick={() => setStatus('inactive')}
                className={`px-2.5 py-1 rounded text-[11px] font-black uppercase transition-colors ${
                  status === 'inactive'
                    ? 'bg-red-100 text-red-800 border border-red-300'
                    : 'bg-dealstry-neutral-100 text-dealstry-neutral-500'
                }`}
              >
                ● Inactive
              </button>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-dealstry-neutral-200 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-deal-sm bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-700 font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black flex items-center gap-1.5 shadow-sm transition-all"
            >
              <Check className="w-4 h-4" />
              <span>{initialData ? 'Update Store' : 'Save & Add Store'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
