'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { NotificationBars } from '@/components/layout/NotificationBars';
import { Footer } from '@/components/layout/Footer';
import { PriceHistoryScrubber } from '@/components/discovery/PriceHistoryScrubber';
import { PriceComparisonDrawer } from '@/components/discovery/PriceComparisonDrawer';
import { CouponModal } from '@/components/discovery/CouponModal';
import { PriceDropAlertModal } from '@/components/discovery/PriceDropAlertModal';
import { DealCard } from '@/components/discovery/DealCard';
import { CardActionIcons } from '@/components/discovery/CardActionIcons';
import { ShareModal } from '@/components/discovery/ShareModal';
import { DEALS } from '@/data/mock-data';
import { formatINR } from '@/lib/utils';
import {
  ShieldCheck,
  Flame,
  Clock,
  Copy,
  Check,
  ArrowUpRight,
  Heart,
  Share2,
  Bell,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

export default function DealDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const unwrappedParams = React.use(params);
  const [deal, setDeal] = useState(() => DEALS.find(d => d.slug === unwrappedParams.slug) || DEALS[0]);

  useEffect(() => {
    try {
      const savedDeals = JSON.parse(localStorage.getItem('dealstry_admin_custom_deals') || '[]');
      const customMatch = Array.isArray(savedDeals) ? savedDeals.find((c: any) => c.slug === unwrappedParams.slug || c.id === unwrappedParams.slug) : null;
      if (customMatch && !DEALS.some((d) => d.slug === unwrappedParams.slug)) {
        setDeal({
          ...DEALS[0],
          id: customMatch.id,
          title: customMatch.title,
          slug: customMatch.slug || customMatch.id,
          category: customMatch.category || DEALS[0].category,
          image: customMatch.image || DEALS[0].image,
          currentPrice: Number(customMatch.currentPrice) || DEALS[0].currentPrice,
          mrp: Number(customMatch.mrp) || Number(customMatch.currentPrice) || DEALS[0].mrp,
          discountPercentage: Number(customMatch.discountPercentage) || 0,
          couponCode: customMatch.couponCode,
          outboundUrl: customMatch.outboundUrl || DEALS[0].outboundUrl,
          description: customMatch.description || DEALS[0].description,
          store: {
            ...DEALS[0].store,
            name: customMatch.storeName || DEALS[0].store.name,
            slug: customMatch.storeSlug || DEALS[0].store.slug,
          },
        });
      }
    } catch (_) {}
  }, [unwrappedParams.slug]);

  const [isCopied, setIsCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const [hasVoted, setHasVoted] = useState<'steal' | 'meh' | null>(null);
  const [stealVotes, setStealVotes] = useState(deal.stealVotes);
  const [mehVotes, setMehVotes] = useState(deal.mehVotes);

  const handleVote = (type: 'steal' | 'meh') => {
    if (hasVoted === type) {
      setHasVoted(null);
      if (type === 'steal') setStealVotes(prev => Math.max(0, prev - 1));
      else setMehVotes(prev => Math.max(0, prev - 1));
      return;
    }
    if (hasVoted === 'steal') setStealVotes(prev => Math.max(0, prev - 1));
    if (hasVoted === 'meh') setMehVotes(prev => Math.max(0, prev - 1));
    setHasVoted(type);
    if (type === 'steal') setStealVotes(prev => prev + 1);
    else setMehVotes(prev => prev + 1);
  };

  const totalVotes = stealVotes + mehVotes;
  const stealPercentage = Math.round((stealVotes / totalVotes) * 100);

  const handleCopy = () => {
    if (!deal.couponCode) return;
    navigator.clipboard.writeText(deal.couponCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const relatedDeals = DEALS.filter(d => d.id !== deal.id).slice(0, 3);

  // Phase 19: Schema.org Product & Breadcrumb Structured Data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://dealstry.com' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Deals', 'item': 'https://dealstry.com/deals' },
          { '@type': 'ListItem', 'position': 3, 'name': deal.title, 'item': `https://dealstry.com/deals/${deal.slug}` }
        ]
      },
      {
        '@type': 'Product',
        'name': deal.title,
        'image': [deal.image],
        'description': deal.description,
        'brand': {
          '@type': 'Brand',
          'name': deal.brand?.name || 'Dealstry Verified'
        },
        'offers': {
          '@type': 'Offer',
          'url': deal.outboundUrl,
          'priceCurrency': 'INR',
          'price': deal.currentPrice,
          'priceValidUntil': deal.expiryDate || '2026-12-31',
          'itemCondition': 'https://schema.org/NewCondition',
          'availability': 'https://schema.org/InStock',
          'seller': {
            '@type': 'Organization',
            'name': deal.store?.name || 'Dealstry'
          }
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': (deal.trustScore / 20).toFixed(1),
          'reviewCount': Math.max(1, deal.stealVotes + deal.mehVotes)
        }
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-dealstry-neutral-50 text-dealstry-neutral-900">
      
      {/* Search Engine Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <NotificationBars initialStyleId="notif-2" />
      <Header />

      <main className="flex-1 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-dealstry-neutral-500 font-semibold">
          <Link href="/" className="hover:text-dealstry-primary">Home</Link>
          <ChevronRight className="w-3 h-3 text-dealstry-neutral-400" />
          <Link href="/deals" className="hover:text-dealstry-primary">Deals</Link>
          <ChevronRight className="w-3 h-3 text-dealstry-neutral-400" />
          <span className="text-dealstry-neutral-400 capitalize">{deal.category}</span>
          <ChevronRight className="w-3 h-3 text-dealstry-neutral-400" />
          <span className="text-dealstry-neutral-800 font-bold truncate max-w-xs">{deal.title}</span>
        </nav>

        {/* Product Showcase Hero */}
        <div className="bg-white rounded-deal-lg border border-dealstry-neutral-200 p-6 sm:p-8 shadow-deal-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Product Media Gallery */}
            <div className="lg:col-span-5 space-y-3">
              <div className="relative aspect-square rounded-deal-md overflow-hidden bg-dealstry-neutral-100 border border-dealstry-neutral-200 group">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {deal.isLoot && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-dealstry-primary text-white text-xs font-black uppercase tracking-wider flex items-center gap-1 shadow-deal-glow">
                    <Flame className="w-3.5 h-3.5" /> LOOT DROP
                  </span>
                )}

                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 backdrop-blur-sm border border-dealstry-neutral-200 text-dealstry-neutral-600 hover:text-dealstry-primary shadow-sm transition-colors"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-dealstry-primary text-dealstry-primary' : ''}`} />
                </button>
              </div>

              {/* Thumbnails row */}
              <div className="flex gap-2">
                <div className="w-16 h-16 rounded-deal-sm overflow-hidden border-2 border-dealstry-primary">
                  <img src={deal.image} alt="thumbnail" className="w-full h-full object-cover" />
                </div>
                <div className="w-16 h-16 rounded-deal-sm overflow-hidden border border-dealstry-neutral-200 opacity-60">
                  <img src={deal.store.logo} alt="store" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Right: Information, Pricing & Primary CTAs */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Store & Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <img
                    src={deal.store.logo}
                    alt={deal.store.name}
                    className="w-8 h-8 rounded-full object-cover border border-dealstry-neutral-200"
                  />
                  <div>
                    <span className="text-xs font-bold text-dealstry-neutral-900 block leading-tight">
                      {deal.store.name}
                    </span>
                    <span className="text-[10px] text-dealstry-success-800 font-bold flex items-center gap-0.5">
                      <ShieldCheck className="w-3 h-3" /> {deal.trustScore}% Verified Store
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsAlertModalOpen(true)}
                    className="px-3 py-1.5 rounded-deal-full bg-dealstry-neutral-100 hover:bg-dealstry-cta-100 text-dealstry-neutral-700 hover:text-dealstry-neutral-900 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Bell className="w-3.5 h-3.5 text-amber-600" />
                    <span>Price Drop Alert</span>
                  </button>
                  <CardActionIcons
                    id={deal.slug || deal.id}
                    type="deal"
                    onShare={() => setIsShareModalOpen(true)}
                    className="pt-0"
                  />
                </div>
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-dealstry-neutral-900 leading-tight">
                {deal.title}
              </h1>

              {/* Pricing Stack */}
              <div className="p-4 rounded-deal-md bg-dealstry-neutral-50 border border-dealstry-neutral-200 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-black text-dealstry-neutral-900">
                      {formatINR(deal.currentPrice)}
                    </span>
                    <span className="text-base line-through text-dealstry-neutral-400">
                      {formatINR(deal.mrp)}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-dealstry-success-800 block mt-1">
                    You save {formatINR(deal.mrp - deal.currentPrice)} ({deal.discountPercentage}% Discount)
                  </span>
                </div>

                <button
                  onClick={() => setIsCompareOpen(true)}
                  className="px-4 py-2 rounded-deal-sm bg-white hover:bg-dealstry-neutral-100 border border-dealstry-neutral-300 text-xs font-extrabold text-dealstry-neutral-800 flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-dealstry-primary" />
                  <span>Compare Other Stores</span>
                </button>
              </div>

              {/* Steal-or-Deal Community Poll */}
              <div className="p-4 rounded-deal-md bg-white border border-dealstry-neutral-200 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-dealstry-neutral-600">Is this deal a Steal or Meh?</span>
                  <span className="text-dealstry-primary font-black">{stealPercentage}% Steal ({totalVotes} votes)</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleVote('steal')}
                    className={`flex-1 py-2 rounded-deal-sm text-xs font-black flex items-center justify-center gap-1.5 transition-all ${
                      hasVoted === 'steal'
                        ? 'bg-dealstry-primary text-white shadow-sm'
                        : 'bg-dealstry-primary-50 hover:bg-dealstry-primary-100 text-dealstry-primary'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>STEAL ({stealVotes})</span>
                  </button>
                  <button
                    onClick={() => handleVote('meh')}
                    className={`py-2 px-4 rounded-deal-sm text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      hasVoted === 'meh'
                        ? 'bg-dealstry-neutral-800 text-white'
                        : 'bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-700'
                    }`}
                  >
                    <ThumbsDown className="w-4 h-4" />
                    <span>MEH ({mehVotes})</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                {deal.couponCode && (
                  <div className="flex items-center gap-2 p-3 rounded-deal-md bg-dealstry-cta-50 border border-dashed border-amber-400">
                    <span className="text-xs font-mono font-black text-dealstry-neutral-900 flex-1">
                      CODE: {deal.couponCode}
                    </span>
                    <button
                      onClick={handleCopy}
                      className="px-4 py-1.5 rounded-deal-sm bg-dealstry-neutral-900 text-white text-xs font-bold flex items-center gap-1"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-dealstry-success-800" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                )}

                <a
                  href={deal.outboundUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-deal-md bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-black text-base flex items-center justify-center gap-2 shadow-deal-glow transition-all transform hover:translate-y-[-1px]"
                >
                  <span>Grab Deal on {deal.store.name}</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

            </div>

          </div>
        </div>

        {/* Interactive 90-Day Price History Scrubber */}
        {deal.priceHistory && (
          <PriceHistoryScrubber
            history={deal.priceHistory}
            currentPrice={deal.currentPrice}
            mrp={deal.mrp}
          />
        )}

        {/* Related Deals Carousel */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black text-dealstry-neutral-900 tracking-tight">
              Related Deals You Might Love
            </h3>
            <Link href="/deals" className="text-xs font-bold text-dealstry-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {relatedDeals.map(rel => (
              <DealCard key={rel.id} deal={rel} />
            ))}
          </div>
        </div>

      </main>

      <Footer />

      {/* Comparison Drawer */}
      <PriceComparisonDrawer
        productTitle={deal.title}
        retailerPrices={deal.retailerPrices}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
      />

      {/* Price Alert Modal */}
      {isAlertModalOpen && (
        <PriceDropAlertModal
          deal={deal}
          onClose={() => setIsAlertModalOpen(false)}
        />
      )}

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={deal.title}
        shareUrl={typeof window !== 'undefined' ? `${window.location.origin}/deals/${deal.slug || deal.id}` : `/deals/${deal.slug || deal.id}`}
        storeName={deal.store.name}
        couponCode={deal.couponCode}
        heading="Share this Deal"
      />

    </div>
  );
}
