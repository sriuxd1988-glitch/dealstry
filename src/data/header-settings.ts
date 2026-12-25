export interface HeaderNavItem {
  id: string;
  label: string;
  href: string;
  icon: 'Home' | 'Flame' | 'Tag' | 'Store' | 'BadgeCheck' | 'Layers' | 'Sparkles' | 'Gift' | 'Zap';
  badge?: string; // e.g. 'HOT', 'NEW', 'SALE', '90%'
  visible: boolean;
}

export interface HeaderTopBarConfig {
  enabled: boolean;
  badgeText: string;
  badgeDotColor: string;
  message: string;
  showStreak: boolean;
  streakText: string;
  links: Array<{ label: string; url: string; highlight?: boolean }>;
  bgColor: string;
  textColor: string;
}

export interface HeaderBrandConfig {
  logoText: string;
  subText: string;
  iconType: 'flame' | 'sparkles' | 'bag' | 'zap' | 'gift' | 'shield' | 'tag';
  iconGradient: string;
  homeUrl: string;
}

export interface HeaderSearchConfig {
  enabled: boolean;
  placeholder: string;
  showKbdShortcut: boolean;
  kbdShortcut: string;
  showCategoryDropdown: boolean;
  showTrendingTags: boolean;
  trendingTags: string[];
}

export interface HeaderActionsConfig {
  showSubmitDeal: boolean;
  submitDealText: string;
  submitDealUrl: string;
  submitDealColor: string;
  showKarma: boolean;
  showSignIn: boolean;
  showNotifications: boolean;
  hasUnreadNotifications: boolean;
}

export interface HeaderAppearanceConfig {
  headerBg: string;
  navBg: string;
  textColor: string;
  accentColor: string;
  activePillBg: string;
  activePillText: string;
  activePillRadius?: string;
  borderColor: string;
  sticky: boolean;
  enableBackdropBlur: boolean;
  maxWidth: '1480px' | 'full' | '1280px';
  elevation: 'none' | 'subtle' | 'medium' | 'glow';
}

export interface HeaderSettings {
  id: string;
  name: string;
  templateId: 'default-dealstry' | 'minimal-modern' | 'mega-marketplace' | 'coupon-hunter' | 'dark-gaming-loot' | 'festive-sale' | string;
  description: string;
  isCustom?: boolean;
  layoutStyle: 'default' | 'minimal' | 'mega' | 'coupon-focus' | 'dark-mode' | 'festive';
  topBar: HeaderTopBarConfig;
  brand: HeaderBrandConfig;
  search: HeaderSearchConfig;
  navigation: {
    enabled: boolean;
    items: HeaderNavItem[];
  };
  actions: HeaderActionsConfig;
  appearance: HeaderAppearanceConfig;
}

export const HEADER_SETTINGS_STORAGE_KEY = 'dealstry_header_settings';
export const HEADER_TEMPLATES_STORAGE_KEY = 'dealstry_header_templates';
export const HEADER_UPDATED_EVENT = 'dealstry_header_updated';

// -------------------------------------------------------------
// 1. DEFAULT DEALSTRY RADAR HEADER (Matches frontend Header.tsx)
// -------------------------------------------------------------
export const DEFAULT_HEADER_SETTINGS: HeaderSettings = {
  id: 'tpl-default',
  name: 'Dealstry Default Radar',
  templateId: 'default-dealstry',
  description: 'The standard live Dealstry header with top loot radar, live search with autocomplete, karma streak, and category navigation pills.',
  layoutStyle: 'default',
  topBar: {
    enabled: true,
    badgeText: 'LIVE LOOT RADAR ACTIVE',
    badgeDotColor: '#17F989',
    message: 'Verified deals updating every 60 seconds across Amazon, Myntra & Flipkart',
    showStreak: true,
    streakText: 'Daily Streak: Day 4 (+50 Karma)',
    links: [
      { label: 'Operations Workspace', url: '/admin' },
      { label: 'Component Studio', url: '/components', highlight: true }
    ],
    bgColor: '#0f172a',
    textColor: '#cbd5e1'
  },
  brand: {
    logoText: 'Dealstry',
    subText: 'Loot & Coupon Radar',
    iconType: 'flame',
    iconGradient: 'linear-gradient(135deg, #3800FF, #FF5F2E)',
    homeUrl: '/'
  },
  search: {
    enabled: true,
    placeholder: 'Search loot deals, coupons, stores (e.g. Sony, Myntra, Shoes)...',
    showKbdShortcut: true,
    kbdShortcut: '⌘K',
    showCategoryDropdown: false,
    showTrendingTags: false,
    trendingTags: ['#SonyAudio', '#MyntraFashion', '#Swiggy50', '#ShoesLoot']
  },
  navigation: {
    enabled: true,
    items: [
      { id: 'nav-home', label: 'Home', href: '/', icon: 'Home', visible: true },
      { id: 'nav-deals', label: 'All Deals', href: '/deals', icon: 'Flame', visible: true },
      { id: 'nav-coupons', label: 'All Coupons', href: '/coupons', icon: 'Tag', visible: true },
      { id: 'nav-stores', label: 'Stores', href: '/stores', icon: 'Store', visible: true },
      { id: 'nav-brands', label: 'Brands', href: '/brands', icon: 'BadgeCheck', visible: true },
      { id: 'nav-categories', label: 'Categories', href: '/categories', icon: 'Layers', visible: true }
    ]
  },
  actions: {
    showSubmitDeal: true,
    submitDealText: 'Submit Deal',
    submitDealUrl: '/submit-deal',
    submitDealColor: '#FF5F2E',
    showKarma: true,
    showSignIn: true,
    showNotifications: true,
    hasUnreadNotifications: true
  },
  appearance: {
    headerBg: 'rgba(255, 255, 255, 0.95)',
    navBg: '#ffffff',
    textColor: '#0f172a',
    accentColor: '#FF5F2E',
    activePillBg: '#FF5F2E',
    activePillText: '#ffffff',
    borderColor: '#e2e8f0',
    sticky: true,
    enableBackdropBlur: true,
    maxWidth: '1480px',
    elevation: 'subtle'
  }
};

// -------------------------------------------------------------
// 2. MINIMALIST CLEAN & CENTERED
// -------------------------------------------------------------
export const MINIMAL_MODERN_HEADER: HeaderSettings = {
  id: 'tpl-minimal',
  name: 'Minimal Clean & Centered',
  templateId: 'minimal-modern',
  description: 'Ultra-clean single-tier header with centered modern search, sleek text navigation, and lightweight action buttons.',
  layoutStyle: 'minimal',
  topBar: {
    enabled: false,
    badgeText: '',
    badgeDotColor: '#10b981',
    message: '',
    showStreak: false,
    streakText: '',
    links: [],
    bgColor: '#ffffff',
    textColor: '#64748b'
  },
  brand: {
    logoText: 'Dealstry',
    subText: 'Curated Deals',
    iconType: 'sparkles',
    iconGradient: 'linear-gradient(135deg, #0f172a, #334155)',
    homeUrl: '/'
  },
  search: {
    enabled: true,
    placeholder: 'Search discounts, brands & coupons...',
    showKbdShortcut: true,
    kbdShortcut: '⌘K',
    showCategoryDropdown: false,
    showTrendingTags: false,
    trendingTags: []
  },
  navigation: {
    enabled: true,
    items: [
      { id: 'nav-deals', label: 'Deals', href: '/deals', icon: 'Flame', visible: true },
      { id: 'nav-coupons', label: 'Coupons', href: '/coupons', icon: 'Tag', visible: true },
      { id: 'nav-stores', label: 'Stores', href: '/stores', icon: 'Store', visible: true },
      { id: 'nav-brands', label: 'Brands', href: '/brands', icon: 'BadgeCheck', visible: true },
      { id: 'nav-categories', label: 'Categories', href: '/categories', icon: 'Layers', visible: true }
    ]
  },
  actions: {
    showSubmitDeal: true,
    submitDealText: '+ Submit',
    submitDealUrl: '/submit-deal',
    submitDealColor: '#0f172a',
    showKarma: false,
    showSignIn: true,
    showNotifications: true,
    hasUnreadNotifications: false
  },
  appearance: {
    headerBg: '#ffffff',
    navBg: '#ffffff',
    textColor: '#1e293b',
    accentColor: '#0f172a',
    activePillBg: '#0f172a',
    activePillText: '#ffffff',
    borderColor: '#f1f5f9',
    sticky: true,
    enableBackdropBlur: true,
    maxWidth: '1280px',
    elevation: 'none'
  }
};

// -------------------------------------------------------------
// 3. MEGA MARKETPLACE (Amazon / Flipkart Style)
// -------------------------------------------------------------
export const MEGA_MARKETPLACE_HEADER: HeaderSettings = {
  id: 'tpl-mega',
  name: 'Mega Marketplace (Amazon / Flipkart Style)',
  templateId: 'mega-marketplace',
  description: 'Dual-tier header with category department dropdown in search and full-width department strip.',
  layoutStyle: 'mega',
  topBar: {
    enabled: true,
    badgeText: 'PRIME LOOT CLUB',
    badgeDotColor: '#FDD221',
    message: '',
    showStreak: true,
    streakText: 'India | English | INR',
    links: [
      { label: 'Customer Service', url: '/contact-us' },
      { label: 'Merchant Center', url: '/admin' }
    ],
    bgColor: '#131921',
    textColor: '#ffffff'
  },
  brand: {
    logoText: 'Dealstry',
    subText: 'India Shopping Hub',
    iconType: 'bag',
    iconGradient: 'linear-gradient(135deg, #ff9900, #ff5f2e)',
    homeUrl: '/'
  },
  search: {
    enabled: true,
    placeholder: 'Search over 50,000 live discounts across Amazon, Flipkart & Myntra...',
    showKbdShortcut: true,
    kbdShortcut: 'Enter',
    showCategoryDropdown: true,
    showTrendingTags: true,
    trendingTags: ['#Electronics', '#FashionMela', '#Mobiles', '#Appliances']
  },
  navigation: {
    enabled: true,
    items: [
      { id: 'nav-all-cats', label: 'All Departments ☰', href: '/categories', icon: 'Layers', visible: true },
      { id: 'nav-todays-deals', label: "Today's Lightning Deals", href: '/deals', icon: 'Flame', badge: 'SALE', visible: true },
      { id: 'nav-coupons', label: 'Coupons & Vouchers', href: '/coupons', icon: 'Tag', visible: true },
      { id: 'nav-stores', label: 'Top Stores', href: '/stores', icon: 'Store', visible: true },
      { id: 'nav-brands', label: 'Official Brand Stores', href: '/brands', icon: 'BadgeCheck', visible: true },
      { id: 'nav-gift-cards', label: 'Gift Cards', href: '/deals', icon: 'Gift', visible: true }
    ]
  },
  actions: {
    showSubmitDeal: true,
    submitDealText: 'Submit Deal (Earn ₹50)',
    submitDealUrl: '/submit-deal',
    submitDealColor: '#ff9900',
    showKarma: true,
    showSignIn: true,
    showNotifications: true,
    hasUnreadNotifications: true
  },
  appearance: {
    headerBg: '#ffffff',
    navBg: '#232f3e',
    textColor: '#0f172a',
    accentColor: '#ff9900',
    activePillBg: '#ff9900',
    activePillText: '#111827',
    borderColor: '#e5e7eb',
    sticky: true,
    enableBackdropBlur: false,
    maxWidth: 'full',
    elevation: 'medium'
  }
};

// -------------------------------------------------------------
// 4. COUPON HUNTER & PROMO RADAR
// -------------------------------------------------------------
export const COUPON_HUNTER_HEADER: HeaderSettings = {
  id: 'tpl-coupon',
  name: 'Coupon Hunter & Promo Radar',
  templateId: 'coupon-hunter',
  description: 'Voucher and discount-code focused header with quick hashtag pills, coupon search bar, and verified code badges.',
  layoutStyle: 'coupon-focus',
  topBar: {
    enabled: true,
    badgeText: 'VERIFIED CODE OF THE HOUR',
    badgeDotColor: '#10b981',
    message: "Use code 'DEALSTRY100'for Flat ₹100 Off on Swiggy Orders | 100% Tested Working",
    showStreak: true,
    streakText: 'Submit Coupon = Earn 25 Karma',
    links: [
      { label: 'Bank Credit Card Offers', url: '/coupons?type=bank', highlight: true }
    ],
    bgColor: '#064e3b',
    textColor: '#a7f3d0'
  },
  brand: {
    logoText: 'Dealstry',
    subText: '100% Verified Coupons',
    iconType: 'tag',
    iconGradient: 'linear-gradient(135deg, #059669, #10b981)',
    homeUrl: '/'
  },
  search: {
    enabled: true,
    placeholder: 'Search promo code or store (e.g. DOMINOS, ZOMATO, MYNTRA, UBER)...',
    showKbdShortcut: true,
    kbdShortcut: '⌘K',
    showCategoryDropdown: false,
    showTrendingTags: true,
    trendingTags: ['#Flat500Off', '#FirstOrderFree', '#Swiggy50', '#FreeDelivery', '#ZomatoGold']
  },
  navigation: {
    enabled: true,
    items: [
      { id: 'nav-coupons', label: 'All Coupons', href: '/coupons', icon: 'Tag', badge: 'NEW', visible: true },
      { id: 'nav-exclusive', label: 'Exclusive Codes', href: '/coupons', icon: 'Sparkles', badge: 'EXCLUSIVE', visible: true },
      { id: 'nav-bank', label: 'Bank Discounts', href: '/coupons', icon: 'BadgeCheck', visible: true },
      { id: 'nav-deals', label: 'Loot Deals', href: '/deals', icon: 'Flame', visible: true },
      { id: 'nav-stores', label: 'Merchant Stores', href: '/stores', icon: 'Store', visible: true },
      { id: 'nav-categories', label: 'Category Offers', href: '/categories', icon: 'Layers', visible: true }
    ]
  },
  actions: {
    showSubmitDeal: true,
    submitDealText: '+ Submit Coupon',
    submitDealUrl: '/submit-deal',
    submitDealColor: '#059669',
    showKarma: true,
    showSignIn: true,
    showNotifications: true,
    hasUnreadNotifications: false
  },
  appearance: {
    headerBg: '#ffffff',
    navBg: '#f0fdf4',
    textColor: '#064e3b',
    accentColor: '#059669',
    activePillBg: '#059669',
    activePillText: '#ffffff',
    borderColor: '#bbf7d0',
    sticky: true,
    enableBackdropBlur: true,
    maxWidth: '1480px',
    elevation: 'subtle'
  }
};

// -------------------------------------------------------------
// 5. MIDNIGHT GAMING & GLITCH LOOT
// -------------------------------------------------------------
export const DARK_GAMING_LOOT_HEADER: HeaderSettings = {
  id: 'tpl-dark-loot',
  name: 'Midnight Gaming & Glitch Loot',
  templateId: 'dark-gaming-loot',
  description: 'Cyberpunk stealth dark mode theme with neon cyan & fiery orange accents, live glitch alert ticker, and instant price bug reporting.',
  layoutStyle: 'dark-mode',
  topBar: {
    enabled: true,
    badgeText: 'GLITCH SCANNER LIVE',
    badgeDotColor: '#ef4444',
    message: '3 severe price drops detected in last 10 minutes | Instant Telegram Alert Enabled',
    showStreak: true,
    streakText: 'Loot Hunter Rank: #14',
    links: [
      { label: 'Join Glitch Channel', url: 'https://t.me/dealstry', highlight: true }
    ],
    bgColor: '#030712',
    textColor: '#94a3b8'
  },
  brand: {
    logoText: 'Dealstry',
    subText: 'Glitch & Loot Radar',
    iconType: 'zap',
    iconGradient: 'linear-gradient(135deg, #00F2FE, #4FACFE)',
    homeUrl: '/'
  },
  search: {
    enabled: true,
    placeholder: 'Scan for price errors, 90% drops, glitch loots...',
    showKbdShortcut: true,
    kbdShortcut: '⌘K',
    showCategoryDropdown: false,
    showTrendingTags: true,
    trendingTags: ['#90PercentOff', '#PriceGlitch', '#FreeStuff', '#GamingLoots', '#AmazonBug']
  },
  navigation: {
    enabled: true,
    items: [
      { id: 'nav-glitches', label: 'Glitch Drops ', href: '/deals', icon: 'Zap', badge: 'HOT', visible: true },
      { id: 'nav-deals', label: 'All Loots', href: '/deals', icon: 'Flame', visible: true },
      { id: 'nav-coupons', label: 'Stealth Codes', href: '/coupons', icon: 'Tag', visible: true },
      { id: 'nav-stores', label: 'Store Portals', href: '/stores', icon: 'Store', visible: true },
      { id: 'nav-brands', label: 'Hardware Brands', href: '/brands', icon: 'BadgeCheck', visible: true },
      { id: 'nav-categories', label: 'Departments', href: '/categories', icon: 'Layers', visible: true }
    ]
  },
  actions: {
    showSubmitDeal: true,
    submitDealText: 'Post Price Bug',
    submitDealUrl: '/submit-deal',
    submitDealColor: '#FF5F2E',
    showKarma: true,
    showSignIn: true,
    showNotifications: true,
    hasUnreadNotifications: true
  },
  appearance: {
    headerBg: 'rgba(11, 15, 25, 0.96)',
    navBg: '#0f172a',
    textColor: '#f8fafc',
    accentColor: '#00F2FE',
    activePillBg: '#FF5F2E',
    activePillText: '#ffffff',
    borderColor: '#1e293b',
    sticky: true,
    enableBackdropBlur: true,
    maxWidth: '1480px',
    elevation: 'glow'
  }
};

// -------------------------------------------------------------
// 6. FESTIVE & DIWALI BIG SALE HEADER
// -------------------------------------------------------------
export const FESTIVE_SALE_HEADER: HeaderSettings = {
  id: 'tpl-festive',
  name: 'Diwali & Big Sale Festive Header',
  templateId: 'festive-sale',
  description: 'Festive celebration header with royal maroon & glittering gold gradients, live festive sale countdown timer, and festival deal highlights.',
  layoutStyle: 'festive',
  topBar: {
    enabled: true,
    badgeText: 'DIWALI DHAMAKA FESTIVAL LIVE',
    badgeDotColor: '#FDD221',
    message: 'Up to 85% Off Top Brands + Extra 10% Instant Bank Discount ⏰ Ends in 05h : 42m : 19s',
    showStreak: true,
    streakText: 'Festive Bonus: +100 Karma Today',
    links: [
      { label: 'Gold & Sweets', url: '/deals?category=festive', highlight: true },
      { label: 'Festival Schedule', url: '/deals?category=festive' }
    ],
    bgColor: '#4a0e17',
    textColor: '#fed7aa'
  },
  brand: {
    logoText: 'Dealstry',
    subText: 'Festive Dhamaka Deals',
    iconType: 'gift',
    iconGradient: 'linear-gradient(135deg, #FDD221, #FF5F2E)',
    homeUrl: '/'
  },
  search: {
    enabled: true,
    placeholder: 'Search festive gifts, gold coins, sweet boxes, festive clothing...',
    showKbdShortcut: true,
    kbdShortcut: '⌘K',
    showCategoryDropdown: false,
    showTrendingTags: true,
    trendingTags: ['#DiwaliGifts', '#CadburyCelebrations', '#GoldCoins', '#EthnicWear', '#DryFruits']
  },
  navigation: {
    enabled: true,
    items: [
      { id: 'nav-festive', label: 'Festive Steals ', href: '/deals', icon: 'Gift', badge: '85% OFF', visible: true },
      { id: 'nav-deals', label: 'All Deals', href: '/deals', icon: 'Flame', visible: true },
      { id: 'nav-coupons', label: 'Festive Coupons', href: '/coupons', icon: 'Tag', visible: true },
      { id: 'nav-stores', label: 'Stores', href: '/stores', icon: 'Store', visible: true },
      { id: 'nav-brands', label: 'Premium Brands', href: '/brands', icon: 'BadgeCheck', visible: true },
      { id: 'nav-categories', label: 'Categories', href: '/categories', icon: 'Layers', visible: true }
    ]
  },
  actions: {
    showSubmitDeal: true,
    submitDealText: 'Share Festive Deal',
    submitDealUrl: '/submit-deal',
    submitDealColor: '#FDD221',
    showKarma: true,
    showSignIn: true,
    showNotifications: true,
    hasUnreadNotifications: true
  },
  appearance: {
    headerBg: 'linear-gradient(90deg, #780206 0%, #061161 100%)',
    navBg: '#560000',
    textColor: '#ffffff',
    accentColor: '#FDD221',
    activePillBg: '#FDD221',
    activePillText: '#000000',
    borderColor: 'rgba(253, 210, 33, 0.3)',
    sticky: true,
    enableBackdropBlur: true,
    maxWidth: '1480px',
    elevation: 'glow'
  }
};

// -------------------------------------------------------------
// PRESET TEMPLATES ARRAY (Default + 5 Variations = 6 Total)
// -------------------------------------------------------------
export const PRESET_HEADER_TEMPLATES: HeaderSettings[] = [
  DEFAULT_HEADER_SETTINGS,
  MINIMAL_MODERN_HEADER,
  MEGA_MARKETPLACE_HEADER,
  COUPON_HUNTER_HEADER,
  DARK_GAMING_LOOT_HEADER,
  FESTIVE_SALE_HEADER
];

// Helper functions for localStorage persistence & cross-tab synchronization
export function getStoredHeaderSettings(): HeaderSettings {
  if (typeof window === 'undefined') return JSON.parse(JSON.stringify(DEFAULT_HEADER_SETTINGS));
  try {
    const raw = localStorage.getItem(HEADER_SETTINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.id) {
        if (
          parsed.topBar?.message &&
          (parsed.topBar.message.includes('Deliver to 560001') ||
            parsed.topBar.message.includes('Free Instant Delivery'))
        ) {
          parsed.topBar.message = '';
        }
        return parsed as HeaderSettings;
      }
    }
  } catch (_) {}
  return JSON.parse(JSON.stringify(DEFAULT_HEADER_SETTINGS));
}

export function saveStoredHeaderSettings(settings: HeaderSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(HEADER_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    window.dispatchEvent(new CustomEvent(HEADER_UPDATED_EVENT, { detail: settings }));
  } catch (_) {}
}

export function getStoredHeaderTemplates(): HeaderSettings[] {
  if (typeof window === 'undefined') return JSON.parse(JSON.stringify(PRESET_HEADER_TEMPLATES));
  try {
    const raw = localStorage.getItem(HEADER_TEMPLATES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >0) {
        // Ensure default templates always exist pristine, and custom templates are appended
        const customItems = parsed.filter(p =>p.isCustom);
        return [...JSON.parse(JSON.stringify(PRESET_HEADER_TEMPLATES)), ...customItems];
      }
    }
  } catch (_) {}
  return JSON.parse(JSON.stringify(PRESET_HEADER_TEMPLATES));
}

export function saveStoredHeaderTemplates(templates: HeaderSettings[]): void {
  if (typeof window === 'undefined') return;
  try {
    // Only persist custom templates so presets are never corrupted
    const customItems = templates.filter(t =>t.isCustom);
    localStorage.setItem(HEADER_TEMPLATES_STORAGE_KEY, JSON.stringify(customItems));
  } catch (_) {}
}

export function resetHeaderSettings(): HeaderSettings {
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem(HEADER_SETTINGS_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent(HEADER_UPDATED_EVENT, { detail: DEFAULT_HEADER_SETTINGS }));
    } catch (_) {}
  }
  return JSON.parse(JSON.stringify(DEFAULT_HEADER_SETTINGS));
}
