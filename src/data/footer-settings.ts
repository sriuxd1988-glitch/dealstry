export interface FooterLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface FooterColumnConfig {
  id: string;
  title: string;
  links: FooterLinkItem[];
}

export interface FooterSettings {
  layout: {
    columnsCount: 2 | 3 | 4;
    footerStyle: 'dark-gradient' | 'dark-solid' | 'minimal';
    maxWidth: number;
    showSocials: boolean;
    showNewsletter: boolean;
    showBadge: boolean;
    showAffiliateDisclosure: boolean;
    showLegalLinks: boolean;
  };
  brand: {
    logoText: string;
    logoMark: string;
    description: string;
    badgeText: string;
    socials: {
      instagram: string;
      facebook: string;
      twitter: string;
      youtube: string;
      telegram: string;
    };
  };
  columns: FooterColumnConfig[];
  newsletter: {
    title: string;
    description: string;
    placeholder: string;
    buttonText: string;
  };
  affiliateDisclosure: string;
  bottomBar: {
    copyrightText: string;
    legalLinks: FooterLinkItem[];
  };
  appearance: {
    bgColor: string;
    textColor: string;
    accentColor: string;
    headingColor: string;
  };
}

export const FOOTER_SETTINGS_STORAGE_KEY = 'dealstry_footer_settings';
export const FOOTER_UPDATED_EVENT = 'dealstry_footer_updated';

export const DEFAULT_FOOTER_SETTINGS: FooterSettings = {
  layout: {
    columnsCount: 4,
    footerStyle: 'dark-gradient',
    maxWidth: 1480,
    showSocials: true,
    showNewsletter: true,
    showBadge: true,
    showAffiliateDisclosure: true,
    showLegalLinks: true,
  },
  brand: {
    logoText: 'dealstry',
    logoMark: '✦',
    description:
      'Discover amazing deals, offers, and discounts from your favorite stores and brands. Shop smarter, save more, and never miss a deal.',
    badgeText: 'Smart shopping starts here',
    socials: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      youtube: 'https://youtube.com',
      telegram: 'https://t.me',
    },
  },
  columns: [
    {
      id: 'col-explore',
      title: 'Explore',
      links: [
        { id: 'exp-1', label: "Today's Deals", url: '/deals' },
        { id: 'exp-2', label: 'All Stores', url: '/stores' },
        { id: 'exp-3', label: 'Popular Brands', url: '/brands' },
        { id: 'exp-4', label: 'Deal Categories', url: '/categories' },
        { id: 'exp-5', label: 'Special Offers', url: '/deals?filter=loot' },
      ],
    },
    {
      id: 'col-dealstry',
      title: 'Dealstry',
      links: [
        { id: 'dst-1', label: 'About Us', url: '/about-us' },
        { id: 'dst-2', label: 'Contact Us', url: '/contact-us' },
        { id: 'dst-3', label: 'Submit a Deal', url: '/submit-deal' },
        { id: 'dst-4', label: 'Advertise With Us', url: '/advertise' },
        { id: 'dst-5', label: 'Our Blog', url: '/blog' },
      ],
    },
    {
      id: 'col-support',
      title: 'Support',
      links: [
        { id: 'sup-1', label: 'Help Center', url: '/help-center' },
        { id: 'sup-2', label: 'How It Works', url: '/how-it-works' },
        { id: 'sup-3', label: 'Report an Issue', url: '/report-deal' },
        { id: 'sup-4', label: 'Affiliate Disclosure', url: '/affiliate-disclosure' },
        { id: 'sup-5', label: 'FAQs', url: '/faq' },
      ],
    },
  ],
  newsletter: {
    title: 'Get the best deals in your inbox.',
    description: 'Join our newsletter for handpicked offers, trending discounts, and shopping updates.',
    placeholder: 'Enter your email address',
    buttonText: 'Subscribe',
  },
  affiliateDisclosure:
    'Dealstry is a consumer deals and coupons curation platform. We participate in affiliate marketing programs with Amazon India, Flipkart, Myntra, Cuelinks, EarnKaro, vCommission, and other partner merchants. When you click through links or use coupon codes on our site to make a purchase, we may earn an affiliate commission at zero extra cost to you. Product prices and availability are accurate as of the date/time indicated and are subject to change by merchants.',
  bottomBar: {
    copyrightText: '© 2026 Dealstry. All rights reserved.',
    legalLinks: [
      { id: 'leg-1', label: 'Privacy Policy', url: '/privacy-policy' },
      { id: 'leg-2', label: 'Terms & Conditions', url: '/terms-conditions' },
      { id: 'leg-3', label: 'Cookie Policy', url: '/cookie-policy' },
      { id: 'leg-4', label: 'Disclaimer', url: '/disclaimer' },
    ],
  },
  appearance: {
    bgColor: '#0d1b2a',
    textColor: '#a9b4c3',
    accentColor: '#ff4800',
    headingColor: '#ffffff',
  },
};

export function getStoredFooterSettings(): FooterSettings {
  if (typeof window === 'undefined') return DEFAULT_FOOTER_SETTINGS;
  try {
    const raw = localStorage.getItem(FOOTER_SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_FOOTER_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_FOOTER_SETTINGS,
      ...parsed,
      layout: { ...DEFAULT_FOOTER_SETTINGS.layout, ...(parsed.layout || {}) },
      brand: {
        ...DEFAULT_FOOTER_SETTINGS.brand,
        ...(parsed.brand || {}),
        socials: { ...DEFAULT_FOOTER_SETTINGS.brand.socials, ...(parsed.brand?.socials || {}) },
      },
      columns: Array.isArray(parsed.columns) && parsed.columns.length > 0 ? parsed.columns : DEFAULT_FOOTER_SETTINGS.columns,
      newsletter: { ...DEFAULT_FOOTER_SETTINGS.newsletter, ...(parsed.newsletter || {}) },
      bottomBar: {
        ...DEFAULT_FOOTER_SETTINGS.bottomBar,
        ...(parsed.bottomBar || {}),
        legalLinks: Array.isArray(parsed.bottomBar?.legalLinks) ? parsed.bottomBar.legalLinks : DEFAULT_FOOTER_SETTINGS.bottomBar.legalLinks,
      },
      appearance: { ...DEFAULT_FOOTER_SETTINGS.appearance, ...(parsed.appearance || {}) },
    };
  } catch (e) {
    console.error('Error reading footer settings from localStorage:', e);
    return DEFAULT_FOOTER_SETTINGS;
  }
}

export function saveStoredFooterSettings(settings: FooterSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(FOOTER_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    window.dispatchEvent(new CustomEvent(FOOTER_UPDATED_EVENT, { detail: settings }));
  } catch (e) {
    console.error('Error saving footer settings to localStorage:', e);
  }
}
