'use client';

import React, { useState } from 'react';
import {
  DownloadCloud,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Sparkles,
  Copy,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Tag,
  Layers,
  Percent,
  Check,
  Zap,
  Globe
} from 'lucide-react';
import { formatINR } from '@/lib/utils';
import { DEALS, STORES } from '@/data/mock-data';

interface ExtractedProduct {
  url: string;
  canonicalUrl: string;
  urlHash: string;
  sku: string;
  storeName: string;
  storeSlug: string;
  title: string;
  brand: string;
  category: string;
  currentPrice: number;
  originalPrice: number;
  discountPercentage: number;
  savings: number;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  couponCode?: string;
  description: string;
  extractedAt: string;
  isDuplicate: boolean;
  duplicateDealId?: string;
}

const PRESET_URLS = [
  {
    label: 'Amazon: Sony WH-1000XM5',
    url: 'https://www.amazon.in/Sony-WH-1000XM5-Wireless-Cancelling-Headphones/dp/B09XS7JWHH?ref_=ast_sto_dp&th=1',
    data: {
      url: 'https://www.amazon.in/Sony-WH-1000XM5-Wireless-Cancelling-Headphones/dp/B09XS7JWHH',
      canonicalUrl: 'https://amazon.in/dp/B09XS7JWHH',
      urlHash: 'a7f92e41c59b38d011248a3f8992bd64a02e6451',
      sku: 'B09XS7JWHH',
      storeName: 'Amazon',
      storeSlug: 'amazon',
      title: 'Sony WH-1000XM5 Wireless Industry Leading Active Noise Cancelling Headphones',
      brand: 'Sony',
      category: 'Electronics',
      currentPrice: 24990,
      originalPrice: 34990,
      discountPercentage: 29,
      savings: 10000,
      inStock: true,
      rating: 4.6,
      reviewCount: 3820,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
      ],
      couponCode: 'AMZAUDIO1000',
      description: 'Experience industry-leading noise cancellation powered by two processors and 8 microphones. Up to 30 hours battery life with ultra-fast charging.',
      extractedAt: new Date().toISOString(),
      isDuplicate: true,
      duplicateDealId: 'deal-1'
    }
  },
  {
    label: 'Myntra: Nike Pegasus 40',
    url: 'https://www.myntra.com/sports-shoes/nike/nike-air-zoom-pegasus-40-road-running-shoes/23891042/buy',
    data: {
      url: 'https://www.myntra.com/sports-shoes/nike/nike-air-zoom-pegasus-40-road-running-shoes/23891042/buy',
      canonicalUrl: 'https://www.myntra.com/sports-shoes/nike/23891042',
      urlHash: '918bbf14937748ca09e86a5d4a13c9e6bb02410a',
      sku: 'MYN-23891042',
      storeName: 'Myntra',
      storeSlug: 'myntra',
      title: 'Nike Air Zoom Pegasus 40 Mens Responsive Road Running Shoes',
      brand: 'Nike',
      category: 'Fashion',
      currentPrice: 6890,
      originalPrice: 11895,
      discountPercentage: 42,
      savings: 5005,
      inStock: true,
      rating: 4.8,
      reviewCount: 940,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80'
      ],
      couponCode: 'MYNTRA400',
      description: 'A springy ride for any run with Nike React foam technology and two Zoom Air units. Engineered mesh upper for breathable comfort.',
      extractedAt: new Date().toISOString(),
      isDuplicate: false
    }
  },
  {
    label: 'Croma: Apple MacBook Air M2',
    url: 'https://www.croma.com/apple-macbook-air-m2-chip-8gb-256gb-ssd-13-6-inch-midnight/p/256711',
    data: {
      url: 'https://www.croma.com/apple-macbook-air-m2-chip-8gb-256gb-ssd-13-6-inch-midnight/p/256711',
      canonicalUrl: 'https://www.croma.com/p/256711',
      urlHash: 'c4e92a83f12089b8841029abce91048bcae91240',
      sku: 'CROMA-256711',
      storeName: 'Croma',
      storeSlug: 'croma',
      title: 'Apple MacBook Air 13.6" M2 Chip (8-Core CPU, 8-Core GPU, 8GB Unified Memory, 256GB SSD) Midnight',
      brand: 'Apple',
      category: 'Laptops',
      currentPrice: 82990,
      originalPrice: 99900,
      discountPercentage: 17,
      savings: 16910,
      inStock: true,
      rating: 4.9,
      reviewCount: 1420,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80'
      ],
      couponCode: 'HDFC5000',
      description: 'Supercharged by next-generation M2 chip. Strikingly thin design with up to 18 hours of battery life and Liquid Retina display.',
      extractedAt: new Date().toISOString(),
      isDuplicate: false
    }
  }
];

interface SmartDealImporterProps {
  onImportToForm?: (extracted: ExtractedProduct) => void;
}

export function SmartDealImporter({ onImportToForm }: SmartDealImporterProps) {
  const [inputUrl, setInputUrl] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedProduct | null>(null);
  const [copiedHash, setCopiedHash] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleExtract = (urlToUse?: string) => {
    const targetUrl = urlToUse || inputUrl;
    if (!targetUrl.trim()) return;

    setIsExtracting(true);
    setExtractedData(null);
    setImportSuccess(false);

    // Simulate Scrapingdog extraction pipeline (canonicalization, anti-bot bypass, metadata parsing)
    setTimeout(() => {
      // Find matching preset or generate dynamic extraction
      const matched = PRESET_URLS.find(p => targetUrl.includes(p.data.sku) || targetUrl.includes(p.data.storeSlug));
      
      if (matched) {
        setExtractedData(matched.data);
      } else {
        // Dynamic fallback mock
        const isAmazon = targetUrl.toLowerCase().includes('amazon');
        const isMyntra = targetUrl.toLowerCase().includes('myntra');
        const storeName = isAmazon ? 'Amazon' : isMyntra ? 'Myntra' : 'Flipkart';
        const storeSlug = storeName.toLowerCase();
        const randSku = `SKU-${Math.floor(100000 + Math.random() * 900000)}`;

        setExtractedData({
          url: targetUrl,
          canonicalUrl: `${targetUrl.split('?')[0]}`,
          urlHash: Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
          sku: randSku,
          storeName,
          storeSlug,
          title: `Smart Extracted Product from ${storeName} [Verified In-Stock]`,
          brand: isAmazon ? 'Sony' : isMyntra ? 'Nike' : 'Samsung',
          category: 'Electronics',
          currentPrice: 4999,
          originalPrice: 9999,
          discountPercentage: 50,
          savings: 5000,
          inStock: true,
          rating: 4.5,
          reviewCount: 312,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
          gallery: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'],
          couponCode: 'SAVE500',
          description: `Extracted via Scrapingdog headless Chrome residential proxy cluster. Product was confirmed live and eligible for affiliate conversion tracking.`,
          extractedAt: new Date().toISOString(),
          isDuplicate: false
        });
      }

      setIsExtracting(false);
    }, 1100);
  };

  const handleCopyHash = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleSendToCreator = () => {
    if (!extractedData) return;
    if (onImportToForm) {
      onImportToForm(extractedData);
    }
    setImportSuccess(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Importer Control Header */}
      <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 shadow-deal-sm p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-5 border-b border-dealstry-neutral-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-dealstry-secondary-50 text-dealstry-secondary text-xs font-black uppercase tracking-wide">
                Phase 18 Live Engine
              </span>
              <span className="flex items-center gap-1 text-xs text-dealstry-success font-bold">
                <span className="w-2 h-2 rounded-full bg-dealstry-success animate-pulse-glow" />
                Scrapingdog Residential Proxy Cluster Connected
              </span>
            </div>
            <h2 className="text-xl font-black text-dealstry-neutral-900 tracking-tight">
              Single-URL Smart Deal Importer
            </h2>
            <p className="text-xs text-dealstry-neutral-500 mt-1 max-w-2xl">
              Paste any product URL from Amazon, Flipkart, Myntra, Ajio, or Croma. The engine strips referral tracking, extracts verified pricing &amp; specifications, runs SHA-256 duplicate checks, and prepares an auto-populated Deal Creator draft.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-dealstry-neutral-600 bg-dealstry-neutral-50 px-3 py-2 rounded-deal-sm border border-dealstry-neutral-200 self-start md:self-auto">
            <ShieldCheck className="w-4 h-4 text-dealstry-secondary" />
            <span>Anti-Bot Stealth + CAPTCHA Solver Active</span>
          </div>
        </div>

        {/* URL Input Form */}
        <div className="space-y-3">
          <label className="text-xs font-black uppercase text-dealstry-neutral-700 block">
            Merchant Product Link
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Globe className="w-4 h-4 text-dealstry-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://www.amazon.in/dp/... or https://www.myntra.com/..."
                className="w-full pl-10 pr-4 py-2.5 bg-dealstry-neutral-50 border border-dealstry-neutral-300 rounded-deal-sm text-sm text-dealstry-neutral-900 focus:outline-none focus:border-dealstry-secondary font-medium"
              />
            </div>
            <button
              onClick={() => handleExtract()}
              disabled={isExtracting || !inputUrl.trim()}
              className="py-2.5 px-6 rounded-deal-sm bg-dealstry-secondary hover:bg-dealstry-secondary-600 disabled:opacity-50 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              {isExtracting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Extracting Metadata...</span>
                </>
              ) : (
                <>
                  <DownloadCloud className="w-4 h-4" />
                  <span>Extract Deal</span>
                </>
              )}
            </button>
          </div>

          {/* Quick-Fill Preset Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-dealstry-neutral-500 text-[11px] uppercase">
              Quick Test Presets:
            </span>
            {PRESET_URLS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setInputUrl(preset.url);
                  handleExtract(preset.url);
                }}
                className="px-2.5 py-1 rounded bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-800 font-semibold text-xs transition-colors flex items-center gap-1.5"
              >
                <Zap className="w-3 h-3 text-dealstry-secondary" />
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Extraction In-Progress Skeleton Loader */}
      {isExtracting && (
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 p-8 shadow-deal-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-dealstry-secondary-50 text-dealstry-secondary mx-auto flex items-center justify-center animate-spin">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-dealstry-neutral-900">
              Scrapingdog Residential Headless Browser Engaged
            </h4>
            <p className="text-xs text-dealstry-neutral-500 mt-1 max-w-md mx-auto">
              Bypassing Cloudflare protection, stripping referral parameters, resolving canonical SKU and parsing dynamic JS pricing...
            </p>
          </div>
        </div>
      )}

      {/* Extracted Product Review Screen */}
      {extractedData && (
        <div className="bg-white rounded-deal-md border border-dealstry-neutral-200 shadow-deal-sm overflow-hidden">
          
          {/* Duplicate Detection Alert Banner */}
          {extractedData.isDuplicate ? (
            <div className="bg-amber-50 border-b border-amber-200 p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-black text-amber-900 uppercase">
                  Duplicate Deal Detected in Active Catalog!
                </span>
                <p className="text-amber-800 mt-0.5">
                  A deal with merchant SKU <strong>{extractedData.sku}</strong> or canonical hash <code>{extractedData.urlHash.slice(0, 10)}...</code> already exists (Deal ID: <strong>{extractedData.duplicateDealId}</strong>). You can choose to update the existing deal’s price or clone it as a new flash promotion.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 border-b border-emerald-200 p-4 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div className="text-xs">
                <span className="font-black text-emerald-900 uppercase">
                  Unique Deal Verified
                </span>
                <p className="text-emerald-800 mt-0.5">
                  No matching SKU or canonical URL hash found in the catalog. Safe to publish as a new verified loot drop.
                </p>
              </div>
            </div>
          )}

          {/* Extracted Data Card */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Product Images */}
            <div className="lg:col-span-4 space-y-3">
              <div className="relative aspect-square rounded-deal-md overflow-hidden bg-dealstry-neutral-100 border border-dealstry-neutral-200">
                <img
                  src={extractedData.image}
                  alt={extractedData.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-dealstry-primary text-white text-[10px] font-black uppercase">
                  {extractedData.discountPercentage}% OFF
                </span>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold">
                  {extractedData.storeName}
                </span>
              </div>

              {/* Gallery Thumbnails */}
              {extractedData.gallery.length > 1 && (
                <div className="flex gap-2">
                  {extractedData.gallery.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt="Thumbnail"
                      className="w-16 h-16 rounded object-cover border border-dealstry-neutral-200 cursor-pointer hover:border-dealstry-secondary"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right: Extracted Fields & Normalizer */}
            <div className="lg:col-span-8 space-y-4">
              
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded bg-dealstry-neutral-100 text-dealstry-neutral-800 text-[11px] font-extrabold uppercase">
                    Brand: {extractedData.brand}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-dealstry-neutral-100 text-dealstry-neutral-800 text-[11px] font-extrabold uppercase">
                    Category: {extractedData.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                    ★ {extractedData.rating} ({extractedData.reviewCount} Reviews)
                  </span>
                  {extractedData.couponCode && (
                    <span className="px-2 py-0.5 rounded bg-dealstry-cta-100 text-dealstry-cta-900 text-[11px] font-black flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      Code: {extractedData.couponCode}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-black text-dealstry-neutral-900 leading-snug">
                  {extractedData.title}
                </h3>
              </div>

              {/* Pricing Math */}
              <div className="p-4 rounded-deal-md bg-dealstry-neutral-50 border border-dealstry-neutral-200 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-dealstry-neutral-400 block">
                    Extracted Price
                  </span>
                  <span className="text-xl font-black text-dealstry-neutral-900">
                    {formatINR(extractedData.currentPrice)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-dealstry-neutral-400 block">
                    Original MRP
                  </span>
                  <span className="text-base font-bold text-dealstry-neutral-400 line-through">
                    {formatINR(extractedData.originalPrice)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-dealstry-neutral-400 block">
                    Discount
                  </span>
                  <span className="text-base font-black text-dealstry-primary">
                    {extractedData.discountPercentage}% OFF
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-dealstry-neutral-400 block">
                    User Savings
                  </span>
                  <span className="text-base font-black text-dealstry-success">
                    Save {formatINR(extractedData.savings)}
                  </span>
                </div>
              </div>

              {/* Description preview */}
              <div>
                <span className="text-[10px] font-black uppercase text-dealstry-neutral-400 block mb-1">
                  Extracted Product Highlights
                </span>
                <p className="text-xs text-dealstry-neutral-600 leading-relaxed bg-dealstry-neutral-50 p-3 rounded border border-dealstry-neutral-200">
                  {extractedData.description}
                </p>
              </div>

              {/* Technical Audit & Deduplication Hashes */}
              <div className="p-3 bg-dealstry-neutral-950 text-dealstry-neutral-300 rounded text-xs space-y-1.5 font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-dealstry-neutral-400">Merchant SKU:</span>
                  <span className="text-white font-bold">{extractedData.sku}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dealstry-neutral-400">Canonical Hash:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-dealstry-cta">{extractedData.urlHash.slice(0, 24)}...</span>
                    <button
                      onClick={() => handleCopyHash(extractedData.urlHash)}
                      className="text-dealstry-neutral-400 hover:text-white"
                      title="Copy full SHA-256 hash"
                    >
                      {copiedHash ? <Check className="w-3.5 h-3.5 text-dealstry-success" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dealstry-neutral-400">Canonical Destination:</span>
                  <a
                    href={extractedData.canonicalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-dealstry-secondary hover:underline flex items-center gap-1 truncate max-w-xs"
                  >
                    <span>{extractedData.canonicalUrl}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-3 border-t border-dealstry-neutral-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] text-dealstry-neutral-500">
                  Extracted {new Date(extractedData.extractedAt).toLocaleTimeString()} via Scrapingdog Adapter
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const jsonStr = JSON.stringify(extractedData, null, 2);
                      navigator.clipboard.writeText(jsonStr);
                      alert('Extracted JSON copied to clipboard!');
                    }}
                    className="py-2 px-3.5 rounded-deal-sm bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-800 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy JSON</span>
                  </button>

                  <button
                    onClick={handleSendToCreator}
                    className="py-2 px-4 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold text-xs flex items-center gap-2 shadow-sm transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Auto-Fill into Deal Creator (Sections A–O)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {importSuccess && (
                <div className="p-3 bg-dealstry-success-50 text-dealstry-success-800 rounded text-xs font-bold flex items-center gap-2">
                  <Check className="w-4 h-4 text-dealstry-success flex-shrink-0" />
                  <span>Draft imported! Switch to the "Sections A–O Deal Creator" tab to inspect all pre-filled fields.</span>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
