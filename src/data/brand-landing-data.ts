import { BRANDS, STORES } from './mock-data';

export interface BrandRetailer {
  name: string;
  slug: string;
  logo: string;
  websiteUrl: string;
  cashbackText?: string;
  dealCount: number;
  isOfficialD2C?: boolean;
}

export interface BrandVoucher {
  id: string;
  title: string;
  code?: string;
  discountBadge: string;
  offerType: 'code' | 'deal' | 'bank';
  category: string;
  storeName: string; // e.g. "Nike Official", "Myntra", "Amazon India", "Ajio"
  storeSlug: string;
  storeLogo: string;
  verifiedTime: string;
  usedCount: number;
  expiryDate: string;
  minOrder?: number;
  terms: string[];
  isExclusive?: boolean;
  outboundUrl: string;
  yesVotes?: number;
  noVotes?: number;
}

export interface BrandBankOffer {
  bank: string;
  cardType: string;
  title: string;
  discount: string;
  minSpend: string;
  code?: string;
  badgeColor?: string;
  terms?: string;
  labels?: Record<string, string>;
}

export interface BrandSidebarAd {
  enabled?: boolean;
  format: 'image' | 'html';
  imageUrl?: string;
  clickUrl?: string;
  title?: string;
  badge?: string;
  htmlCode?: string;
}

export interface BrandLandingDetails {
  brandSlug: string;
  brandName: string;
  logo: string;
  banner?: string;
  websiteUrl: string;
  foundedYear?: string;
  originCountry?: string;
  tagline: string;
  description: string;
  rating: number;
  ratingVotes: number;
  verifiedTodayCount: number;
  totalOffersCount: number;
  bestDiscountText: string;
  categoriesList: string[];
  retailers: BrandRetailer[];
  primaryCategory: string;
  exclusiveSpotlight?: BrandVoucher;
  vouchers: BrandVoucher[];
  expiredVouchers?: { id: string; title: string; code: string; discountBadge: string; expiredOn: string; storeName: string }[];
  bankOffers?: BrandBankOffer[];
  similarBrands: { name: string; slug: string; logo: string; category: string; discountHighlight: string }[];
  about: {
    headline: string;
    summary: string;
    sizingAndFitTips: string[];
    howToSpotAuthentic: string[];
    saleEvents: { name: string; dates: string; highlight: string }[];
    warrantyAndReturns: string;
  };
  faqs: { question: string; answer: string }[];
  sectionVisibility?: Record<string, boolean>;
  customHtml?: string;
  customHtmlPlacement?: 'sidebar' | 'above-deals' | 'below-deals' | 'hero';
  sidebarAd?: BrandSidebarAd;
}

export const BRAND_LANDING_DATA: Record<string, BrandLandingDetails> = {
  nike: {
    brandSlug: 'nike',
    brandName: 'Nike',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&auto=format&fit=crop&q=80',
    websiteUrl: 'https://www.nike.com/in',
    foundedYear: '1964',
    originCountry: 'United States',
    tagline: 'Just Do It. Athletic Footwear, Sportswear & Performance Apparel.',
    description: 'Nike is the world\'s premier athletic footwear and apparel brand. Compare verified deals across Nike\'s official D2C site, Myntra, Ajio, Amazon, and Flipkart.',
    rating: 4.9,
    ratingVotes: 14820,
    verifiedTodayCount: 26,
    totalOffersCount: 42,
    bestDiscountText: 'Up to 60% OFF + Extra ₹500 Voucher',
    primaryCategory: 'Footwear & Sportswear',
    categoriesList: ['All Categories', 'Footwear', 'Running & Training', 'Sportswear & Hoodies', 'Gymwear & Tights', 'Basketball', 'Air Max Collection', 'Jordan Specials', 'Kids & Youth'],
    retailers: [
      { name: 'Nike Official Store', slug: 'nike-official', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.nike.com/in', cashbackText: 'Up to 4.5% Cashback', dealCount: 12, isOfficialD2C: true },
      { name: 'Myntra', slug: 'myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.myntra.com/nike', cashbackText: 'Up to 8.5% Cashback', dealCount: 18 },
      { name: 'Ajio', slug: 'ajio', logo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.ajio.com/s/nike', cashbackText: 'Up to 7% Cashback', dealCount: 8 },
      { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.amazon.in/nike', cashbackText: 'Prime 1-Day Delivery', dealCount: 4 }
    ],
    exclusiveSpotlight: {
      id: 'nike-spotlight-exclusive',
      title: 'Dealstry Exclusive on Nike: Flat ₹500 Off on Air Max & Pegasus Orders Above ₹2,999',
      code: 'NIKESTRY500',
      discountBadge: 'FLAT ₹500 OFF',
      offerType: 'code',
      category: 'Footwear',
      storeName: 'Myntra',
      storeSlug: 'myntra',
      storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
      verifiedTime: 'Verified 30 mins ago',
      usedCount: 3840,
      expiryDate: '30 Nov 2026',
      minOrder: 2999,
      outboundUrl: 'https://www.myntra.com/nike',
      yesVotes: 340,
      noVotes: 6,
      terms: [
        'Valid on authentic Nike footwear catalog on Myntra.',
        'Enter promo code during checkout on cart value ₹2,999 or higher.',
        'Includes additional 8.5% Dealstry wallet cashback.'
      ]
    },
    vouchers: [
      {
        id: 'nike-v1',
        title: 'Nike Official D2C: 10% Extra Discount for Nike Members + Free Shipping',
        code: 'NIKEMEMBER',
        discountBadge: '10% EXTRA OFF',
        offerType: 'code',
        category: 'Running & Training',
        storeName: 'Nike Official Store',
        storeSlug: 'nike-official',
        storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 2190,
        expiryDate: '31 Dec 2026',
        minOrder: 0,
        outboundUrl: 'https://www.nike.com/in',
        yesVotes: 210,
        noVotes: 3,
        terms: ['Log in to your free Nike Member account to activate', 'Free shipping on all order values']
      },
      {
        id: 'nike-v2',
        title: 'Ajio Mega Markdown: Flat 58% Off on Nike Air Max 90 Classic Sneakers',
        code: 'SNEAKERMAX',
        discountBadge: '58% OFF',
        offerType: 'code',
        category: 'Air Max Collection',
        storeName: 'Ajio',
        storeSlug: 'ajio',
        storeLogo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 1 hour ago',
        usedCount: 1840,
        expiryDate: '28 Nov 2026',
        minOrder: 4999,
        outboundUrl: 'https://www.ajio.com/s/nike',
        yesVotes: 165,
        noVotes: 4,
        terms: ['App and web voucher code', '100% verified genuine stock with barcode seal']
      },
      {
        id: 'nike-v3',
        title: 'Myntra Super Saver: Flat 40% to 60% Off on Nike Running & Gymwear Apparel',
        discountBadge: 'UP TO 60% OFF',
        offerType: 'deal',
        category: 'Gymwear & Tights',
        storeName: 'Myntra',
        storeSlug: 'myntra',
        storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 4210,
        expiryDate: 'Ongoing Deal',
        outboundUrl: 'https://www.myntra.com/nike',
        yesVotes: 310,
        noVotes: 8,
        terms: ['Prices directly slashed on Myntra catalog', 'No promo code required at checkout']
      },
      {
        id: 'nike-v4',
        title: 'Amazon Prime Exclusive: Extra ₹300 Off on Nike Revolution 6 & Downshifter',
        code: 'NIKEAMZ300',
        discountBadge: 'EXTRA ₹300 OFF',
        offerType: 'code',
        category: 'Footwear',
        storeName: 'Amazon India',
        storeSlug: 'amazon',
        storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 1620,
        expiryDate: '25 Nov 2026',
        minOrder: 2499,
        outboundUrl: 'https://www.amazon.in/nike',
        yesVotes: 142,
        noVotes: 2,
        terms: ['Valid on Amazon Cloudtail / official retail sellers', 'Free 1-day delivery for Prime subscribers']
      }
    ],
    expiredVouchers: [
      { id: 'nike-exp-1', title: 'Nike End of Season Sale: Flat 50% Off Code', code: 'EOSS50', discountBadge: '50% OFF', expiredOn: 'Expired 2 days ago', storeName: 'Nike Official Store' },
      { id: 'nike-exp-2', title: 'Diwali Loot: Extra ₹1,000 Off on Jordan 1s', code: 'DIWALIJORDAN', discountBadge: '₹1,000 OFF', expiredOn: 'Expired last week', storeName: 'Myntra' }
    ],
    bankOffers: [
      {
        bank: 'HDFC Bank',
        cardType: 'Credit & Debit Cards',
        title: '10% Instant Discount up to ₹1,250 on Nike Orders across Myntra & Ajio',
        discount: '10% INSTANT',
        minSpend: '₹3,000',
        code: 'HDFCNIKE',
        badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
        terms: 'Valid on select HDFC Credit & Debit Cards on minimum order of ₹3,000 across participating Nike multi-brand stockists.'
      },
      {
        bank: 'ICICI Bank',
        cardType: 'Credit Cards',
        title: 'Flat ₹300 Instant Cashback on Cart Values above ₹2,499',
        discount: 'FLAT ₹300 OFF',
        minSpend: '₹2,499',
        code: 'ICICISPORT',
        badgeColor: 'bg-orange-50 text-orange-700 border-orange-200',
        terms: 'Applicable on ICICI Credit Cards for Nike performance footwear and sportswear.'
      }
    ],
    similarBrands: [
      { name: 'Adidas', slug: 'adidas', logo: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=120&auto=format&fit=crop&q=80', category: 'Sportswear & Footwear', discountHighlight: 'Up to 55% Off' },
      { name: 'Puma', slug: 'puma', logo: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=120&auto=format&fit=crop&q=80', category: 'Motorsport & Running', discountHighlight: 'Flat 65% Off Deals' },
      { name: 'Under Armour', slug: 'under-armour', logo: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=120&auto=format&fit=crop&q=80', category: 'Gym & Compression', discountHighlight: 'Extra 15% Off' },
      { name: 'Asics', slug: 'asics', logo: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=120&auto=format&fit=crop&q=80', category: 'Marathon & Stability', discountHighlight: 'Up to 40% Off' }
    ],
    about: {
      headline: 'About Nike — Genuine Coupons, Sizing & Price Comparison Guide',
      summary: 'Nike is globally renowned for revolutionary footwear innovation, from Air Max cushioning to ZoomX racing foam. Because Nike gear is sold on Nike\'s own portal as well as marketplace retailers, Dealstry tracks real-time price drops and active promo codes across all stores in one place.',
      sizingAndFitTips: [
        'Nike running shoes (Pegasus, Vomero) typically fit true-to-size, but runners preferring thick socks should consider ordering a half-size larger.',
        'Basketball sneakers (LeBron, KD, Kyrie) tend to have a narrower midfoot; check wide-fit options if you have broader feet.',
        'Apparel in the "Standard Fit"range offers relaxed comfort, while "Slim Fit"and "Pro Compression"fit snug against the torso.'
      ],
      howToSpotAuthentic: [
        'Check the SKU style code on the inner tongue tag (e.g., CW4555-002) and match it with the outer box label and official barcode.',
        'Authentic Nike sneakers use premium stitching with zero glue bleed around the midsole seam.',
        'Always buy from verified stockists on Dealstry: Nike Official, Myntra, Ajio Luxe, or Amazon Appario Retail.'
      ],
      saleEvents: [
        { name: 'Nike Member Days', dates: 'May & November', highlight: 'Up to 40% Off Member Exclusives on nike.com' },
        { name: 'Myntra End of Reason Sale (EORS)', dates: 'June & December', highlight: 'Deepest catalog markdowns up to 60% on Nike' },
        { name: 'Black Friday Flash Deals', dates: 'Late November', highlight: 'Extra 25% Off clearance styles across stockists' }
      ],
      warrantyAndReturns: 'Nike footwear and equipment purchased through authorized retailers come with a standard 2-year manufacturer warranty against manufacturing defects from the date of manufacture. Returns are typically accepted within 14-30 days in unworn condition.'
    },
    faqs: [
      {
        question: 'Where can I find the lowest prices on authentic Nike shoes?',
        answer: 'Compare prices between Nike.com (best for rare colorways and member discounts) and Myntra/Ajio (best for seasonal coupon codes and bank card discounts). Dealstry highlights the cheapest live store above.'
      },
      {
        question: 'How do I apply coupon codes for Nike products?',
        answer: 'If shopping on Nike.com, enter the promo code in the "Do you have a promo code?"box in your cart. If buying Nike products on Myntra or Ajio, apply the code at the merchant\'s final checkout screen.'
      },
      {
        question: 'Can I earn cashback on Nike orders via Dealstry?',
        answer: 'Yes! Dealstry offers up to 8.5% real cashback on Myntra, up to 7% on Ajio, and up to 4.5% on Nike Official D2C orders. Simply click "Shop via Dealstry"before completing checkout.'
      },
      {
        question: 'Are all Nike products featured on Dealstry genuine?',
        answer: '100% yes. We only aggregate deals from authorized tier-1 retail partners (Nike India, Myntra, Ajio, Amazon Cloudtail) with verifiable manufacturer authenticity seals.'
      }
    ],
    customHtml: `<div style="background:linear-gradient(135deg, #090d16, #1e293b);border:1px solid #334155;border-radius:12px;padding:16px;text-align:center;color:#fff;">
      <div style="font-size:11px;font-weight:900;color:#f59e0b;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">NIKE SNEAKERHEAD PASS</div>
      <div style="font-size:13px;font-weight:800;line-height:1.4;">Get Extra ₹500 Cashback on Orders Above ₹3,999</div>
      <div style="font-size:11px;color:#94a3b8;margin-top:6px;">Auto-credited to your Dealstry wallet upon verification</div>
    </div>`,
    customHtmlPlacement: 'sidebar',
    sidebarAd: {
      enabled: true,
      format: 'image',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
      clickUrl: 'https://www.nike.com/in',
      title: 'Nike Air Max 2026 Collection — Available Now Across Stores',
      badge: 'FEATURED BRAND SPOTLIGHT'
    }
  },
  samsung: {
    brandSlug: 'samsung',
    brandName: 'Samsung',
    logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1600&auto=format&fit=crop&q=80',
    websiteUrl: 'https://www.samsung.com/in',
    foundedYear: '1938',
    originCountry: 'South Korea',
    tagline: 'Do What You Can\'t. Smartphones, Smart TVs & Next-Gen Electronics.',
    description: 'Samsung leads consumer technology with Galaxy flagship phones, QLED displays, and smart appliances. Compare prices and promo codes across Samsung Shop, Amazon, Flipkart, and Croma.',
    rating: 4.8,
    ratingVotes: 19410,
    verifiedTodayCount: 31,
    totalOffersCount: 38,
    bestDiscountText: 'Up to ₹25,000 OFF with Exchange & Bank Discount',
    primaryCategory: 'Consumer Electronics & Mobile',
    categoriesList: ['All Categories', 'Galaxy S Flagships', 'Galaxy Z Fold & Flip', 'Galaxy A & M Series', 'Smartwatches & Galaxy Buds', 'Tablets & Book Laptops', 'Smart TVs & Soundbars', 'Home Appliances'],
    retailers: [
      { name: 'Samsung Official Shop', slug: 'samsung-official', logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80', websiteUrl: 'https://www.samsung.com/in', cashbackText: 'Up to 3.5% Cashback', dealCount: 14, isOfficialD2C: true },
      { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.amazon.in/samsung', cashbackText: 'Up to ₹5,000 Bank Off', dealCount: 16 },
      { name: 'Flipkart', slug: 'flipkart', logo: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.flipkart.com/samsung', cashbackText: 'SuperCoin Benefits', dealCount: 8 }
    ],
    vouchers: [
      {
        id: 'samsung-v1',
        title: 'Samsung Galaxy S24 Series: Instant ₹8,000 HDFC Bank Discount + Free Wireless Charger',
        code: 'S24ULTRA',
        discountBadge: '₹8,000 OFF',
        offerType: 'code',
        category: 'Galaxy S Flagships',
        storeName: 'Samsung Official Shop',
        storeSlug: 'samsung-official',
        storeLogo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 1540,
        expiryDate: '30 Nov 2026',
        minOrder: 49999,
        outboundUrl: 'https://www.samsung.com/in',
        yesVotes: 185,
        noVotes: 3,
        terms: ['Applicable on HDFC Credit Card full swipe and EMI', 'Includes Samsung Care+ 1-year screen protection']
      },
      {
        id: 'samsung-v2',
        title: 'Amazon Great Indian Deals: Up to 38% Off on Samsung 55"4K Crystal UHD Smart TVs',
        discountBadge: 'UP TO 38% OFF',
        offerType: 'deal',
        category: 'Smart TVs & Soundbars',
        storeName: 'Amazon India',
        storeSlug: 'amazon',
        storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 2890,
        expiryDate: 'Ongoing Deal',
        outboundUrl: 'https://www.amazon.in/samsung',
        yesVotes: 240,
        noVotes: 5,
        terms: ['Free scheduled delivery and standard wall-mount installation', 'No cost EMI available for up to 18 months']
      }
    ],
    similarBrands: [
      { name: 'Apple', slug: 'apple', logo: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=120&auto=format&fit=crop&q=80', category: 'Smartphones & Computers', discountHighlight: 'HDFC Instant Discounts' },
      { name: 'Sony', slug: 'sony', logo: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=120&auto=format&fit=crop&q=80', category: 'TVs & Audio', discountHighlight: 'Up to 36% Off' },
      { name: 'OnePlus', slug: 'oneplus', logo: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=120&auto=format&fit=crop&q=80', category: 'Smartphones & Audio', discountHighlight: 'Flat ₹3,000 Off' }
    ],
    about: {
      headline: 'About Samsung — Verified Coupons, Student Perks & Smart Buying Guide',
      summary: 'From industry-leading Dynamic AMOLED 2X displays to SmartThings smart home appliances, Samsung products offer top-tier longevity. On Dealstry, you can compare live deals between the direct Samsung Shop (student discounts + corporate perks) and marketplace sales on Amazon/Flipkart.',
      sizingAndFitTips: [
        'Students and corporate employees with institutional emails should check Samsung Student Advantage for up to 10% extra discount on top of coupon codes.',
        'Galaxy Watch models come in 40mm/44mm (standard) and 43mm/47mm (Classic with rotating bezel). Check wrist circumference before ordering.'
      ],
      howToSpotAuthentic: [
        'Always verify the IMEI on dialpad (*#06#) and match it with the retail packaging and official warranty card.',
        'Authentic Indian retail units carry the BIS certification logo on the rear casing or regulatory electronic screen.'
      ],
      saleEvents: [
        { name: 'Samsung Fab Grab Fest', dates: 'May & October', highlight: 'Up to 57% Off across smartphones, tablets and TVs' },
        { name: 'Amazon Prime Day & Great Indian Festival', dates: 'July & October', highlight: 'Record-low prices on Galaxy S and M series' }
      ],
      warrantyAndReturns: 'Samsung products carry a 1-year comprehensive manufacturer warranty (plus 10–20 year digital inverter warranty on select compressors and motors). Walk-in support is available across 3,000+ service centers in India.'
    },
    faqs: [
      {
        question: 'How do I get the maximum discount on a Samsung Galaxy phone?',
        answer: 'Stack an exchange bonus on your old device with an instant bank card coupon (usually HDFC, ICICI, or Axis Bank) and click through Dealstry to earn additional platform cashback.'
      },
      {
        question: 'Does Dealstry list official Samsung student discount codes?',
        answer: 'Yes! We track all Student Advantage promo codes and corporate employee discount programs valid on Samsung.com.'
      }
    ]
  }
};

// Fallback generator for any custom or additional brand
export function getBrandLandingData(slug: string, customBrand?: any): BrandLandingDetails {
  if (customBrand) {
    const name = customBrand.name || slug.toUpperCase();
    const website = customBrand.websiteUrl || `https://www.${slug}.com`;
    const category = customBrand.category || 'Fashion & Lifestyle';

    const retailers: BrandRetailer[] = customBrand.retailers && customBrand.retailers.length >0
      ? customBrand.retailers.map((r: any) => ({
          name: r.name || r,
          slug: r.slug || (typeof r === 'string' ? r.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'store'),
          logo: r.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
          websiteUrl: r.websiteUrl || website,
          cashbackText: r.cashbackText || 'Verified Deals',
          dealCount: r.dealCount || 6,
          isOfficialD2C: r.isOfficialD2C ?? false
        }))
      : [
          { name: `${name} Official`, slug: `${slug}-official`, logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', websiteUrl: website, cashbackText: 'Direct D2C Store', dealCount: 8, isOfficialD2C: true },
          { name: 'Myntra', slug: 'myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.myntra.com', cashbackText: 'Up to 8.5% Cashback', dealCount: 14 },
          { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.amazon.in', cashbackText: 'Prime Fast Delivery', dealCount: 10 },
          { name: 'Ajio', slug: 'ajio', logo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.ajio.com', cashbackText: 'Up to 7% Cashback', dealCount: 5 }
        ];

    const vouchers: BrandVoucher[] = [
      {
        id: `${slug}-v1`,
        title: `Dealstry Exclusive on ${name}: Flat ₹400 Off on Orders Above ₹1,999`,
        code: `${name.toUpperCase().slice(0, 5)}EXTRA`,
        discountBadge: 'FLAT ₹400 OFF',
        offerType: 'code',
        category: category,
        storeName: 'Myntra',
        storeSlug: 'myntra',
        storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 1420,
        expiryDate: '30 Nov 2026',
        minOrder: 1999,
        outboundUrl: website,
        yesVotes: 124,
        noVotes: 2,
        terms: [`Valid on authentic ${name} products`, 'Applicable on cart checkout']
      },
      {
        id: `${slug}-v2`,
        title: `Official Store Markdown: Up to 50% Off New Season Arrivals at ${name}`,
        discountBadge: 'UP TO 50% OFF',
        offerType: 'deal',
        category: category,
        storeName: `${name} Official`,
        storeSlug: `${slug}-official`,
        storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 2310,
        expiryDate: 'Ongoing Deal',
        outboundUrl: website,
        yesVotes: 185,
        noVotes: 4,
        terms: ['Prices already slashed on store catalog', 'No promo code required']
      }
    ];

    const bankOffers: BrandBankOffer[] = (customBrand.bankOffers && customBrand.bankOffers.length >0)
      ? customBrand.bankOffers
      : [
          {
            bank: 'HDFC Bank',
            cardType: 'Credit & Debit Cards',
            title: `10% Instant Discount on ${name} across Partner Stores`,
            discount: '10% INSTANT',
            minSpend: '₹2,500',
            code: 'HDFCSAVE',
            badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
            terms: `Valid on select HDFC Credit & Debit Cards on minimum order of ₹2,500.`
          }
        ];

    const similarBrands = (customBrand.similarBrands && customBrand.similarBrands.length >0)
      ? customBrand.similarBrands.map((bSlug: string) => {
          const match = BRANDS.find(b =>b.slug === bSlug);
          return match ? {
            name: match.name,
            slug: match.slug,
            logo: match.logo,
            category: match.category,
            discountHighlight: 'Active Offers'
          } : {
            name: bSlug.toUpperCase(),
            slug: bSlug,
            logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
            category: category,
            discountHighlight: 'Top Deals'
          };
        })
      : BRANDS.filter(b =>b.slug !== slug).slice(0, 4).map(b => ({
          name: b.name,
          slug: b.slug,
          logo: b.logo,
          category: b.category,
          discountHighlight: 'Popular Deals'
        }));

    return {
      brandSlug: slug,
      brandName: name,
      logo: customBrand.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
      banner: customBrand.banner || 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&auto=format&fit=crop&q=80',
      websiteUrl: website,
      foundedYear: customBrand.foundedYear || '2000',
      originCountry: customBrand.originCountry || 'India',
      tagline: customBrand.tagline || customBrand.desc || `Verified promo codes, sales & deals for ${name}`,
      description: customBrand.desc || `${name} offers top-quality ${category}. Compare live deals across multiple retailers on Dealstry.`,
      rating: 4.8,
      ratingVotes: 4890,
      verifiedTodayCount: 18,
      totalOffersCount: 24,
      bestDiscountText: 'Up to 60% OFF + Extra Vouchers',
      categoriesList: customBrand.categoryTags && customBrand.categoryTags.length >0
        ? ['All Categories', ...customBrand.categoryTags]
        : ['All Categories', 'Footwear', 'Apparel', 'Accessories', 'New Arrivals'],
      retailers,
      primaryCategory: category,
      vouchers,
      bankOffers,
      similarBrands,
      about: {
        headline: customBrand.about?.headline || `About ${name} — Offers, Coupons & Smart Buying Guide`,
        summary: customBrand.about?.summary || `${name} is one of the favorite brands for ${category}. With Dealstry, you get verified coupon codes, cashback tracking, and exclusive discounts tested every single day.`,
        sizingAndFitTips: customBrand.about?.sizingTips || [
          `Always check the ${name} official sizing chart before placing an order.`,
          'Check customer reviews on partner stores to see if this brand runs large or small.'
        ],
        howToSpotAuthentic: customBrand.about?.authenticTips || [
          `Only buy ${name} products from authorized stockists listed above.`,
          'Check the product packaging for genuine hologram or barcode verification tags.'
        ],
        saleEvents: [
          { name: 'Seasonal Mega Markdown', dates: 'June & December', highlight: 'Up to 50% Off across retailers' }
        ],
        warrantyAndReturns: customBrand.about?.warranty || `${name} offers standard manufacturer replacement and warranty against authentic product defects.`
      },
      faqs: customBrand.faqs && customBrand.faqs.length >0 ? customBrand.faqs : [
        {
          question: `How do I find verified coupon codes for ${name}?`,
          answer: `All coupons and deals for ${name} across partner stores are hand-verified daily by Dealstry editors.`
        },
        {
          question: `Which store has the lowest price on ${name}?`,
          answer: `Compare live prices and cashback rates in the "Where to Buy"section above to get the highest total savings.`
        }
      ],
      sectionVisibility: customBrand.sectionVisibility || {
        identity: true,
        categories: true,
        retailers: true,
        affiliate: true,
        bankOffers: true,
        similarBrands: true,
        about: true,
        faqs: true,
        customHtml: true,
        sidebarAds: true
      },
      customHtml: customBrand.customHtml || undefined,
      customHtmlPlacement: customBrand.customHtmlPlacement || 'sidebar',
      sidebarAd: customBrand.sidebarAd || undefined
    };
  }

  if (BRAND_LANDING_DATA[slug]) {
    return BRAND_LANDING_DATA[slug];
  }

  const baseBrand = BRANDS.find(b =>b.slug === slug) || BRANDS[1]; // fallback to Nike
  return {
    brandSlug: baseBrand.slug,
    brandName: baseBrand.name,
    logo: baseBrand.logo,
    banner: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&auto=format&fit=crop&q=80',
    websiteUrl: `https://www.${baseBrand.slug}.com`,
    tagline: `Official verified deals and coupons for ${baseBrand.name}`,
    description: `${baseBrand.name} is a leading brand in ${baseBrand.category}. Compare prices and deals across official D2C and partner marketplaces.`,
    rating: 4.8,
    ratingVotes: 8940,
    verifiedTodayCount: 19,
    totalOffersCount: 25,
    bestDiscountText: 'Up to 55% OFF Deals',
    categoriesList: ['All Categories', 'Top Deals', 'Apparel', 'Accessories', 'New Arrivals'],
    retailers: [
      { name: `${baseBrand.name} Official`, slug: `${baseBrand.slug}-official`, logo: baseBrand.logo, websiteUrl: `https://www.${baseBrand.slug}.com`, cashbackText: 'Official Store', dealCount: 8, isOfficialD2C: true },
      { name: 'Myntra', slug: 'myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.myntra.com', cashbackText: 'Up to 8.5% Cashback', dealCount: 12 },
      { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.amazon.in', cashbackText: 'Prime Delivery', dealCount: 6 }
    ],
    primaryCategory: baseBrand.category,
    vouchers: [
      {
        id: `${baseBrand.slug}-v1`,
        title: `Featured Offer: Up to 50% Off on ${baseBrand.name} Catalog`,
        discountBadge: 'UP TO 50% OFF',
        offerType: 'deal',
        category: baseBrand.category,
        storeName: 'Myntra',
        storeSlug: 'myntra',
        storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 1840,
        expiryDate: '30 Nov 2026',
        outboundUrl: 'https://www.myntra.com',
        yesVotes: 142,
        noVotes: 2,
        terms: [`Valid on genuine ${baseBrand.name} products`, 'Applicable on Myntra online store']
      }
    ],
    similarBrands: BRANDS.filter(b =>b.slug !== baseBrand.slug).slice(0, 4).map(b => ({
      name: b.name,
      slug: b.slug,
      logo: b.logo,
      category: b.category,
      discountHighlight: 'Top Deals'
    })),
    about: {
      headline: `About ${baseBrand.name} — Deals, Sizing & Price Comparison Guide`,
      summary: `${baseBrand.name} is one of the most popular brands featured on Dealstry. Find verified coupon codes, bank tie-ups, and cashback offers across all stores.`,
      sizingAndFitTips: [
        'Check retailer-specific customer reviews for sizing guidance before checking out.'
      ],
      howToSpotAuthentic: [
        'Always purchase through verified platform stockists.'
      ],
      saleEvents: [
        { name: 'Seasonal Clearance', dates: 'Mid-Season', highlight: 'Discounts up to 50%' }
      ],
      warrantyAndReturns: 'Standard manufacturer warranty applies on authentic items.'
    },
    faqs: [
      {
        question: `How do I find verified discounts on ${baseBrand.name}?`,
        answer: `Dealstry tracks real-time prices across ${baseBrand.name}'s official website and authorized partner retailers.`
      }
    ]
  };
}
