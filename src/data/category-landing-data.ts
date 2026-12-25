import { BRANDS, STORES } from './mock-data';

export interface CategorySubcategory {
  id: string;
  name: string;
  slug: string;
  dealCount: number;
}

export interface CategoryRetailer {
  name: string;
  slug: string;
  logo: string;
  dealCount: number;
  cashbackText?: string;
}

export interface CategoryBrand {
  name: string;
  slug: string;
  logo: string;
  dealCount: number;
}

export interface CategoryVoucher {
  id: string;
  title: string;
  code?: string;
  discountBadge: string;
  offerType: 'code' | 'deal' | 'bank';
  category: string;
  subcategory: string;
  storeName: string;
  storeSlug: string;
  storeLogo: string;
  brandName?: string;
  brandSlug?: string;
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

export interface CategoryBankOffer {
  bank: string;
  cardType: string;
  title: string;
  discount: string;
  minSpend: string;
  code?: string;
  badgeColor?: string;
  terms?: string;
}

export interface CategoryLandingDetails {
  categorySlug: string;
  categoryName: string;
  department: string;
  iconName: string;
  colorPreset: string; // 'orange' | 'purple' | 'blue' | 'emerald' | 'rose' | 'amber'
  banner?: string;
  tagline: string;
  metaDescription: string;
  rating: number;
  votesCount: number;
  verifiedCount: number;
  activeDealsCount: number;
  cashbackHeadline: string;
  cashbackSubtext: string;
  badgePromo?: string;
  featured: boolean;
  showInHeader: boolean;
  showInMegaMenu: boolean;
  priority: number;
  status: 'active' | 'draft' | 'inactive';
  subcategories: string[];
  partnerStores: CategoryRetailer[];
  partnerBrands: CategoryBrand[];
  bankOffers: CategoryBankOffer[];
  vouchers: CategoryVoucher[];
  buyingGuide?: {
    headline: string;
    summary: string;
    howToSteps: { step: number; title: string; desc: string }[];
    faqs: { question: string; answer: string }[];
  };
}

export const CATEGORY_LANDING_DATA: Record<string, CategoryLandingDetails> = {
  electronics: {
    categorySlug: 'electronics',
    categoryName: 'Electronics & Mobiles',
    department: 'Technology & Gadgets',
    iconName: 'Laptop',
    colorPreset: 'blue',
    banner: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&auto=format&fit=crop&q=80',
    tagline: 'Hand-tested coupons, promo codes & price drop alerts across smartphones, laptops & tech essentials.',
    metaDescription: 'Discover verified discount coupons, exclusive bank tie-up offers, and loot deals on smartphones, premium headphones, laptops, and smart home appliances.',
    rating: 4.9,
    votesCount: 8420,
    verifiedCount: 48,
    activeDealsCount: 184,
    cashbackHeadline: 'Up to 9.5% Real Cashback via Dealstry',
    cashbackSubtext: 'Transfers directly to your UPI/Bank Account with zero minimum payout threshold',
    badgePromo: 'UP TO 75% OFF',
    featured: true,
    showInHeader: true,
    showInMegaMenu: true,
    priority: 95,
    status: 'active',
    subcategories: [
      'Smartphones & 5G Devices',
      'Laptops & Computing',
      'Wireless Headphones & Audio',
      'Smartwatches & Fitness Trackers',
      'Cameras & Photography',
      'Power Banks & Fast Chargers',
      'Smart TV & Streaming'
    ],
    partnerStores: [
      { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523474255658-40e4f2388221?w=120&auto=format&fit=crop&q=80', dealCount: 78, cashbackText: 'Up to 5% Rewards' },
      { name: 'Croma', slug: 'croma', logo: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=120&auto=format&fit=crop&q=80', dealCount: 42, cashbackText: 'Flat ₹1,500 Instant Off' },
      { name: 'Flipkart', slug: 'flipkart', logo: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=120&auto=format&fit=crop&q=80', dealCount: 64, cashbackText: 'Flat ₹250 Off on SBI' }
    ],
    partnerBrands: [
      { name: 'Apple', slug: 'apple', logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=120&auto=format&fit=crop&q=80', dealCount: 22 },
      { name: 'Samsung', slug: 'samsung', logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=120&auto=format&fit=crop&q=80', dealCount: 31 },
      { name: 'Sony', slug: 'sony', logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&auto=format&fit=crop&q=80', dealCount: 18 },
      { name: 'boAt', slug: 'boat', logo: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=120&auto=format&fit=crop&q=80', dealCount: 24 }
    ],
    bankOffers: [
      {
        bank: 'HDFC Bank',
        cardType: 'Credit & Debit Cards',
        title: 'Flat 10% Instant Discount up to ₹3,000 on Electronics & Laptops',
        discount: '10% INSTANT',
        minSpend: '₹7,500',
        code: 'HDFCTECH',
        badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
        terms: 'Valid on EMI & Non-EMI checkouts across Croma, Amazon, and Flipkart. Maximum savings ₹3,000 once per credit card.'
      },
      {
        bank: 'ICICI Bank',
        cardType: 'Credit Cards',
        title: 'Extra ₹1,500 Instant Cashback on Cart Values above ₹15,000',
        discount: 'FLAT ₹1,500 OFF',
        minSpend: '₹15,000',
        code: 'ICICITECH',
        badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
        terms: 'Instant credit card discount applicable on smartphones, tablets, and gaming consoles.'
      }
    ],
    vouchers: [
      {
        id: 'cat-elec-deal-1',
        title: 'Sony WH-1000XM5 Noise Cancelling Headphones: Extra ₹2,000 Instant Discount with Code',
        code: 'SONYX2000',
        discountBadge: 'FLAT ₹2,000 OFF',
        offerType: 'code',
        category: 'Electronics',
        subcategory: 'Wireless Headphones & Audio',
        storeName: 'Amazon India',
        storeSlug: 'amazon',
        storeLogo: 'https://images.unsplash.com/photo-1523474255658-40e4f2388221?w=120&auto=format&fit=crop&q=80',
        brandName: 'Sony',
        brandSlug: 'sony',
        verifiedTime: 'Verified 30 mins ago',
        usedCount: 2840,
        expiryDate: '28 Nov 2026',
        minOrder: 19999,
        isExclusive: true,
        terms: [
          'Valid on genuine Sony India inventory with manufacturer warranty.',
          'Applicable on pre-paid UPI, Credit & Debit card transactions.',
          'Dealstry exclusive discount code tracked with assured cashback.'
        ],
        outboundUrl: 'https://www.amazon.in',
        yesVotes: 340,
        noVotes: 6
      },
      {
        id: 'cat-elec-deal-2',
        title: 'Apple MacBook Air M3 & iPad Pro Flash Sale: Up to ₹12,000 Trade-In Bonus + 5% Back',
        discountBadge: 'UP TO ₹12,000 OFF',
        offerType: 'deal',
        category: 'Electronics',
        subcategory: 'Laptops & Computing',
        storeName: 'Croma',
        storeSlug: 'croma',
        storeLogo: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=120&auto=format&fit=crop&q=80',
        brandName: 'Apple',
        brandSlug: 'apple',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 4120,
        expiryDate: '30 Nov 2026',
        terms: [
          'Prices automatically slashed on store catalog page.',
          'Includes official 1-year Apple India domestic warranty.',
          'No coupon code needed at checkout.'
        ],
        outboundUrl: 'https://www.croma.com',
        yesVotes: 412,
        noVotes: 9
      },
      {
        id: 'cat-elec-deal-3',
        title: 'boAt Airdopes & Rockerz Wireless Audio: Flat 65% Off + Extra 10% Coupon',
        code: 'BOATFLAT10',
        discountBadge: '65% + 10% OFF',
        offerType: 'code',
        category: 'Electronics',
        subcategory: 'Wireless Headphones & Audio',
        storeName: 'Flipkart',
        storeSlug: 'flipkart',
        storeLogo: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=120&auto=format&fit=crop&q=80',
        brandName: 'boAt',
        brandSlug: 'boat',
        verifiedTime: 'Verified Today',
        usedCount: 3180,
        expiryDate: '25 Nov 2026',
        minOrder: 999,
        terms: [
          'Applies to entire boAt lifestyle audio lineup.',
          'Enter coupon BOATFLAT10 at final payment step.'
        ],
        outboundUrl: 'https://www.flipkart.com',
        yesVotes: 189,
        noVotes: 4
      }
    ],
    buyingGuide: {
      headline: 'Electronics & Mobiles Savings Playbook — 2026 Edition',
      summary: 'Electronics is the single largest category for flash markdowns and bank discounts in India. By stacking Dealstry coupon vouchers with bank credit card instant off and real affiliate cashback, consumers typically save between 15% to 40% on gadget purchases.',
      howToSteps: [
        { step: 1, title: 'Check Bank Tie-Up Schedule', desc: 'Leading electronics stores offer rotating discounts with HDFC, ICICI, and SBI cards on different days of the week.' },
        { step: 2, title: 'Activate Dealstry Coupon & Cashback', desc: 'Click "Show Coupon Code" to copy the code and initiate authenticated tracking for cashback payout.' },
        { step: 3, title: 'Apply Voucher at Merchant Cart', desc: 'Paste the coupon code on the retailer checkout page to enjoy immediate cart price deductions.' }
      ],
      faqs: [
        {
          question: 'How often are Electronics coupon codes tested on Dealstry?',
          answer: 'Our team verifies electronics vouchers and pricing every 60 seconds with live automation and hand testing across Amazon, Flipkart, Croma, and brand official stores.'
        },
        {
          question: 'Can I combine store coupon codes with bank credit card discounts?',
          answer: 'Yes! Most electronics merchants allow combining promo codes with instant card discounts for maximum savings.'
        },
        {
          question: 'How does Dealstry cashback work for high-value gadget purchases?',
          answer: 'When you click out to an authorized merchant from Dealstry, your order is tracked via affiliate attribution. Once verified, real cashback is deposited into your wallet and can be withdrawn directly via UPI.'
        }
      ]
    }
  },

  fashion: {
    categorySlug: 'fashion',
    categoryName: 'Fashion & Apparel',
    department: 'Lifestyle & Wardrobe',
    iconName: 'Shirt',
    colorPreset: 'purple',
    banner: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&auto=format&fit=crop&q=80',
    tagline: 'Trendy styles, designer collections, shoes & luxury accessories with guaranteed working coupon codes.',
    metaDescription: 'Shop verified coupons and clearance deals across top apparel retailers like Myntra, Ajio, Tata CLiQ, and Nike Official.',
    rating: 4.8,
    votesCount: 9640,
    verifiedCount: 52,
    activeDealsCount: 240,
    cashbackHeadline: 'Up to 8.5% Real Cashback via Dealstry',
    cashbackSubtext: 'Valid on both full-price new arrivals and end-of-season clearance catalogs',
    badgePromo: 'UP TO 80% OFF',
    featured: true,
    showInHeader: true,
    showInMegaMenu: true,
    priority: 98,
    status: 'active',
    subcategories: [
      'Men\'s Casual & Formal Wear',
      'Women\'s Ethnic & Western Wear',
      'Footwear & Sportswear',
      'Handbags, Luggage & Wallets',
      'Watches & Wearable Accessories',
      'Sunglasses & Eyewear',
      'Winterwear & Jackets'
    ],
    partnerStores: [
      { name: 'Myntra', slug: 'myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80', dealCount: 146, cashbackText: 'Up to 8.5% Real Cashback' },
      { name: 'Ajio', slug: 'ajio', logo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=120&auto=format&fit=crop&q=80', dealCount: 111, cashbackText: 'Flat 50-90% Clearance' },
      { name: 'Tata CLiQ', slug: 'tata-cliq', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80', dealCount: 38, cashbackText: 'Extra ₹400 Off Code' }
    ],
    partnerBrands: [
      { name: 'Nike', slug: 'nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80', dealCount: 24 },
      { name: 'Puma', slug: 'puma', logo: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=120&auto=format&fit=crop&q=80', dealCount: 19 },
      { name: 'Adidas', slug: 'adidas', logo: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=120&auto=format&fit=crop&q=80', dealCount: 16 }
    ],
    bankOffers: [
      {
        bank: 'HDFC Bank',
        cardType: 'Credit & Debit Cards',
        title: 'Extra 10% Instant Discount on Fashion Orders Above ₹2,999',
        discount: '10% INSTANT',
        minSpend: '₹2,999',
        code: 'HDFCSTYLE',
        badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
        terms: 'Applicable across Myntra and Ajio. Maximum instant savings capped at ₹1,000 per user transaction.'
      }
    ],
    vouchers: [
      {
        id: 'cat-fash-deal-1',
        title: 'Dealstry Exclusive on Myntra Fashion: Flat ₹500 Off on Orders Above ₹1,999',
        code: 'DEALSTRY500',
        discountBadge: 'FLAT ₹500 OFF',
        offerType: 'code',
        category: 'Fashion',
        subcategory: 'Men\'s Casual & Formal Wear',
        storeName: 'Myntra',
        storeSlug: 'myntra',
        storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 1 hour ago',
        usedCount: 5240,
        expiryDate: '30 Nov 2026',
        minOrder: 1999,
        isExclusive: true,
        terms: [
          'Valid on orders across top trending fashion brands.',
          'Applicable once per user account.'
        ],
        outboundUrl: 'https://www.myntra.com',
        yesVotes: 489,
        noVotes: 7
      },
      {
        id: 'cat-fash-deal-2',
        title: 'Ajio Luxe Flash Deal: Flat ₹400 Off on Premium Wardrobe Picks Above ₹1,499',
        code: 'AJIODEAL400',
        discountBadge: 'FLAT ₹400 OFF',
        offerType: 'code',
        category: 'Fashion',
        subcategory: 'Women\'s Ethnic & Western Wear',
        storeName: 'Ajio',
        storeSlug: 'ajio',
        storeLogo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 3120,
        expiryDate: '28 Nov 2026',
        minOrder: 1499,
        terms: ['Valid on minimum purchase of ₹1,499 across select apparel.'],
        outboundUrl: 'https://www.ajio.com',
        yesVotes: 210,
        noVotes: 5
      }
    ]
  },

  beauty: {
    categorySlug: 'beauty',
    categoryName: 'Beauty & Personal Care',
    department: 'Health & Wellness',
    iconName: 'Sparkles',
    colorPreset: 'rose',
    banner: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600&auto=format&fit=crop&q=80',
    tagline: 'Verified cosmetic codes, skincare bargains & free luxury gifts on Nykaa, Purplle & Sephora.',
    metaDescription: 'Save big on genuine skincare, makeup, fragrances, and haircare with verified coupon codes and Dealstry cashback.',
    rating: 4.9,
    votesCount: 4210,
    verifiedCount: 36,
    activeDealsCount: 115,
    cashbackHeadline: 'Up to 7.0% Real Cashback via Dealstry',
    cashbackSubtext: 'Direct payout on authentic branded cosmetics and wellness products',
    badgePromo: 'FREE GIFTS + 40% OFF',
    featured: true,
    showInHeader: true,
    showInMegaMenu: true,
    priority: 88,
    status: 'active',
    subcategories: [
      'Skincare & Serums',
      'Luxury Makeup & Cosmetics',
      'Hair Care & Styling Tools',
      'Fragrances & Perfumes',
      'Men\'s Grooming & Beard Care',
      'Bath & Body Essentials'
    ],
    partnerStores: [
      { name: 'Nykaa', slug: 'nykaa', logo: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=120&auto=format&fit=crop&q=80', dealCount: 75, cashbackText: 'Free Gifts + Up to 40% Off' }
    ],
    partnerBrands: [
      { name: 'The Derma Co', slug: 'derma-co', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=120&auto=format&fit=crop&q=80', dealCount: 12 },
      { name: 'Mamaearth', slug: 'mamaearth', logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=120&auto=format&fit=crop&q=80', dealCount: 14 }
    ],
    bankOffers: [],
    vouchers: [
      {
        id: 'cat-beauty-deal-1',
        title: 'Nykaa Super Saver: Flat ₹200 Off on First Cosmetic Order + Free Mini Toner',
        code: 'NYKBEAUTY',
        discountBadge: 'FLAT ₹200 OFF',
        offerType: 'code',
        category: 'Beauty',
        subcategory: 'Luxury Makeup & Cosmetics',
        storeName: 'Nykaa',
        storeSlug: 'nykaa',
        storeLogo: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 2940,
        expiryDate: '29 Nov 2026',
        minOrder: 999,
        terms: ['Valid on minimum purchase of ₹999.'],
        outboundUrl: 'https://www.nykaa.com',
        yesVotes: 198,
        noVotes: 3
      }
    ]
  },

  food: {
    categorySlug: 'food',
    categoryName: 'Food & Dining',
    department: 'Food & Groceries',
    iconName: 'Utensils',
    colorPreset: 'orange',
    banner: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&auto=format&fit=crop&q=80',
    tagline: 'Instant food delivery discounts, dining voucher codes & grocery deals on Swiggy & Zomato.',
    metaDescription: 'Verified Swiggy, Zomato, and Domino\'s coupon codes for quick restaurant meals and daily groceries.',
    rating: 4.8,
    votesCount: 7120,
    verifiedCount: 44,
    activeDealsCount: 101,
    cashbackHeadline: 'Up to 10% Real Cashback via Dealstry',
    cashbackSubtext: 'Combine with restaurant promotional discounts for maximum meal savings',
    badgePromo: 'FLAT 60% OFF',
    featured: true,
    showInHeader: true,
    showInMegaMenu: true,
    priority: 90,
    status: 'active',
    subcategories: [
      'Restaurant Food Delivery',
      'Gourmet Dining & Buffet Vouchers',
      'Daily Groceries & Instant Marts',
      'Beverages & Coffee Blends',
      'Healthy Snacks & Organic Foods'
    ],
    partnerStores: [
      { name: 'Swiggy', slug: 'swiggy', logo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&auto=format&fit=crop&q=80', dealCount: 53, cashbackText: 'Flat 60% Off via Swiggy One' },
      { name: 'Zomato', slug: 'zomato', logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=120&auto=format&fit=crop&q=80', dealCount: 48, cashbackText: 'Gold Members Extra 40% Off' }
    ],
    partnerBrands: [],
    bankOffers: [],
    vouchers: [
      {
        id: 'cat-food-deal-1',
        title: 'Swiggy Gourmet Deal: Flat ₹120 Off on Orders Above ₹299',
        code: 'SWIGGY120',
        discountBadge: 'FLAT ₹120 OFF',
        offerType: 'code',
        category: 'Food',
        subcategory: 'Restaurant Food Delivery',
        storeName: 'Swiggy',
        storeSlug: 'swiggy',
        storeLogo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 45 mins ago',
        usedCount: 6180,
        expiryDate: '30 Nov 2026',
        minOrder: 299,
        terms: ['Valid on participating restaurant orders.'],
        outboundUrl: 'https://www.swiggy.com',
        yesVotes: 512,
        noVotes: 8
      }
    ]
  },

  home: {
    categorySlug: 'home',
    categoryName: 'Home & Living',
    department: 'Home & Kitchen',
    iconName: 'Home',
    colorPreset: 'emerald',
    banner: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1600&auto=format&fit=crop&q=80',
    tagline: 'Modern furniture, smart appliances, kitchenware & decor with deep discounts.',
    metaDescription: 'Find verified coupons and clearance deals for furniture, home decor, cookware, and mattresses.',
    rating: 4.7,
    votesCount: 3180,
    verifiedCount: 28,
    activeDealsCount: 160,
    cashbackHeadline: 'Up to 6.5% Real Cashback via Dealstry',
    cashbackSubtext: 'Verified savings on high-ticket furniture, mattresses & kitchenware',
    badgePromo: 'UP TO 70% OFF',
    featured: true,
    showInHeader: true,
    showInMegaMenu: true,
    priority: 85,
    status: 'active',
    subcategories: [
      'Living Room & Bedroom Furniture',
      'Kitchen Appliances & Cookware',
      'Home Decor & Lighting',
      'Orthopedic Mattresses & Pillows',
      'Storage & Organizing Solutions'
    ],
    partnerStores: [
      { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523474255658-40e4f2388221?w=120&auto=format&fit=crop&q=80', dealCount: 78, cashbackText: 'Up to 5% Rewards' }
    ],
    partnerBrands: [],
    bankOffers: [],
    vouchers: [
      {
        id: 'cat-home-deal-1',
        title: 'Premium Kitchen Cookware Set: Flat 50% Off + Extra ₹300 Coupon',
        code: 'HOMECHEF300',
        discountBadge: '50% + ₹300 OFF',
        offerType: 'code',
        category: 'Home',
        subcategory: 'Kitchen Appliances & Cookware',
        storeName: 'Amazon India',
        storeSlug: 'amazon',
        storeLogo: 'https://images.unsplash.com/photo-1523474255658-40e4f2388221?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 1420,
        expiryDate: '27 Nov 2026',
        minOrder: 1999,
        terms: ['Valid on minimum order of ₹1,999 on home & kitchen category.'],
        outboundUrl: 'https://www.amazon.in',
        yesVotes: 140,
        noVotes: 2
      }
    ]
  },

  travel: {
    categorySlug: 'travel',
    categoryName: 'Travel & Flights',
    department: 'Travel & Hospitality',
    iconName: 'Plane',
    colorPreset: 'amber',
    banner: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&auto=format&fit=crop&q=80',
    tagline: 'Discounted domestic flight tickets, luxury hotel stays & bus coupons with zero convenience fee.',
    metaDescription: 'Verified promo codes for MakeMyTrip, EaseMyTrip, Cleartrip, and IRCTC ticket bookings.',
    rating: 4.8,
    votesCount: 5120,
    verifiedCount: 30,
    activeDealsCount: 82,
    cashbackHeadline: 'Up to ₹1,200 Cashback via Dealstry',
    cashbackSubtext: 'Direct wallet credit on international and domestic flight reservations',
    badgePromo: 'ZERO CONVENIENCE FEE',
    featured: false,
    showInHeader: true,
    showInMegaMenu: true,
    priority: 80,
    status: 'active',
    subcategories: [
      'Domestic & International Flights',
      'Hotel Bookings & Resorts',
      'Bus & Train Reservations',
      'Holiday Packages & Sightseeing'
    ],
    partnerStores: [
      { name: 'MakeMyTrip', slug: 'makemytrip', logo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=120&auto=format&fit=crop&q=80', dealCount: 45, cashbackText: 'Up to ₹1,500 Off Flights' }
    ],
    partnerBrands: [],
    bankOffers: [],
    vouchers: [
      {
        id: 'cat-travel-deal-1',
        title: 'Domestic Flight Special: Flat 12% Instant Off on Round Trips with Code',
        code: 'FLYINDIA',
        discountBadge: 'FLAT 12% OFF',
        offerType: 'code',
        category: 'Travel',
        subcategory: 'Domestic & International Flights',
        storeName: 'MakeMyTrip',
        storeSlug: 'makemytrip',
        storeLogo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 2840,
        expiryDate: '30 Nov 2026',
        minOrder: 4000,
        terms: ['Valid on all major domestic airline carriers across India.'],
        outboundUrl: 'https://www.makemytrip.com',
        yesVotes: 320,
        noVotes: 4
      }
    ]
  }
};

export const DEFAULT_CATEGORIES_DIRECTORY: CategoryLandingDetails[] = Object.values(CATEGORY_LANDING_DATA);

export function getCategoryBySlug(slug: string): CategoryLandingDetails | undefined {
  if (!slug) return undefined;
  const key = slug.toLowerCase().trim();
  if (CATEGORY_LANDING_DATA[key]) return CATEGORY_LANDING_DATA[key];

  // Try finding by matching slug
  return Object.values(CATEGORY_LANDING_DATA).find(
    (c) => c.categorySlug === key || c.categorySlug === key.replace(/-+/g, '')
  );
}

export function getCategoryLandingData(
  slug: string,
  customCategory?: CategoryLandingDetails | null
): CategoryLandingDetails {
  if (customCategory && customCategory.categorySlug.toLowerCase() === slug.toLowerCase()) {
    return customCategory;
  }

  const existing = getCategoryBySlug(slug);
  if (existing) return existing;

  const formattedName = slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    categorySlug: slug,
    categoryName: formattedName,
    department: 'General Catalog',
    iconName: 'ShoppingBag',
    colorPreset: 'blue',
    tagline: `Hand-tested discount coupons, verified promo codes & price drop alerts for ${formattedName}.`,
    metaDescription: `Discover verified discount coupons, exclusive bank tie-up offers, and loot deals for ${formattedName}.`,
    rating: 4.8,
    votesCount: 3420,
    verifiedCount: 24,
    activeDealsCount: 42,
    cashbackHeadline: 'Up to 8.5% Real Cashback via Dealstry',
    cashbackSubtext: 'Transfers directly to your UPI/Bank Account with zero minimum payout threshold',
    badgePromo: 'UP TO 70% OFF',
    featured: true,
    showInHeader: true,
    showInMegaMenu: true,
    priority: 80,
    status: 'active',
    subcategories: ['All Products', 'Featured Deals', 'Clearance Specials'],
    partnerStores: [
      { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523474255658-40e4f2388221?w=120&auto=format&fit=crop&q=80', dealCount: 78, cashbackText: 'Up to 5% Rewards' },
      { name: 'Flipkart', slug: 'flipkart', logo: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=120&auto=format&fit=crop&q=80', dealCount: 64, cashbackText: 'Flat ₹250 Off on SBI' },
      { name: 'Croma', slug: 'croma', logo: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=120&auto=format&fit=crop&q=80', dealCount: 42, cashbackText: 'Flat ₹1,500 Instant Off' }
    ],
    partnerBrands: [],
    bankOffers: [
      {
        bank: 'HDFC Bank',
        cardType: 'Credit & Debit Cards',
        title: `Extra 10% Instant Discount on ${formattedName} Orders`,
        discount: '10% INSTANT',
        minSpend: '₹2,999',
        code: 'HDFCSPECIAL'
      }
    ],
    vouchers: [
      {
        id: `${slug}-deal-1`,
        title: `Dealstry Exclusive on ${formattedName}: Flat ₹500 Off on Orders Above ₹1,999`,
        code: 'DEALSTRY500',
        discountBadge: 'FLAT ₹500 OFF',
        offerType: 'code',
        category: formattedName,
        subcategory: 'Featured Deals',
        storeName: 'Amazon India',
        storeSlug: 'amazon',
        storeLogo: 'https://images.unsplash.com/photo-1523474255658-40e4f2388221?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified Today',
        usedCount: 2341,
        expiryDate: '30 Nov 2026',
        minOrder: 1999,
        isExclusive: true,
        terms: [
          'Valid on minimum cart spend across eligible merchant stores.',
          'Offer cannot be combined with existing buy-1-get-1 promos.',
          'Applicable once per registered Dealstry shopper account.'
        ],
        outboundUrl: 'https://www.amazon.in',
        yesVotes: 143,
        noVotes: 4
      },
      {
        id: `${slug}-deal-2`,
        title: `Mega Price Drop: Up to 60% Off on Top Trending ${formattedName} Items`,
        discountBadge: 'UP TO 60% OFF',
        offerType: 'deal',
        category: formattedName,
        subcategory: 'Clearance Specials',
        storeName: 'Flipkart',
        storeSlug: 'flipkart',
        storeLogo: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=120&auto=format&fit=crop&q=80',
        verifiedTime: 'Verified 2 hours ago',
        usedCount: 3890,
        expiryDate: 'Limited Period',
        terms: ['Prices already slashed on store catalog page.', 'No promo code required at checkout.'],
        outboundUrl: 'https://www.flipkart.com',
        yesVotes: 210,
        noVotes: 6
      }
    ],
    buyingGuide: {
      headline: `${formattedName} Shopping & Savings Guide`,
      summary: `Discover hand-tested coupons, promo codes, and cashback offers for ${formattedName}. Stacking Dealstry coupons with bank payment discounts provides maximum savings.`,
      howToSteps: [
        { step: 1, title: 'Choose Your Deal', desc: `Select from verified coupons and direct discounts for ${formattedName}.` },
        { step: 2, title: 'Copy Voucher Code', desc: 'Click "Show Coupon Code" to copy it and activate cashback tracking.' },
        { step: 3, title: 'Redeem at Merchant', desc: 'Apply the code on the retailer checkout page to enjoy immediate savings.' }
      ],
      faqs: [
        {
          question: `How are ${formattedName} coupons verified?`,
          answer: 'All promo codes are hand-tested and automated daily across our partner stores to guarantee high success rates.'
        }
      ]
    }
  };
}
