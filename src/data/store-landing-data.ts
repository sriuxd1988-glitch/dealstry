import { STORES } from './mock-data';

export interface StoreHighlight {
  title: string;
  discount: string;
  code?: string;
  minOrder?: string;
  expires: string;
}

export interface StoreBankOffer {
  bank: string;
  cardType: string;
  title: string;
  discount: string;
  minSpend: string;
  code?: string;
  badgeColor?: string;
  terms?: string;
  labels?: {
    bank?: string;
    cardType?: string;
    title?: string;
    discount?: string;
    minSpend?: string;
    code?: string;
    terms?: string;
  };
}

export interface StoreSidebarAd {
  enabled?: boolean;
  format: 'image' | 'html';
  imageUrl?: string;
  clickUrl?: string;
  title?: string;
  badge?: string;
  htmlCode?: string;
}

export interface StoreVoucher {
  id: string;
  title: string;
  code?: string;
  discountBadge: string;
  offerType: 'code' | 'deal' | 'bank';
  category: string;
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

export interface StoreSaleEvent {
  name: string;
  dates: string;
  highlight: string;
}

export interface StoreFAQ {
  question: string;
  answer: string;
}


export interface SpotlightStyling {
  themePreset?: 'amber' | 'emerald' | 'violet' | 'ruby' | 'blue' | 'midnight' | 'custom';
  borderColor?: string;
  bgGradientFrom?: string;
  bgGradientTo?: string;
  ribbonBg?: string;
  ribbonText?: string;
  ribbonTitle?: string;
  discountBadgeBg?: string;
  discountBadgeText?: string;
  btnBg?: string;
  btnText?: string;
}

export interface SpotlightDeal {
  id: string;
  name?: string;
  title: string;
  code?: string;
  discountBadge: string;
  offerType: 'code' | 'deal';
  category?: string;
  verifiedTime: string;
  usedCount: number;
  expiryDate: string;
  minOrder?: number;
  terms: string[];
  outboundUrl?: string;
  yesVotes?: number;
  noVotes?: number;
  target: 'all_stores' | 'selected_stores' | 'homepage' | 'sitewide' | 'category' | 'all_brands' | 'selected_brands' | 'all_categories' | 'selected_categories';
  targetStores?: string[];
  targetBrands?: string[];
  targetCategories?: string[];
  targetCategory?: string;
  priority?: number;
  status: 'active' | 'draft' | 'paused';
  createdAt?: string;
  styling?: SpotlightStyling;
}

export interface StoreLandingDetails {
  storeSlug: string;
  storeType?: 'official-brand' | 'multi-brand';
  rating: number;
  ratingVotes: number;
  verifiedTodayCount: number;
  totalOffersCount: number;
  bestDiscountText: string;
  cashbackHeadline: string;
  cashbackSubtext: string;
  tagline: string;
  highlightsTable: StoreHighlight[];
  bankOffers: StoreBankOffer[];
  similarStores: { name: string; slug: string; logo: string; discountHighlight: string; category: string }[];
  categoriesFilter: string[];
  categoriesList?: string[];
  exclusiveSpotlight: StoreVoucher;
  spotlights?: SpotlightDeal[];
  vouchers: StoreVoucher[];
  expiredVouchers: { id: string; title: string; code: string; discountBadge: string; expiredOn: string }[];
  about: {
    headline: string;
    summary: string;
    howToSteps: { step: number; title: string; desc: string }[];
    saleEvents: StoreSaleEvent[];
    shoppingTips: string[];
    shippingAndReturns: string;
  };
  faqs: StoreFAQ[];
  sectionVisibility?: {
    identity?: boolean;
    categories?: boolean;
    affiliate?: boolean;
    bankOffers?: boolean;
    similarStores?: boolean;
    about?: boolean;
    aboutStore?: boolean;
    faqs?: boolean;
    customHtml?: boolean;
    sidebarAds?: boolean;
    brands?: boolean;
  };
  brandsList?: string[];
  brandRelationshipTier?: string;
  flagshipBrand?: string;
  customHtml?: string;
  customHtmlPlacement?: 'sidebar' | 'above-deals' | 'below-deals' | 'hero';
  sidebarAd?: StoreSidebarAd;
}

export const STORE_LANDING_DATA: Record<string, StoreLandingDetails> = {
  myntra: {
    storeSlug: 'myntra',
    rating: 4.8,
    ratingVotes: 14290,
    verifiedTodayCount: 18,
    totalOffersCount: 24,
    bestDiscountText: '80% OFF + Flat ₹500 Coupon Code',
    cashbackHeadline: 'Up to 8.5% Real Cashback via Dealstry',
    cashbackSubtext: 'Automatically tracked in 24 hours & paid to UPI / Bank Account',
    tagline: 'India’s ultimate fashion & lifestyle hub featuring 7,000+ top Indian & international labels',
    categoriesFilter: ['All Categories', 'Men Fashion', 'Women Ethnic & Western', 'Footwear', 'Beauty & Personal Care', 'Watches & Accessories'],
    categoriesList: ['Accessories', 'Activewear', 'Backpacks', 'Bags', 'Clothing', 'Footwear', 'Beauty & Personal Care', 'Watches', 'Jewelry'],
    brandsList: ['All Brands', 'Nike', 'Adidas', 'Puma', "Levi's", 'H&M', 'Zara', 'Fossil', 'Tommy Hilfiger', 'Roadster', 'Jack & Jones', 'Biba', 'Allen Solly'],
    brandRelationshipTier: 'Multi-Brand Fashion & Lifestyle Hub',
    flagshipBrand: 'Nike, Roadster, HRX',
    sidebarAd: {
      enabled: true,
      format: 'image',
      imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=80',
      clickUrl: 'https://www.myntra.com',
      title: 'Myntra Mega Fashion Carnival — Up to 80% Off Top Labels',
      badge: 'SPONSORED PROMO'
    },
    customHtml: `<div style="background:linear-gradient(135deg, #fff4f0, #ffe4dc);border:1px solid #ff7d57;border-radius:12px;padding:14px;text-align:center;">
      <div style="font-size:11px;font-weight:900;color:#e64a19;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px;">Flash Savings Pass</div>
      <div style="font-size:13px;font-weight:800;color:#0f172a;line-height:1.4;">Use Code <code style="background:#fff;padding:2px 6px;border-radius:4px;color:#ff5f2e;font-weight:900;border:1px dashed #ff5f2e;">DEALSTRYVIP</code>for Extra ₹300 Off</div>
    </div>`,
    customHtmlPlacement: 'sidebar',
    highlightsTable: [
      { title: 'Myntra New User Flat Discount', discount: 'Flat ₹500 OFF', code: 'MYNTRA500', minOrder: '₹1,999', expires: '30 Nov 2026' },
      { title: 'Luxury & Premium Brands', discount: 'Extra 20% OFF', code: 'LUXURY20', minOrder: '₹2,499', expires: '28 Nov 2026' },
      { title: 'Footwear Mega Clearance', discount: 'Up to 70% OFF', code: 'SHOES70', minOrder: '₹1,499', expires: '15 Nov 2026' },
      { title: 'HDFC Bank Credit Cards', discount: 'Flat 10% Instant', code: 'HDFC10', minOrder: '₹3,500', expires: 'Ongoing' },
      { title: 'Free Delivery on All Orders', discount: '100% Free Shipping', code: 'FREESHIP', minOrder: 'No Minimum', expires: 'Limited Time' },
    ],
    bankOffers: [
      {
        bank: 'HDFC Bank',
        cardType: 'Credit & Debit Cards',
        title: '10% Instant Discount up to ₹1,000 on Fashion Orders',
        discount: '10% INSTANT OFF',
        minSpend: '₹3,500',
        code: 'HDFCFASHION',
        badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
        terms: 'Valid on select HDFC Bank Credit & Debit Cards. Maximum instant discount capped at ₹1,000 per card once during the offer period. Not applicable on Net Banking, Corporate cards, or virtual cards.'
      },
      {
        bank: 'ICICI Bank',
        cardType: 'Credit Cards & NetBanking',
        title: 'Flat ₹300 OFF on Cart Value above ₹2,499',
        discount: 'FLAT ₹300 OFF',
        minSpend: '₹2,499',
        code: 'ICICI300',
        badgeColor: 'bg-orange-50 text-orange-700 border-orange-200',
        terms: 'Applicable on ICICI Bank Credit Cards and NetBanking transactions on orders valued at ₹2,499 or higher. Valid once per user per billing cycle. Excludes gift cards and gold/silver coins.'
      },
      {
        bank: 'Axis Bank',
        cardType: 'Flipkart Axis / Neo Cards',
        title: 'Extra 5% Unlimited Cashback with No Upper Cap',
        discount: '5% UNLIMITED',
        minSpend: '₹1,500',
        badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
        terms: 'Unlimited 5% cashback credited directly to credit card statement within 45 days of order completion. Minimum transaction value ₹1,500. Cannot be clubbed with instant card EMIs.'
      },
      {
        bank: 'Paytm UPI',
        cardType: 'UPI & Postpaid',
        title: 'Assured ₹50 to ₹250 Cashback on Direct UPI Payments',
        discount: 'UP TO ₹250 BACK',
        minSpend: '₹999',
        badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200',
        terms: 'Assured cashback scratch card between ₹50 and ₹250 sent to Paytm app within 24 hours of successful UPI checkout. Minimum transaction ₹999. Valid once per registered Paytm user.'
      }
    ],
    similarStores: [
      { name: 'Ajio', slug: 'ajio', logo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=120&auto=format&fit=crop&q=80', discountHighlight: 'Flat 50-90% Off', category: 'Fashion & Luxe' },
      { name: 'Tata CLiQ', slug: 'tata-cliq', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80', discountHighlight: 'Extra ₹400 Off Code', category: 'Luxury Apparel' },
      { name: 'Nykaa', slug: 'nykaa', logo: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=120&auto=format&fit=crop&q=80', discountHighlight: 'Free Gifts + 40% Off', category: 'Beauty & Wellness' },
      { name: 'Amazon Fashion', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80', discountHighlight: 'Prime Extra 10% Back', category: 'All Categories' }
    ],
    exclusiveSpotlight: {
      id: 'myntra-spotlight-exclusive',
      title: 'Dealstry Exclusive: Flat ₹500 Off on Orders Above ₹1,999 on Trending Fashion',
      code: 'DEALSTRY500',
      discountBadge: 'FLAT ₹500 OFF',
      offerType: 'code',
      category: 'Men & Women',
      verifiedTime: 'Verified 1 hour ago',
      usedCount: 2341,
      expiryDate: '30 Nov 2026',
      minOrder: 1999,
      outboundUrl: 'https://www.myntra.com',
      isExclusive: true,
      terms: [
        'Applicable across 150,000+ styles on Myntra app & desktop website',
        'Valid on minimum cart value of ₹1,999 before taxes',
        'Cannot be clubbed with store credit or select seasonal super-deals',
        'Valid for both existing and newly registered Myntra accounts'
      ]
    },
    vouchers: [
      {
        id: 'mynt-coup-1',
        title: 'Flat ₹300 Off on Top Footwear Brands (Nike, Adidas, Puma, Skechers)',
        code: 'FOOTWEAR300',
        discountBadge: 'FLAT ₹300 OFF',
        offerType: 'code',
        category: 'Footwear',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 1490,
        expiryDate: '25 Nov 2026',
        minOrder: 1799,
        outboundUrl: 'https://www.myntra.com/footwear',
        terms: ['Valid on selected footwear catalog', 'Excludes Yeezy & Jordan limited drops', 'One use per account per month']
      },
      {
        id: 'mynt-coup-bp-1',
        title: 'Extra ₹300 Off on Laptop Backpacks & Travel Bags (Wildcraft, American Tourister)',
        code: 'BAGS300',
        discountBadge: 'FLAT ₹300 OFF',
        offerType: 'code',
        category: 'Backpacks',
        verifiedTime: 'Verified 1 hour ago',
        usedCount: 2180,
        expiryDate: '30 Nov 2026',
        minOrder: 1999,
        outboundUrl: 'https://www.myntra.com/backpacks',
        terms: ['Valid on select branded backpacks and rucksacks', 'Minimum cart value ₹1,999']
      },
      {
        id: 'mynt-deal-bags-2',
        title: 'Handbags, Totes & Sling Bags: Flat 50% to 70% Off on Lavie, Baggit, Caprese',
        discountBadge: 'UP TO 70% OFF',
        offerType: 'deal',
        category: 'Bags',
        verifiedTime: 'Verified Today',
        usedCount: 3410,
        expiryDate: 'Ongoing Deal',
        outboundUrl: 'https://www.myntra.com/bags',
        terms: ['Prices already slashed on catalog items', 'No coupon code required']
      },
      {
        id: 'mynt-coup-acc-3',
        title: 'Trendy Fashion Accessories & Belts: Extra 20% Off on Minimum Cart of ₹999',
        code: 'ACCESS20',
        discountBadge: 'EXTRA 20% OFF',
        offerType: 'code',
        category: 'Accessories',
        verifiedTime: 'Verified 3 hours ago',
        usedCount: 1760,
        expiryDate: '28 Nov 2026',
        minOrder: 999,
        outboundUrl: 'https://www.myntra.com/accessories',
        terms: ['Applicable on belts, wallets, caps and sunglasses', 'Cannot be clubbed with instant bank EMI']
      },
      {
        id: 'mynt-deal-act-4',
        title: 'Activewear & Gym Essentials: Buy 1 Get 1 Free on HRX, Cultsport, Under Armour',
        discountBadge: 'BUY 1 GET 1',
        offerType: 'deal',
        category: 'Activewear',
        verifiedTime: 'Verified Today',
        usedCount: 2890,
        expiryDate: '25 Nov 2026',
        outboundUrl: 'https://www.myntra.com/activewear',
        terms: ['Add 2 eligible activewear items to cart; lower priced item automatically free']
      },
      {
        id: 'mynt-deal-2',
        title: 'Myntra Mega Brand Fest: Up to 70% Off on Premium Winter Jackets & Hoodies',
        discountBadge: 'UP TO 70% OFF',
        offerType: 'deal',
        category: 'Men Fashion',
        verifiedTime: 'Verified Today',
        usedCount: 3120,
        expiryDate: 'Ongoing Deal',
        outboundUrl: 'https://www.myntra.com/winter-wear',
        terms: ['Instant markdown directly applied on product prices', 'No promo code required at checkout', 'Free shipping for Myntra Insider tier members']
      },
      {
        id: 'mynt-coup-3',
        title: 'Extra 15% Off on Women Ethnic Wear & Festive Kurta Sets (Biba, W, Libas)',
        code: 'ETHNIC15',
        discountBadge: 'EXTRA 15% OFF',
        offerType: 'code',
        category: 'Women Ethnic & Western',
        verifiedTime: 'Verified 4 hours ago',
        usedCount: 890,
        expiryDate: '20 Nov 2026',
        minOrder: 1499,
        outboundUrl: 'https://www.myntra.com/ethnic-wear',
        terms: ['Max discount capped at ₹600', 'Valid on prepaid & COD payment methods', 'Returns allowed within 14 days']
      },
      {
        id: 'mynt-deal-4',
        title: 'Beauty & Skincare Carnival: Buy 2 Get 1 Free on The Ordinary, Minimalist, Plum',
        discountBadge: 'BUY 2 GET 1 FREE',
        offerType: 'deal',
        category: 'Beauty & Personal Care',
        verifiedTime: 'Verified 30 mins ago',
        usedCount: 2010,
        expiryDate: '18 Nov 2026',
        outboundUrl: 'https://www.myntra.com/beauty',
        terms: ['Lowest priced item out of 3 will be marked free automatically in cart', 'Valid across authenticated brand direct stores']
      },
      {
        id: 'mynt-bank-5',
        title: 'HDFC Bank Credit Cards Instant Discount: 10% Off up to ₹1,000 on Minimum ₹3,500 Spend',
        code: 'HDFCFASHION',
        discountBadge: '10% INSTANT OFF',
        offerType: 'bank',
        category: 'All Categories',
        verifiedTime: 'Verified Today',
        usedCount: 1650,
        expiryDate: '30 Nov 2026',
        minOrder: 3500,
        outboundUrl: 'https://www.myntra.com',
        terms: ['Applicable on HDFC Retail Credit Cards only', 'Not valid on corporate or commercial cards', 'Offer valid once per card during campaign']
      },
      {
        id: 'mynt-coup-6',
        title: 'Flat 100% Free Shipping on All Orders with No Minimum Cart Value',
        code: 'FREESHIPDEL',
        discountBadge: 'FREE DELIVERY',
        offerType: 'code',
        category: 'All Categories',
        verifiedTime: 'Verified Today',
        usedCount: 4200,
        expiryDate: 'Limited Period',
        minOrder: 0,
        outboundUrl: 'https://www.myntra.com',
        terms: ['Valid across all pin codes served by Myntra Logistics & Shadowfax', 'Saves ₹99 convenience delivery fee']
      },
      {
        id: 'mynt-deal-7',
        title: 'Watches & Smart Wearables Clearance: Flat 40% to 65% Off on Fossil, Titan, Fastrack',
        discountBadge: '40% - 65% OFF',
        offerType: 'deal',
        category: 'Watches & Accessories',
        verifiedTime: 'Verified Today',
        usedCount: 975,
        expiryDate: '22 Nov 2026',
        outboundUrl: 'https://www.myntra.com/watches',
        terms: ['Brand warranty included on all genuine pieces', 'Price drops refreshed hourly']
      },
      {
        id: 'mynt-coup-8',
        title: 'New Customer Welcome Voucher: Flat ₹400 Off + Free Delivery on 1st Order',
        code: 'WELCOME400',
        discountBadge: 'FLAT ₹400 OFF',
        offerType: 'code',
        category: 'All Categories',
        verifiedTime: 'Verified Today',
        usedCount: 5120,
        expiryDate: '31 Dec 2026',
        minOrder: 1499,
        outboundUrl: 'https://www.myntra.com',
        terms: ['Must be the first order on the phone number / email address', 'Enter code in promo box before finalizing payment']
      }
    ],
    expiredVouchers: [
      { id: 'exp-1', title: 'Diwali Special: Extra 25% Off on Handcrafted Kurtas', code: 'DIWALI25', discountBadge: '25% OFF', expiredOn: 'Expired 2 days ago' },
      { id: 'exp-2', title: 'Midnight Fashion Flash Sale: Flat ₹400 Off on Denim & T-Shirts', code: 'MIDNIGHT400', discountBadge: '₹400 OFF', expiredOn: 'Expired 5 days ago' },
      { id: 'exp-3', title: 'SBI Card Weekend Rush: 10% Instant Discount on Minimum ₹2,999', code: 'SBIRUSH10', discountBadge: '10% OFF', expiredOn: 'Expired last week' }
    ],
    about: {
      headline: 'About Myntra — India’s Ultimate Online Fashion Destination',
      summary: 'Founded in 2007 and now a premier subsidiary of the Flipkart Group, Myntra is India’s foremost one-stop destination for curated fashion, footwear, lifestyle accessories, and beauty products. With over 7,000+ brands and 150,000+ catalog designs, Myntra makes runway fashion and everyday essentials accessible to millions across 19,000+ Indian pin codes with express doorstep delivery, seamless 14-day returns, and round-the-clock customer support.',
      howToSteps: [
        { step: 1, title: 'Find & Pick Your Coupon', desc: 'Browse the verified list of Myntra promo codes on Dealstry above and click "Show Coupon Code"on the offer you want.' },
        { step: 2, title: 'Copy Code & Head to Myntra', desc: 'Click "Copy Code". Dealstry will automatically copy the code to your clipboard and seamlessly launch Myntra with affiliate cashback tracking activated.' },
        { step: 3, title: 'Paste at Checkout & Save', desc: 'Add items to your Myntra cart, proceed to checkout, and paste your code in the "Apply Coupon"box on the payment summary screen to see your instant discount applied!' }
      ],
      saleEvents: [
        { name: 'End of Reason Sale (EORS)', dates: 'June & December', highlight: 'Up to 80% Off on 5,000+ Brands + Bank Discounts' },
        { name: 'Big Fashion Festival (BFF)', dates: 'October (Diwali Season)', highlight: 'Biggest festive season savings with ₹500 Welcome Codes' },
        { name: 'Right to Fashion Sale', dates: 'January & August', highlight: 'Republic Day & Independence Day national mega discounts' },
        { name: 'Payday Fashion Carnival', dates: '1st - 5th of Every Month', highlight: 'Salary weekend deals with flat 10% credit card discounts' }
      ],
      shoppingTips: [
        'Become a Myntra Insider: Earn SuperCoins on every purchase to unlock early access to EORS sales and free zero-minimum shipping.',
        'Combine Bank Offers with Coupons: You can stack coupon codes like DEALSTRY500 with bank instant discounts (HDFC/ICICI) for double savings.',
        'Shop During Happy Hours (Midnight to 2 AM): Myntra frequently runs secret midnight flash price cuts on designer sneakers and luxury watches.',
        'Check Dealstry Cashback: When shopping through Dealstry links, you earn up to 8.5% real cashback on top of coupon discounts, paid straight to your bank account.'
      ],
      shippingAndReturns: 'Myntra offers standard express delivery across major metro cities within 24 to 48 hours. Orders above ₹1,199 qualify for free shipping (or use our FREESHIPDEL code). Myntra features a hassle-free 14-day doorstep return and exchange policy with instant pickup and immediate refund initiation.'
    },
    faqs: [
      {
        question: 'How do I get flat ₹500 off on my first Myntra order?',
        answer: 'First-time shoppers on Myntra can use our verified code MYNTRA500 on a minimum cart value of ₹1,999. In addition, new users receive free delivery on their initial purchase.'
      },
      {
        question: 'Can I combine bank credit card discounts with Myntra coupon codes?',
        answer: 'Yes! Myntra allows you to apply a coupon code (such as DEALSTRY500) on your cart first, and then apply instant bank partner discounts (e.g. HDFC, ICICI, or Axis Bank) on the final payment page for combined double savings.'
      },
      {
        question: 'How does Dealstry cashback tracking work on Myntra?',
        answer: 'Click any "Shop at Myntra"or "Activate Deal"button on Dealstry before placing your order. Complete your shopping normally. Within 24 hours, your purchase will track in your Dealstry dashboard, earning you up to 8.5% real cashback redeemable via UPI or direct bank transfer.'
      },
      {
        question: 'How do I get free shipping on all Myntra orders?',
        answer: 'Orders valued at ₹1,199 or higher automatically receive free delivery. You can also use code FREESHIPDEL or become a Myntra Insider Silver/Gold tier member for zero-minimum free shipping privileges.'
      },
      {
        question: 'What should I do if a Myntra coupon code is not working?',
        answer: 'Check if your cart meets the minimum order threshold (e.g., ₹1,999), and ensure the products are not part of an excluded category or luxury clearance. If a code fails, select another hand-tested code from our list or activate a direct deal.'
      },
      {
        question: 'When is the next Myntra End of Reason Sale (EORS)?',
        answer: 'Myntra hosts its flagship End of Reason Sale (EORS) twice a year: typically in mid-June for summer styles, and in mid-December for winter collections. Dealstry lists all early VIP access passes and exclusive loot codes 48 hours before the sale starts.'
      }
    ]
  }
};

// Fallback generator for other stores (Amazon, Flipkart, Ajio, Croma, Nykaa, custom stores, etc.)
export function getStoreLandingData(slug: string, customStore?: any): StoreLandingDetails {
  if (customStore) {
    const name = customStore.name || slug;
    const website = customStore.websiteUrl || 'https://www.google.com';
    const cashback = customStore.cashbackText || 'Up to 5% Cashback via Dealstry';
    const bankOffers: StoreBankOffer[] = (customStore.bankOffers && customStore.bankOffers.length >0)
      ? customStore.bankOffers.map((bo: any) => ({
          bank: bo.bank || 'HDFC Bank',
          cardType: bo.cardType || 'Credit & Debit Cards',
          title: bo.title || `${bo.bank} Partner Instant Discount`,
          discount: bo.discount || '10% INSTANT OFF',
          minSpend: bo.minSpend || '₹2,500',
          code: bo.code || undefined,
          terms: bo.terms || undefined,
          labels: bo.labels || undefined,
          badgeColor: bo.bank?.includes('ICICI')
            ? 'bg-orange-50 text-orange-700 border-orange-200'
            : bo.bank?.includes('SBI')
            ? 'bg-sky-50 text-sky-700 border-sky-200'
            : bo.bank?.includes('Axis')
            ? 'bg-rose-50 text-rose-700 border-rose-200'
            : 'bg-blue-50 text-blue-700 border-blue-200'
        }))
      : [
          {
            bank: 'HDFC Bank',
            cardType: 'Credit & Debit Cards',
            title: `10% Instant Discount up to ₹1,250 on ${name}`,
            discount: '10% INSTANT OFF',
            minSpend: '₹3,000',
            code: 'HDFCSAVE',
            terms: 'Valid on select HDFC Credit & Debit Cards on minimum order of ₹3,000. Maximum instant discount ₹1,250.',
            badgeColor: 'bg-blue-50 text-blue-700 border-blue-200'
          },
          {
            bank: 'ICICI Bank',
            cardType: 'Credit Cards',
            title: 'Flat ₹250 Cashback on orders above ₹1,999',
            discount: 'FLAT ₹250 BACK',
            minSpend: '₹1,999',
            code: 'ICICISAVE',
            terms: 'Flat ₹250 cashback on ICICI credit cards for carts above ₹1,999. Valid once per user per billing cycle.',
            badgeColor: 'bg-orange-50 text-orange-700 border-orange-200'
          }
        ];

    const faqs: StoreFAQ[] = (customStore.faqs && customStore.faqs.length >0)
      ? customStore.faqs.map((f: any) => ({
          question: f.question || `How do I save at ${name}?`,
          answer: f.answer || `Use Dealstry verified coupon codes and activate cashback before shopping.`
        }))
      : [
          {
            question: `How do I find verified coupon codes for ${name}?`,
            answer: `All coupons and deals for ${name} on Dealstry are hand-verified by our deal team daily. Click "Show Coupon Code"to copy the code and apply it at checkout.`
          },
          {
            question: `How often are ${name} deals and coupons updated?`,
            answer: `Our team and community verify ${name} offers daily, removing expired codes and highlighting active bank discounts, price drops, and promo offers.`
          },
          {
            question: `What should I do if a ${name} promo code fails?`,
            answer: `Ensure your cart meets any required minimum spend and that the items are not part of an excluded manufacturer list. You can also pick another verified code from our feed.`
          }
        ];

    const categoryFilters = customStore.categoryTags && customStore.categoryTags.length >0
      ? ['All Categories', ...customStore.categoryTags]
      : ['All Categories', customStore.category || 'Top Deals', 'Exclusive Vouchers', 'Bank Offers', 'Free Shipping'];

    const similarStores = customStore.similarStores && customStore.similarStores.length >0
      ? customStore.similarStores.map((sSlug: string) => {
          const match = STORES.find(st =>st.slug === sSlug);
          return match ? {
            name: match.name,
            slug: match.slug,
            logo: match.logo,
            discountHighlight: match.cashbackText || 'Top Deals',
            category: match.category
          } : {
            name: sSlug.toUpperCase(),
            slug: sSlug,
            logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
            discountHighlight: 'Active Offers',
            category: customStore.category || 'Shopping'
          };
        })
      : STORES.filter(s =>s.slug !== slug).slice(0, 4).map(s => ({
          name: s.name,
          slug: s.slug,
          logo: s.logo,
          discountHighlight: s.cashbackText || 'Top Deals',
          category: s.category
        }));

    return {
      storeSlug: slug,
      rating: 4.8,
      ratingVotes: 4890,
      verifiedTodayCount: 16,
      totalOffersCount: 22,
      bestDiscountText: `Up to 75% OFF + ${cashback}`,
      cashbackHeadline: cashback.includes('via') ? cashback : `${cashback} via Dealstry`,
      cashbackSubtext: customStore.trackingTime || 'Automatically tracked in 24 hours & credited to your Dealstry wallet',
      tagline: customStore.tagline || customStore.desc || `Verified promo codes, sales, and deals for ${name}`,
      categoriesFilter: categoryFilters,
      highlightsTable: [
        { title: `${name} Top Voucher`, discount: 'Flat 20% OFF', code: 'WELCOME20', minOrder: '₹1,499', expires: '30 Nov 2026' },
        { title: 'Festive Flash Deal', discount: 'Up to 60% OFF', code: 'FESTIVE60', minOrder: '₹999', expires: '28 Nov 2026' },
        { title: 'Bank Instant Discount', discount: '10% Instant Off', code: 'BANK10', minOrder: '₹2,500', expires: 'Ongoing' },
        { title: 'Free Express Shipping', discount: '100% Free Shipping', code: 'FREESHIP', minOrder: 'No Minimum', expires: 'Limited Time' }
      ],
      bankOffers,
      similarStores,
      exclusiveSpotlight: {
        id: `${slug}-exclusive-spotlight`,
        title: `Dealstry Exclusive: Extra 15% Off on All Orders at ${name}`,
        code: 'DEALSTRYEXTRA',
        discountBadge: 'EXTRA 15% OFF',
        offerType: 'code',
        category: 'All Categories',
        verifiedTime: 'Verified 1 hour ago',
        usedCount: 1840,
        expiryDate: '30 Nov 2026',
        minOrder: 999,
        outboundUrl: website,
        isExclusive: true,
        yesVotes: 184,
        noVotes: 6,
        terms: [
          `Valid across all eligible catalog items on ${name}`,
          'Enter promo code at checkout step before payment',
          'Cannot be clubbed with certain manufacturer instant cashbacks'
        ]
      },
      vouchers: [
        {
          id: `${slug}-v1`,
          title: `Super Saver: Flat ₹300 Off on Minimum Purchase of ₹1,499`,
          code: 'SUPERSAVE300',
          discountBadge: 'FLAT ₹300 OFF',
          offerType: 'code',
          category: customStore.category || 'Top Deals',
          verifiedTime: 'Verified Today',
          usedCount: 1220,
          expiryDate: '28 Nov 2026',
          minOrder: 1499,
          outboundUrl: website,
          yesVotes: 112,
          noVotes: 2,
          terms: ['Valid for all registered users', 'Applicable once per customer']
        },
        {
          id: `${slug}-v2`,
          title: `Mega Price Drop: Up to 55% Off Across Top Trending Categories`,
          discountBadge: 'UP TO 55% OFF',
          offerType: 'deal',
          category: customStore.category || 'Top Deals',
          verifiedTime: 'Verified 2 hours ago',
          usedCount: 2900,
          expiryDate: 'Ongoing Deal',
          outboundUrl: website,
          yesVotes: 168,
          noVotes: 4,
          terms: ['Prices already slashed on store catalog', 'No promo code needed']
        },
        {
          id: `${slug}-v3`,
          title: `Partner Bank Special: Extra 10% Instant Discount`,
          code: bankOffers[0]?.code || 'BANK10',
          discountBadge: '10% INSTANT',
          offerType: 'bank',
          category: 'Bank Offers',
          verifiedTime: 'Verified Today',
          usedCount: 950,
          expiryDate: '30 Nov 2026',
          minOrder: 2500,
          outboundUrl: website,
          yesVotes: 89,
          noVotes: 1,
          terms: ['Applicable on eligible partner cards on checkout']
        },
        {
          id: `${slug}-v4`,
          title: `No-Cost EMI & Exchange Bonus on Select ${name} Purchases`,
          discountBadge: 'BANK & EMI DEAL',
          offerType: 'deal',
          category: customStore.category || 'Top Deals',
          verifiedTime: 'Verified Today',
          usedCount: 1450,
          expiryDate: 'Ongoing Deal',
          minOrder: 0,
          outboundUrl: website,
          yesVotes: 134,
          noVotes: 3,
          terms: ['Available on eligible bank cards and exchange offers at checkout']
        }
      ],
      expiredVouchers: [
        { id: `${slug}-exp-1`, title: 'Seasonal Mega Sale: Extra 20% Off', code: 'SEASON20', discountBadge: '20% OFF', expiredOn: 'Expired recently' },
        { id: `${slug}-exp-2`, title: 'Weekend Flash Voucher: Flat ₹250 Off', code: 'WEEKEND250', discountBadge: '₹250 OFF', expiredOn: 'Expired last week' }
      ],
      about: {
        headline: customStore.about?.headline || `About ${name} — Offers, Coupons & Savings Guide`,
        summary: customStore.about?.summary || `${name} offers regular seasonal discounts, bank card tie-ups, and verified promo deals. On Dealstry, you can compare active offers and verify working codes before checking out.`,
        howToSteps: [
          { step: 1, title: 'Select Your Offer', desc: `Choose the best verified coupon or deal for ${name} from the curated list above.` },
          { step: 2, title: 'Copy or Activate', desc: 'Click "Show Coupon Code"to copy a code or "Activate Deal"to jump straight to the live offer page.' },
          { step: 3, title: 'Save at Checkout', desc: `Apply the code or eligible bank card on the ${name} checkout page and confirm your savings!` }
        ],
        saleEvents: [
          { name: 'Annual Mega Festival Sale', dates: 'October - November', highlight: 'Major seasonal discounts with bank card instant savings' },
          { name: 'Mid-Season Clearance Bash', dates: 'June & July', highlight: 'Limited-time price drops across popular categories' }
        ],
        shoppingTips: customStore.about?.shoppingTips?.length ? customStore.about.shoppingTips : [
          `Always check Dealstry before placing an order on ${name} to grab hand-tested coupon codes.`,
          'Look for bank card tie-ups and No-Cost EMI offers to stack with store price drops.',
          `Compare official ${name} deals with partner marketplace listings for the lowest final price.`
        ],
        shippingAndReturns: customStore.about?.shippingAndReturns || ''
      },
      faqs,
      categoriesList: customStore.categoryTags && customStore.categoryTags.length >0
        ? customStore.categoryTags
        : Array.from(new Set([customStore.category || 'Top Deals', 'Bank Offers', 'Price Drops'])),
      storeType: customStore.storeType || (customStore.brandRelationshipTier === 'flagship' || slug.includes('official') ? 'official-brand' : 'multi-brand'),
      sectionVisibility: customStore.sectionVisibility || {
        identity: true,
        categories: true,
        affiliate: true,
        bankOffers: true,
        similarStores: true,
        about: true,
        faqs: true,
        customHtml: true,
        sidebarAds: true
      },
      customHtml: customStore.customHtml || undefined,
      customHtmlPlacement: customStore.customHtmlPlacement || 'sidebar',
      sidebarAd: customStore.sidebarAd || undefined
    };
  }

  if (STORE_LANDING_DATA[slug]) {
    return STORE_LANDING_DATA[slug];
  }

  const matchedStore = STORES.find(s =>s.slug === slug);
  const formattedName = slug
    .split('-')
    .map(w =>w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  const baseStore = matchedStore || {
    ...STORES[0],
    slug,
    name: formattedName,
    websiteUrl: `https://www.google.com/search?q=${encodeURIComponent(formattedName + 'official store India')}`,
    cashbackText: 'Verified Deals & Bank Offers',
    category: 'Top Deals',
    description: `Verified promo codes, bank discounts, and active deals for ${formattedName}`
  };

  return {
    storeSlug: baseStore.slug,
    rating: 4.7,
    ratingVotes: 8940,
    verifiedTodayCount: 14,
    totalOffersCount: baseStore.dealCount || 20,
    bestDiscountText: `Up to 70% OFF + ${baseStore.cashbackText || 'Exclusive Promo Codes'}`,
    cashbackHeadline: `${baseStore.cashbackText || 'Up to 5% Cashback via Dealstry'}`,
    cashbackSubtext: 'Automatically tracked in 24 hours & credited to your Dealstry wallet',
    tagline: baseStore.description || `Verified promo codes, sales, and deals for ${baseStore.name}`,
    categoriesFilter: ['All Categories', 'Top Deals', 'Exclusive Vouchers', 'Bank Offers', 'Free Shipping'],
    highlightsTable: [
      { title: `${baseStore.name} Top Voucher`, discount: 'Flat 20% OFF', code: 'SAVE20', minOrder: '₹1,499', expires: '30 Nov 2026' },
      { title: 'Festive Clearance Offer', discount: 'Up to 60% OFF', code: 'FESTIVE60', minOrder: '₹999', expires: '25 Nov 2026' },
      { title: 'Bank Instant Discount', discount: '10% Instant Off', code: 'BANK10', minOrder: '₹2,500', expires: 'Ongoing' },
      { title: 'Free Express Shipping', discount: '100% Free Shipping', code: 'FREEDEL', minOrder: 'No Minimum', expires: 'Limited Time' },
    ],
    bankOffers: [
      {
        bank: 'HDFC Bank',
        cardType: 'Credit & Debit Cards',
        title: `10% Instant Discount up to ₹1,250 on ${baseStore.name}`,
        discount: '10% INSTANT OFF',
        minSpend: '₹3,000',
        code: 'HDFCSAVE',
        terms: `Applicable on select HDFC Credit & Debit Cards on ${baseStore.name}. Minimum order value ₹3,000. Maximum discount capped at ₹1,250.`,
        badgeColor: 'bg-blue-50 text-blue-700 border-blue-200'
      },
      {
        bank: 'ICICI Bank',
        cardType: 'Credit Cards',
        title: 'Flat ₹250 Cashback on orders above ₹1,999',
        discount: 'FLAT ₹250 BACK',
        minSpend: '₹1,999',
        code: 'ICICISAVE',
        terms: 'Flat ₹250 cashback credited within 48 hours on eligible ICICI cards for orders above ₹1,999.',
        badgeColor: 'bg-orange-50 text-orange-700 border-orange-200'
      }
    ],
    similarStores: STORES.filter(s =>s.slug !== baseStore.slug).slice(0, 4).map(s => ({
      name: s.name,
      slug: s.slug,
      logo: s.logo,
      discountHighlight: s.cashbackText || 'Top Deals',
      category: s.category
    })),
    exclusiveSpotlight: {
      id: `${baseStore.slug}-exclusive-spotlight`,
      title: `Dealstry Exclusive: Extra 15% Off on All Orders at ${baseStore.name}`,
      code: 'DEALSTRYEXTRA',
      discountBadge: 'EXTRA 15% OFF',
      offerType: 'code',
      category: 'All Categories',
      verifiedTime: 'Verified 1 hour ago',
      usedCount: 1840,
      expiryDate: '30 Nov 2026',
      minOrder: 999,
      outboundUrl: baseStore.websiteUrl,
      isExclusive: true,
      terms: [
        `Valid across all eligible catalog items on ${baseStore.name}`,
        'Enter promo code at checkout step before payment',
        'Cannot be clubbed with certain manufacturer instant cashbacks'
      ]
    },
    vouchers: [
      {
        id: `${baseStore.slug}-v1`,
        title: `Super Saver: Flat ₹300 Off on Minimum Purchase of ₹1,499`,
        code: 'SUPERSAVE300',
        discountBadge: 'FLAT ₹300 OFF',
        offerType: 'code',
        category: 'Top Deals',
        verifiedTime: 'Verified Today',
        usedCount: 1220,
        expiryDate: '28 Nov 2026',
        minOrder: 1499,
        outboundUrl: baseStore.websiteUrl,
        terms: ['Valid for all registered users', 'Applicable once per customer']
      },
      {
        id: `${baseStore.slug}-v2`,
        title: `Mega Price Drop: Up to 55% Off Across Top Trending Categories`,
        discountBadge: 'UP TO 55% OFF',
        offerType: 'deal',
        category: 'Top Deals',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 2900,
        expiryDate: 'Ongoing Deal',
        outboundUrl: baseStore.websiteUrl,
        terms: ['Prices already slashed on store catalog', 'No promo code needed']
      },
      {
        id: `${baseStore.slug}-v3`,
        title: `HDFC Bank Credit Card Special: Extra 10% Instant Discount`,
        code: 'HDFCSAVE',
        discountBadge: '10% INSTANT',
        offerType: 'bank',
        category: 'Bank Offers',
        verifiedTime: 'Verified Today',
        usedCount: 950,
        expiryDate: '30 Nov 2026',
        minOrder: 3000,
        outboundUrl: baseStore.websiteUrl,
        terms: ['Applicable on eligible HDFC Cards on checkout']
      },
      {
        id: `${baseStore.slug}-v4`,
        title: `100% Free Shipping Voucher on All Cart Values`,
        code: 'FREESHIP',
        discountBadge: 'FREE DELIVERY',
        offerType: 'code',
        category: 'Free Shipping',
        verifiedTime: 'Verified Today',
        usedCount: 3100,
        expiryDate: 'Limited Period',
        minOrder: 0,
        outboundUrl: baseStore.websiteUrl,
        terms: ['Valid on all standard ground delivery locations']
      }
    ],
    expiredVouchers: [
      { id: `${baseStore.slug}-exp-1`, title: 'Diwali Mega Dhamaka: Extra 20% Off', code: 'DIWALI20', discountBadge: '20% OFF', expiredOn: 'Expired 3 days ago' },
      { id: `${baseStore.slug}-exp-2`, title: 'Weekend Flash Voucher: Flat ₹250 Off', code: 'WEEKEND250', discountBadge: '₹250 OFF', expiredOn: 'Expired last week' }
    ],
    about: {
      headline: `About ${baseStore.name} — Offers, Coupons & Savings Guide`,
      summary: `${baseStore.name} is one of India's most popular shopping destinations for ${baseStore.category}. With Dealstry, you get verified coupon codes, cashback tracking, and exclusive discounts tested every single day by our dedicated deal hunting team.`,
      howToSteps: [
        { step: 1, title: 'Select Your Coupon', desc: `Choose the best verified coupon or deal for ${baseStore.name} from the curated list above.` },
        { step: 2, title: 'Copy the Code', desc: 'Click "Show Coupon Code"to copy it to your clipboard. Dealstry activates your cashback tracking automatically.' },
        { step: 3, title: 'Save at Checkout', desc: `Paste the code on the ${baseStore.name} payment checkout page and watch your total decrease instantly!` }
      ],
      saleEvents: [
        { name: 'Annual Mega Festival Sale', dates: 'October - November', highlight: 'Up to 70% Off with massive card cashbacks' },
        { name: 'Mid-Season Clearance Bash', dates: 'June & July', highlight: 'Buy 1 Get 1 and flat 50% discount offers' }
      ],
      shoppingTips: [
        `Always check Dealstry before placing an order on ${baseStore.name} to grab hand-tested coupon codes.`,
        'Look for bank card tie-ups (HDFC/ICICI) to stack with our promo codes for combined savings.',
        `Join ${baseStore.name}'s loyalty or subscription program for free express delivery perks.`
      ],
      shippingAndReturns: `${baseStore.name} provides fast, reliable delivery across all major Indian cities and standard customer-friendly return/replacement guarantees.`
    },
    faqs: [
      {
        question: `How do I find verified coupon codes for ${baseStore.name}?`,
        answer: `All coupons and deals for ${baseStore.name} on Dealstry are hand-verified by our deal team daily. Click "Show Coupon Code"to copy the code and apply it at checkout.`
      },
      {
        question: `Can I earn cashback on ${baseStore.name} via Dealstry?`,
        answer: `Yes! When you click through Dealstry to shop at ${baseStore.name}, your visit is attributed to your account and cashback is automatically tracked into your Dealstry wallet.`
      },
      {
        question: `What should I do if a ${baseStore.name} promo code fails?`,
        answer: `Ensure your cart meets any required minimum spend and that the items are not part of an excluded manufacturer list. You can also pick another verified code from our feed.`
      }
    ]
  };
}


export const DEFAULT_SPOTLIGHTS: SpotlightDeal[] = [
  {
    id: 'spotlight-homepage-hero',
    name: 'Homepage Hero Featured Spotlight',
    title: 'Dealstry Homepage Spotlight: Flat ₹750 Off + Extra 20% Instant Cashback across Top Fashion & Tech Brands',
    code: 'HERO750',
    discountBadge: 'FLAT ₹750 OFF',
    offerType: 'code',
    category: 'Top Brands',
    verifiedTime: 'Verified 30 mins ago',
    usedCount: 5410,
    yesVotes: 480,
    noVotes: 6,
    minOrder: 2499,
    expiryDate: '31 Dec 2026',
    outboundUrl: 'https://www.myntra.com',
    target: 'homepage',
    targetStores: [],
    priority: 99,
    status: 'active',
    styling: {
      themePreset: 'ruby',
      borderColor: '#ef4444',
      bgGradientFrom: 'rgba(239, 68, 68, 0.10)',
      bgGradientTo: '#ffffff',
      ribbonBg: 'linear-gradient(to left, #ef4444, #dc2626)',
      ribbonText: '#ffffff',
      ribbonTitle: 'DEALSTRY HOMEPAGE HERO • EXCLUSIVE STAFF PICK',
      discountBadgeBg: '#ef4444',
      discountBadgeText: '#ffffff',
      btnBg: '#991b1b',
      btnText: '#ffffff'
    },
    terms: [
      'Valid on participating partner stores across Dealstry including Myntra, Ajio & Amazon.',
      'Applicable on orders above ₹2,499 with hand-verified instant coupon code application.',
      'Extra cashback tracks automatically into your Dealstry wallet within 24 hours of purchase.'
    ]
  },
  {
    id: 'spotlight-myntra-exclusive',
    name: 'Myntra Trending Fashion Exclusive',
    title: 'Dealstry Exclusive: Flat ₹500 Off on Orders Above ₹1,999 on Trending Fashion',
    code: 'DEALSTRY500',
    discountBadge: 'FLAT ₹500 OFF',
    offerType: 'code',
    category: 'Fashion & Apparel',
    verifiedTime: 'Verified 1 hour ago',
    usedCount: 2341,
    yesVotes: 143,
    noVotes: 4,
    minOrder: 1999,
    expiryDate: '30 Nov 2026',
    outboundUrl: 'https://www.myntra.com',
    target: 'selected_stores',
    targetStores: ['myntra'],
    priority: 95,
    status: 'active',
    styling: {
      themePreset: 'amber',
      borderColor: '#f59e0b',
      bgGradientFrom: 'rgba(245, 158, 11, 0.10)',
      bgGradientTo: '#ffffff',
      ribbonBg: 'linear-gradient(to left, #f59e0b, #d97706)',
      ribbonText: '#ffffff',
      ribbonTitle: 'DEALSTRY EXCLUSIVE • STAFF PICK',
      discountBadgeBg: '#f59e0b',
      discountBadgeText: '#000000',
      btnBg: '#090d16',
      btnText: '#ffffff'
    },
    terms: [
      'Valid on minimum cart value of ₹1,999 across top apparel & footwear brands.',
      'Offer cannot be combined with existing buy-1-get-1 clearance sales.',
      'Applicable once per registered Dealstry shopper account.'
    ]
  },
  {
    id: 'spotlight-sitewide-mega',
    name: 'Sitewide Partner Mega Sale',
    title: 'Dealstry Pinned Exclusive: Extra 15% Instant Cashback on All Verified Stores',
    code: 'DEALSTRYPLUS',
    discountBadge: 'EXTRA 15% BACK',
    offerType: 'code',
    category: 'All Categories',
    verifiedTime: 'Verified today',
    usedCount: 4890,
    yesVotes: 320,
    noVotes: 8,
    minOrder: 1499,
    expiryDate: '31 Dec 2026',
    outboundUrl: 'https://www.dealstry.com',
    target: 'all_stores',
    targetStores: [],
    priority: 80,
    status: 'active',
    styling: {
      themePreset: 'emerald',
      borderColor: '#10b981',
      bgGradientFrom: 'rgba(16, 185, 129, 0.10)',
      bgGradientTo: '#ffffff',
      ribbonBg: 'linear-gradient(to left, #10b981, #059669)',
      ribbonText: '#ffffff',
      ribbonTitle: 'SITEWIDE VERIFIED • TOP PARTNER',
      discountBadgeBg: '#10b981',
      discountBadgeText: '#ffffff',
      btnBg: '#065f46',
      btnText: '#ffffff'
    },
    terms: [
      'Applicable on all eligible merchant stores listed on Dealstry.',
      'Cashback automatically tracks into your Dealstry wallet within 24 hours of dispatch.',
      'Stackable with existing bank credit card discounts.'
    ]
  },
  {
    id: 'spotlight-ajio-exclusive',
    name: 'Ajio Bold Fashion Flash',
    title: 'Ajio Luxe Flash Deal: Flat ₹400 Off on Premium Wardrobe Picks Above ₹1,499',
    code: 'AJIODEAL400',
    discountBadge: 'FLAT ₹400 OFF',
    offerType: 'code',
    category: 'Fashion & Apparel',
    verifiedTime: 'Verified 2 hours ago',
    usedCount: 1720,
    yesVotes: 98,
    noVotes: 2,
    minOrder: 1499,
    expiryDate: '25 Nov 2026',
    outboundUrl: 'https://www.ajio.com',
    target: 'selected_stores',
    targetStores: ['ajio'],
    priority: 90,
    status: 'active',
    styling: {
      themePreset: 'violet',
      borderColor: '#8b5cf6',
      bgGradientFrom: 'rgba(139, 92, 246, 0.10)',
      bgGradientTo: '#ffffff',
      ribbonBg: 'linear-gradient(to left, #8b5cf6, #6d28d9)',
      ribbonText: '#ffffff',
      ribbonTitle: 'HOT FLASH DEAL • LUXE FASHION',
      discountBadgeBg: '#8b5cf6',
      discountBadgeText: '#ffffff',
      btnBg: '#4c1d95',
      btnText: '#ffffff'
    },
    terms: [
      'Valid exclusively on Ajio website and mobile application.',
      'Applicable on footwear, clothing, and lifestyle accessories.',
      'Cannot be combined with ongoing end-of-season clearance promos.'
    ]
  }
];
