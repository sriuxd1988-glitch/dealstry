'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Tag,
  Flame,
  Sparkles,
  PlusCircle,
  X,
  Upload,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Layers,
  Store as StoreIcon,
  BadgeCheck,
  ArrowRight,
  User,
  Clock,
  Copy
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { LoginModal } from '@/components/layout/LoginModal';
import { getAuthUser, setAuthUser, DealstryUser } from '@/lib/auth';
import { STORES, BRANDS, CATEGORIES } from '@/data/mock-data';

export default function SubmitDealPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<DealstryUser | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  // Mode: "It's a Deal"vs "It's Coupon"
  const [mode, setMode] = useState<'deal' | 'coupon'>('deal');

  // Form Fields
  const [title, setTitle] = useState('Sony WH-1000XM5 Wireless Noise Cancelling Headphones');
  const [store, setStore] = useState('Amazon India');
  const [brand, setBrand] = useState('Sony');
  const [category, setCategory] = useState('Electronics & Mobiles');
  const [url, setUrl] = useState('https://www.amazon.in/dp/B09XS7JWHH');
  const [desc, setDesc] = useState('Flat ₹5,000 instant bank discount on HDFC credit card checkout. Best price of the season.');

  // Deal Pricing
  const [mrp, setMrp] = useState('34990');
  const [salePrice, setSalePrice] = useState('26990');
  const [selectedBadges, setSelectedBadges] = useState<string[]>(['Loot Drop', 'Instant Bank Offer']);

  // Coupon Fields
  const [couponCode, setCouponCode] = useState('SONY5000');
  const [couponHeadline, setCouponHeadline] = useState('Flat ₹5,000 Off on Premium Audio');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [expireDate, setExpireDate] = useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [noExpiry, setNoExpiry] = useState(false);
  const [couponTerms, setCouponTerms] = useState('Applicable on HDFC Credit Card checkout. Min order value ₹20,000.');

  // Media / Images
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80'
  ]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Quick-Add Modals State
  const [quickModal, setQuickModal] = useState<'store' | 'brand' | 'category' | null>(null);
  const [quickName, setQuickName] = useState('');
  const [quickUrl, setQuickUrl] = useState('');
  const [quickExtra, setQuickExtra] = useState('');

  // Stores, Brands, Categories lists (merged from mock and localStorage)
  const [storesList, setStoresList] = useState<string[]>([]);
  const [brandsList, setBrandsList] = useState<string[]>([]);
  const [categoriesList, setCategoriesList] = useState<string[]>([]);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMsg({ text, type });
    setTimeout(() =>setToastMsg(null), 3000);
  };

  // Check Auth & load catalog data on mount
  useEffect(() => {
    const user = getAuthUser();
    setCurrentUser(user);

    const handleAuth = (e: any) => {
      setCurrentUser(e.detail !== undefined ? e.detail : getAuthUser());
    };
    window.addEventListener('dealstry_auth_change', handleAuth);
    window.addEventListener('storage', handleAuth);

    // Load Stores
    try {
      const customStores = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
      const defaultStoreNames = STORES.map(s =>s.name);
      const customStoreNames = customStores.map((s: any) =>s.name);
      const combinedStores = Array.from(new Set([...customStoreNames, ...defaultStoreNames])).filter(Boolean);
      setStoresList(combinedStores);
      if (!combinedStores.includes(store) && combinedStores.length >0) {
        setStore(combinedStores[0]);
      }
    } catch (_) {
      setStoresList(STORES.map(s =>s.name));
    }

    // Load Brands
    try {
      const customBrands = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
      const defaultBrandNames = BRANDS.map(b =>b.name);
      const customBrandNames = customBrands.map((b: any) =>b.name);
      const combinedBrands = Array.from(new Set([...customBrandNames, ...defaultBrandNames])).filter(Boolean);
      setBrandsList(combinedBrands);
      if (!combinedBrands.includes(brand) && combinedBrands.length >0) {
        setBrand(combinedBrands[0]);
      }
    } catch (_) {
      setBrandsList(BRANDS.map(b =>b.name));
    }

    // Load Categories
    try {
      const customCats = JSON.parse(localStorage.getItem('dealstry_admin_custom_categories_v1') || '[]');
      const defaultCatNames = CATEGORIES.map(c =>c.name);
      const customCatNames = customCats.map((c: any) =>c.categoryName);
      const combinedCats = Array.from(new Set([...customCatNames, ...defaultCatNames])).filter(Boolean);
      setCategoriesList(combinedCats);
      if (!combinedCats.includes(category) && combinedCats.length >0) {
        setCategory(combinedCats[0]);
      }
    } catch (_) {
      setCategoriesList(CATEGORIES.map(c =>c.name));
    }

    return () => {
      window.removeEventListener('dealstry_auth_change', handleAuth);
      window.removeEventListener('storage', handleAuth);
    };
  }, []);

  // Auto-calculated discount
  const calculatedDiscount = React.useMemo(() => {
    const m = parseFloat(mrp);
    const s = parseFloat(salePrice);
    if (m >0 && s >0 && m >s) {
      return `${Math.round(((m - s) / m) * 100)}% OFF`;
    }
    return '';
  }, [mrp, salePrice]);

  // Handle Quick Add Submissions
  const handleSaveQuickItem = () => {
    if (!quickName.trim()) {
      showToast('Please enter a name', 'error');
      return;
    }

    const slug = quickName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    if (quickModal === 'store') {
      const newStore = {
        id: slug,
        name: quickName.trim(),
        slug,
        websiteUrl: quickUrl.trim() || `https://www.${slug}.com`,
        category: quickExtra.trim() || 'General',
        cashbackRate: 'Up to 5% Rewards',
        featured: true,
        status: 'active',
      };
      try {
        const custom = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
        custom.unshift(newStore);
        localStorage.setItem('dealstry_custom_stores', JSON.stringify(custom));
      } catch (_) {}
      setStoresList(prev => [quickName.trim(), ...prev]);
      setStore(quickName.trim());
      showToast(`Store "${quickName}"added and selected!`, 'success');
    } else if (quickModal === 'brand') {
      const newBrand = {
        id: slug,
        name: quickName.trim(),
        slug,
        websiteUrl: quickUrl.trim() || `https://www.${slug}.com`,
        category: quickExtra.trim() || 'General',
        featured: true,
        status: 'active',
      };
      try {
        const custom = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
        custom.unshift(newBrand);
        localStorage.setItem('dealstry_custom_brands', JSON.stringify(custom));
      } catch (_) {}
      setBrandsList(prev => [quickName.trim(), ...prev]);
      setBrand(quickName.trim());
      showToast(`Brand "${quickName}"added and selected!`, 'success');
    } else if (quickModal === 'category') {
      const newCat = {
        id: slug,
        categoryName: quickName.trim(),
        categorySlug: slug,
        department: quickExtra.trim() || 'General',
        icon: '',
        status: 'active',
      };
      try {
        const custom = JSON.parse(localStorage.getItem('dealstry_admin_custom_categories_v1') || '[]');
        custom.unshift(newCat);
        localStorage.setItem('dealstry_admin_custom_categories_v1', JSON.stringify(custom));
      } catch (_) {}
      setCategoriesList(prev => [quickName.trim(), ...prev]);
      setCategory(quickName.trim());
      showToast(`Category "${quickName}"added and selected!`, 'success');
    }

    setQuickModal(null);
    setQuickName('');
    setQuickUrl('');
    setQuickExtra('');
  };

  // Image file upload handler
  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length >0) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = re => {
          const res = re.target?.result as string;
          if (res) {
            setImages(prev => [...prev, res]);
          }
        };
        reader.readAsDataURL(file);
      });
      showToast(`Uploaded ${files.length} image(s)!`, 'success');
    }
  };

  // Add image by URL
  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setImages(prev => [...prev, imageUrlInput.trim()]);
    setImageUrlInput('');
    showToast('Image URL added to gallery!', 'success');
  };

  // Remove thumbnail
  const handleRemoveImage = (index: number) => {
    setImages(prev =>prev.filter((_, i) =>i !== index));
  };

  // Promote thumbnail to primary (index 0)
  const handlePromoteImage = (index: number) => {
    if (index === 0) return;
    setImages(prev => {
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      return [item, ...copy];
    });
  };

  // Toggle deal badges
  const handleToggleBadge = (badge: string) => {
    setSelectedBadges(prev =>
      prev.includes(badge) ? prev.filter(b =>b !== badge) : [...prev, badge]
    );
  };

  // Final Form Submission
  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      setIsLoginModalOpen(true);
      return;
    }

    if (!title.trim()) {
      showToast('Please enter a Deal / Coupon title', 'error');
      return;
    }
    if (!url.trim()) {
      showToast('Please provide a destination product URL', 'error');
      return;
    }

    if (mode === 'deal') {
      const sNum = Number(salePrice);
      const mNum = mrp.trim() ? Number(mrp) : 0;
      if (!salePrice.trim() || isNaN(sNum) || sNum <= 0) {
        showToast('Please enter a valid positive deal sale price', 'error');
        return;
      }
      if (mrp.trim() && (isNaN(mNum) || mNum <= 0 || sNum > mNum)) {
        showToast('Deal price must be less than or equal to Original MRP', 'error');
        return;
      }
    } else {
      if (!couponCode.trim()) {
        showToast('Please enter a promo / voucher code', 'error');
        return;
      }
      if (!couponHeadline.trim()) {
        showToast('Please enter a discount headline', 'error');
        return;
      }
    }

    // Submission Record
    const newSubmission = {
      id: 'sub_' + Date.now(),
      type: mode,
      title: title.trim(),
      store,
      brand,
      category,
      url: url.trim(),
      desc: desc.trim(),
      images,
      coverImage: images[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
      username: currentUser.username || currentUser.name,
      userAvatar: currentUser.avatar,
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...(mode === 'deal'
        ? {
            mrp: mrp ? Number(mrp) : undefined,
            salePrice: Number(salePrice),
            discount: calculatedDiscount,
            badges: selectedBadges,
          }
        : {
            couponCode: couponCode.trim().toUpperCase(),
            couponHeadline: couponHeadline.trim(),
            startDate,
            expireDate: noExpiry ? null : expireDate,
            noExpiry,
            couponTerms,
          }),
    };

    // Save into community submissions in localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('dealstry_community_submissions') || '[]');
      existing.unshift(newSubmission);
      localStorage.setItem('dealstry_community_submissions', JSON.stringify(existing));

      // Award +50 Karma Points
      const updatedUser: DealstryUser = {
        ...currentUser,
        karma: (currentUser.karma || 420) + 50,
      };
      setAuthUser(updatedUser);
      setCurrentUser(updatedUser);
    } catch (_) {}
    fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSubmission),
    }).catch(() => {});

    setIsSubmittedSuccess(true);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars initialStyleId="notif-1"allowSwitching={true} />
      <Header />

      {/* Floating Toast Notification */}
      {toastMsg && (
        <div
          className={`fixed bottom-6 right-6 z-[999] px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-black animate-in slide-in-from-bottom duration-150 ${
            toastMsg.type === 'success'
              ? 'bg-emerald-600 text-white'
              : 'bg-red-600 text-white'
          }`}
        >
          {toastMsg.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{toastMsg.text}</span>
        </div>
      )}

      <main className="flex-1 max-w-[1480px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb Row */}
        <div className="flex items-center justify-between">
          <Link
            href="/deals"
            className="inline-flex items-center gap-2 text-xs font-bold text-dealstry-neutral-600 hover:text-dealstry-primary transition-colors"
          >
            <span>← Back to Deals</span>
          </Link>
          <div className="flex items-center gap-3">
            {currentUser && (
              <div className="flex items-center gap-2 text-xs font-extrabold text-dealstry-neutral-700 bg-white px-3 py-1.5 rounded-full border border-dealstry-neutral-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Curator: {currentUser.name}</span>
                <span className="text-dealstry-primary font-black">({currentUser.karma} pts)</span>
              </div>
            )}
            <Link
              href="/deals"
              className="px-4 py-2 rounded-xl border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-xs font-bold text-dealstry-neutral-700 transition-all"
            >
              Cancel
            </Link>
          </div>
        </div>

        {/* Page Head */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-dealstry-neutral-900 tracking-tight">
            Submit Deal or Coupon
          </h1>
          <p className="text-xs sm:text-sm text-dealstry-neutral-600">
            Share price drops, loot alerts, or merchant voucher codes with the Dealstry community and earn Karma points.
          </p>
        </div>

        {/* Not Logged In Banner */}
        {!currentUser && (
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-dealstry-primary text-white flex items-center justify-center font-black">
                <User className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-black text-dealstry-neutral-900">
                  You are browsing as Guest
                </div>
                <div className="text-[11px] text-dealstry-neutral-600">
                  Please sign in to submit your deal and earn +50 Karma Points.
                </div>
              </div>
            </div>
            <button
              type="button"
              id="btn-page-sign-in-prompt"
              onClick={() =>setIsLoginModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold text-xs shadow-xs transition-all"
            >
              Sign In to Continue
            </button>
          </div>
        )}

        {/* Submission Success Screen */}
        {isSubmittedSuccess ? (
          <div className="p-8 sm:p-12 bg-white rounded-3xl border border-emerald-200 shadow-xl text-center max-w-xl mx-auto space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-dealstry-neutral-900">
                 Deal Submitted Successfully!
              </h2>
              <p className="text-xs text-dealstry-neutral-600 max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-bold text-dealstry-neutral-900">{currentUser?.name}</span>! Your submission has been queued for curator review. You earned{' '}
                <span className="font-extrabold text-dealstry-primary">+50 Karma Points</span>.
              </p>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsSubmittedSuccess(false);
                  setTitle('');
                  setSalePrice('');
                  setMrp('');
                  setCouponCode('');
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold text-xs shadow-xs transition-all"
              >
                Submit Another Deal
              </button>
              <Link
                href="/deals"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-xs font-bold text-dealstry-neutral-700 transition-all text-center"
              >
                Explore Live Deals
              </Link>
            </div>
          </div>
        ) : (
          /* Main Submission Content */
          <>
            {/* Mode Switcher Buttons */}
            <div className="bg-white border border-dealstry-neutral-200 rounded-xl p-1.5 flex gap-2 max-w-md shadow-xs">
              <button
                type="button"
                id="btn-submit-mode-deal"
                onClick={() =>setMode('deal')}
                className={`flex-1 py-3 px-4 rounded-lg font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  mode === 'deal'
                    ? 'border-2 border-dealstry-primary bg-dealstry-primary/10 text-dealstry-primary shadow-xs'
                    : 'border border-dealstry-neutral-200 bg-white text-dealstry-neutral-700 hover:bg-dealstry-neutral-50'
                }`}
              >
                <Flame className="w-4 h-4" />
                <span>It&apos;s a Deal</span>
              </button>
              <button
                type="button"
                id="btn-submit-mode-coupon"
                onClick={() =>setMode('coupon')}
                className={`flex-1 py-3 px-4 rounded-lg font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  mode === 'coupon'
                    ? 'border-2 border-dealstry-primary bg-dealstry-primary/10 text-dealstry-primary shadow-xs'
                    : 'border border-dealstry-neutral-200 bg-white text-dealstry-neutral-700 hover:bg-dealstry-neutral-50'
                }`}
              >
                <Tag className="w-4 h-4" />
                <span>It&apos;s Coupon</span>
              </button>
            </div>

            {/* 2-Column Grid: Form + Live Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: The Form */}
              <form onSubmit={handleSubmitForm} className="lg:col-span-8 space-y-6">
                {/* 1. Basic Information */}
                <div className="bg-white border border-dealstry-neutral-200 rounded-2xl p-6 shadow-xs space-y-5">
                  <div className="border-b border-dealstry-neutral-100 pb-3">
                    <h3 className="text-base font-black text-dealstry-neutral-900">
                      1. Basic Information
                    </h3>
                    <p className="text-xs text-dealstry-neutral-500">
                      Core deal/coupon details, merchant attribution, and destination link
                    </p>
                  </div>

                  {/* Title */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dealstry-neutral-700 block">
                      Deal / Coupon Headline Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      id="submit-page-title"
                      value={title}
                      onChange={e =>setTitle(e.target.value)}
                      placeholder="e.g. Sony WH-1000XM5 Noise Cancelling Headphones - 45% Off"
                      className="w-full px-4 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 focus:border-dealstry-primary transition-all"
                    />
                  </div>

                  {/* 3 Dropdowns with Quick-Add: Store, Brand, Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Store Selector */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-dealstry-neutral-700">
                          Merchant Store <span className="text-red-500">*</span>
                        </label>
                        <button
                          type="button"
                          id="btn-quick-store-open"
                          onClick={() =>setQuickModal('store')}
                          className="text-[11px] font-black text-dealstry-primary hover:underline cursor-pointer"
                        >
                          + Add Store
                        </button>
                      </div>
                      <select
                        id="submit-page-store"
                        value={store}
                        onChange={e =>setStore(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 bg-white"
                      >
                        {storesList.map(s => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Brand Selector */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-dealstry-neutral-700">
                          Product Brand <span className="text-red-500">*</span>
                        </label>
                        <button
                          type="button"
                          id="btn-quick-brand-open"
                          onClick={() =>setQuickModal('brand')}
                          className="text-[11px] font-black text-dealstry-primary hover:underline cursor-pointer"
                        >
                          + Add Brand
                        </button>
                      </div>
                      <select
                        id="submit-page-brand"
                        value={brand}
                        onChange={e =>setBrand(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 bg-white"
                      >
                        {brandsList.map(b => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Category Selector */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-dealstry-neutral-700">
                          Category <span className="text-red-500">*</span>
                        </label>
                        <button
                          type="button"
                          id="btn-quick-category-open"
                          onClick={() =>setQuickModal('category')}
                          className="text-[11px] font-black text-dealstry-primary hover:underline cursor-pointer"
                        >
                          + Add Category
                        </button>
                      </div>
                      <select
                        id="submit-page-category"
                        value={category}
                        onChange={e =>setCategory(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 bg-white"
                      >
                        {categoriesList.map(c => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Destination URL */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-dealstry-neutral-700">
                        Destination Outbound Link <span className="text-red-500">*</span>
                      </label>
                      {url && (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-black text-dealstry-primary hover:underline inline-flex items-center gap-1"
                        >
                          <span>Test Link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <input
                      type="url"
                      required
                      id="submit-page-url"
                      value={url}
                      onChange={e =>setUrl(e.target.value)}
                      placeholder="https://www.amazon.in/dp/..."
                      className="w-full px-4 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 focus:border-dealstry-primary transition-all"
                    />
                  </div>
                </div>

                {/* 2. Deal Pricing & Savings (When Mode === 'deal') */}
                {mode === 'deal' && (
                  <div
                    id="submit-panel-deal"
                    className="bg-white border border-dealstry-neutral-200 rounded-2xl p-6 shadow-xs space-y-5 animate-in fade-in duration-150"
                  >
                    <div className="border-b border-dealstry-neutral-100 pb-3">
                      <h3 className="text-base font-black text-dealstry-neutral-900">
                        2. Deal Pricing &amp; Savings
                      </h3>
                      <p className="text-xs text-dealstry-neutral-500">
                        Specify original pricing and sale price for discount derivation
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-dealstry-neutral-700 block">
                          Original MRP (₹)
                        </label>
                        <input
                          type="number"
                          id="submit-page-mrp"
                          value={mrp}
                          onChange={e =>setMrp(e.target.value)}
                          placeholder="34990"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-dealstry-neutral-700 block">
                          Deal / Sale Price (₹) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          required
                          id="submit-page-sale-price"
                          value={salePrice}
                          onChange={e =>setSalePrice(e.target.value)}
                          placeholder="26990"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-dealstry-neutral-700 block">
                          Calculated Discount
                        </label>
                        <input
                          type="text"
                          readOnly
                          id="submit-page-discount"
                          value={calculatedDiscount || 'Auto-calculated'}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 bg-dealstry-neutral-50 text-xs font-black text-emerald-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Deal Badges */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-dealstry-neutral-700 block">
                        Deal Badges &amp; Highlights
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Loot Drop',
                          'Lightning Deal',
                          'Instant Bank Offer',
                          'Free Delivery',
                          '⭐ Editor Choice',
                        ].map(b => (
                          <button
                            key={b}
                            type="button"
                            onClick={() =>handleToggleBadge(b)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                              selectedBadges.includes(b)
                                ? 'bg-orange-50 border border-dealstry-primary text-dealstry-primary font-black'
                                : 'bg-dealstry-neutral-100 border border-dealstry-neutral-200 text-dealstry-neutral-600 hover:bg-dealstry-neutral-200'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Coupon Details & Dates (When Mode === 'coupon') */}
                {mode === 'coupon' && (
                  <div
                    id="submit-panel-coupon"
                    className="bg-white border border-dealstry-neutral-200 rounded-2xl p-6 shadow-xs space-y-5 animate-in fade-in duration-150"
                  >
                    <div className="border-b border-dealstry-neutral-100 pb-3">
                      <h3 className="text-base font-black text-dealstry-neutral-900">
                        2. Coupon Voucher &amp; Validity
                      </h3>
                      <p className="text-xs text-dealstry-neutral-500">
                        Promo code, discount headline, start date, and expiration rules
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-dealstry-neutral-700 block">
                          Promo / Voucher Code <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          id="submit-page-coupon-code"
                          value={couponCode}
                          onChange={e =>setCouponCode(e.target.value.toUpperCase())}
                          placeholder="e.g. SONY5000"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-mono font-black uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-dealstry-neutral-700 block">
                          Discount Headline <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          id="submit-page-coupon-headline"
                          value={couponHeadline}
                          onChange={e =>setCouponHeadline(e.target.value)}
                          placeholder="e.g. Flat ₹5,000 Off on orders above ₹20,000"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                        />
                      </div>
                    </div>

                    {/* Start Date & Expire Date */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-dealstry-neutral-700 block">
                          Coupon Start Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          id="submit-page-coupon-start-date"
                          value={startDate}
                          onChange={e =>setStartDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <label className="text-xs font-bold text-dealstry-neutral-700">
                            Coupon Expiry Date <span className="text-red-500">*</span>
                          </label>
                          <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-dealstry-neutral-600 cursor-pointer">
                            <input
                              type="checkbox"
                              id="submit-page-coupon-no-expiry"
                              checked={noExpiry}
                              onChange={e =>setNoExpiry(e.target.checked)}
                              className="rounded text-dealstry-primary"
                            />
                            <span>No Expiry / Ongoing</span>
                          </label>
                        </div>
                        <input
                          type="date"
                          id="submit-page-coupon-expire-date"
                          disabled={noExpiry}
                          value={expireDate}
                          onChange={e =>setExpireDate(e.target.value)}
                          className={`w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 ${
                            noExpiry ? 'bg-dealstry-neutral-100 text-dealstry-neutral-400' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-dealstry-neutral-700 block">
                        Terms &amp; Restrictions (Optional)
                      </label>
                      <input
                        type="text"
                        value={couponTerms}
                        onChange={e =>setCouponTerms(e.target.value)}
                        placeholder="e.g. Applicable on HDFC credit card checkout only. Min order ₹999."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                      />
                    </div>
                  </div>
                )}

                {/* 4. Single or Multiple Image Upload */}
                <div className="bg-white border border-dealstry-neutral-200 rounded-2xl p-6 shadow-xs space-y-5">
                  <div className="border-b border-dealstry-neutral-100 pb-3">
                    <h3 className="text-base font-black text-dealstry-neutral-900">
                      3. Deal / Product Images (Single or Multiple)
                    </h3>
                    <p className="text-xs text-dealstry-neutral-500">
                      Upload screenshots, product renders, or provide CDN image URLs
                    </p>
                  </div>

                  {/* Dropzone */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFilesSelected}
                    className="hidden"
                    id="submit-page-image-files"
                  />
                  <div
                    id="submit-image-dropzone"
                    onClick={() =>fileInputRef.current?.click()}
                    className="border-2 border-dashed border-dealstry-neutral-300 rounded-2xl p-6 text-center bg-dealstry-neutral-50/50 hover:bg-dealstry-neutral-100/60 cursor-pointer transition-all space-y-2"
                  >
                    <Upload className="w-8 h-8 text-dealstry-primary mx-auto" />
                    <div className="text-xs font-extrabold text-dealstry-neutral-900">
                      Click to upload single or multiple images or drag &amp; drop
                    </div>
                    <div className="text-[11px] text-dealstry-neutral-500">
                      Supports JPG, PNG, WEBP. First image serves as primary cover.
                    </div>
                  </div>

                  {/* URL Row */}
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={imageUrlInput}
                      onChange={e =>setImageUrlInput(e.target.value)}
                      placeholder="Or paste an image URL (e.g. https://images.unsplash.com/...)"
                      className="flex-1 px-3.5 py-2 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                    />
                    <button
                      type="button"
                      id="btn-submit-add-image-url"
                      onClick={handleAddImageUrl}
                      className="px-4 py-2 rounded-xl border border-dealstry-neutral-200 bg-white hover:bg-dealstry-neutral-100 text-xs font-bold text-dealstry-neutral-700 transition-all cursor-pointer whitespace-nowrap"
                    >
                      + Add Image URL
                    </button>
                  </div>

                  {/* Thumbnails Gallery */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-dealstry-neutral-700">
                      Uploaded Images Gallery ({images.length} image{images.length === 1 ? '' : 's'})
                    </div>
                    <div
                      id="submit-image-gallery"
                      className="flex flex-wrap gap-3 p-3 bg-dealstry-neutral-50 border border-dealstry-neutral-200 rounded-xl min-h-[90px]"
                    >
                      {images.length === 0 ? (
                        <div className="w-full text-center py-6 text-xs text-dealstry-neutral-400">
                          No images uploaded yet. Upload deal photos above.
                        </div>
                      ) : (
                        images.map((img, idx) => (
                          <div
                            key={idx}
                            onClick={() =>handlePromoteImage(idx)}
                            className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 shadow-xs cursor-pointer group ${
                              idx === 0 ? 'border-dealstry-primary' : 'border-dealstry-neutral-200'
                            }`}
                            title={idx === 0 ? 'Primary cover' : 'Click to make primary'}
                          >
                            <img src={img} alt="Deal"className="w-full h-full object-cover" />
                            {idx === 0 && (
                              <span className="absolute top-1 left-1 bg-dealstry-primary text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow-xs">
                                ★ Primary
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={e => {
                                e.stopPropagation();
                                handleRemoveImage(idx);
                              }}
                              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center text-[10px] opacity-80 hover:opacity-100 transition-opacity"
                            >
                              ✕
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* 5. Description & Attribution */}
                <div className="bg-white border border-dealstry-neutral-200 rounded-2xl p-6 shadow-xs space-y-4">
                  <div className="border-b border-dealstry-neutral-100 pb-3">
                    <h3 className="text-base font-black text-dealstry-neutral-900">
                      4. Description &amp; Curator Attribution
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-dealstry-neutral-700 block">
                      Description / Deal Overview
                    </label>
                    <textarea
                      rows={3}
                      value={desc}
                      onChange={e =>setDesc(e.target.value)}
                      placeholder="Share redemption steps, product highlights, bank card conditions..."
                      className="w-full px-4 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-dealstry-neutral-700 block">
                        Submitter Username
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={currentUser ? currentUser.username : 'guest_curator'}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 bg-dealstry-neutral-50 text-xs font-bold text-dealstry-neutral-700 focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center pt-5">
                      <div className="text-xs text-dealstry-neutral-500 font-medium">
                        Submissions are reviewed by curators. Genuine deals earn{' '}
                        <strong className="text-dealstry-primary">+50 Karma Points</strong>.
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final Submit CTA Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    id="btn-submit-page-save"
                    className="w-full py-4 px-6 rounded-2xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-sm shadow-lg shadow-dealstry-primary/25 flex items-center justify-center gap-2.5 transition-all transform hover:translate-y-[-1px] active:translate-y-0 cursor-pointer"
                  >
                    <PlusCircle className="w-5 h-5" />
                    <span>
                      {mode === 'deal' ? 'Submit Deal for Review (+50 Karma)' : 'Submit Coupon for Review (+50 Karma)'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              {/* Right Column: Sticky Real-Time Consumer Preview */}
              <div className="lg:col-span-4 sticky top-24 space-y-4">
                <div className="bg-white border border-dealstry-neutral-200 rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-dealstry-neutral-100 pb-3">
                    <div>
                      <h3 className="text-sm font-black text-dealstry-neutral-900">
                        Live Consumer Preview
                      </h3>
                      <p className="text-[11px] text-dealstry-neutral-500">
                        Real-time discovery card sync
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Live Sync
                    </span>
                  </div>

                  {/* DEAL CARD PREVIEW */}
                  {mode === 'deal' ? (
                    <div
                      id="submit-preview-deal-card"
                      className="bg-white border border-dealstry-neutral-200 rounded-2xl overflow-hidden shadow-md"
                    >
                      <div className="relative aspect-video bg-dealstry-neutral-100 overflow-hidden">
                        <img
                          id="submit-prev-deal-img"
                          src={images[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80'}
                          alt="Deal Preview"
                          className="w-full h-full object-cover"
                        />
                        <span
                          id="submit-prev-deal-store"
                          className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/80 text-white font-black text-[11px]"
                        >
                          {store}
                        </span>
                        {selectedBadges.length >0 && (
                          <span
                            id="submit-prev-deal-badge"
                            className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-dealstry-primary text-white font-black text-[10px] shadow-xs"
                          >
                            {selectedBadges[0]}
                          </span>
                        )}
                      </div>
                      <div className="p-4 space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span id="submit-prev-deal-brand"className="font-extrabold text-dealstry-primary">
                            {brand}
                          </span>
                          <span className="text-emerald-600 font-extrabold flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Verified</span>
                          </span>
                        </div>
                        <div
                          id="submit-prev-deal-title"
                          className="text-sm font-black text-dealstry-neutral-900 line-clamp-2 leading-snug"
                        >
                          {title || 'Deal Headline Title'}
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span id="submit-prev-deal-price"className="text-xl font-black text-dealstry-neutral-900 font-mono">
                            {salePrice ? `₹${Number(salePrice).toLocaleString()}` : '₹--'}
                          </span>
                          {mrp && (
                            <span id="submit-prev-deal-mrp"className="text-xs text-dealstry-neutral-400 line-through">
                              ₹{Number(mrp).toLocaleString()}
                            </span>
                          )}
                          {calculatedDiscount && (
                            <span id="submit-prev-deal-disc"className="px-2 py-0.5 rounded bg-orange-50 text-dealstry-primary text-[11px] font-black">
                              {calculatedDiscount}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          className="w-full py-2.5 rounded-xl bg-dealstry-primary text-white font-bold text-xs shadow-xs"
                        >
                          Grab Deal at Merchant
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* COUPON CARD PREVIEW */
                    <div
                      id="submit-preview-coupon-card"
                      className="bg-white border border-dealstry-neutral-200 rounded-2xl p-5 shadow-md space-y-4"
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span id="submit-prev-coupon-store"className="font-black px-2.5 py-1 rounded-md bg-dealstry-neutral-100 text-dealstry-neutral-800">
                          {store}
                        </span>
                        <span id="submit-prev-coupon-brand"className="font-extrabold text-dealstry-primary">
                          {brand}
                        </span>
                      </div>
                      <div id="submit-prev-coupon-headline"className="text-base font-black text-dealstry-neutral-900 leading-tight">
                        {couponHeadline || 'Special Discount Voucher'}
                      </div>
                      <div id="submit-prev-coupon-title"className="text-xs text-dealstry-neutral-600 line-clamp-2">
                        {title}
                      </div>

                      {/* Promo Code Box */}
                      <div className="p-3 rounded-xl bg-orange-50/60 border-2 border-dashed border-dealstry-primary text-center space-y-1">
                        <div className="text-[10px] font-black uppercase tracking-wider text-dealstry-neutral-500">
                          Promo / Voucher Code
                        </div>
                        <div id="submit-prev-coupon-code"className="text-lg font-black font-mono tracking-widest text-dealstry-primary">
                          {couponCode || 'DEALSTRY50'}
                        </div>
                      </div>

                      {/* Dates */}
                      <div className="flex items-center justify-between text-[11px] text-dealstry-neutral-500 pt-1">
                        <span id="submit-prev-coupon-dates">
                          {noExpiry ? 'Ongoing / No Expiry' : `Valid till ${expireDate}`}
                        </span>
                        <span className="text-emerald-600 font-bold">✓ Verified</span>
                      </div>

                      <button
                        type="button"
                        className="w-full py-2.5 rounded-xl bg-dealstry-primary text-white font-bold text-xs shadow-xs"
                      >
                        Copy Code &amp; Open Store
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* QUICK ADD MODAL (Store, Brand, or Category) */}
      {quickModal && (
        <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl overflow-hidden border border-dealstry-neutral-200 shadow-2xl p-6 space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b border-dealstry-neutral-100 pb-3">
              <h3 className="text-base font-black text-dealstry-neutral-900">
                Add New {quickModal === 'store' ? 'Store' : quickModal === 'brand' ? 'Brand' : 'Category'}
              </h3>
              <button
                type="button"
                onClick={() =>setQuickModal(null)}
                className="p-1 rounded-full text-dealstry-neutral-400 hover:text-dealstry-neutral-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-dealstry-neutral-700 block">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  id={`quick-${quickModal}-name`}
                  value={quickName}
                  onChange={e =>setQuickName(e.target.value)}
                  placeholder={`e.g. ${quickModal === 'store' ? 'Tata Neu' : quickModal === 'brand' ? 'Nothing' : 'Audio & Tech'}`}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                />
              </div>

              {quickModal !== 'category' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-dealstry-neutral-700 block">
                    Website URL
                  </label>
                  <input
                    type="url"
                    id={`quick-${quickModal}-url`}
                    value={quickUrl}
                    onChange={e =>setQuickUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-dealstry-neutral-700 block">
                  {quickModal === 'category' ? 'Department' : 'Category Tag'}
                </label>
                <input
                  type="text"
                  id={`quick-${quickModal}-extra`}
                  value={quickExtra}
                  onChange={e =>setQuickExtra(e.target.value)}
                  placeholder={quickModal === 'category' ? 'Electronics & Gadgets' : 'Tech & Gadgets'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-dealstry-neutral-100">
              <button
                type="button"
                onClick={() =>setQuickModal(null)}
                className="px-4 py-2 rounded-xl border border-dealstry-neutral-200 text-xs font-bold text-dealstry-neutral-700 hover:bg-dealstry-neutral-50"
              >
                Cancel
              </button>
              <button
                type="button"
                id={`btn-save-quick-${quickModal}`}
                onClick={handleSaveQuickItem}
                className="px-4 py-2 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold text-xs shadow-xs"
              >
                Save &amp; Select
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() =>setIsLoginModalOpen(false)}
        redirectTo="/submit-deal"
        onSuccess={user =>setCurrentUser(user)}
      />

      <Footer />
    </div>
  );
}
