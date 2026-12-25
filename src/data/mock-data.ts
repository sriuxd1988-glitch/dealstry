import { Store, Brand, Category, Deal, Coupon, DealStory, LiveRadarEvent } from '../types';

export const STORES: Store[] = [
  {
    id: 'store-myntra',
    name: 'Myntra',
    slug: 'myntra',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Up to 8.5% Cashback',
    dealCount: 142,
    featured: true,
    category: 'Fashion',
    websiteUrl: 'https://www.myntra.com',
    description: 'India\'s leading fashion and lifestyle online destination with trendiest apparel and footwear.'
  },
  {
    id: 'store-amazon',
    name: 'Amazon India',
    slug: 'amazon',
    logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Up to 5% Rewards',
    dealCount: 384,
    featured: true,
    category: 'All Rounder',
    websiteUrl: 'https://www.amazon.in',
    description: 'Everything from electronics, smartphones, groceries to daily essentials with prime delivery.'
  },
  {
    id: 'store-flipkart',
    name: 'Flipkart',
    slug: 'flipkart',
    logo: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Flat ₹250 Off on SBI Cards',
    dealCount: 295,
    featured: true,
    category: 'Electronics & Mobiles',
    websiteUrl: 'https://www.flipkart.com',
    description: 'Huge discounts on electronics, laptops, home appliances, and Big Billion Days offers.'
  },
  {
    id: 'store-croma',
    name: 'Croma',
    slug: 'croma',
    logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Extra ₹1,500 Instant Bank Discount',
    dealCount: 68,
    featured: true,
    category: 'Gadgets & Audio',
    websiteUrl: 'https://www.croma.com',
    description: 'Tata-backed consumer electronics retailer with verified warranty and express store pickup.'
  },
  {
    id: 'store-ajio',
    name: 'Ajio',
    slug: 'ajio',
    logo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Flat 50-90% Clearance',
    dealCount: 110,
    featured: true,
    category: 'Fashion & Luxe',
    websiteUrl: 'https://www.ajio.com',
    description: 'Reliance trend fashion store bringing international labels, indie collections, and street fashion.'
  },
  {
    id: 'store-swiggy',
    name: 'Swiggy',
    slug: 'swiggy',
    logo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Flat 60% Off via Swiggy One',
    dealCount: 52,
    featured: false,
    category: 'Food & Groceries',
    websiteUrl: 'https://www.swiggy.com',
    description: 'Instant food delivery, Instamart groceries in 10 minutes, and dining out discounts.'
  },
  {
    id: 'store-zomato',
    name: 'Zomato',
    slug: 'zomato',
    logo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Gold Members Extra 40% Off',
    dealCount: 47,
    featured: false,
    category: 'Food & Dining',
    websiteUrl: 'https://www.zomato.com',
    description: 'Find restaurant deals, gourmet delivery, and Gold membership dining perks.'
  },
  {
    id: 'store-nykaa',
    name: 'Nykaa',
    slug: 'nykaa',
    logo: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=120&auto=format&fit=crop&q=80',
    cashbackText: 'Free Gifts + Up to 40% Off',
    dealCount: 74,
    featured: true,
    category: 'Beauty & Wellness',
    websiteUrl: 'https://www.nykaa.com',
    description: 'India\'s premier beauty destination for authentic skincare, cosmetics, and fragrances.'
  }
];

export const BRANDS: Brand[] = [
  {
    id: 'brand-sony',
    name: 'Sony',
    slug: 'sony',
    logo: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=120&auto=format&fit=crop&q=80',
    category: 'Audio & Cameras',
    verified: true,
    dealCount: 28
  },
  {
    id: 'brand-nike',
    name: 'Nike',
    slug: 'nike',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
    category: 'Footwear & Sportswear',
    verified: true,
    dealCount: 42
  },
  {
    id: 'brand-apple',
    name: 'Apple',
    slug: 'apple',
    logo: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=120&auto=format&fit=crop&q=80',
    category: 'Smartphones & Laptops',
    verified: true,
    dealCount: 19
  },
  {
    id: 'brand-boat',
    name: 'boAt',
    slug: 'boat',
    logo: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=120&auto=format&fit=crop&q=80',
    category: 'Audio & Wearables',
    verified: true,
    dealCount: 56
  },
  {
    id: 'brand-puma',
    name: 'Puma',
    slug: 'puma',
    logo: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=120&auto=format&fit=crop&q=80',
    category: 'Sneakers & Activewear',
    verified: true,
    dealCount: 35
  },
  {
    id: 'brand-samsung',
    name: 'Samsung',
    slug: 'samsung',
    logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=120&auto=format&fit=crop&q=80',
    category: 'Displays & Smartphones',
    verified: true,
    dealCount: 31
  }
];

export const CATEGORIES: Category[] = [
  { id: 'cat-electronics', name: 'Electronics & Gadgets', slug: 'electronics', iconName: 'Laptop', dealCount: 340, trending: true },
  { id: 'cat-fashion', name: 'Men & Women Fashion', slug: 'fashion', iconName: 'Shirt', dealCount: 520, trending: true },
  { id: 'cat-audio', name: 'Headphones & Audio', slug: 'audio', iconName: 'Headphones', dealCount: 180, trending: true },
  { id: 'cat-footwear', name: 'Sneakers & Shoes', slug: 'footwear', iconName: 'Footprints', dealCount: 210, trending: false },
  { id: 'cat-beauty', name: 'Beauty & Skincare', slug: 'beauty', iconName: 'Sparkles', dealCount: 145, trending: false },
  { id: 'cat-food', name: 'Food & Dining', slug: 'food', iconName: 'Utensils', dealCount: 95, trending: false },
  { id: 'cat-home', name: 'Home & Kitchen', slug: 'home', iconName: 'Home', dealCount: 160, trending: false },
  { id: 'cat-travel', name: 'Travel & Flights', slug: 'travel', iconName: 'Plane', dealCount: 82, trending: false }
];

export const DEALS: Deal[] = [
  {
    id: 'deal-sony-xm5',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones (Black)',
    slug: 'sony-wh-1000xm5-headphones',
    store: STORES[0], // Myntra
    brand: BRANDS[0], // Sony
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80',
    currentPrice: 22490,
    mrp: 34990,
    discountPercentage: 36,
    couponCode: 'AUDIO500',
    dealType: 'loot',
    status: 'active',
    verified: true,
    trustScore: 98,
    claimedPercent: 78,
    expiryDate: '2026-11-15T23:59:59Z',
    stealVotes: 1420,
    mehVotes: 110,
    savesCount: 842,
    clicksCount: 3420,
    isLoot: true,
    allTimeLow: true,
    outboundUrl: 'https://www.myntra.com/headphones/sony/wh-1000xm5',
    description: 'Industry-leading noise cancellation with two processors and 8 microphones. Up to 30 hours battery life with quick charging.',
    priceHistory: [
      { date: 'Aug 2026', price: 29990 },
      { date: 'Sep 2026', price: 27990 },
      { date: 'Oct 2026', price: 25490 },
      { date: 'Nov 2026', price: 22490 }
    ],
    retailerPrices: [
      { retailer: 'Myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', price: 22490, inStock: true, url: 'https://myntra.com' },
      { retailer: 'Amazon India', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', price: 24990, inStock: true, url: 'https://amazon.in' },
      { retailer: 'Croma', logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&auto=format&fit=crop&q=80', price: 26990, inStock: true, url: 'https://croma.com' }
    ],
    terms: ['Valid on HDFC and ICICI credit cards', 'Free 2-day delivery across metro cities', '1 year manufacturer warranty'],
    createdAt: '2026-11-09T10:00:00Z'
  },
  {
    id: 'deal-nike-air-max',
    title: 'Nike Air Max 90 Classic Running & Lifestyle Sneakers',
    slug: 'nike-air-max-90-sneakers',
    store: STORES[4], // Ajio
    brand: BRANDS[1], // Nike
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
    currentPrice: 4999,
    mrp: 11995,
    discountPercentage: 58,
    couponCode: 'SNEAKERMAX',
    dealType: 'loot',
    status: 'active',
    verified: true,
    trustScore: 95,
    claimedPercent: 88,
    expiryDate: '2026-11-12T18:00:00Z',
    stealVotes: 2180,
    mehVotes: 195,
    savesCount: 1250,
    clicksCount: 5410,
    isLoot: true,
    allTimeLow: true,
    outboundUrl: 'https://www.ajio.com/nike-air-max-90',
    description: 'Iconic waffle outsole, stitched overlays, and classic TPU accents. Max Air cushioning adds comfort on your journey.',
    priceHistory: [
      { date: 'Aug 2026', price: 9999 },
      { date: 'Sep 2026', price: 7999 },
      { date: 'Oct 2026', price: 6499 },
      { date: 'Nov 2026', price: 4999 }
    ],
    retailerPrices: [
      { retailer: 'Ajio', logo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=60&auto=format&fit=crop&q=80', price: 4999, inStock: true, url: 'https://ajio.com' },
      { retailer: 'Myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', price: 7199, inStock: true, url: 'https://myntra.com' },
      { retailer: 'Nike Official', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', price: 11995, inStock: true, url: 'https://nike.com' }
    ],
    terms: ['App only coupon code', 'Free returns within 14 days'],
    createdAt: '2026-11-10T02:00:00Z'
  },
  {
    id: 'deal-macbook-air-m2',
    title: 'Apple MacBook Air 13.6"M2 Chip (8GB RAM, 256GB SSD) - Starlight',
    slug: 'apple-macbook-air-m2',
    store: STORES[1], // Amazon
    brand: BRANDS[2], // Apple
    category: 'electronics',
    image: '/images/macbook-air-m2-starlight.jpg',
    currentPrice: 69990,
    mrp: 99900,
    discountPercentage: 30,
    couponCode: 'APPLENOV',
    dealType: 'price_drop',
    status: 'active',
    verified: true,
    trustScore: 99,
    claimedPercent: 62,
    expiryDate: '2026-11-20T23:59:59Z',
    stealVotes: 3200,
    mehVotes: 140,
    savesCount: 1940,
    clicksCount: 8900,
    allTimeLow: true,
    outboundUrl: 'https://www.amazon.in/macbook-air-m2',
    description: 'Incredibly thin design, liquid retina display, 1080p FaceTime HD camera, and up to 18 hours of battery life.',
    priceHistory: [
      { date: 'Aug 2026', price: 84990 },
      { date: 'Sep 2026', price: 79990 },
      { date: 'Oct 2026', price: 74990 },
      { date: 'Nov 2026', price: 69990 }
    ],
    retailerPrices: [
      { retailer: 'Amazon India', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', price: 69990, inStock: true, url: 'https://amazon.in' },
      { retailer: 'Flipkart', logo: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=60&auto=format&fit=crop&q=80', price: 72990, inStock: true, url: 'https://flipkart.com' },
      { retailer: 'Croma', logo: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=60&auto=format&fit=crop&q=80', price: 74900, inStock: true, url: 'https://croma.com' }
    ],
    terms: ['Extra ₹5,000 instant bank discount on SBI & ICICI Cards', 'No cost EMI available for up to 12 months'],
    createdAt: '2026-11-08T09:00:00Z'
  },
  {
    id: 'deal-boat-nirvana-ion',
    title: 'boAt Nirvana Ion True Wireless Earbuds with 120H Playtime',
    slug: 'boat-nirvana-ion-tws',
    store: STORES[2], // Flipkart
    brand: BRANDS[3], // boAt
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    currentPrice: 1499,
    mrp: 7990,
    discountPercentage: 81,
    couponCode: 'BOATEXTRA',
    dealType: 'loot',
    status: 'active',
    verified: true,
    trustScore: 93,
    claimedPercent: 94,
    expiryDate: '2026-11-11T20:00:00Z',
    stealVotes: 1890,
    mehVotes: 220,
    savesCount: 980,
    clicksCount: 4200,
    isLoot: true,
    allTimeLow: true,
    outboundUrl: 'https://www.flipkart.com/boat-nirvana-ion',
    description: 'Crystal bionic sound with dual EQ modes, 4 mics with ENx technology, and unmatched 120 hours total playtime.',
    priceHistory: [
      { date: 'Aug 2026', price: 2499 },
      { date: 'Sep 2026', price: 1999 },
      { date: 'Oct 2026', price: 1799 },
      { date: 'Nov 2026', price: 1499 }
    ],
    terms: ['Flat 81% direct markdown', 'Bank offer: 5% Unlimited cashback on Flipkart Axis Bank Card'],
    createdAt: '2026-11-10T12:00:00Z'
  },
  {
    id: 'deal-puma-nitro-runner',
    title: 'Puma Velocity Nitro 2 Lightweight Distance Running Shoes',
    slug: 'puma-velocity-nitro-2',
    store: STORES[0], // Myntra
    brand: BRANDS[4], // Puma
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80',
    currentPrice: 3899,
    mrp: 10999,
    discountPercentage: 65,
    couponCode: 'RUNFAST',
    dealType: 'deal',
    status: 'active',
    verified: true,
    trustScore: 96,
    claimedPercent: 71,
    expiryDate: '2026-11-14T23:59:59Z',
    stealVotes: 980,
    mehVotes: 85,
    savesCount: 620,
    clicksCount: 2310,
    outboundUrl: 'https://www.myntra.com/puma-velocity-nitro-2',
    description: 'Nitro foam technology delivers superior responsiveness and cushioning in a featherlight package.',
    terms: ['100% authentic Puma gear', 'Free delivery on orders above ₹1,199'],
    createdAt: '2026-11-09T18:00:00Z'
  },
  {
    id: 'deal-samsung-galaxy-s24',
    title: 'Samsung Galaxy S24 5G (8GB RAM, 256GB Storage) - Cobalt Violet',
    slug: 'samsung-galaxy-s24-5g',
    store: STORES[1], // Amazon
    brand: BRANDS[5], // Samsung
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
    currentPrice: 56999,
    mrp: 79999,
    discountPercentage: 29,
    couponCode: 'GALAXYAI',
    dealType: 'deal',
    status: 'active',
    verified: true,
    trustScore: 97,
    claimedPercent: 55,
    expiryDate: '2026-11-18T23:59:59Z',
    stealVotes: 1650,
    mehVotes: 140,
    savesCount: 1100,
    clicksCount: 4500,
    outboundUrl: 'https://www.amazon.in/samsung-galaxy-s24',
    description: 'Experience Galaxy AI with circle to search, live translation, and photo assist with 50MP pro-grade camera.',
    terms: ['₹6,000 instant bank discount on HDFC Cards', 'Exchange bonus up to ₹8,000'],
    createdAt: '2026-11-07T14:00:00Z'
  }
];

export const COUPONS: Coupon[] = [
  {
    id: 'coup-myntra-500',
    code: 'MYNTRA500',
    store: STORES[0],
    title: 'Flat ₹500 Off on Orders above ₹1,999',
    discountBadge: 'FLAT ₹500 OFF',
    minOrder: 1999,
    verified: true,
    expiryDate: '2026-11-30',
    exclusive: true,
    usedTodayCount: 642,
    terms: ['Applicable on selected fashion brands', 'Cannot be clubbed with credits', 'One use per user']
  },
  {
    id: 'coup-amazon-prime',
    code: 'PRIMEEXTRA',
    store: STORES[1],
    title: 'Extra 10% Cashback on Electronics up to ₹1,500',
    discountBadge: '10% CASHBACK',
    minOrder: 5000,
    verified: true,
    expiryDate: '2026-11-25',
    exclusive: false,
    usedTodayCount: 1280,
    terms: ['Prime members only', 'Cashback credited within 24 hours to Amazon Pay wallet']
  },
  {
    id: 'coup-ajio-mania',
    code: 'AJIOMANIA',
    store: STORES[4],
    title: 'Up to 60% Off + Extra 25% Off on Men & Women Footwear',
    discountBadge: 'EXTRA 25% OFF',
    minOrder: 2490,
    verified: true,
    expiryDate: '2026-11-16',
    exclusive: true,
    usedTodayCount: 410,
    terms: ['Valid on cart value ₹2,490 and above', 'Maximum discount ₹1,200']
  },
  {
    id: 'coup-swiggy-feast',
    code: 'SWIGGYFEAST',
    store: STORES[5],
    title: 'Flat ₹120 Off on Orders above ₹299 from Top Restaurants',
    discountBadge: 'FLAT ₹120 OFF',
    minOrder: 299,
    verified: true,
    expiryDate: '2026-11-15',
    exclusive: false,
    usedTodayCount: 2950,
    terms: ['Valid 3 times per user', 'Applicable on select gourmet partners']
  }
];

export const STORIES: DealStory[] = [
  {
    id: 'story-1',
    title: 'Sony XM5 36% Off',
    badge: 'LOOT',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=80',
    storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
    storeName: 'Myntra',
    discount: '36% OFF',
    price: 22490,
    dealSlug: 'sony-wh-1000xm5-headphones'
  },
  {
    id: 'story-2',
    title: 'Nike Air Max 58% Off',
    badge: 'ALL-TIME LOW',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&auto=format&fit=crop&q=80',
    storeLogo: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=60&auto=format&fit=crop&q=80',
    storeName: 'Ajio',
    discount: '58% OFF',
    price: 4999,
    dealSlug: 'nike-air-max-90-sneakers'
  },
  {
    id: 'story-3',
    title: 'MacBook Air M2',
    badge: '₹30K OFF',
    image: '/images/macbook-air-m2-starlight.jpg',
    storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80',
    storeName: 'Amazon',
    discount: '30% OFF',
    price: 69990,
    dealSlug: 'apple-macbook-air-m2'
  },
  {
    id: 'story-4',
    title: 'boAt Earbuds ₹1,499',
    badge: 'GLITCH DEAL',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&auto=format&fit=crop&q=80',
    storeLogo: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=60&auto=format&fit=crop&q=80',
    storeName: 'Flipkart',
    discount: '81% OFF',
    price: 1499,
    dealSlug: 'boat-nirvana-ion-tws'
  },
  {
    id: 'story-5',
    title: 'Puma Velocity Nitro',
    badge: 'RUNNER',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&auto=format&fit=crop&q=80',
    storeLogo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80',
    storeName: 'Myntra',
    discount: '65% OFF',
    price: 3899,
    dealSlug: 'puma-velocity-nitro-2'
  }
];

export const LIVE_RADAR_EVENTS: LiveRadarEvent[] = [
  { id: 'ev-1', userCity: 'Bengaluru', userName: 'Srikanth', dealTitle: 'Sony WH-1000XM5', storeName: 'Myntra', savings: 12500, timestamp: '1 min ago' },
  { id: 'ev-2', userCity: 'Mumbai', userName: 'Aarav', dealTitle: 'Nike Air Max 90', storeName: 'Ajio', savings: 6996, timestamp: '3 mins ago' },
  { id: 'ev-3', userCity: 'Delhi NCR', userName: 'Pooja', dealTitle: 'MacBook Air M2', storeName: 'Amazon India', savings: 29910, timestamp: '5 mins ago' },
  { id: 'ev-4', userCity: 'Hyderabad', userName: 'Vikram', dealTitle: 'boAt Nirvana Ion', storeName: 'Flipkart', savings: 6491, timestamp: '8 mins ago' },
  { id: 'ev-5', userCity: 'Pune', userName: 'Sneha', dealTitle: 'Swiggy Feast Coupon', storeName: 'Swiggy', savings: 120, timestamp: '11 mins ago' }
];

export const NOTIFICATION_BAR_STYLES = [
  { id: 'notif-1', name: 'Flash Sale Pulse', text: 'FLASH SALE: Extra 20% off on all Fashion stores today with code DEAL20', badge: 'TODAY ONLY', linkText: 'Shop Fashion', linkUrl: '/deals?category=fashion' },
  { id: 'notif-2', name: 'Loot Drop Alert', text: 'LOOT DROP: boAt Nirvana TWS at ₹1,499 (81% Off) — Stock running out fast!', badge: 'HOT DEAL', linkText: 'Claim Loot', linkUrl: '/deals/boat-nirvana-ion-tws' },
  { id: 'notif-3', name: 'Bank Discount Banner', text: 'HDFC & ICICI Bank Cards: Instant ₹5,000 Discount on Laptops and Mobiles', badge: 'BANK OFFER', linkText: 'View Eligible Deals', linkUrl: '/deals?category=electronics' },
  { id: 'notif-4', name: 'Festive Early Access', text: 'Diwali Mega Loot: Early Access unlocked for Prime & Dealstry Hunters', badge: 'EARLY BIRD', linkText: 'Explore Vault', linkUrl: '/deals' },
  { id: 'notif-5', name: 'Coupon Code Banner', text: 'Exclusive Myntra Coupon: Flat ₹500 off on ₹1,999+ | Use code: MYNTRA500', badge: 'COUPON', linkText: 'Copy Code', linkUrl: '/deals?type=coupon' },
  { id: 'notif-6', name: 'Live Shopper Count', text: '3,420 Indian shoppers actively hunting verified coupons right now', badge: 'COMMUNITY', linkText: 'Join Hunters', linkUrl: '/deals' },
  { id: 'notif-7', name: 'Karma Streak Promo', text: '⭐ Check in daily to build your Deal Karma streak and unlock Secret Vaults!', badge: 'STREAK', linkText: 'Daily Check-in', linkUrl: '#' },
  { id: 'notif-8', name: 'Price Glitch Notice', text: 'Price Glitch Detected: Nike Air Max 90 at ₹4,999 on Ajio (Normally ₹11,995)', badge: 'GLITCH', linkText: 'Inspect Glitch', linkUrl: '/deals/nike-air-max-90-sneakers' }
];
