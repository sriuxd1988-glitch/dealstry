'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { DEALS, STORES, CATEGORIES } from '@/data/mock-data';
import { STORE_LANDING_DATA, StoreVoucher, SpotlightDeal } from '@/data/store-landing-data';
import { SpotlightCodeModal } from '@/components/discovery/SpotlightCodeModal';
import { ShareModal } from '@/components/discovery/ShareModal';
import { CardActionIcons } from '@/components/discovery/CardActionIcons';
import { formatINR } from '@/lib/utils';
import {
  Tag,
  Search,
  Flame,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Store as StoreIcon,
  ChevronRight,
  ThumbsUp,
  ThumbsDown,
  Clock,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Percent,
  CheckCircle2,
  Gift,
  X,
  Bookmark,
  Heart,
  Share2,
  ArrowRight,
  Info,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface UnifiedCoupon {
  id: string;
  title: string;
  code?: string;
  discountBadge: string;
  storeName: string;
  storeSlug: string;
  storeLogo: string;
  category: string;
  verifiedTime: string;
  usedCount: number;
  expiryDate: string;
  minOrder?: number;
  terms: string[];
  isExclusive?: boolean;
  outboundUrl: string;
  yesVotes: number;
  noVotes: number;
  offerType: 'code' | 'deal' | 'bank';
  description?: string;
}

export default function CouponDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const unwrappedParams = React.use(params);
  const slug = unwrappedParams.slug;

  const [copied, setCopied] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareSimilarCoupon, setShareSimilarCoupon] = useState<UnifiedCoupon | null>(null);
  const [shareUrlCopied, setShareUrlCopied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(142);
  const [vote, setVote] = useState<'yes' | 'no' | null>(null);
  const [yesCount, setYesCount] = useState(1650);
  const [noCount, setNoCount] = useState(140);
  const [customAdminCoupons, setCustomAdminCoupons] = useState<UnifiedCoupon[]>([]);
  const [activeModalCoupon, setActiveModalCoupon] = useState<SpotlightDeal | null>(null);
  const [activeModalStoreName, setActiveModalStoreName] = useState<string>('');
  const [activeModalStoreLogo, setActiveModalStoreLogo] = useState<string>('');
  const [couponVotes, setCouponVotes] = useState<Record<string, { vote?: 'yes' | 'no'; yesCount: number; noCount: number }>>({});

  useEffect(() => {
    try {
      const savedAllVotes = localStorage.getItem('dealstry_coupon_votes');
      if (savedAllVotes) {
        setCouponVotes(JSON.parse(savedAllVotes));
      }
    } catch (_) {}
    try {
      const savedCoupons = localStorage.getItem('dealstry_admin_custom_coupons');
      if (savedCoupons) {
        const parsed = JSON.parse(savedCoupons);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomAdminCoupons(
            parsed.map((c: any) => ({
              id: c.id,
              title: c.title,
              code: c.code,
              discountBadge: c.discountBadge || 'FLAT ₹500 OFF',
              storeName: c.storeName || 'Myntra',
              storeSlug: c.storeSlug || 'myntra',
              storeLogo:
                c.storeLogo ||
                'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
              category: c.category || 'Fashion',
              verifiedTime: 'Verified Today',
              usedCount: c.usedCount || 120,
              expiryDate: c.expiryDate || '30 Nov 2026',
              minOrder: c.minOrder,
              terms: Array.isArray(c.terms) ? c.terms : ['Valid on orders above minimum spend.'],
              isExclusive: c.isExclusive,
              outboundUrl: c.outboundUrl || 'https://www.google.com',
              yesVotes: 142,
              noVotes: 4,
              offerType: c.offerType || (c.code ? 'code' : 'deal'),
            }))
          );
        }
      }
    } catch (_) {}

    try {
      const savedVotes = localStorage.getItem(`dealstry_coupon_vote_${slug}`);
      if (savedVotes) {
        const parsed = JSON.parse(savedVotes);
        if (parsed.vote) setVote(parsed.vote);
        if (parsed.yesCount) setYesCount(parsed.yesCount);
        if (parsed.noCount) setNoCount(parsed.noCount);
      }
    } catch (_) {}

    try {
      const savedBookmarks = localStorage.getItem('dealstry_bookmarked_coupons');
      if (savedBookmarks) {
        const list: string[] = JSON.parse(savedBookmarks);
        setIsBookmarked(list.includes(slug));
      }
    } catch (_) {}

    try {
      const savedLikes = localStorage.getItem('dealstry_liked_coupons');
      if (savedLikes) {
        const list: string[] = JSON.parse(savedLikes);
        setIsLiked(list.includes(slug));
      }
    } catch (_) {}
  }, [slug]);

  // Aggregate all coupons
  const allCoupons: UnifiedCoupon[] = useMemo(() => {
    const list: UnifiedCoupon[] = [...customAdminCoupons];
    const seenIds = new Set<string>(customAdminCoupons.map((c) => c.id));

    // 1. From STORE_LANDING_DATA
    Object.entries(STORE_LANDING_DATA).forEach(([storeSlug, storeData]) => {
      const storeObj = STORES.find((s) => s.slug === storeSlug);
      const storeName = storeObj?.name || storeSlug.charAt(0).toUpperCase() + storeSlug.slice(1);
      const storeLogo =
        storeObj?.logo ||
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';

      if (storeData.vouchers && Array.isArray(storeData.vouchers)) {
        storeData.vouchers.forEach((v) => {
          if (!seenIds.has(v.id)) {
            seenIds.add(v.id);
            list.push({
              id: v.id,
              title: v.title,
              code: v.code,
              discountBadge: v.discountBadge || 'UP TO 50% OFF',
              storeName,
              storeSlug,
              storeLogo,
              category: v.category || storeObj?.category || 'Shopping',
              verifiedTime: v.verifiedTime || 'Verified Today',
              usedCount: v.usedCount || 120,
              expiryDate: v.expiryDate || '30 Nov 2026',
              minOrder: v.minOrder,
              terms: v.terms || ['Valid on select categories and full-priced styles.'],
              isExclusive: v.isExclusive,
              outboundUrl: v.outboundUrl || storeObj?.websiteUrl || 'https://www.google.com',
              yesVotes: v.yesVotes || 142,
              noVotes: v.noVotes || 6,
              offerType: v.offerType || (v.code ? 'code' : 'deal'),
            });
          }
        });
      }
    });

    // 2. From DEALS
    DEALS.forEach((deal) => {
      if (deal.couponCode && !seenIds.has(deal.id)) {
        seenIds.add(deal.id);
        list.push({
          id: deal.id,
          title: deal.title,
          code: deal.couponCode,
          discountBadge: `FLAT ${deal.discountPercentage}% OFF`,
          storeName: deal.store.name,
          storeSlug: deal.store.slug,
          storeLogo: deal.store.logo,
          category: deal.category,
          verifiedTime: 'Verified Today',
          usedCount: deal.clicksCount || 95,
          expiryDate: deal.expiryDate || '30 Nov 2026',
          terms: deal.terms || ['Valid while stocks last.'],
          isExclusive: deal.isLoot,
          outboundUrl: deal.outboundUrl,
          yesVotes: deal.stealVotes || 110,
          noVotes: deal.mehVotes || 4,
          offerType: 'code',
          description: deal.description,
        });
      }
    });

    return list;
  }, [customAdminCoupons]);

  // Find target coupon
  const coupon: UnifiedCoupon = useMemo(() => {
    const match = allCoupons.find(
      (c) =>
        c.id === slug ||
        c.id.toLowerCase() === slug.toLowerCase() ||
        c.title.toLowerCase().includes(slug.toLowerCase())
    );
    return (
      match ||
      allCoupons[0] || {
        id: 'deal-macbook-air-m2',
        title: 'Apple MacBook Air 13.6" M2 Chip (8GB RAM, 256GB SSD) – Starlight',
        code: 'MACBOOK3K',
        discountBadge: 'FLAT 15% OFF',
        storeName: 'Amazon India',
        storeSlug: 'amazon',
        storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
        category: 'electronics',
        verifiedTime: 'Verified Today',
        usedCount: 8900,
        expiryDate: '20 Nov 2026',
        terms: ['Valid on checkout with instant bank card offer or promo voucher.', 'One redemption per account.'],
        outboundUrl: 'https://www.amazon.in/Apple-MacBook-13-6-inch-Starlight-Storage/dp/B0B3CQBRB4',
        yesVotes: 1650,
        noVotes: 140,
        offerType: 'code',
        description: 'Get Flat ₹3,000 instant discount with coupon code MACBOOK3K on Apple MacBook Air M2 13.6" laptop.',
      }
    );
  }, [allCoupons, slug]);

  const storeObj = STORES.find((s) => s.slug === coupon.storeSlug) || STORES[0];

  const handleVote = (id: string, type: 'yes' | 'no', defaultYes = 1650, defaultNo = 140) => {
    setCouponVotes((prev) => {
      const current = prev[id] || { yesCount: defaultYes, noCount: defaultNo };
      let newYes = current.yesCount;
      let newNo = current.noCount;
      if (current.vote === type) return prev;
      if (type === 'yes') {
        newYes += 1;
        if (current.vote === 'no') newNo = Math.max(0, newNo - 1);
      } else {
        newNo += 1;
        if (current.vote === 'yes') newYes = Math.max(0, newYes - 1);
      }
      const updated = {
        ...prev,
        [id]: { vote: type, yesCount: newYes, noCount: newNo },
      };
      try {
        localStorage.setItem('dealstry_coupon_votes', JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });

    if (id === coupon.id || id === slug) {
      setVote(type);
      if (type === 'yes') {
        setYesCount((prev) => prev + 1);
        if (vote === 'no') setNoCount((prev) => Math.max(0, prev - 1));
      } else {
        setNoCount((prev) => prev + 1);
        if (vote === 'yes') setYesCount((prev) => Math.max(0, prev - 1));
      }
      try {
        localStorage.setItem(
          `dealstry_coupon_vote_${slug}`,
          JSON.stringify({ vote: type, yesCount: type === 'yes' ? yesCount + 1 : yesCount, noCount: type === 'no' ? noCount + 1 : noCount })
        );
      } catch (_) {}
    }
  };

  const handleToggleVote = (type: 'yes' | 'no') => {
    handleVote(coupon.id, type, yesCount, noCount);
  };

  const handleShowCouponCode = (target: UnifiedCoupon = coupon) => {
    if (target.code) {
      try {
        navigator.clipboard.writeText(target.code);
      } catch (_) {}
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }

    const payload: SpotlightDeal = {
      id: target.id,
      title: target.title,
      code: target.code,
      discountBadge: target.discountBadge,
      offerType: target.offerType === 'deal' ? 'deal' : 'code',
      verifiedTime: target.verifiedTime,
      usedCount: target.usedCount,
      expiryDate: target.expiryDate,
      minOrder: target.minOrder,
      terms: target.terms,
      outboundUrl: target.outboundUrl,
      target: 'sitewide',
      status: 'active',
      priority: 10,
      yesVotes: target.id === coupon.id ? yesCount : target.yesVotes,
      noVotes: target.id === coupon.id ? noCount : target.noVotes,
    };

    setActiveModalStoreName(target.storeName);
    setActiveModalStoreLogo(target.storeLogo);
    setActiveModalCoupon(payload);
  };

  const handleToggleBookmark = () => {
    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    try {
      const saved = localStorage.getItem('dealstry_bookmarked_coupons');
      let list: string[] = saved ? JSON.parse(saved) : [];
      if (nextState) {
        if (!list.includes(slug)) list.push(slug);
      } else {
        list = list.filter((id) => id !== slug);
      }
      localStorage.setItem('dealstry_bookmarked_coupons', JSON.stringify(list));
    } catch (_) {}
  };

  const handleToggleHeart = () => {
    const nextState = !isLiked;
    setIsLiked(nextState);
    setLikeCount((prev) => (nextState ? prev + 1 : Math.max(0, prev - 1)));
    try {
      const saved = localStorage.getItem('dealstry_liked_coupons');
      let list: string[] = saved ? JSON.parse(saved) : [];
      if (nextState) {
        if (!list.includes(slug)) list.push(slug);
      } else {
        list = list.filter((id) => id !== slug);
      }
      localStorage.setItem('dealstry_liked_coupons', JSON.stringify(list));
    } catch (_) {}
  };

  const handleCopyShareUrl = () => {
    const url = typeof window !== 'undefined'
      ? `${window.location.origin}/coupons/${coupon.id}`
      : `/coupons/${coupon.id}`;
    navigator.clipboard.writeText(url);
    setShareUrlCopied(true);
    setTimeout(() => setShareUrlCopied(false), 2500);
  };

  // Similar coupons
  const similarCoupons = useMemo(() => {
    return allCoupons.filter((c) => c.id !== coupon.id && (c.storeSlug === coupon.storeSlug || c.category === coupon.category)).slice(0, 3);
  }, [allCoupons, coupon]);

  const formatExpiry = (exp: string) => {
    if (!exp) return 'Ongoing';
    if (exp.includes('T')) {
      try {
        const d = new Date(exp);
        return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      } catch (_) {
        return exp.split('T')[0];
      }
    }
    return exp;
  };

  const totalVotes = yesCount + noCount;
  const successRate = totalVotes > 0 ? Math.round((yesCount / totalVotes) * 100) : 92;

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      <NotificationBars initialStyleId="notif-3" />
      <Header />

      <main className="flex-1 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-dealstry-neutral-500 font-semibold">
          <Link href="/" className="hover:text-dealstry-primary">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/coupons" className="hover:text-dealstry-primary">All Coupons</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href={`/stores/${coupon.storeSlug}`} className="hover:text-dealstry-primary">{coupon.storeName}</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-800 font-bold truncate max-w-xs sm:max-w-md">{coupon.title}</span>
        </nav>

        {/* 2-Column Detail Layout: Main Showcase (Left 8) + Store & Meta Sidebar (Right 4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Showcase Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Primary Coupon Showcase Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6 relative overflow-hidden">
              
              {/* Top Banner Row: Badges, Store Identity & Actions */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                
                <div className="flex items-center gap-3">
                  <Link href={`/stores/${coupon.storeSlug}`}>
                    <img
                      src={coupon.storeLogo}
                      alt={coupon.storeName}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-xs hover:scale-105 transition-transform"
                    />
                  </Link>
                  <div>
                    <div className="flex items-center gap-2">
                      <Link href={`/stores/${coupon.storeSlug}`} className="text-sm font-black text-slate-900 hover:text-dealstry-primary transition-colors">
                        {coupon.storeName}
                      </Link>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" /> Verified Merchant
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-medium capitalize">
                      Category: {coupon.category}
                    </span>
                  </div>
                </div>

                {/* Right Top Action Bar: Bookmark, Heart, Share */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      isBookmarked
                        ? 'bg-orange-50 border-orange-300 text-dealstry-primary shadow-xs'
                        : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                    }`}
                    title={isBookmarked ? 'Saved to Bookmarks' : 'Bookmark this Coupon'}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleHeart}
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      isLiked
                        ? 'bg-rose-50 border-rose-300 text-rose-500 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                    }`}
                    title={isLiked ? 'Liked' : 'Like Coupon'}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setShareModalOpen(true)}
                    className="p-2 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all cursor-pointer"
                    title="Share this Deal"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Title & Discount Highlight */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-md text-xs font-black uppercase tracking-wider bg-dealstry-secondary-50 text-dealstry-secondary border border-dealstry-secondary/30">
                    {coupon.discountBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {coupon.verifiedTime}
                  </span>
                  {coupon.isExclusive && (
                    <span className="px-2.5 py-0.5 rounded text-xs font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                      ★ Dealstry Exclusive
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {coupon.title}
                </h1>

                {coupon.description && (
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {coupon.description}
                  </p>
                )}
              </div>

              {/* Verified Trust Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 px-4 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600">
                <div className="space-y-0.5">
                  <span className="text-[11px] text-slate-400 font-bold block">SUCCESS RATE</span>
                  <span className="text-sm font-black text-emerald-600 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> {successRate}% Working
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] text-slate-400 font-bold block">PEOPLE USED</span>
                  <span className="text-sm font-black text-slate-800">
                    {coupon.usedCount.toLocaleString()} Redeemed
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] text-slate-400 font-bold block">MIN. ORDER</span>
                  <span className="text-sm font-black text-slate-800">
                    {coupon.minOrder ? `₹${coupon.minOrder.toLocaleString('en-IN')}` : 'No Minimum'}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[11px] text-slate-400 font-bold block">EXPIRES</span>
                  <span className="text-sm font-black text-slate-800 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-500" /> {formatExpiry(coupon.expiryDate)}
                  </span>
                </div>
              </div>

              {/* VOUCHER CODE BOX (Standout Centerpiece) */}
              <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-orange-50/70 via-amber-50/50 to-orange-50/70 border-2 border-dashed border-orange-300 relative space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  
                  {coupon.code ? (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/90 border border-orange-200 text-orange-700 text-xs font-black uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-dealstry-primary" />
                      <span>Exclusive Verified Promo Code</span>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <span className="text-xs font-black uppercase tracking-wider text-emerald-600 block">
                        INSTANT STORE ACTIVATION
                      </span>
                      <span className="text-base sm:text-lg font-black text-slate-800 block">
                        No Code Required &bull; Automatic Discount
                      </span>
                    </div>
                  )}

                  {/* Primary CTA Buttons */}
                  <div className="flex items-center flex-shrink-0">
                    {coupon.code ? (
                      <button
                        type="button"
                        onClick={() => handleShowCouponCode(coupon)}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-dealstry-primary hover:bg-dealstry-primary-600 active:scale-95 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-deal-md hover:scale-[1.02] transition-all cursor-pointer group"
                      >
                        <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        <span>SHOW COUPON CODE</span>
                      </button>
                    ) : (
                      <a
                        href={coupon.outboundUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-dealstry-primary hover:bg-dealstry-primary-600 active:scale-95 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-deal-md hover:scale-[1.02] transition-all text-center"
                      >
                        <span>CLAIM THIS DEAL</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                </div>

                <div className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1 border-t border-orange-200/50">
                  <Info className="w-3.5 h-3.5 text-orange-400" />
                  <span>Click &ldquo;SHOW COUPON CODE&rdquo; to reveal code, launch the voucher dialog, and automatically copy code to your clipboard.</span>
                </div>

              </div>

              {/* "Did the coupon work?" Widget (Exact Matching Unified Design) */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-slate-800">
                    {coupon.code ? 'Did the coupon work?' : 'Did the deal work?'}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleVote('yes')}
                      className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        vote === 'yes'
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm ring-1 ring-emerald-300'
                          : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${vote === 'yes' ? 'fill-emerald-600 text-emerald-600' : 'text-slate-600'}`} />
                      <span>Yes ({yesCount})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleVote('no')}
                      className={`px-3.5 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                        vote === 'no'
                          ? 'bg-rose-50 border-rose-500 text-rose-800 shadow-sm ring-1 ring-rose-300'
                          : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <ThumbsDown className={`w-3.5 h-3.5 ${vote === 'no' ? 'fill-rose-600 text-rose-600' : 'text-slate-600'}`} />
                      <span>No ({noCount})</span>
                    </button>
                  </div>
                </div>

                <div className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <span>✓ Verified Working Today by Dealstry Community</span>
                </div>

              </div>

            </div>

            {/* Step-by-Step: How to Redeem This Coupon */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-dealstry-primary" />
                How to Redeem This Coupon at {coupon.storeName}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2 relative">
                  <div className="w-7 h-7 rounded-full bg-dealstry-primary text-white font-black text-xs flex items-center justify-center">
                    1
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">Copy Promo Code</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Click the <strong>SHOW COUPON CODE</strong> button above to reveal and save the promo code to your clipboard.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2 relative">
                  <div className="w-7 h-7 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                    2
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">Shop Eligible Items</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Browse {coupon.storeName}&apos;s official store and add qualifying items to your shopping cart.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-2 relative">
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center">
                    3
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">Apply at Checkout</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Paste the code in the &ldquo;Apply Promo / Coupon Code&rdquo; box during checkout to see instant savings.
                  </p>
                </div>
              </div>
            </div>

            {/* Offer Terms & Conditions */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <Info className="w-5 h-5 text-slate-600" />
                Offer Terms &amp; Detailed Conditions
              </h2>

              <ul className="space-y-2.5 text-xs text-slate-600">
                {coupon.terms && coupon.terms.length > 0 ? (
                  coupon.terms.map((term, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-orange-500 font-bold">&bull;</span>
                      <span>{term}</span>
                    </li>
                  ))
                ) : (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-500 font-bold">&bull;</span>
                      <span>Valid across eligible items on official {coupon.storeName} desktop website and mobile apps.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-500 font-bold">&bull;</span>
                      <span>Cannot be combined with select clearance super-promos or clearance loot drops.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-500 font-bold">&bull;</span>
                      <span>Limited to one redemption per registered customer account per promo cycle.</span>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Similar Coupons & Promo Codes */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  Similar Coupons &amp; Promo Codes
                </h2>
                <Link href="/coupons" className="text-xs font-bold text-dealstry-primary hover:underline">
                  View All Offers &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {similarCoupons.map((sim) => (
                  <div
                    key={sim.id}
                    className="bg-white rounded-xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={sim.storeLogo}
                          alt={sim.storeName}
                          className="w-8 h-8 rounded-lg object-cover border border-slate-200"
                        />
                        <span className="text-xs font-bold text-slate-700">{sim.storeName}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-dealstry-secondary-50 text-dealstry-secondary border border-dealstry-secondary/20">
                        {sim.discountBadge}
                      </span>
                    </div>

                    <Link href={`/coupons/${sim.id}`} className="text-sm font-black text-slate-900 hover:text-dealstry-primary transition-colors block line-clamp-2">
                      {sim.title}
                    </Link>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <Link href={`/coupons/${sim.id}`} className="font-bold text-dealstry-primary hover:underline">
                        View Details &rarr;
                      </Link>
                      {sim.code ? (
                        <button
                          type="button"
                          onClick={() => handleShowCouponCode(sim)}
                          className="px-3 py-1 rounded-full bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-[10px] uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                        >
                          <Copy className="w-3 h-3" />
                          <span>SHOW CODE</span>
                        </button>
                      ) : (
                        <span className="text-[10px] font-bold text-emerald-700">Instant Deal</span>
                      )}
                    </div>

                    <CardActionIcons
                      id={sim.id}
                      type="coupon"
                      onShare={() => setShareSimilarCoupon(sim)}
                      className="pt-1 border-t border-slate-100"
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Sidebar Column (4 Cols): Store Details, Category, FAQs */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Store Profile Card */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={storeObj.logo}
                  alt={storeObj.name}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-xs"
                />
                <div>
                  <h3 className="text-base font-black text-slate-900">{storeObj.name}</h3>
                  <span className="text-xs text-emerald-600 font-bold block">
                    {storeObj.cashbackText || 'Up to 8.5% Rewards'}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {storeObj.description || `${storeObj.name} is one of India's leading online shopping destinations with verified daily coupons.`}
              </p>

              <div className="pt-2 border-t border-slate-100 space-y-2">
                <Link
                  href={`/stores/${storeObj.slug}`}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <StoreIcon className="w-3.5 h-3.5" />
                  <span>View All {storeObj.name} Coupons ({storeObj.dealCount})</span>
                </Link>

                <a
                  href={storeObj.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <span>Visit Official Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Popular Stores */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-3">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <StoreIcon className="w-4 h-4 text-orange-500" /> Top Partner Stores
              </h3>
              <div className="space-y-2">
                {STORES.slice(0, 6).map((st) => (
                  <Link
                    key={st.slug}
                    href={`/stores/${st.slug}`}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={st.logo} alt={st.name} className="w-7 h-7 rounded-lg object-cover border border-slate-200" />
                      <span className="text-xs font-bold text-slate-700 group-hover:text-dealstry-primary transition-colors">
                        {st.name}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-normal">
                      {st.dealCount} offers
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Explore Categories & Departments */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-3">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-orange-500" /> Browse by Department
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Coupon FAQs */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-3">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                Coupon Questions
              </h3>
              <div className="space-y-2 text-xs text-slate-600">
                <details className="group border border-slate-100 rounded-lg p-2.5">
                  <summary className="font-bold cursor-pointer text-slate-800 list-none flex justify-between items-center">
                    <span>Is this coupon code guaranteed?</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-2 text-slate-500">
                    Yes, our editorial team hand-tests codes daily, and our community votes in real-time to verify working status.
                  </p>
                </details>

                <details className="group border border-slate-100 rounded-lg p-2.5">
                  <summary className="font-bold cursor-pointer text-slate-800 list-none flex justify-between items-center">
                    <span>Can I combine with bank offers?</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-2 text-slate-500">
                    In most checkouts, store promo codes stack with instant bank credit/debit card gateway discounts.
                  </p>
                </details>
              </div>
            </div>

          </aside>

        </div>

      </main>

      {/* Share Deal Modal (Matching Exact Unified Specification) */}
      {/* Share Modal (Main Coupon) */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        title={coupon.title}
        shareUrl={typeof window !== 'undefined' ? `${window.location.origin}/coupons/${coupon.id}` : `/coupons/${coupon.id}`}
        storeName={coupon.storeName}
        couponCode={coupon.code}
        heading="Share this Deal"
      />

      {/* Share Modal (Similar Coupon) */}
      {shareSimilarCoupon && (
        <ShareModal
          isOpen={!!shareSimilarCoupon}
          onClose={() => setShareSimilarCoupon(null)}
          title={shareSimilarCoupon.title}
          shareUrl={typeof window !== 'undefined' ? `${window.location.origin}/coupons/${shareSimilarCoupon.id}` : `/coupons/${shareSimilarCoupon.id}`}
          storeName={shareSimilarCoupon.storeName}
          couponCode={shareSimilarCoupon.code}
          heading="Share this Deal"
        />
      )}

      {/* Spotlight Code Modal */}
      <SpotlightCodeModal
        spotlight={activeModalCoupon}
        onClose={() => setActiveModalCoupon(null)}
        couponVotes={couponVotes}
        onVote={handleVote}
        storeName={activeModalStoreName || coupon.storeName}
        storeLogo={activeModalStoreLogo || coupon.storeLogo}
      />

      <Footer />
    </div>
  );
}
