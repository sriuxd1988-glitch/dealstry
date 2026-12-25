'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ADMIN_DASHBOARD_CSS } from '@/app/admin/admin-css';
import { ADMIN_DASHBOARD_HTML } from '@/app/admin/admin-html';
import { SmartDealImporter } from '@/components/admin/SmartDealImporter';
import {
  FooterSettings,
  FooterColumnConfig,
  FooterLinkItem,
  DEFAULT_FOOTER_SETTINGS,
  getStoredFooterSettings,
  saveStoredFooterSettings,
} from '@/data/footer-settings';
import {
  HeaderSettings,
  HeaderNavItem,
  DEFAULT_HEADER_SETTINGS,
  PRESET_HEADER_TEMPLATES,
  getStoredHeaderSettings,
  saveStoredHeaderSettings,
  getStoredHeaderTemplates,
  saveStoredHeaderTemplates,
  resetHeaderSettings,
} from '@/data/header-settings';
import { AdSlot, getStoredAdSlots, saveStoredAdSlots, resetStoredAdSlots } from '@/data/ad-settings';
import { STORES, BRANDS, DEALS } from '@/data/mock-data';
import { DEFAULT_SPOTLIGHTS, SpotlightDeal, STORE_LANDING_DATA } from '@/data/store-landing-data';
import { BRAND_LANDING_DATA } from '@/data/brand-landing-data';
import { CATEGORY_LANDING_DATA, DEFAULT_CATEGORIES_DIRECTORY, CategoryLandingDetails } from '@/data/category-landing-data';
import {
  X,
  PlusCircle,
  DownloadCloud,
  Check,
  AlertCircle,
  ExternalLink,
  Layers,
  Sparkles,
  Store
} from 'lucide-react';


const StaticDashboardContainer = React.memo(
  React.forwardRef<HTMLDivElement>((props, ref) => (
    <div ref={ref} dangerouslySetInnerHTML={{ __html: ADMIN_DASHBOARD_HTML }} />
  )),
  () =>true
);
StaticDashboardContainer.displayName = 'StaticDashboardContainer';


interface AdminUser {
  id: string;
  name: string;
  username: string;
  email: string;
  phone?: string;
  bio?: string;
  role: 'admin' | 'editor' | 'user';
  status: 'active' | 'inactive';
  submissions: number;
  karma: number;
  joined: string;
  avatarBg?: string;
  badges?: string[];
  isBanned?: boolean;
  banReason?: string;
}

const DEFAULT_ADMIN_USERS: AdminUser[] = [
  {
    id: 'user-1',
    name: 'Admin User',
    username: '@admin',
    email: 'admin@dealstry.com',
    role: 'admin',
    status: 'active',
    submissions: 24,
    karma: 1250,
    joined: 'Oct 15, 2024',
    avatarBg: 'linear-gradient(135deg,var(--primary),#fb923c)',
    badges: ['Super Admin', 'Staff', 'Verified Contributor']
  },
  {
    id: 'user-2',
    name: 'Rahul Anand',
    username: '@rahul_a',
    email: 'rahul.anand@gmail.com',
    role: 'editor',
    status: 'active',
    submissions: 48,
    karma: 2840,
    joined: 'Nov 02, 2024',
    avatarBg: 'linear-gradient(135deg,#8b5cf6,#a855f7)',
    badges: ['Staff Editor', 'Top Contributor', 'Deal Hunter']
  },
  {
    id: 'user-3',
    name: 'Priya Sharma',
    username: '@priya_s',
    email: 'priya.sharma@gmail.com',
    role: 'user',
    status: 'active',
    submissions: 12,
    karma: 620,
    joined: 'Dec 10, 2024',
    avatarBg: 'linear-gradient(135deg,#ec4899,#f43f5e)',
    badges: ['Coupon Master', 'Active Contributor']
  },
  {
    id: 'user-4',
    name: 'Arjun Verma',
    username: '@arjun_v',
    email: 'arjun.verma@gmail.com',
    role: 'user',
    status: 'active',
    submissions: 8,
    karma: 410,
    joined: 'Jan 05, 2025',
    avatarBg: 'linear-gradient(135deg,#10b981,#34d399)',
    badges: ['Verified Hunter']
  },
  {
    id: 'user-5',
    name: 'Sneha Kapoor',
    username: '@sneha_k',
    email: 'sneha.kapoor@gmail.com',
    role: 'user',
    status: 'inactive',
    submissions: 3,
    karma: 150,
    joined: 'Jan 18, 2025',
    avatarBg: 'linear-gradient(135deg,#64748b,#94a3b8)',
    badges: ['Community Member']
  },
  {
    id: 'user-6',
    name: 'Vikram Rao',
    username: '@vikram_r',
    email: 'vikram.rao@gmail.com',
    role: 'user',
    status: 'active',
    submissions: 0,
    karma: 50,
    joined: 'Jan 25, 2025',
    avatarBg: 'linear-gradient(135deg,#f59e0b,#fbbf24)',
    badges: ['New Explorer']
  },
  {
    id: 'user-7',
    name: 'Ananya Krishnan',
    username: '@ananya_k',
    email: 'ananya.k@gmail.com',
    role: 'user',
    status: 'active',
    submissions: 1,
    karma: 95,
    joined: 'Feb 01, 2025',
    avatarBg: 'linear-gradient(135deg,#0ea5e9,#38bdf8)',
    badges: ['Deal Scout']
  },
  {
    id: 'user-8',
    name: 'Rohit Malhotra',
    username: '@rohit_m',
    email: 'rohit.malhotra@gmail.com',
    role: 'user',
    status: 'active',
    submissions: 5,
    karma: 310,
    joined: 'Feb 10, 2025',
    avatarBg: 'linear-gradient(135deg,#6366f1,#818cf8)',
    badges: ['Active Contributor']
  },
  {
    id: 'user-9',
    name: 'Kavita Nair',
    username: '@kavita_n',
    email: 'kavita.nair@outlook.com',
    role: 'user',
    status: 'active',
    submissions: 9,
    karma: 540,
    joined: 'Feb 15, 2025',
    avatarBg: 'linear-gradient(135deg,#14b8a6,#2dd4bf)',
    badges: ['Coupon Master']
  },
  {
    id: 'user-10',
    name: 'Aman Gupta',
    username: '@aman_g',
    email: 'aman.gupta@dealstry.io',
    role: 'user',
    status: 'active',
    submissions: 14,
    karma: 820,
    joined: 'Feb 20, 2025',
    avatarBg: 'linear-gradient(135deg,#f97316,#fb923c)',
    badges: ['Loot Spotter', 'Top Contributor']
  },
  {
    id: 'user-11',
    name: 'Ritu Desai',
    username: '@ritu_d',
    email: 'ritu.desai@yahoo.com',
    role: 'user',
    status: 'active',
    submissions: 2,
    karma: 110,
    joined: 'Feb 24, 2025',
    avatarBg: 'linear-gradient(135deg,#d946ef,#e879f9)',
    badges: ['Community Member']
  },
  {
    id: 'user-12',
    name: 'Deepak Choudhary',
    username: '@deepak_c',
    email: 'deepak.choudhary@gmail.com',
    role: 'user',
    status: 'active',
    submissions: 6,
    karma: 390,
    joined: 'Feb 28, 2025',
    avatarBg: 'linear-gradient(135deg,#06b6d4,#22d3ee)',
    badges: ['Deal Scout']
  }
];

function getCombinedUsers(): AdminUser[] {
  if (typeof window === 'undefined') return DEFAULT_ADMIN_USERS;
  try {
    const raw = localStorage.getItem('dealstry_admin_users');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >0) return parsed;
    }
    localStorage.setItem('dealstry_admin_users', JSON.stringify(DEFAULT_ADMIN_USERS));
    return DEFAULT_ADMIN_USERS;
  } catch (_) {
    return DEFAULT_ADMIN_USERS;
  }
}

function saveCombinedUsers(users: AdminUser[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('dealstry_admin_users', JSON.stringify(users));
    window.dispatchEvent(new Event('storage'));
  } catch (_) {}
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSmartImporterOpen, setIsSmartImporterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Titles mapping
    const titles: Record<string, string> = {
      overview: 'Overview',
      deals: 'Deals Management',
      coupons: 'Coupons Management',
      stores: 'Stores Management',
      brands: 'Brands Management',
      categories: 'Categories Management',
      submissions: 'Submissions Review',
      'submit-deal-coupon': 'Submit Deal / Coupon',
      users: 'User Management',
      'user-detail': 'User Details & Edit',
      homepage: 'Homepage Builder',
      pages: 'Pages Manager',
      analytics: 'Analytics',
      newsletter: 'Newsletter',
      navigation: 'Navigation Menu',
      ads: 'Ad Slots',
      'design-system': 'Design System',
      'ui-elements': 'Builders',
      'vireo-viewer': 'Pages & UI Showcase',
      'header-builder': 'Header Builder',
      'footer-builder': 'Footer Builder',
      'deal-card-builder': 'Deal Card Builder',
      'notif-bar-builder': 'Notification Bar Builder',
      'side-elements': 'Side Elements Builder',
      'hero-builder': 'Hero Section Builder',
      'deal-detail-builder': 'Deal Detail Page Builder',
      'newsletter-popup': 'Newsletter Popup Builder',
      'breadcrumbs-builder': 'Breadcrumbs Builder',
      'countdown-builder': 'Countdown Timer Builder',
      'grid-list-builder': 'Deal Grid / List Builder',
      reviews: 'Reviews & Comments',
      calendar: 'Deal Calendar',
      'email-templates': 'Email Templates',
      rewards: 'Rewards & Payouts',
      affiliates: 'Affiliate Links',
      'import-export': 'Import / Export',
      roles: 'Roles & Permissions',
      'audit-log': 'Audit Log',
      settings: 'Site Settings',
      spotlights: 'Spotlight DC',
      'create-store': 'Add New Merchant Store',
      'create-deal': 'Create New Deal',
      'create-coupon': 'Create New Coupon',
      'create-brand': 'Add New Product Brand',
      'create-category': 'Add New Product Category'
    };

    // Forward declarations and state for store management
    let renderStoresTable: () =>void = () => {};
    let editStore: (slug: string) =>void = () => {};
    let toggleStoreStatus: (slug: string) =>void = () => {};
    let resetCreateStoreForm: () =>void = () => {};
    let editingStoreSlug: string | null = null;
    let pendingRemoveSlug: string | null = null;
    let renderSpotlightsTable: () =>void = () => {};
    let openSpotlightBuilder: (spotlightId?: string | null) =>void = () => {};
    let syncSpotlightLivePreview: () =>void = () => {};
    let editingSpotlightId: string | null = null;
    let initHeaderBuilder: () =>void = () => {};
    let initFooterBuilder: () =>void = () => {};

    // Forward declarations and state for brand management
    let renderBrandsTable: () =>void = () => {};
    let editBrand: (slug: string) =>void = () => {};
    let resetCreateBrandForm: () =>void = () => {};
    let editingBrandSlug: string | null = null;
    let pendingRemoveBrandSlug: string | null = null;
    let pendingRemoveBrandName: string | null = null;

    // Forward declarations and state for category management
    let renderCategoriesTable: () =>void = () => {};
    let editCategory: (slug: string) =>void = () => {};
    let resetCreateCategoryForm: () =>void = () => {};
    let editingCategorySlug: string | null = null;
    let pendingRemoveCategorySlug: string | null = null;
    let pendingRemoveCategoryName: string | null = null;

    // Forward declarations and state for deals management
    let renderDealsTable: () =>void = () => {};
    let editDeal: (dealId: string) =>void = () => {};
    let deleteDeal: (dealId: string) =>void = () => {};
    let resetCreateDealForm: () =>void = () => {};
    let syncDealLivePreview: () =>void = () => {};

    let selectedDealsAlphabet: string = 'ALL';
    let editingDealId: string | null = null;
    let pendingDeleteDealId: string | null = null;

    // Forward declarations and state for coupons management
    let selectedCouponAlphabet: string = 'ALL';
    let renderCouponsAlphabetBar: () =>void = () => {};
    let renderCouponsTable: () =>void = () => {};
    let openCreateCouponModal: (couponId?: string | null) =>void = () => {};
    let deleteCoupon: (couponId: string) =>void = () => {};
    let resetCouponModalForm: () =>void = () => {};
    let syncCouponLivePreview: () =>void = () => {};
    let editingCouponId: string | null = null;
    let pendingDeleteCouponId: string | null = null;
    let initSubmitDealCouponPage: () =>void = () => {};
    let renderUsersTable: () =>void = () => {};
    let initUserDetailPage: (userId?: string | null) =>void = () => {};
    let currentEditingUserId: string | null = null;
    let unifiedPageContext: 'deals' | 'coupons' | 'submissions' = 'submissions';
    let editingDealIdForUnified: string | null = null;
    let editingCouponIdForUnified: string | null = null;
    let setSubmitMode: (mode: 'deal' | 'coupon') =>void = () => {};
    let resetUnifiedForm: (context: 'deals' | 'coupons' | 'submissions') =>void = () => {};
    let configureUnifiedPage: (context: 'deals' | 'coupons' | 'submissions') =>void = () => {};
    let editCoupon: (couponId: string) =>void = () => {};
    let initNavigationPage: () =>void = () => {};

    // Navigation function
    const navigateTo = (pageId: string) => {

      // Sync URL query param for deep linking without page reload
      if (typeof window !== 'undefined') {
        try {
          const url = new URL(window.location.href);
          if (url.searchParams.get('page') !== pageId) {
            url.searchParams.set('page', pageId);
            if (pageId !== 'user-detail') {
              url.searchParams.delete('userId');
              url.searchParams.delete('id');
            }
            window.history.pushState({ page: pageId }, '', url.toString());
          }
        } catch (_) {}
      }

      // Toggle active page section (create-deal, create-coupon, and submit-deal-coupon share the same rich page content)
      container.querySelectorAll('.page-section').forEach((s) =>s.classList.remove('active'));
      const targetSectionId = (pageId === 'create-deal' || pageId === 'create-coupon') ? 'submit-deal-coupon' : pageId;
      const section = container.querySelector<HTMLElement>('#page-' + targetSectionId);
      if (section) section.classList.add('active');

      // Toggle active nav item
      const navHighlight = pageId === 'create-store' ? 'stores' : (pageId === 'create-deal') ? 'deals' : (pageId === 'create-coupon') ? 'coupons' : pageId === 'create-brand' ? 'brands' : pageId === 'create-category' ? 'categories' : pageId === 'submit-deal-coupon' ? 'submissions' : pageId === 'user-detail' ? 'users' : pageId;
      container.querySelectorAll('.nav-item').forEach((n) =>n.classList.remove('active'));
      container.querySelectorAll<HTMLElement>(`[data-page="${navHighlight}"]`).forEach((n) =>n.classList.add('active'));

      // Auto-expand parent sidebar section group if active nav item is inside one
      container.querySelectorAll<HTMLElement>(`.nav-item[data-page="${navHighlight}"]`).forEach((n) => {
        const parentGroup = n.closest<HTMLElement>('.sidebar-section-group');
        if (parentGroup && !parentGroup.classList.contains('is-open')) {
          parentGroup.classList.add('is-open');
          const lbl = parentGroup.previousElementSibling as HTMLElement | null;
          if (lbl?.classList.contains('is-collapsible')) {
            lbl.classList.add('is-open');
            const icon = lbl.querySelector<HTMLElement>('.sidebar-section-toggle-icon');
            if (icon) icon.textContent = '−';
          }
        }
      });

      // Expand/collapse UI Elements sidebar group
      const uiElementsIds = [
        'homepage', 'header-builder', 'footer-builder', 'deal-card-builder', 'notif-bar-builder',
        'side-elements', 'hero-builder', 'deal-detail-builder', 'newsletter-popup',
        'breadcrumbs-builder', 'countdown-builder', 'grid-list-builder'
      ];
      const uiGroup = container.querySelector<HTMLElement>('#sidebar-ui-elements-group');
      const uiChevron = container.querySelector<HTMLElement>('#ui-elements-chevron');
      if (uiGroup) {
        if (pageId === 'ui-elements') {
          const isCurrentlyOpen = uiGroup.style.display === 'flex';
          const nextOpen = !isCurrentlyOpen;
          uiGroup.style.display = nextOpen ? 'flex' : 'none';
          if (uiChevron) uiChevron.style.transform = nextOpen ? 'rotate(180deg)' : 'rotate(0deg)';
        } else if (uiElementsIds.includes(pageId)) {
          uiGroup.style.display = 'flex';
          if (uiChevron) uiChevron.style.transform = 'rotate(180deg)';
        }
      }

      // Expand/collapse Design System sidebar group
      const dsGroup = container.querySelector<HTMLElement>('#sidebar-design-system-group');
      const dsChevron = container.querySelector<HTMLElement>('#design-system-chevron');
      if (dsGroup && pageId === 'design-system') {
        const isCurrentlyOpen = dsGroup.style.display === 'flex';
        const nextOpen = !isCurrentlyOpen;
        dsGroup.style.display = nextOpen ? 'flex' : 'none';
        if (dsChevron) dsChevron.style.transform = nextOpen ? 'rotate(180deg)' : 'rotate(0deg)';
      }

      // Update titles
      const titleEl = container.querySelector<HTMLElement>('#page-title');
      const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
      if (titleEl) titleEl.textContent = titles[pageId] || 'Dashboard';
      if (crumbEl) {
        if (pageId === 'create-store') {
          crumbEl.innerHTML = '<span style="cursor:pointer;"onclick="showPage(\'stores\')">Stores</span> / Add Store';
        } else if (pageId === 'create-deal') {
          crumbEl.innerHTML = `<span style="cursor:pointer;"onclick="showPage('deals')">Deals</span> / ${editingDealIdForUnified ? 'Edit Deal' : 'Create Deal'}`;
        } else if (pageId === 'create-coupon') {
          crumbEl.innerHTML = `<span style="cursor:pointer;"onclick="showPage('coupons')">Coupons</span> / ${editingCouponIdForUnified ? 'Edit Coupon' : 'Create Coupon'}`;
        } else if (pageId === 'create-brand') {
          crumbEl.innerHTML = '<span style="cursor:pointer;"onclick="showPage(\'brands\')">Brands</span> / Add Brand';
        } else if (pageId === 'submit-deal-coupon') {
          crumbEl.innerHTML = '<span style="cursor:pointer;"onclick="showPage(\'submissions\')">Submissions</span> / Submit Deal or Coupon';
        } else if (pageId === 'user-detail') {
          crumbEl.innerHTML = '<span style="cursor:pointer;"onclick="showPage(\'users\')">Users</span> / User Details';
        } else {
          crumbEl.textContent = titles[pageId] || 'Overview';
        }
      }

      // Close mobile sidebar if open
      const sidebar = container.querySelector<HTMLElement>('#sidebar');
      if (sidebar && window.innerWidth <= 768) {
        sidebar.classList.remove('open');
      }

      if (pageId === 'overview') {
        setTimeout(() =>syncOverviewKpis(), 20);
      }
      if (pageId === 'stores') {
        setTimeout(() =>renderStoresTable(), 20);
      }
      if (pageId === 'brands') {
        setTimeout(() =>renderBrandsTable(), 20);
      }
      if (pageId === 'spotlights') {
        setTimeout(() =>renderSpotlightsTable(), 20);
      }
      if (pageId === 'categories') {
        setTimeout(() =>renderCategoriesTable(), 20);
      }
      if (pageId === 'create-category' && !editingCategorySlug) {
        resetCreateCategoryForm();
      }
      if (pageId === 'create-store' && !editingStoreSlug) {
        resetCreateStoreForm();
      }
      if (pageId === 'create-brand' && !editingBrandSlug) {
        resetCreateBrandForm();
      }
      if (pageId === 'deals') {
        setTimeout(() =>renderDealsTable(), 20);
      }
      if (pageId === 'coupons') {
        setTimeout(() => {
          renderCouponsAlphabetBar();
          renderCouponsTable();
        }, 20);
      }
      if (pageId === 'create-deal') {
        unifiedPageContext = 'deals';
        setTimeout(() =>configureUnifiedPage('deals'), 20);
      }
      if (pageId === 'create-coupon') {
        unifiedPageContext = 'coupons';
        setTimeout(() =>configureUnifiedPage('coupons'), 20);
      }
      if (pageId === 'submit-deal-coupon') {
        unifiedPageContext = 'submissions';
        setTimeout(() =>configureUnifiedPage('submissions'), 20);
      }
      if (pageId === 'header-builder') {
        setTimeout(() =>initHeaderBuilder(), 20);
      }
      if (pageId === 'footer-builder') {
        setTimeout(() =>initFooterBuilder(), 20);
      }
      if (pageId === 'ads') {
        setTimeout(() =>initAdsPage(), 20);
      }
      if (pageId === 'navigation') {
        setTimeout(() =>initNavigationPage(), 20);
      }
      if (pageId === 'users') {
        setTimeout(() =>renderUsersTable(), 20);
      }
      if (pageId === 'user-detail') {
        setTimeout(() =>initUserDetailPage(), 20);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Expose showPage globally for inline HTML onclick calls
    (window as any).__adminNavigateTo = navigateTo;
    (window as any).showPage = (pageId: string) => {
      navigateTo(pageId);
    };
    (window as any).showUserDetail = (userId: string) => {
      currentEditingUserId = userId;
      if (typeof window !== 'undefined') {
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('page', 'user-detail');
          url.searchParams.set('userId', userId);
          window.history.pushState({ page: 'user-detail', userId }, '', url.toString());
        } catch (_) {}
      }
      navigateTo('user-detail');
      initUserDetailPage(userId);
    };
    (window as any).resetCreateCategoryForm = () =>resetCreateCategoryForm();
    (window as any).renderCategoriesTable = () =>renderCategoriesTable();
    (window as any).renderDealsTable = () =>renderDealsTable();
    (window as any).editDeal = (id: string) =>editDeal(id);
    (window as any).deleteDeal = (id: string) =>deleteDeal(id);
    (window as any).resetCreateDealForm = () =>resetCreateDealForm();
    (window as any).renderCouponsTable = () =>renderCouponsTable();
    (window as any).editCoupon = (id: string) =>editCoupon(id);
    (window as any).resetUnifiedForm = (ctx: any) =>resetUnifiedForm(ctx);
    (window as any).deleteCoupon = (id: string) =>deleteCoupon(id);

    // Handle browser back/forward buttons
    const handlePopState = () => {
      const sp = new URLSearchParams(window.location.search);
      const page = sp.get('page') || 'overview';
      if (titles[page]) {
        container.querySelectorAll('.page-section').forEach((s) =>s.classList.remove('active'));
        const targetSectionId = (page === 'create-deal' || page === 'create-coupon') ? 'submit-deal-coupon' : page;
        const section = container.querySelector<HTMLElement>('#page-' + targetSectionId);
        if (section) section.classList.add('active');
        const navHighlight = page === 'create-store' ? 'stores' : (page === 'create-deal') ? 'deals' : (page === 'create-coupon') ? 'coupons' : page === 'submit-deal-coupon' ? 'submissions' : page;
        container.querySelectorAll('.nav-item').forEach((n) =>n.classList.remove('active'));
        const navItem = container.querySelector<HTMLElement>(`[data-page="${navHighlight}"]`);
        if (navItem) navItem.classList.add('active');
        const titleEl = container.querySelector<HTMLElement>('#page-title');
        const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
        if (titleEl) titleEl.textContent = titles[page] || 'Dashboard';
        if (crumbEl) {
          if (page === 'create-store') {
            crumbEl.innerHTML = '<span style="cursor:pointer;"onclick="showPage(\'stores\')">Stores</span> / Add Store';
          } else if (page === 'create-deal') {
            crumbEl.innerHTML = `<span style="cursor:pointer;"onclick="showPage('deals')">Deals</span> / ${editingDealIdForUnified ? 'Edit Deal' : 'Create Deal'}`;
          } else if (page === 'create-coupon') {
            crumbEl.innerHTML = `<span style="cursor:pointer;"onclick="showPage('coupons')">Coupons</span> / ${editingCouponIdForUnified ? 'Edit Coupon' : 'Create Coupon'}`;
          } else if (page === 'submit-deal-coupon') {
            crumbEl.innerHTML = '<span style="cursor:pointer;"onclick="showPage(\'submissions\')">Submissions</span> / Submit Deal or Coupon';
          } else {
            crumbEl.textContent = titles[page] || 'Overview';
          }
        }
        if (page === 'create-deal') {
          unifiedPageContext = 'deals';
          configureUnifiedPage('deals');
        } else if (page === 'create-coupon') {
          unifiedPageContext = 'coupons';
          configureUnifiedPage('coupons');
        } else if (page === 'submit-deal-coupon') {
          unifiedPageContext = 'submissions';
          configureUnifiedPage('submissions');
        }
      }
    };
    window.addEventListener('popstate', handlePopState);

    // Check URL parameters on mount
    const searchParams = new URLSearchParams(window.location.search);
    const initialPage = searchParams.get('page') || searchParams.get('view');
    if (initialPage && titles[initialPage]) {
      navigateTo(initialPage);
    }

    // ============================================================
    // STORES MANAGEMENT DATA TABLE & A-Z ALPHABET FILTER SYSTEM
    // ============================================================
    let currentAlphabet = 'ALL';
    let currentSearch = '';
    let currentStatus = 'all';
    let currentCategory = 'all';
    let currentPage = 1;
    const pageSize = 10;
    // (editingStoreSlug and pendingRemoveSlug moved to top scope)

    const defaultMockStores = STORES.map((s) => {
      const landing = STORE_LANDING_DATA[s.slug];
      return {
        id: s.slug,
        name: s.name,
        slug: s.slug,
        websiteUrl: s.websiteUrl || 'https://www.google.com',
        logo: s.logo || '',
        banner: (s as any).banner || '',
        desc: s.description || 'Verified merchant retailer on Dealstry',
        category: s.category || 'Fashion & Apparel',
        categoryTags: landing?.categoriesList || [s.category || 'Fashion & Apparel', 'Top Deals'],
        brandsList: landing?.brandsList || ['All Brands', 'Nike', 'Adidas', 'Puma'],
        brandRelationshipTier: landing?.brandRelationshipTier || 'Multi-Brand Fashion & Lifestyle Hub',
        flagshipBrand: landing?.flagshipBrand || 'Nike, Adidas',
        cashbackText: landing?.cashbackHeadline || s.cashbackText || 'Up to 8.5% Real Cashback',
        trackingTime: landing?.cashbackSubtext || 'Automatically tracked in 24 hours',
        dealCount: s.dealCount || 24,
        isFeatured: s.featured ?? true,
        isVerified: true,
        status: 'active',
        customHtml: landing?.customHtml || '',
        customHtmlPlacement: landing?.customHtmlPlacement || 'sidebar',
        sidebarAd: landing?.sidebarAd || {
          enabled: true,
          format: 'image',
          imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=80',
          title: `${s.name} Mega Sale Promo`,
          badge: 'SPONSORED PROMO',
          clickUrl: s.websiteUrl || 'https://www.google.com'
        },
        about: landing?.about || {
          headline: `About ${s.name} — Offers, Coupons & Savings Guide`,
          summary: `${s.name} is one of India's favorite shopping destinations.`,
          shoppingTips: ['Always check Dealstry before placing an order.'],
          shippingAndReturns: 'Standard delivery and returns.'
        },
        bankOffers: landing?.bankOffers || [
          { bank: 'HDFC Bank', cardType: 'Credit & Debit Cards', discount: '10% INSTANT OFF', title: '10% Instant Discount on Minimum Spend', minSpend: '₹2,499', code: 'HDFCSAVE', terms: 'Applicable on select credit/debit cards' }
        ],
        faqs: landing?.faqs || [
          { question: `How do I apply coupon codes on ${s.name}?`, answer: `Select any verified coupon from the Dealstry ${s.name} page, click "Show Coupon Code", and paste it during checkout.` },
          { question: `How is cashback tracked for ${s.name}?`, answer: `When you click out from Dealstry, your tracking cookie is activated and credited into your wallet in 24 hours.` }
        ]
      };
    });

    const getCombinedStores = () => {
      try {
        const custom = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
        const deletedSlugs = JSON.parse(localStorage.getItem('dealstry_deleted_stores') || '[]');
        const customSlugs = new Set(custom.map((c: any) =>c.slug?.toLowerCase()));
        const merged = [...custom];
        defaultMockStores.forEach((ms) => {
          if (!customSlugs.has(ms.slug.toLowerCase()) && !deletedSlugs.includes(ms.slug.toLowerCase())) {
            merged.push(ms);
          }
        });
        return merged;
      } catch (_) {
        return defaultMockStores;
      }
    };

    // ============================================================
    // STORES CSV IMPORT / EXPORT & TEMPLATE ENGINE
    // ============================================================
    let parsedImportStores: any[] = [];
    let parsedImportBrands: any[] = [];
    let parsedImportCategories: any[] = [];
    let currentSubmissionType: 'deal' | 'coupon' = 'deal';

    const escapeCsv = (val: any) => {
      if (val === null || val === undefined) return '""';
      const str = String(val);
      return `"${str.replace(/"/g, '""')}"`;
    };

    const downloadStoresCsvTemplate = () => {
      const templateHeaders = [
        'store_name', 'store_slug', 'website_url', 'logo_url', 'banner_url',
        'tagline', 'primary_category', 'target_audience', 'is_featured', 'is_verified',
        'status', 'brand_relationship_tier', 'flagship_brands', 'associated_brands',
        'categories_list', 'affiliate_network', 'sub_id', 'deep_link_prefix',
        'cashback_headline', 'cashback_tracking_time', 'bank_offers', 'similar_stores',
        'about_headline', 'about_summary', 'about_shopping_tips', 'about_shipping_returns',
        'faqs', 'custom_html', 'custom_html_placement', 'sidebar_ad_enabled',
        'sidebar_ad_title', 'sidebar_ad_badge', 'sidebar_ad_image', 'sidebar_ad_url'
      ];

      const sampleRows = [
        [
          'Myntra', 'myntra', 'https://www.myntra.com',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120',
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
          'India\'s ultimate fashion & lifestyle hub featuring 7,000+ top brands',
          'Fashion & Apparel', 'All Shoppers', 'true', 'true', 'active',
          'Multi-Brand Fashion & Lifestyle Hub', 'Nike, Roadster, HRX',
          'Nike; Adidas; Puma; Levi\'s; H&M; Zara; Tommy Hilfiger; Biba',
          'Accessories; Activewear; Backpacks; Bags; Clothing; Footwear; Watches; Jewelry',
          'Cuelinks Express', 'dealstry_myntra', 'https://cuelinks.com/link?url=',
          'Up to 8.5% Real Cashback via Dealstry', 'Automatically tracked in 24 hours & paid to UPI / Bank Account',
          'HDFC Bank|Credit & Debit Cards|10% INSTANT OFF|10% Instant Discount on Minimum Spend|₹2,499|HDFCSAVE|Valid on all cards; ICICI Bank|Net Banking|FLAT ₹300 OFF|Flat ₹300 Instant Cashback on Cart Values above ₹1,999|₹1,999|ICICIDLS|Once per registered user',
          'ajio; flipkart; tata-cliq; nykaa',
          'About Myntra — India\'s Premier Online Fashion Destination',
          'Myntra is India\'s leading online fashion destination with verified promo codes, curated collections and genuine brand guarantees.',
          'Shop during Big Fashion Festival for flat 70% off; Stack bank cards with promo codes for combined savings; Join Myntra Insider for free express shipping',
          'Free delivery on orders above ₹1199. 14-day hassle-free doorstep returns and quick exchanges.',
          'How do I redeem a Myntra coupon?|Copy code on Dealstry and paste it in promo box during checkout.; Can I earn real cashback on Myntra?|Yes, real cashback tracks automatically in 24 hours and can be withdrawn via UPI or bank transfer.',
          '', 'sidebar', 'true', 'Myntra End of Reason Sale', 'SPONSORED PROMO',
          'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600',
          'https://www.myntra.com/sale'
        ],
        [
          'Croma', 'croma', 'https://www.croma.com',
          'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=120',
          'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=1200',
          'Tata\'s trusted electronics retail chain with genuine brand warranty & same-day store pickup',
          'Electronics & Mobiles', 'Tech Enthusiasts & Gadget Shoppers', 'true', 'true', 'active',
          'Authorized Electronics Mega Retailer', 'Apple, Samsung, Sony, boAt',
          'Apple; Samsung; Sony; boAt; OnePlus; LG; Dell; HP; JBL; Philips',
          'Smartphones; Laptops; Audio & Headphones; Smart TVs; Wearables; Home Appliances',
          'EarnKaro Direct', 'dealstry_croma', 'https://earnkaro.com/link?url=',
          'Up to 4.2% Real Cashback via Dealstry', 'Tracked within 36 hours into wallet',
          'SBI Card|Credit Card EMI|FLAT ₹1,500 OFF|Instant ₹1,500 Discount on Laptops & Smart TVs above ₹25,000|₹25,000|SBICROMA|Valid on 6-month & 9-month EMI; Axis Bank|Credit Card|FLAT ₹750 OFF|Flat ₹750 Off on Audio & Smartwatches|₹5,000|AXISAUDIO|Valid once per card',
          'amazon; flipkart; reliance-digital',
          'About Croma — The Electronics Destination',
          'Croma by Tata is one of India\'s largest specialty consumer electronics and durables chains with 400+ stores across 130+ cities.',
          'Look for Tatacliq / Croma exchange offers on old smartphones; Avail no-cost EMI on major credit cards; Verify Dealstry coupon code for instant basket deduction',
          'Free shipping across India on orders above ₹999. In-store pickup available within 2 hours.',
          'Does Croma provide official manufacturer warranty?|Yes, 100% genuine brand warranty applies to every purchase.; Can coupons be stacked with card EMI?|Yes, select seasonal promo codes can be combined with bank card EMI offers.',
          '', 'sidebar', 'true', 'Croma Fest Special', 'TATA ASSURED',
          'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=600',
          'https://www.croma.com'
        ],
        [
          'Nykaa', 'nykaa', 'https://www.nykaa.com',
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=120',
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200',
          'Your premier beauty and cosmetics paradise with 100% authentic luxury & drugstore brands',
          'Beauty & Wellness', 'Beauty, Skincare & Luxury Shoppers', 'true', 'true', 'active',
          'Premier Multi-Brand Beauty & Luxury Hub', 'MAC, Maybelline, L\'Oreal, Huda Beauty',
          'MAC; Maybelline; L\'Oreal; Huda Beauty; Clinique; The Ordinary; Nykaa Cosmetics; Minimalist',
          'Makeup; Skincare; Haircare; Fragrances; Bath & Body; Luxury Beauty; Wellness',
          'Cuelinks Express', 'dealstry_nykaa', 'https://cuelinks.com/link?url=',
          'Up to 7.0% Real Cashback via Dealstry', 'Tracked within 24 hours into Dealstry wallet',
          'Kotak Bank|Debit & Credit Cards|FLAT ₹250 OFF|Flat ₹250 Off on Minimum Order of ₹1,499|₹1,499|KOTAKNYK|Valid on beauty orders; OneCard|Credit Card|10% INSTANT OFF|10% Instant Discount on Cart Value above ₹2,000|₹2,000|ONECARDNYK|Max discount ₹350',
          'myntra; purplle; tira; sephora',
          'About Nykaa Online Beauty Store',
          'Nykaa is India\'s leading beauty and personal care retailer, bringing over 2,400+ authentic brands directly to your doorstep.',
          'Shop during the Pink Friday Sale for up to 50% off sitewide; Grab free samples with orders above ₹1,500; Check Dealstry for verified first-order promo codes',
          'Free standard shipping on orders above ₹499. Easy 15-day return policy for unopened items.',
          'Are all beauty products on Nykaa genuine?|Yes, Nykaa sources directly from authorized brand distributors.; How does cashback work on Nykaa?|Click Shop Now on Dealstry, complete your purchase, and cashback is credited within 24 hours.',
          '', 'sidebar', 'true', 'Nykaa Pink Beauty Sale', 'HOT DEALS',
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600',
          'https://www.nykaa.com'
        ]
      ];

      const csvContent = [
        templateHeaders.map(escapeCsv).join(','),
        ...sampleRows.map(r =>r.map(escapeCsv).join(','))
      ].join('\r\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dealstry_stores_template.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Dealstry Stores CSV template downloaded! Open in Excel or Google Sheets.', 'success');
    };

    const parseCsvRows = (text: string): string[][] => {
      const rows: string[][] = [];
      let currentRow: string[] = [];
      let currentField = '';
      let insideQuotes = false;

      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const nextChar = text[i + 1];

        if (insideQuotes) {
          if (char === '"') {
            if (nextChar === '"') {
              currentField += '"';
              i++;
            } else {
              insideQuotes = false;
            }
          } else {
            currentField += char;
          }
        } else {
          if (char === '"') {
            insideQuotes = true;
          } else if (char === ',') {
            currentRow.push(currentField);
            currentField = '';
          } else if (char === '\r') {
            if (nextChar === '\n') i++;
            currentRow.push(currentField);
            rows.push(currentRow);
            currentRow = [];
            currentField = '';
          } else if (char === '\n') {
            currentRow.push(currentField);
            rows.push(currentRow);
            currentRow = [];
            currentField = '';
          } else {
            currentField += char;
          }
        }
      }
      if (currentField || currentRow.length >0) {
        currentRow.push(currentField);
        rows.push(currentRow);
      }
      return rows.filter((r) =>r.some((cell) =>cell.trim().length >0));
    };

    const parseStoresCsv = (csvText: string): any[] => {
      const rows = parseCsvRows(csvText);
      if (rows.length < 2) return [];

      const rawHeaders = rows[0];
      const headers = rawHeaders.map((h) =>h.trim().toLowerCase().replace(/[^a-z0-9]/g, ''));

      const stores: any[] = [];

      for (let r = 1; r < rows.length; r++) {
        const row = rows[r];
        const data: Record<string, string> = {};
        headers.forEach((h, idx) => {
          data[h] = (row[idx] || '').trim();
        });

        const name = data.storename || data.name || data.store || '';
        if (!name) continue;

        const slug = (data.storeslug || data.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')).toLowerCase();
        const websiteUrl = data.websiteurl || data.url || 'https://www.google.com';
        const logo = data.logourl || data.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';
        const banner = data.bannerurl || data.banner || '';
        const desc = data.tagline || data.desc || data.description || `${name} verified merchant on Dealstry`;
        const category = data.primarycategory || data.category || 'Fashion & Apparel';
        const targetAudience = data.targetaudience || data.audience || 'All Shoppers';
        const isFeatured = data.isfeatured ? data.isfeatured.toLowerCase() === 'true' || data.isfeatured === '1' : true;
        const isVerified = data.isverified ? data.isverified.toLowerCase() === 'true' || data.isverified === '1' : true;
        const status = data.status ? (data.status.toLowerCase() === 'draft' ? 'draft' : 'active') : 'active';

        const brandRelationshipTier = data.brandrelationshiptier || data.brandtier || 'Multi-Brand Retailer';
        const flagshipBrand = data.flagshipbrands || data.flagshipbrand || '';

        const rawBrands = data.associatedbrands || data.brandslist || data.brands || '';
        const brandsList = rawBrands ? rawBrands.split(/[;,]/).map((b) =>b.trim()).filter(Boolean) : ['All Brands', name];

        const rawCategories = data.categorieslist || data.categorytags || data.categories || '';
        const categoryTags = rawCategories ? rawCategories.split(/[;,]/).map((c) =>c.trim()).filter(Boolean) : [category, 'Top Deals'];

        const affiliateNetwork = data.affiliatenetwork || data.network || 'Cuelinks Express';
        const subId = data.subid || `dealstry_${slug}`;
        const deepLinkPrefix = data.deeplinkprefix || data.deeplink || '';
        const cashback = data.cashbackheadline || data.cashbacktext || data.cashback || 'Up to 5% Cashback';
        const trackingTime = data.cashbacktrackingtime || data.trackingtime || 'Automatically tracked in 24 hours';

        // Bank Offers
        const rawBankOffers = data.bankoffers || '';
        const bankOffers: any[] = [];
        if (rawBankOffers) {
          const items = rawBankOffers.split(';');
          items.forEach((item) => {
            const parts = item.split('|').map((p) =>p.trim());
            if (parts.length >0 && parts[0]) {
              bankOffers.push({
                bank: parts[0] || 'HDFC Bank',
                cardType: parts[1] || 'Credit & Debit Cards',
                discount: parts[2] || '10% INSTANT OFF',
                title: parts[3] || `${parts[0]} Instant Discount`,
                minSpend: parts[4] || '₹2,499',
                code: parts[5] || undefined,
                terms: parts[6] || undefined,
                labels: {}
              });
            }
          });
        }
        if (bankOffers.length === 0) {
          bankOffers.push({
            bank: 'HDFC Bank',
            cardType: 'Credit & Debit Cards',
            discount: '10% INSTANT OFF',
            title: `10% Instant Discount on ${name}`,
            minSpend: '₹2,499',
            code: 'HDFCSAVE',
            terms: 'Valid on select credit & debit cards',
            labels: {}
          });
        }

        // Similar stores
        const rawSimilar = data.similarstores || '';
        const similarStores = rawSimilar ? rawSimilar.split(/[;,]/).map((s) =>s.trim().toLowerCase()).filter(Boolean) : ['ajio', 'flipkart', 'tata-cliq'];

        // About Store
        const aboutHeadline = data.aboutheadline || `About ${name} — Offers, Coupons & Savings Guide`;
        const aboutSummary = data.aboutsummary || `${name} is one of India's favorite shopping destinations for ${category}. With Dealstry, you get verified coupon codes, cashback tracking, and exclusive discounts tested every single day.`;
        const rawTips = data.aboutshoppingtips || data.shoppingtips || '';
        const shoppingTips = rawTips ? rawTips.split(';').map((t) =>t.trim()).filter(Boolean) : [
          `Always check Dealstry before placing an order on ${name} to grab hand-tested coupon codes.`,
          'Look for partner bank card tie-ups to stack with promo codes for combined savings.'
        ];
        const shippingAndReturns = data.aboutshippingreturns || data.shippingreturns || `${name} provides fast, reliable delivery across all major Indian cities and standard customer-friendly return/replacement guarantees.`;

        // FAQs
        const rawFaqs = data.faqs || '';
        const faqs: any[] = [];
        if (rawFaqs) {
          const items = rawFaqs.split(';');
          items.forEach((item) => {
            const parts = item.split('|').map((p) =>p.trim());
            if (parts.length >= 2 && parts[0] && parts[1]) {
              faqs.push({ question: parts[0], answer: parts[1] });
            }
          });
        }
        if (faqs.length === 0) {
          faqs.push(
            { question: `How do I find verified coupon codes for ${name}?`, answer: `All coupons and deals for ${name} on Dealstry are hand-verified daily. Click "Show Coupon Code"to copy the code and apply it at checkout.` },
            { question: `Can I earn cashback on ${name} via Dealstry?`, answer: `Yes! When you click through Dealstry to shop at ${name}, your visit is attributed to your account and cashback is automatically tracked into your Dealstry wallet.` }
          );
        }

        const customHtml = data.customhtml || undefined;
        const customHtmlPlacement = (data.customhtmlplacement as any) || 'sidebar';

        const isAdEnabled = data.sidebaradenabled ? data.sidebaradenabled.toLowerCase() === 'true' || data.sidebaradenabled === '1' : true;
        const sidebarAd = {
          enabled: isAdEnabled,
          format: 'image',
          title: data.sidebaradtitle || `${name} Promo Special`,
          badge: data.sidebaradbadge || 'SPONSORED PROMO',
          imageUrl: data.sidebaradimage || logo,
          clickUrl: data.sidebaradurl || websiteUrl
        };

        const sectionVisibility = {
          identity: true,
          categories: true,
          affiliate: true,
          bankOffers: true,
          similarStores: true,
          about: true,
          aboutStore: true,
          faqs: true,
          customHtml: Boolean(customHtml),
          sidebarAds: isAdEnabled,
          brands: true
        };

        stores.push({
          id: slug,
          name,
          slug,
          websiteUrl,
          logo,
          banner,
          desc,
          tagline: desc,
          category,
          targetAudience,
          brandRelationshipTier,
          flagshipBrand,
          brandsList,
          categoryTags,
          affiliateNetwork,
          subId,
          deepLinkPrefix,
          cashbackText: cashback,
          trackingTime,
          isFeatured,
          isVerified,
          status,
          dealCount: 18,
          bankOffers,
          similarStores,
          about: {
            headline: aboutHeadline,
            summary: aboutSummary,
            shoppingTips,
            shippingAndReturns
          },
          faqs,
          customHtml,
          customHtmlPlacement,
          sidebarAd,
          sectionVisibility
        });
      }

      return stores;
    };

    const renderStoresExportChecklist = (searchTerm: string = '') => {
      const containerEl = container.querySelector<HTMLElement>('#stores-export-checklist');
      if (!containerEl) return;
      const allStores = getCombinedStores();
      const q = searchTerm.toLowerCase().trim();

      const filtered = allStores.filter((s: any) => {
        if (!q) return true;
        return (s.name && s.name.toLowerCase().includes(q)) || (s.slug && s.slug.toLowerCase().includes(q));
      });

      if (filtered.length === 0) {
        containerEl.innerHTML = '<div style="padding:16px;text-align:center;color:var(--n400);font-size:12px;">No stores match your search</div>';
        return;
      }

      containerEl.innerHTML = filtered.map((s: any) => {
        const initial = (s.name || 'S').charAt(0).toUpperCase();
        return `
          <label class="stores-export-item"style="display:flex;align-items:center;gap:10px;padding:6px 10px;border-radius:4px;background:#fff;border:1px solid var(--n200);cursor:pointer;transition:all 0.15s ease;"onmouseover="this.style.background='var(--n50)'"onmouseout="this.style.background='#fff'">
            <input type="checkbox"class="stores-export-cb"value="${s.slug}"checked style="cursor:pointer;" />
            <div style="width:24px;height:24px;border-radius:4px;background:#0052cc;color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0;">${initial}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:12px;font-weight:700;color:var(--n900);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.name}</div>
              <div style="font-size:10px;color:var(--n500);">${s.category || 'Merchant'} • ${s.slug}</div>
            </div>
            <span class="badge ${s.status === 'draft' ? 'badge-amber' : 'badge-green'}"style="font-size:9px;text-transform:uppercase;">${s.status || 'active'}</span>
          </label>
        `;
      }).join('');

      updateStoresExportCount();
    };

    const updateStoresExportCount = () => {
      const label = container.querySelector<HTMLElement>('#stores-export-count-label');
      if (!label) return;
      const allCb = container.querySelectorAll<HTMLInputElement>('.stores-export-cb');
      const checkedCb = container.querySelectorAll<HTMLInputElement>('.stores-export-cb:checked');
      label.textContent = `Selected: ${checkedCb.length} of ${allCb.length} stores`;
    };

    const exportStoresToCsv = (selectedSlugs: string[], isFullSchema: boolean = true) => {
      const allStores = getCombinedStores();
      const storesToExport = allStores.filter((s: any) =>selectedSlugs.includes(s.slug?.toLowerCase()));

      if (storesToExport.length === 0) {
        showToast('No stores selected for export.', 'error');
        return;
      }

      let headers: string[] = [];
      let rows: string[][] = [];

      if (isFullSchema) {
        headers = [
          'store_name', 'store_slug', 'website_url', 'logo_url', 'banner_url',
          'tagline', 'primary_category', 'target_audience', 'is_featured', 'is_verified',
          'status', 'brand_relationship_tier', 'flagship_brands', 'associated_brands',
          'categories_list', 'affiliate_network', 'sub_id', 'deep_link_prefix',
          'cashback_headline', 'cashback_tracking_time', 'bank_offers', 'similar_stores',
          'about_headline', 'about_summary', 'about_shopping_tips', 'about_shipping_returns',
          'faqs', 'custom_html', 'custom_html_placement', 'sidebar_ad_enabled',
          'sidebar_ad_title', 'sidebar_ad_badge', 'sidebar_ad_image', 'sidebar_ad_url'
        ];

        rows = storesToExport.map((s: any) => {
          const bankOffersStr = (s.bankOffers || []).map((b: any) => `${b.bank || ''}|${b.cardType || ''}|${b.discount || ''}|${b.title || ''}|${b.minSpend || ''}|${b.code || ''}|${b.terms || ''}`).join('; ');
          const faqsStr = (s.faqs || []).map((f: any) => `${f.question || ''}|${f.answer || ''}`).join('; ');
          const tipsStr = (s.about?.shoppingTips || []).join('; ');

          return [
            escapeCsv(s.name || ''),
            escapeCsv(s.slug || ''),
            escapeCsv(s.websiteUrl || ''),
            escapeCsv(s.logo || ''),
            escapeCsv(s.banner || ''),
            escapeCsv(s.tagline || s.desc || ''),
            escapeCsv(s.category || 'Fashion & Apparel'),
            escapeCsv(s.targetAudience || 'All Shoppers'),
            escapeCsv(s.isFeatured ? 'true' : 'false'),
            escapeCsv(s.isVerified ? 'true' : 'false'),
            escapeCsv(s.status || 'active'),
            escapeCsv(s.brandRelationshipTier || ''),
            escapeCsv(s.flagshipBrand || ''),
            escapeCsv((s.brandsList || []).join('; ')),
            escapeCsv((s.categoryTags || []).join('; ')),
            escapeCsv(s.affiliateNetwork || 'Cuelinks Express'),
            escapeCsv(s.subId || ''),
            escapeCsv(s.deepLinkPrefix || ''),
            escapeCsv(s.cashbackText || ''),
            escapeCsv(s.trackingTime || ''),
            escapeCsv(bankOffersStr),
            escapeCsv((s.similarStores || []).join('; ')),
            escapeCsv(s.about?.headline || ''),
            escapeCsv(s.about?.summary || ''),
            escapeCsv(tipsStr),
            escapeCsv(s.about?.shippingAndReturns || ''),
            escapeCsv(faqsStr),
            escapeCsv(s.customHtml || ''),
            escapeCsv(s.customHtmlPlacement || 'sidebar'),
            escapeCsv(s.sidebarAd?.enabled ? 'true' : 'false'),
            escapeCsv(s.sidebarAd?.title || ''),
            escapeCsv(s.sidebarAd?.badge || ''),
            escapeCsv(s.sidebarAd?.imageUrl || ''),
            escapeCsv(s.sidebarAd?.clickUrl || '')
          ];
        });
      } else {
        headers = ['store_name', 'store_slug', 'website_url', 'primary_category', 'cashback_headline', 'status', 'is_featured', 'is_verified'];
        rows = storesToExport.map((s: any) => [
          escapeCsv(s.name || ''),
          escapeCsv(s.slug || ''),
          escapeCsv(s.websiteUrl || ''),
          escapeCsv(s.category || ''),
          escapeCsv(s.cashbackText || ''),
          escapeCsv(s.status || 'active'),
          escapeCsv(s.isFeatured ? 'true' : 'false'),
          escapeCsv(s.isVerified ? 'true' : 'false')
        ]);
      }

      const csvContent = [
        headers.join(','),
        ...rows.map((r) =>r.join(','))
      ].join('\r\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dealstry_stores_export_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Exported ${storesToExport.length} stores to CSV successfully!`, 'success');
    };

    const processStoresCsvFile = (file: File) => {
      if (!file) return;
      if (!file.name.endsWith('.csv') && file.type !== 'text/csv' && !file.type.includes('comma-separated-values')) {
        showToast('Please upload a valid .csv file', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (!text) {
          showToast('The selected CSV file is empty.', 'error');
          return;
        }

        parsedImportStores = parseStoresCsv(text);
        if (parsedImportStores.length === 0) {
          showToast('No valid stores found in CSV. Please verify column headers against template.', 'error');
          return;
        }

        const fileInfo = container.querySelector<HTMLElement>('#stores-import-file-info');
        const filenameEl = container.querySelector<HTMLElement>('#stores-import-filename');
        const filesizeEl = container.querySelector<HTMLElement>('#stores-import-filesize');
        const rowCountEl = container.querySelector<HTMLElement>('#stores-import-row-count');
        const previewList = container.querySelector<HTMLElement>('#stores-import-preview-list');
        const confirmBtn = container.querySelector<HTMLButtonElement>('#btn-confirm-import-stores');

        if (filenameEl) filenameEl.textContent = file.name;
        if (filesizeEl) filesizeEl.textContent = `${(file.size / 1024).toFixed(1)} KB`;
        if (rowCountEl) rowCountEl.textContent = `${parsedImportStores.length} Stores Detected`;

        if (previewList) {
          previewList.innerHTML = parsedImportStores.slice(0, 15).map((s) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 8px;border-bottom:1px solid var(--n100);">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-weight:700;color:var(--n900);font-size:12px;">${s.name}</span>
                <span style="color:var(--n500);font-size:11px;">(${s.slug})</span>
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                <span class="badge badge-purple"style="font-size:10px;">${s.category}</span>
                <span style="font-size:10px;color:var(--n500);">${(s.brandsList || []).length} brands • ${(s.bankOffers || []).length} bank offers</span>
              </div>
            </div>
          `).join('');
          if (parsedImportStores.length >15) {
            previewList.innerHTML += `<div style="text-align:center;padding:6px;color:var(--n400);font-size:11px;font-style:italic;">+ ${parsedImportStores.length - 15} more stores</div>`;
          }
        }

        if (fileInfo) fileInfo.style.display = 'block';
        if (confirmBtn) {
          confirmBtn.disabled = false;
          confirmBtn.style.opacity = '1';
          confirmBtn.style.cursor = 'pointer';
        }

        showToast(`Parsed ${parsedImportStores.length} stores ready to import!`, 'info');
      };

      reader.readAsText(file, 'UTF-8');
    };
    const downloadBrandsCsvTemplate = () => {
      const templateHeaders = [
        'brand_name', 'brand_slug', 'website_url', 'logo_url', 'banner_url',
        'tagline', 'category', 'status', 'is_featured', 'stockists', 'deal_campaigns', 'about_brand'
      ];

      const sampleRows = [
        [
          'Nike', 'nike', 'https://www.nike.com/in',
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120',
          'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=1200',
          'Just Do It. Athletic footwear and apparel',
          'Footwear & Sportswear', 'active', 'true',
          'Myntra; Ajio; Flipkart; Amazon India',
          'Extra 15% Student Discount; Up to 40% Off End of Season Sale',
          'Nike Inc. is an American athletic footwear and apparel corporation.'
        ],
        [
          'Apple', 'apple', 'https://www.apple.com/in',
          'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=120',
          'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1200',
          'Think Different. Premium consumer electronics',
          'Consumer Electronics & Mobile', 'active', 'true',
          'Amazon India; Flipkart; Croma',
          'Flat ₹5,000 Instant HDFC Cashback; Free AirPods with Mac for Education',
          'Apple designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories.'
        ]
      ];

      const csvContent = [
        templateHeaders.join(','),
        ...sampleRows.map((r) =>r.map((c) => `"${c.replace(/"/g, '""')}"`).join(','))
      ].join('\r\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dealstry_brands_template.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Brands CSV template downloaded successfully!', 'success');
    };

    const exportBrandsToCsv = () => {
      const allBrands = getCombinedBrands();
      if (!allBrands || allBrands.length === 0) {
        showToast('No brands available to export.', 'error');
        return;
      }

      const headers = [
        'brand_name', 'brand_slug', 'website_url', 'logo_url', 'banner_url',
        'tagline', 'category', 'status', 'is_featured', 'stockists', 'deal_campaigns', 'about_brand'
      ];

      const rows = allBrands.map((b: any) => [
        `"${(b.name || '').replace(/"/g, '""')}"`,
        `"${(b.slug || '').replace(/"/g, '""')}"`,
        `"${(b.websiteUrl || b.website || '').replace(/"/g, '""')}"`,
        `"${(b.logoUrl || b.logo || '').replace(/"/g, '""')}"`,
        `"${(b.bannerUrl || b.banner || '').replace(/"/g, '""')}"`,
        `"${(b.tagline || '').replace(/"/g, '""')}"`,
        `"${(b.category || '').replace(/"/g, '""')}"`,
        `"${(b.status || 'active').replace(/"/g, '""')}"`,
        `"${b.isFeatured ? 'true' : 'false'}"`,
        `"${((b.whereToBuy || b.stockists || []).join('; ')).replace(/"/g, '""')}"`,
        `"${((b.dealCampaigns || []).map((dc: any) =>typeof dc === 'string' ? dc : dc.title || dc.name).join('; ')).replace(/"/g, '""')}"`,
        `"${(b.about || b.description || '').replace(/"/g, '""')}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map((r) =>r.join(','))].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dealstry_brands_export_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Exported ${allBrands.length} brands to CSV successfully!`, 'success');
    };

    const processBrandsCsvFile = (file: File) => {
      if (!file) return;
      if (!file.name.endsWith('.csv') && file.type !== 'text/csv' && !file.type.includes('comma-separated-values')) {
        showToast('Please upload a valid .csv file', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (!text) {
          showToast('The selected CSV file is empty.', 'error');
          return;
        }

        const rows = parseCsvRows(text);
        if (rows.length < 2) {
          showToast('CSV must contain a header row and at least 1 brand row.', 'error');
          return;
        }

        parsedImportBrands = [];
        const rawHeaders = rows[0];
        const headers = rawHeaders.map((h: string) =>h.toLowerCase().trim().replace(/[^a-z0-9_]/g, ''));

        for (let r = 1; r < rows.length; r++) {
          const cells = rows[r];
          if (cells.length === 0 || !cells[0]?.trim()) continue;

          const rowData: Record<string, string> = {};
          headers.forEach((h: string, idx: number) => {
            rowData[h] = (cells[idx] || '').trim();
          });

          const name = rowData['brand_name'] || rowData['name'] || cells[0]?.trim() || `Brand ${r}`;
          const slug = (rowData['brand_slug'] || rowData['slug'] || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')) || `brand-${r}`;
          const websiteUrl = rowData['website_url'] || rowData['website'] || `https://${slug}.com`;
          const logoUrl = rowData['logo_url'] || rowData['logo'] || '';
          const bannerUrl = rowData['banner_url'] || rowData['banner'] || '';
          const tagline = rowData['tagline'] || '';
          const category = rowData['category'] || 'General';
          const status = rowData['status']?.toLowerCase() === 'draft' || rowData['status']?.toLowerCase() === 'inactive' ? 'inactive' : 'active';
          const isFeatured = rowData['is_featured']?.toLowerCase() === 'true';
          const stockistsStr = rowData['stockists'] || rowData['where_to_buy'] || '';
          const stockists = stockistsStr ? stockistsStr.split(/[;,]/).map((s) =>s.trim()).filter(Boolean) : ['Amazon India', 'Flipkart'];
          const dealsStr = rowData['deal_campaigns'] || '';
          const dealCampaigns = dealsStr ? dealsStr.split(/[;,]/).map((d) => ({ title: d.trim(), badge: 'Verified Deal' })).filter(Boolean) : [];
          const about = rowData['about_brand'] || rowData['about'] || '';

          parsedImportBrands.push({
            name,
            slug,
            websiteUrl,
            logoUrl,
            bannerUrl,
            tagline,
            category,
            status,
            isFeatured,
            whereToBuy: stockists,
            dealCampaigns,
            about
          });
        }

        const fileInfo = container.querySelector<HTMLElement>('#brands-import-file-info');
        const filenameEl = container.querySelector<HTMLElement>('#brands-import-filename');
        const filesizeEl = container.querySelector<HTMLElement>('#brands-import-filesize');
        const rowCountEl = container.querySelector<HTMLElement>('#brands-import-row-count');
        const previewList = container.querySelector<HTMLElement>('#brands-import-preview-list');
        const confirmBtn = container.querySelector<HTMLButtonElement>('#btn-confirm-import-brands');

        if (filenameEl) filenameEl.textContent = file.name;
        if (filesizeEl) filesizeEl.textContent = `${(file.size / 1024).toFixed(1)} KB`;
        if (rowCountEl) rowCountEl.textContent = `${parsedImportBrands.length} Brands Detected`;

        if (previewList) {
          previewList.innerHTML = parsedImportBrands.slice(0, 15).map((b) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 8px;border-bottom:1px solid var(--n100);">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-weight:700;color:var(--n900);font-size:12px;">${b.name}</span>
                <span style="color:var(--n500);font-size:11px;">(${b.slug})</span>
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                <span class="badge badge-purple"style="font-size:10px;">${b.category}</span>
                <span style="font-size:10px;color:var(--n500);">${(b.whereToBuy || []).length} stockists</span>
              </div>
            </div>
          `).join('');
        }

        if (fileInfo) fileInfo.style.display = 'block';
        if (confirmBtn) {
          confirmBtn.disabled = false;
          confirmBtn.style.opacity = '1';
          confirmBtn.style.cursor = 'pointer';
        }

        showToast(`Parsed ${parsedImportBrands.length} brands ready to import!`, 'info');
      };

      reader.readAsText(file, 'UTF-8');
    };

    const downloadCategoriesCsvTemplate = () => {
      const templateHeaders = [
        'category_name', 'category_slug', 'department', 'icon', 'banner_image',
        'tagline', 'status', 'is_featured', 'show_in_header_nav', 'subcategories', 'meta_title', 'meta_description'
      ];

      const sampleRows = [
        [
          'Fashion & Apparel', 'fashion', 'Lifestyle & Wardrobe', 'Shirt',
          'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200',
          'Curated coupons & deals on clothing, footwear, and accessories',
          'active', 'true', 'true',
          "Men's Fashion; Women's Wear; Footwear; Watches & Accessories",
          'Best Fashion Deals & Promo Codes | Dealstry',
          'Shop top fashion brands with exclusive cashback and discount coupons.'
        ],
        [
          'Electronics & Mobiles', 'electronics', 'Technology & Gadgets', 'Smartphone',
          'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200',
          'Best discounts on smartphones, laptops, audio, and gadgets',
          'active', 'true', 'true',
          'Smartphones; Laptops & PC; Audio & Headphones; Smart Watches',
          'Verified Electronics Deals & Coupons | Dealstry',
          'Save big on tech gadgets, smartphones, laptops and accessories.'
        ]
      ];

      const csvContent = [
        templateHeaders.join(','),
        ...sampleRows.map((r) =>r.map((c) => `"${c.replace(/"/g, '""')}"`).join(','))
      ].join('\r\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dealstry_categories_template.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Categories CSV template downloaded successfully!', 'success');
    };

    const exportCategoriesToCsv = () => {
      const allCategories = getCombinedCategories();
      if (!allCategories || allCategories.length === 0) {
        showToast('No categories available to export.', 'error');
        return;
      }

      const headers = [
        'category_name', 'category_slug', 'department', 'icon', 'banner_image',
        'tagline', 'status', 'is_featured', 'show_in_header_nav', 'subcategories', 'meta_title', 'meta_description'
      ];

      const rows = allCategories.map((c: any) => [
        `"${(c.name || '').replace(/"/g, '""')}"`,
        `"${(c.slug || '').replace(/"/g, '""')}"`,
        `"${(c.department || '').replace(/"/g, '""')}"`,
        `"${(c.icon || '').replace(/"/g, '""')}"`,
        `"${(c.bannerImage || '').replace(/"/g, '""')}"`,
        `"${(c.tagline || '').replace(/"/g, '""')}"`,
        `"${(c.status || 'active').replace(/"/g, '""')}"`,
        `"${c.isFeatured ? 'true' : 'false'}"`,
        `"${c.showInHeaderNav ? 'true' : 'false'}"`,
        `"${((c.subcategories || []).map((s: any) =>typeof s === 'string' ? s : s.name).join('; ')).replace(/"/g, '""')}"`,
        `"${(c.metaTitle || '').replace(/"/g, '""')}"`,
        `"${(c.metaDescription || '').replace(/"/g, '""')}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map((r) =>r.join(','))].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dealstry_categories_export_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Exported ${allCategories.length} categories to CSV successfully!`, 'success');
    };

    const processCategoriesCsvFile = (file: File) => {
      if (!file) return;
      if (!file.name.endsWith('.csv') && file.type !== 'text/csv' && !file.type.includes('comma-separated-values')) {
        showToast('Please upload a valid .csv file', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (!text) {
          showToast('The selected CSV file is empty.', 'error');
          return;
        }

        const rows = parseCsvRows(text);
        if (rows.length < 2) {
          showToast('CSV must contain a header row and at least 1 category row.', 'error');
          return;
        }

        parsedImportCategories = [];
        const rawHeaders = rows[0];
        const headers = rawHeaders.map((h: string) =>h.toLowerCase().trim().replace(/[^a-z0-9_]/g, ''));

        for (let r = 1; r < rows.length; r++) {
          const cells = rows[r];
          if (cells.length === 0 || !cells[0]?.trim()) continue;

          const rowData: Record<string, string> = {};
          headers.forEach((h: string, idx: number) => {
            rowData[h] = (cells[idx] || '').trim();
          });

          const name = rowData['category_name'] || rowData['name'] || cells[0]?.trim() || `Category ${r}`;
          const slug = (rowData['category_slug'] || rowData['slug'] || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')) || `category-${r}`;
          const department = rowData['department'] || 'General';
          const icon = rowData['icon'] || 'Tag';
          const bannerImage = rowData['banner_image'] || rowData['banner'] || '';
          const tagline = rowData['tagline'] || '';
          const status = rowData['status']?.toLowerCase() === 'draft' || rowData['status']?.toLowerCase() === 'inactive' ? 'inactive' : 'active';
          const isFeatured = rowData['is_featured']?.toLowerCase() === 'true';
          const showInHeaderNav = rowData['show_in_header_nav']?.toLowerCase() !== 'false';
          const subcatsStr = rowData['subcategories'] || '';
          const subcategories = subcatsStr ? subcatsStr.split(/[;,]/).map((s) => ({ name: s.trim(), slug: s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') })).filter(Boolean) : [];

          parsedImportCategories.push({
            name,
            slug,
            department,
            icon,
            bannerImage,
            tagline,
            status,
            isFeatured,
            showInHeaderNav,
            subcategories,
            partnerStores: ['Amazon India', 'Flipkart'],
            verifiedDealsCount: 20
          });
        }

        const fileInfo = container.querySelector<HTMLElement>('#categories-import-file-info');
        const filenameEl = container.querySelector<HTMLElement>('#categories-import-filename');
        const filesizeEl = container.querySelector<HTMLElement>('#categories-import-filesize');
        const rowCountEl = container.querySelector<HTMLElement>('#categories-import-row-count');
        const previewList = container.querySelector<HTMLElement>('#categories-import-preview-list');
        const confirmBtn = container.querySelector<HTMLButtonElement>('#btn-confirm-import-categories');

        if (filenameEl) filenameEl.textContent = file.name;
        if (filesizeEl) filesizeEl.textContent = `${(file.size / 1024).toFixed(1)} KB`;
        if (rowCountEl) rowCountEl.textContent = `${parsedImportCategories.length} Categories Detected`;

        if (previewList) {
          previewList.innerHTML = parsedImportCategories.slice(0, 15).map((c) => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 8px;border-bottom:1px solid var(--n100);">
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-weight:700;color:var(--n900);font-size:12px;">${c.name}</span>
                <span style="color:var(--n500);font-size:11px;">(${c.slug})</span>
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                <span class="badge badge-purple"style="font-size:10px;">${c.department}</span>
                <span style="font-size:10px;color:var(--n500);">${(c.subcategories || []).length} subcategories</span>
              </div>
            </div>
          `).join('');
        }

        if (fileInfo) fileInfo.style.display = 'block';
        if (confirmBtn) {
          confirmBtn.disabled = false;
          confirmBtn.style.opacity = '1';
          confirmBtn.style.cursor = 'pointer';
        }

        showToast(`Parsed ${parsedImportCategories.length} categories ready to import!`, 'info');
      };

      reader.readAsText(file, 'UTF-8');
    };

    renderStoresTable = () => {
      const tbody = container.querySelector<HTMLTableSectionElement>('#stores-table-tbody');
      const emptyBox = container.querySelector<HTMLElement>('#stores-table-empty');
      const paginationBar = container.querySelector<HTMLElement>('#stores-pagination-bar');
      const paginationInfo = container.querySelector<HTMLElement>('#stores-pagination-info');
      const paginationControls = container.querySelector<HTMLElement>('#stores-pagination-controls');
      if (!tbody) return;

      const allStores = getCombinedStores();

      // Update Stores KPI Stat Cards
      const storesTotalStat = container.querySelector<HTMLElement>('#stores-stat-total');
      const storesOffersStat = container.querySelector<HTMLElement>('#stores-stat-offers');
      const storesFeaturedStat = container.querySelector<HTMLElement>('#stores-stat-featured');
      const storesCashbackStat = container.querySelector<HTMLElement>('#stores-stat-cashback');
      if (storesTotalStat) storesTotalStat.textContent = `${allStores.filter((s: any) =>s.status !== 'draft' && s.status !== 'inactive').length}`;
      if (storesOffersStat) {
        const totalOffers = allStores.reduce((acc: number, s: any) =>acc + (s.stats?.activeCoupons || s.activeOffersCount || 10), 0);
        storesOffersStat.textContent = `${totalOffers.toLocaleString()}+`;
      }
      if (storesFeaturedStat) storesFeaturedStat.textContent = `${allStores.filter((s: any) =>s.isFeatured).length}`;
      if (storesCashbackStat) storesCashbackStat.textContent = '8.5%';

      // Apply Search Filter
      let filtered = allStores.filter((s: any) => {
        const q = currentSearch.toLowerCase().trim();
        if (q) {
          const matchName = s.name?.toLowerCase().includes(q);
          const matchSlug = s.slug?.toLowerCase().includes(q);
          const matchCat = s.category?.toLowerCase().includes(q);
          const matchTags = s.categoryTags?.some((t: string) =>t.toLowerCase().includes(q));
          if (!matchName && !matchSlug && !matchCat && !matchTags) return false;
        }

        // Status Filter (active vs inactive/draft)
        if (currentStatus !== 'all') {
          const isInactive = s.status === 'draft' || s.status === 'inactive';
          if ((currentStatus === 'draft' || currentStatus === 'inactive') && !isInactive) return false;
          if (currentStatus === 'active' && isInactive) return false;
        }

        // Category Filter
        if (currentCategory !== 'all') {
          const matchCat = s.category?.toLowerCase().includes(currentCategory.toLowerCase()) ||
                           s.categoryTags?.some((t: string) =>t.toLowerCase().includes(currentCategory.toLowerCase()));
          if (!matchCat) return false;
        }

        // Alphabet Filter (Matching User Screenshot media_1794400283615_1dc4216b.png)
        if (currentAlphabet !== 'ALL') {
          const firstChar = s.name?.trim().charAt(0).toUpperCase() || '';
          if (currentAlphabet === '0-9') {
            if (!/^[0-9]/.test(firstChar)) return false;
          } else {
            if (firstChar !== currentAlphabet) return false;
          }
        }

        return true;
      });

      const total = filtered.length;
      const totalPages = Math.ceil(total / pageSize) || 1;
      if (currentPage >totalPages) currentPage = totalPages;

      const startIdx = (currentPage - 1) * pageSize;
      const endIdx = Math.min(startIdx + pageSize, total);
      const pageStores = filtered.slice(startIdx, endIdx);

      if (total === 0) {
        tbody.innerHTML = '';
        if (emptyBox) emptyBox.style.display = 'block';
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      if (emptyBox) emptyBox.style.display = 'none';
      if (paginationBar) paginationBar.style.display = 'flex';

      if (paginationInfo) {
        paginationInfo.textContent = `Showing ${startIdx + 1}-${endIdx} of ${total} stores`;
      }

      // Render Pagination Controls
      if (paginationControls) {
        let controlsHtml = '';
        controlsHtml += `<button type="button"class="page-btn btn-stores-page-prev" ${currentPage === 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''} style="padding:4px 8px;border-radius:var(--r-xs);border:1px solid var(--n200);background:var(--n0);cursor:pointer;font-size:12px;">&laquo; Prev</button>`;

        for (let p = 1; p <= totalPages; p++) {
          if (p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1)) {
            controlsHtml += `<button type="button"class="page-btn btn-stores-page-num ${p === currentPage ? 'current' : ''}"data-page-num="${p}"style="padding:4px 10px;border-radius:var(--r-xs);border:1px solid ${p === currentPage ? 'var(--primary)' : 'var(--n200)'};background:${p === currentPage ? 'var(--primary)' : 'var(--n0)'};color:${p === currentPage ? '#fff' : 'var(--n700)'};cursor:pointer;font-weight:${p === currentPage ? '800' : '600'};font-size:12px;">${p}</button>`;
          } else if (p === currentPage - 2 || p === currentPage + 2) {
            controlsHtml += `<span style="padding:4px 6px;color:var(--n400);font-size:12px;">...</span>`;
          }
        }

        controlsHtml += `<button type="button"class="page-btn btn-stores-page-next" ${currentPage === totalPages ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''} style="padding:4px 8px;border-radius:var(--r-xs);border:1px solid var(--n200);background:var(--n0);cursor:pointer;font-size:12px;">Next &raquo;</button>`;
        paginationControls.innerHTML = controlsHtml;
      }

      // Render Table Rows
      tbody.innerHTML = pageStores.map((s: any) => {
        const isDraft = s.status === 'draft' || s.status === 'inactive';
        const isActive = !isDraft;
        const letter = s.name ? s.name.charAt(0).toUpperCase() : 'S';
        const tags = s.categoryTags && s.categoryTags.length ? s.categoryTags.slice(0, 3) : [s.category || 'Retail'];
        const offersCount = (s.dealCount || 14) + (s.bankOffers?.length || 2);
        const couponsCount = (s.faqs?.length ? 6 : 8);

        return `
          <tr style="border-bottom:1px solid var(--n100);transition:background 0.15s ease;"onmouseover="this.style.background='var(--n50)'"onmouseout="this.style.background=''">
            <td style="padding:12px 16px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:40px;height:40px;border-radius:var(--r-sm);background:#2563eb;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;overflow:hidden;flex-shrink:0;border:1px solid var(--n200);">
                  ${s.logo ? `<img src="${s.logo}"alt="${s.name}"style="width:100%;height:100%;object-fit:cover;"onerror="this.style.display='none'" />` : letter}
                </div>
                <div>
                  <div style="font-weight:800;color:var(--n900);font-size:13px;display:flex;align-items:center;gap:6px;">
                    <span>${s.name}</span>
                    ${s.isVerified !== false ? '<span style="color:#10b981;font-size:11px;"title="Verified Merchant">&#10003;</span>' : ''}
                  </div>
                  <div style="font-size:11px;color:var(--n400);font-family:var(--font-mono);">${s.slug}</div>
                </div>
              </div>
            </td>
            <td style="padding:12px 14px;">
              <div style="display:flex;flex-wrap:wrap;gap:4px;">
                <span class="badge badge-purple"style="font-size:10px;font-weight:700;">${s.category || 'General'}</span>
                ${tags.filter((t: string) =>t !== s.category && t !== 'All').map((t: string) => `<span style="font-size:10px;background:var(--n100);color:var(--n600);padding:1px 5px;border-radius:3px;">${t}</span>`).join('')}
              </div>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <div style="font-size:12px;font-weight:700;color:var(--n900);">${offersCount} Offers</div>
              <div style="font-size:10px;color:var(--n400);">${couponsCount} active codes</div>
            </td>
            <td style="padding:12px 14px;">
              <span style="font-size:11px;font-weight:800;color:var(--primary);background:var(--primary-subtle);padding:3px 8px;border-radius:var(--r-xs);white-space:nowrap;">
                ${s.cashbackText || 'Up to 5% Cashback'}
              </span>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <span class="feat-badge ${s.isFeatured ? 'feat-yes' : 'feat-no'}"style="font-size:10px;">
                ${s.isFeatured ? '★ Yes' : 'No'}
              </span>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <button type="button" 
                      class="grid-status-toggle btn-store-status-toggle" 
                      data-store-slug="${s.slug}" 
                      data-store-name="${s.name}" 
                      data-active="${isActive ? 'true' : 'false'}" 
                      role="switch" 
                      aria-checked="${isActive ? 'true' : 'false'}" 
                      title="Store is currently ${isActive ? 'Active' : 'Inactive'}. Click to toggle status.">
                <span class="grid-toggle-track"style="background:${isActive ? '#10b981' : '#cbd5e1'};">
                  <span class="grid-toggle-thumb"style="transform:${isActive ? 'translateX(18px)' : 'translateX(0)'};"></span>
                </span>
                <span class="grid-status-label"style="color:${isActive ? '#059669' : '#64748b'};">
                  ${isActive ? 'Active' : 'Inactive'}
                </span>
              </button>
            </td>
            <td style="padding:12px 16px;text-align:right;">
              <div class="row-actions">
                <a href="/stores/${s.slug}"target="_blank"class="row-action-btn view-action-btn"title="View Public Landing Page">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10"y1="14"x2="21"y2="3"/></svg>
                </a>
                <button type="button"class="row-action-btn edit-action-btn btn-store-edit"data-store-slug="${s.slug}"title="Edit Store">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button type="button"class="row-action-btn delete-action-btn btn-store-remove"data-store-slug="${s.slug}"data-store-name="${s.name}"title="Remove / Delete Store">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    };


    
    toggleStoreStatus = (slug: string) => {
      try {
        const allStores = getCombinedStores();
        const targetStore = allStores.find((s: any) =>s.slug?.toLowerCase() === slug.toLowerCase());
        if (!targetStore) return;

        const currentIsInactive = targetStore.status === 'draft' || targetStore.status === 'inactive';
        const newStatus = currentIsInactive ? 'active' : 'inactive';

        const saved = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
        const existingIndex = saved.findIndex((s: any) =>s.slug?.toLowerCase() === slug.toLowerCase());

        if (existingIndex >= 0) {
          saved[existingIndex] = { ...saved[existingIndex], status: newStatus };
        } else {
          saved.unshift({ ...targetStore, status: newStatus });
        }

        localStorage.setItem('dealstry_custom_stores', JSON.stringify(saved));
        window.dispatchEvent(new Event('storage'));
        window.dispatchEvent(new CustomEvent('dealstry_stores_updated', { detail: { slug, status: newStatus } }));

        renderStoresTable();
        showToast(
          `Store "${targetStore.name}"is now ${newStatus === 'active' ? 'Active' : 'Inactive'}.`,
          newStatus === 'active' ? 'success' : 'info'
        );
      } catch (err) {
        console.error('Failed to toggle store status', err);
        showToast('Failed to update store status', 'error');
      }
    };

    const switchToDesign = () => {
      const formBox = container.querySelector<HTMLElement>('#cs-design-form-container');
      const previewBox = container.querySelector<HTMLElement>('#cs-live-store-preview-container');
      const btnDesign = container.querySelector<HTMLButtonElement>('#btn-cs-mode-design');
      const btnPreview = container.querySelector<HTMLButtonElement>('#btn-cs-mode-preview');

      if (formBox) formBox.style.display = 'block';
      if (previewBox) previewBox.style.display = 'none';

      if (btnDesign) {
        btnDesign.classList.add('active');
        btnDesign.style.background = 'var(--primary)';
        btnDesign.style.color = '#fff';
        btnDesign.style.boxShadow = 'var(--shadow-sm)';
      }
      if (btnPreview) {
        btnPreview.classList.remove('active');
        btnPreview.style.background = 'transparent';
        btnPreview.style.color = 'var(--n600)';
        btnPreview.style.boxShadow = 'none';
      }
    };

    resetCreateStoreForm = () => {
      editingStoreSlug = null;
      const headerTitle = container.querySelector<HTMLElement>('#page-create-store .page-head h1');
      if (headerTitle) headerTitle.textContent = 'Add New Merchant Store';

      const saveBtn = container.querySelector<HTMLButtonElement>('#btn-save-new-store');
      if (saveBtn) {
        saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><line x1="12"y1="5"x2="12"y2="19"/><line x1="5"y1="12"x2="19"y2="12"/></svg>Save &amp; Publish Store';
      }

      const nameInput = container.querySelector<HTMLInputElement>('#input-cs-name');
      if (nameInput) nameInput.value = '';
      const slugInput = container.querySelector<HTMLInputElement>('#input-cs-slug');
      if (slugInput) slugInput.value = '';
      const urlInput = container.querySelector<HTMLInputElement>('#input-cs-url');
      if (urlInput) urlInput.value = '';
      const logoInput = container.querySelector<HTMLInputElement>('#input-cs-logo');
      if (logoInput) logoInput.value = '';
      const bannerInput = container.querySelector<HTMLInputElement>('#input-cs-banner');
      if (bannerInput) bannerInput.value = '';
      const descInput = container.querySelector<HTMLTextAreaElement>('#input-cs-desc');
      if (descInput) descInput.value = '';
      const cashbackInput = container.querySelector<HTMLInputElement>('#input-cs-cashback');
      if (cashbackInput) cashbackInput.value = 'Up to 5% Cashback';

      // Reset Brand & Department Assignment (Card 2)
      const brandTier = container.querySelector<HTMLSelectElement>('#input-cs-brand-tier');
      if (brandTier) brandTier.selectedIndex = 0;
      const flagshipBrand = container.querySelector<HTMLInputElement>('#input-cs-flagship-brand');
      if (flagshipBrand) flagshipBrand.value = 'Nike, Adidas, Puma';

      const defaultBrands = ['All Brands', 'Nike', 'Adidas', 'Puma'];
      const brandPresets = container.querySelectorAll<HTMLInputElement>('#cs-preset-brands-grid .cs-brand-preset');
      brandPresets.forEach((cb) => {
        cb.checked = defaultBrands.includes(cb.value);
      });
      const brandTagsContainer = container.querySelector<HTMLElement>('#cs-brand-tags-container');
      if (brandTagsContainer) {
        brandTagsContainer.innerHTML = defaultBrands.map((b) =>
          `<span class="badge badge-blue"style="display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;"data-preset-brand="${b}">${b} <span class="remove-brand-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span></span>`
        ).join(' ');
      }

      const presets = container.querySelectorAll<HTMLInputElement>('#cs-preset-categories-grid .cs-cat-preset');
      presets.forEach((cb) => {
        cb.checked = cb.value === 'All';
      });
      const tagsContainer = container.querySelector<HTMLElement>('#cs-category-tags-container');
      if (tagsContainer) {
        tagsContainer.innerHTML = '<span class="badge badge-purple"style="display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;"data-preset-cat="All">All <span class="remove-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span></span>';
      }

      const htmlEmbedInput = container.querySelector<HTMLTextAreaElement>('#input-cs-custom-html, #input-cs-html-code');
      if (htmlEmbedInput) htmlEmbedInput.value = '';
    };

    editStore = (slug: string) => {
      const allStores = getCombinedStores();
      const store = allStores.find((s: any) =>s.slug?.toLowerCase() === slug.toLowerCase());
      if (!store) {
        showToast(`Store "${slug}"not found`, 'error');
        return;
      }

      editingStoreSlug = store.slug;

      const headerTitle = container.querySelector<HTMLElement>('#page-create-store .page-head h1');
      if (headerTitle) headerTitle.textContent = `Edit Merchant Store: ${store.name}`;

      const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
      if (crumbEl) {
        crumbEl.innerHTML = `<span style="cursor:pointer;"onclick="showPage('stores')">Stores</span> / Edit: ${store.name}`;
      }

      const saveBtn = container.querySelector<HTMLButtonElement>('#btn-save-new-store');
      if (saveBtn) {
        saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>Save &amp; Update Store';
      }

      // Panel 1: Store Identity & Profile
      const nameInput = container.querySelector<HTMLInputElement>('#input-cs-name');
      if (nameInput) nameInput.value = store.name || '';
      const slugInput = container.querySelector<HTMLInputElement>('#input-cs-slug');
      if (slugInput) slugInput.value = store.slug || '';
      const urlInput = container.querySelector<HTMLInputElement>('#input-cs-url');
      if (urlInput) urlInput.value = store.websiteUrl || '';
      const logoInput = container.querySelector<HTMLInputElement>('#input-cs-logo');
      if (logoInput) logoInput.value = store.logo || '';
      const bannerInput = container.querySelector<HTMLInputElement>('#input-cs-banner');
      if (bannerInput) bannerInput.value = store.banner || '';
      const descInput = container.querySelector<HTMLTextAreaElement>('#input-cs-desc');
      if (descInput) descInput.value = store.desc || '';
      const catSelect = container.querySelector<HTMLSelectElement>('#input-cs-cat');
      if (catSelect && store.category) catSelect.value = store.category;
      const audienceSelect = container.querySelector<HTMLSelectElement>('#input-cs-audience');
      if (audienceSelect && store.targetAudience) audienceSelect.value = store.targetAudience;
      const networkSelect = container.querySelector<HTMLSelectElement>('#input-cs-network');
      if (networkSelect && store.affiliateNetwork) networkSelect.value = store.affiliateNetwork;
      const subidInput = container.querySelector<HTMLInputElement>('#input-cs-subid');
      if (subidInput) subidInput.value = store.subId || '';
      const deepLinkInput = container.querySelector<HTMLInputElement>('#input-cs-deeplink');
      if (deepLinkInput) deepLinkInput.value = store.deepLinkPrefix || '';
      const cashbackInput = container.querySelector<HTMLInputElement>('#input-cs-cashback');
      if (cashbackInput) cashbackInput.value = store.cashbackText || 'Up to 5% Cashback';
      const trackingTimeInput = container.querySelector<HTMLInputElement>('#input-cs-tracking-time');
      if (trackingTimeInput) trackingTimeInput.value = store.trackingTime || 'Automatically tracked in 24 hours';

      const toggleFeatured = container.querySelector<HTMLElement>('#toggle-cs-featured');
      if (toggleFeatured) {
        toggleFeatured.classList.toggle('on', store.isFeatured !== false);
      }
      const toggleVerified = container.querySelector<HTMLElement>('#toggle-cs-verified');
      if (toggleVerified) {
        toggleVerified.classList.toggle('on', store.isVerified !== false);
      }

      // Panel 2: Brand & Department Assignment (Preset checkboxes + tag rack)
      const brandTier = container.querySelector<HTMLSelectElement>('#input-cs-brand-tier');
      if (brandTier && store.brandRelationshipTier) brandTier.value = store.brandRelationshipTier;
      const flagshipBrand = container.querySelector<HTMLInputElement>('#input-cs-flagship-brand');
      if (flagshipBrand) flagshipBrand.value = store.flagshipBrand || '';

      const brandTagsContainer = container.querySelector<HTMLElement>('#cs-brand-tags-container');
      if (brandTagsContainer) brandTagsContainer.innerHTML = '';
      const brandPresets = container.querySelectorAll<HTMLInputElement>('#cs-preset-brands-grid .cs-brand-preset');
      brandPresets.forEach((cb) => {
        cb.checked = false;
      });

      const assignedBrands: string[] = store.brandsList && store.brandsList.length >0
        ? store.brandsList
        : ['All Brands', 'Nike', 'Adidas', 'Puma', "Levi's", 'H&M', 'Zara', 'Fossil', 'Tommy Hilfiger', 'Roadster'];
      assignedBrands.forEach((brand) => {
        const matchingPreset = container.querySelector<HTMLInputElement>(`#cs-preset-brands-grid .cs-brand-preset[value="${brand}"]`);
        if (matchingPreset) matchingPreset.checked = true;

        if (brandTagsContainer) {
          const badge = document.createElement('span');
          badge.className = 'badge badge-blue';
          badge.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;');
          badge.setAttribute('data-preset-brand', brand);
          badge.innerHTML = `${brand} <span class="remove-brand-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span>`;
          brandTagsContainer.appendChild(badge);
        }
      });

      // Panel 3: Categories (Preset checkboxes + tag rack)
      const tagsContainer = container.querySelector<HTMLElement>('#cs-category-tags-container');
      if (tagsContainer) tagsContainer.innerHTML = '';
      const presets = container.querySelectorAll<HTMLInputElement>('#cs-preset-categories-grid .cs-cat-preset');
      presets.forEach((cb) => {
        cb.checked = false;
      });

      const assignedTags: string[] = store.categoryTags || (store.category ? ['All', store.category] : ['All', 'Fashion & Apparel']);
      assignedTags.forEach((tag) => {
        const matchingPreset = container.querySelector<HTMLInputElement>(`#cs-preset-categories-grid .cs-cat-preset[value="${tag}"]`);
        if (matchingPreset) matchingPreset.checked = true;

        if (tagsContainer) {
          const badge = document.createElement('span');
          badge.className = 'badge badge-purple';
          badge.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;');
          badge.setAttribute('data-preset-cat', tag);
          badge.innerHTML = `${tag} <span class="remove-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span>`;
          tagsContainer.appendChild(badge);
        }
      });

      // Panel 4: Bank Offers
      const bankContainer = container.querySelector<HTMLElement>('#cs-bank-offers-container');
      if (bankContainer) {
        bankContainer.innerHTML = '';
        const offers = (store.bankOffers && store.bankOffers.length >0) ? store.bankOffers : [
          { bank: 'HDFC Bank', cardType: 'Credit & Debit Cards', discount: '10% INSTANT OFF', title: '10% Instant Discount on Minimum Spend', minSpend: '₹2,499', code: 'HDFCSAVE', terms: 'Applicable on select credit/debit cards' }
        ];

        offers.forEach((bo: any) => {
          const row = document.createElement('div');
          row.className = 'bank-offer-row';
          row.setAttribute('style', 'background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;animation:fadeIn 0.2s ease;margin-bottom:12px;');
          row.innerHTML = `
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;line-height:1;"title="Remove Offer">&times;</button>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <span class="badge badge-purple"style="font-size:10px;">PARTNER TIE-UP</span>
              <span style="font-size:12px;font-weight:700;color:var(--n800);">Bank / Payment Wallet Discount Card</span>
            </div>
            <div class="form-grid"style="grid-template-columns:1fr 1fr 1fr;gap:12px;">
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Bank Partner</span>
                  <input type="text"class="bo-label-input"data-field="bank"placeholder="✎ Label"value="${bo.labels?.bank || 'Bank Partner'}"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-bank"value="${bo.bank || 'HDFC Bank'}"style="padding:6px 10px;font-size:12px;" />
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Card / Method</span>
                  <input type="text"class="bo-label-input"data-field="cardType"placeholder="✎ Label"value="${bo.labels?.cardType || 'Card / Method'}"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-card"value="${bo.cardType || 'Credit & Debit Cards'}"style="padding:6px 10px;font-size:12px;" />
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Discount Badge</span>
                  <input type="text"class="bo-label-input"data-field="discount"placeholder="✎ Label"value="${bo.labels?.discount || 'Discount Badge'}"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-discount"value="${bo.discount || '10% INSTANT OFF'}"style="padding:6px 10px;font-size:12px;font-weight:700;" />
              </div>
              <div class="form-group form-grid-full">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Offer Headline / Title</span>
                  <input type="text"class="bo-label-input"data-field="title"placeholder="✎ Label"value="${bo.labels?.title || 'Offer Headline'}"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-title"value="${bo.title || ''}"placeholder="e.g. Extra 10% Instant Discount up to ₹1,250 on Orders"style="padding:6px 10px;font-size:12px;" />
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Min Spend</span>
                  <input type="text"class="bo-label-input"data-field="minSpend"placeholder="✎ Label"value="${bo.labels?.minSpend || 'Min Spend'}"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-min"value="${bo.minSpend || '₹2,499'}"style="padding:6px 10px;font-size:12px;" />
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Coupon Code</span>
                  <input type="text"class="bo-label-input"data-field="code"placeholder="✎ Label"value="${bo.labels?.code || 'Coupon Code'}"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-code"value="${bo.code || ''}"placeholder="e.g. BANK10"style="padding:6px 10px;font-size:12px;text-transform:uppercase;font-family:var(--font-mono);font-weight:700;" />
              </div>
              <div class="form-group form-grid-full"style="margin-top:6px;">
                <label class="form-label"style="font-size:11px;display:flex;justify-content:space-between;align-items:center;">
                  <span style="display:flex;align-items:center;gap:6px;">
                    <span>Terms &amp; Conditions / Details</span>
                    <input type="text"class="bo-label-input"data-field="terms"placeholder="✎ Label"value="${bo.labels?.terms || 'Terms &amp; Conditions'}"style="font-size:10px;width:105px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                  </span>
                  <span style="color:var(--n400);font-weight:normal;font-size:10px;">Rendered as expand/collapse (+) on store landing page</span>
                </label>
                <textarea class="form-textarea bo-input-terms"rows="2"placeholder="Terms details...">${bo.terms || ''}</textarea>
              </div>
            </div>
          `;
          bankContainer.appendChild(row);
        });
      }

      // Panel 5: Similar Stores
      const manualBlock = container.querySelector<HTMLElement>('#cs-manual-similar-block');
      const manualRadio = container.querySelector<HTMLInputElement>('#cs-similar-manual');
      if (manualRadio) manualRadio.checked = true;
      if (manualBlock) manualBlock.style.display = 'block';

      const similarCbs = container.querySelectorAll<HTMLInputElement>('#cs-manual-stores-checklist .cs-similar-cb');
      const simList = store.similarStores || [];
      similarCbs.forEach((cb) => {
        cb.checked = simList.includes(cb.value);
      });
      const rack = container.querySelector<HTMLElement>('#cs-selected-stores-rack');
      if (rack) {
        if (simList.length === 0) {
          rack.innerHTML = '<span style="font-size:11px;color:var(--n400);font-style:italic;">No stores selected yet. Pick stores below.</span>';
        } else {
          rack.innerHTML = simList.map((sSlug: string) => {
            const found = allStores.find((as: any) =>as.slug === sSlug);
            const name = found ? found.name : sSlug;
            return `<span class="badge badge-purple"style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px;font-size:11px;"data-store-val="${sSlug}">${name} <span class="cs-store-chip-remove"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span></span>`;
          }).join(' ');
        }
      }

      // Panel 6: About
      const aboutHeadline = container.querySelector<HTMLInputElement>('#input-cs-about-headline');
      if (aboutHeadline) aboutHeadline.value = store.about?.headline || '';
      const aboutOverview = container.querySelector<HTMLTextAreaElement>('#input-cs-about-overview');
      if (aboutOverview) aboutOverview.value = store.about?.summary || '';
      const aboutTips = container.querySelector<HTMLTextAreaElement>('#input-cs-about-tips');
      if (aboutTips) {
        aboutTips.value = Array.isArray(store.about?.shoppingTips) ? store.about.shoppingTips.join('\n') : (store.about?.shoppingTips || '');
      }
      const aboutShipping = container.querySelector<HTMLTextAreaElement>('#input-cs-about-shipping');
      if (aboutShipping) aboutShipping.value = store.about?.shippingAndReturns || '';

      // Panel 7: FAQs
      const faqContainer = container.querySelector<HTMLElement>('#cs-faqs-container');
      if (faqContainer) {
        faqContainer.innerHTML = '';
        const faqs = (store.faqs && store.faqs.length >0) ? store.faqs : [
          { question: `How do I apply coupon codes on ${store.name}?`, answer: `Select any verified coupon from Dealstry, click "Show Coupon Code", and paste it during checkout.` }
        ];
        faqs.forEach((faq: any) => {
          const row = document.createElement('div');
          row.className = 'faq-row';
          row.setAttribute('style', 'background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;animation:fadeIn 0.2s ease;margin-bottom:12px;');
          row.innerHTML = `
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;line-height:1;"title="Remove FAQ">&times;</button>
            <div style="margin-bottom:8px;">
              <label class="form-label"style="font-size:11px;">Question</label>
              <input type="text"class="form-input faq-input-q"value="${faq.question || ''}"placeholder="e.g. How do I get verified promo codes?"style="padding:8px 10px;font-size:12px;" />
            </div>
            <div>
              <label class="form-label"style="font-size:11px;">Answer</label>
              <textarea class="form-textarea faq-input-a"rows="2"placeholder="Answer explanation..."style="padding:8px 10px;font-size:12px;">${faq.answer || ''}</textarea>
            </div>
          `;
          faqContainer.appendChild(row);
        });
      }

      // Panel 9: Custom HTML Embed
      const htmlEmbedInput = container.querySelector<HTMLTextAreaElement>('#input-cs-custom-html, #input-cs-html-code');
      if (htmlEmbedInput) htmlEmbedInput.value = store.customHtml || '';
      const htmlPlacementSelect = container.querySelector<HTMLSelectElement>('#input-cs-html-placement, #select-cs-html-placement');
      if (htmlPlacementSelect && store.customHtmlPlacement) htmlPlacementSelect.value = store.customHtmlPlacement;

      // Panel 9: Sidebar Ad
      if (store.sidebarAd) {
        const isImage = store.sidebarAd.format !== 'html';
        const radioImg = container.querySelector<HTMLInputElement>('#cs-ad-type-image');
        const radioHtml = container.querySelector<HTMLInputElement>('#cs-ad-type-html');
        if (radioImg) radioImg.checked = isImage;
        if (radioHtml) radioHtml.checked = !isImage;
        const imgBlock = container.querySelector<HTMLElement>('#cs-ad-image-fields');
        const htmlBlock = container.querySelector<HTMLElement>('#cs-ad-html-block');
        if (imgBlock) imgBlock.style.display = isImage ? 'grid' : 'none';
        if (htmlBlock) htmlBlock.style.display = isImage ? 'none' : 'block';

        const adImageUrlInput = container.querySelector<HTMLInputElement>('#input-cs-ad-img');
        if (adImageUrlInput) adImageUrlInput.value = store.sidebarAd.imageUrl || '';
        const adClickUrlInput = container.querySelector<HTMLInputElement>('#input-cs-ad-url');
        if (adClickUrlInput) adClickUrlInput.value = store.sidebarAd.clickUrl || '';
        const adBadgeInput = container.querySelector<HTMLInputElement>('#input-cs-ad-badge');
        if (adBadgeInput) adBadgeInput.value = store.sidebarAd.badge || '';
        const adTitleInput = container.querySelector<HTMLInputElement>('#input-cs-ad-title');
        if (adTitleInput) adTitleInput.value = store.sidebarAd.title || '';
        const adHtmlInput = container.querySelector<HTMLTextAreaElement>('#input-cs-ad-html');
        if (adHtmlInput) adHtmlInput.value = store.sidebarAd.htmlCode || '';
      }

      // Section Visibility Toggles (Cards 1 to 9)
      if (store.sectionVisibility) {
        container.querySelectorAll('.panel-section-toggle').forEach((toggle) => {
          const key = (toggle as HTMLElement).dataset.panelKey;
          if (key && key in store.sectionVisibility) {
            const isVisible = store.sectionVisibility[key];
            toggle.classList.toggle('on', isVisible);
            const card = toggle.closest('.card');
            const body = card?.querySelector('.card-body') as HTMLElement;
            if (body) {
              body.style.opacity = isVisible ? '1' : '0.4';
              body.style.pointerEvents = isVisible ? 'auto' : 'none';
            }
          }
        });
      }

      switchToDesign();
      navigateTo('create-store');
      showToast(`Editing "${store.name}". Update any fields and click Save & Update Store.`, 'info');
    };


    // ============================================================
    // BRANDS MANAGEMENT DATA TABLE & A-Z ALPHABET FILTER SYSTEM
    // ============================================================
    let currentBrandAlphabet = 'ALL';
    let currentBrandSearch = '';
    let currentBrandStatus = 'all';
    let currentBrandCategory = 'all';
    let currentBrandPage = 1;
    const brandPageSize = 10;

    const defaultMockBrands = BRANDS.map((b) => {
      const landing = BRAND_LANDING_DATA[b.slug];
      return {
        id: b.id || b.slug,
        name: b.name,
        slug: b.slug,
        websiteUrl: landing?.websiteUrl || `https://www.${b.slug}.com`,
        logo: b.logo || '',
        banner: landing?.banner || 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&auto=format&fit=crop&q=80',
        desc: landing?.description || `${b.name} is a leading brand in ${b.category}. Compare prices and deals across official D2C and partner marketplaces.`,
        category: b.category || 'Footwear & Sportswear',
        country: landing?.originCountry || 'United States',
        year: landing?.foundedYear || '1964',
        tagline: landing?.tagline || `Official verified deals and coupons for ${b.name}`,
        dealCount: b.dealCount || 24,
        isFeatured: true,
        isVerified: b.verified !== false,
        status: 'active',
        categoriesList: landing?.categoriesList || ['All Categories', 'Footwear', 'Running & Training', 'Sportswear & Hoodies', 'Gymwear & Tights'],
        retailers: landing?.retailers || [
          { name: `${b.name} Official`, slug: `${b.slug}-official`, logo: b.logo, websiteUrl: `https://www.${b.slug}.com`, cashbackText: 'Official Store', dealCount: 8, isOfficialD2C: true },
          { name: 'Myntra', slug: 'myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.myntra.com', cashbackText: 'Up to 8.5% Cashback', dealCount: 12 },
          { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.amazon.in', cashbackText: 'Prime Delivery', dealCount: 6 }
        ],
        affiliateNetwork: 'Impact Radius Direct',
        subId: `dealstry_brand_${b.slug}`,
        cashbackText: 'Up to 4.5% Real Cashback',
        trackingTime: 'Tracks in 24 Hours',
        redirectTpl: '',
        bankOffers: landing?.bankOffers || [
          { bank: 'HDFC Bank', cardType: 'Credit & Debit Cards', discount: '10% INSTANT OFF', title: '10% Instant Discount on Minimum Spend', minSpend: '₹2,499', code: 'HDFCSAVE', terms: 'Applicable on select credit/debit cards' }
        ],
        similarBrands: landing?.similarBrands ? landing.similarBrands.map((s: any) =>s.slug) : ['adidas', 'puma', 'under-armour'],
        about: landing?.about || {
          headline: `About ${b.name} — Deals, Sizing & Price Comparison Guide`,
          summary: `${b.name} is one of the most popular brands featured on Dealstry. Find verified coupon codes, bank tie-ups, and cashback offers across all stores.`,
          sizingAndFitTips: ['Check retailer-specific customer reviews for sizing guidance before checking out.'],
          howToSpotAuthentic: ['Always purchase through verified platform stockists.'],
          warrantyAndReturns: 'Standard manufacturer warranty applies on authentic items.'
        },
        faqs: landing?.faqs || [
          { question: `How do I find verified discounts on ${b.name}?`, answer: `Dealstry tracks real-time prices across ${b.name}'s official website and authorized partner retailers.` }
        ],
        customHtml: landing?.customHtml || '',
        customHtmlPlacement: landing?.customHtmlPlacement || 'sidebar',
        sidebarAd: landing?.sidebarAd || {
          enabled: true,
          format: 'image',
          imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
          title: `${b.name} Flash Sale Promo`,
          badge: 'FEATURED BRAND PROMO',
          clickUrl: landing?.websiteUrl || `https://www.${b.slug}.com`
        },
        sectionVisibility: {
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
        }
      };
    });

    const getCombinedBrands = () => {
      try {
        const custom = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
        const deletedSlugs = JSON.parse(localStorage.getItem('dealstry_deleted_brands') || '[]');
        const customSlugs = new Set(custom.map((c: any) =>c.slug?.toLowerCase()));
        const merged = [...custom];
        defaultMockBrands.forEach((mb) => {
          if (!customSlugs.has(mb.slug.toLowerCase()) && !deletedSlugs.includes(mb.slug.toLowerCase())) {
            merged.push(mb);
          }
        });
        return merged;
      } catch (_) {
        return defaultMockBrands;
      }
    };

    const renderBrandsAlphabetBar = () => {
      const bar = container.querySelector<HTMLElement>('#brands-alphabet-bar');
      if (!bar) return;
      const letters = ['ALL', '0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
      bar.innerHTML = letters.map((l) => {
        const isActive = currentBrandAlphabet === l;
        return `
          <button type="button"class="brand-alpha-btn ${isActive ? 'active' : ''}"data-letter="${l}"style="min-width:32px;height:28px;padding:0 6px;border-radius:4px;border:none;background:${isActive ? '#0052cc' : 'transparent'};color:${isActive ? '#ffffff' : '#0052cc'};font-weight:700;font-size:12px;cursor:pointer;transition:all 0.15s ease;">
            ${l}
          </button>
        `;
      }).join('');
    };

    renderBrandsTable = () => {
      const tbody = container.querySelector<HTMLTableSectionElement>('#brands-table-tbody');
      const emptyBox = container.querySelector<HTMLElement>('#brands-table-empty');
      const paginationBar = container.querySelector<HTMLElement>('#brands-pagination-bar');
      const paginationInfo = container.querySelector<HTMLElement>('#brands-pagination-info');
      const paginationControls = container.querySelector<HTMLElement>('#brands-pagination-controls');
      if (!tbody) return;

      renderBrandsAlphabetBar();

      const allBrands = getCombinedBrands();

      // Update Brands KPI Stat Cards
      const brandsTotalStat = container.querySelector<HTMLElement>('#brands-stat-total');
      const brandsStockistsStat = container.querySelector<HTMLElement>('#brands-stat-stockists');
      const brandsFeaturedStat = container.querySelector<HTMLElement>('#brands-stat-featured');
      const brandsDealsStat = container.querySelector<HTMLElement>('#brands-stat-deals');
      if (brandsTotalStat) brandsTotalStat.textContent = `${allBrands.filter((b: any) =>b.status !== 'draft' && b.status !== 'inactive').length}`;
      if (brandsStockistsStat) {
        const totalStockists = allBrands.reduce((acc: number, b: any) =>acc + (b.whereToBuy?.length || b.stockists?.length || 3), 0);
        brandsStockistsStat.textContent = `${totalStockists}+`;
      }
      if (brandsFeaturedStat) brandsFeaturedStat.textContent = `${allBrands.filter((b: any) =>b.isFeatured).length}`;
      if (brandsDealsStat) {
        const totalDeals = allBrands.reduce((acc: number, b: any) =>acc + (b.dealCampaigns?.length || b.activeDealsCount || 15), 0);
        brandsDealsStat.textContent = `${totalDeals}+`;
      }

      let filtered = allBrands.filter((b: any) => {
        const q = currentBrandSearch.toLowerCase().trim();
        if (q) {
          const matchName = b.name?.toLowerCase().includes(q);
          const matchSlug = b.slug?.toLowerCase().includes(q);
          const matchCat = b.category?.toLowerCase().includes(q);
          const matchTags = b.categoriesList?.some((t: string) =>t.toLowerCase().includes(q));
          if (!matchName && !matchSlug && !matchCat && !matchTags) return false;
        }

        if (currentBrandStatus !== 'all') {
          const isDraft = b.status === 'draft';
          if (currentBrandStatus === 'draft' && !isDraft) return false;
          if (currentBrandStatus === 'active' && isDraft) return false;
        }

        if (currentBrandCategory !== 'all') {
          const matchCat = b.category?.toLowerCase().includes(currentBrandCategory.toLowerCase());
          if (!matchCat) return false;
        }

        if (currentBrandAlphabet !== 'ALL') {
          const firstChar = b.name?.trim().charAt(0).toUpperCase() || '';
          if (currentBrandAlphabet === '0-9') {
            if (!/^[0-9]/.test(firstChar)) return false;
          } else {
            if (firstChar !== currentBrandAlphabet) return false;
          }
        }

        return true;
      });

      const total = filtered.length;
      const totalPages = Math.ceil(total / brandPageSize) || 1;
      if (currentBrandPage >totalPages) currentBrandPage = totalPages;

      const startIdx = (currentBrandPage - 1) * brandPageSize;
      const endIdx = Math.min(startIdx + brandPageSize, total);
      const pageBrands = filtered.slice(startIdx, endIdx);

      if (total === 0) {
        tbody.innerHTML = '';
        if (emptyBox) emptyBox.style.display = 'block';
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      if (emptyBox) emptyBox.style.display = 'none';
      if (paginationBar) paginationBar.style.display = 'flex';

      if (paginationInfo) {
        paginationInfo.textContent = `Showing ${startIdx + 1}-${endIdx} of ${total} brands`;
      }

      if (paginationControls) {
        let controlsHtml = '';
        controlsHtml += `<button type="button"class="page-btn btn-brands-page-prev" ${currentBrandPage === 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''} style="padding:4px 8px;border-radius:var(--r-xs);border:1px solid var(--n200);background:var(--n0);cursor:pointer;font-size:12px;">&laquo; Prev</button>`;

        for (let p = 1; p <= totalPages; p++) {
          if (p === 1 || p === totalPages || (p >= currentBrandPage - 1 && p <= currentBrandPage + 1)) {
            controlsHtml += `<button type="button"class="page-btn btn-brands-page-num ${p === currentBrandPage ? 'current' : ''}"data-page-num="${p}"style="padding:4px 10px;border-radius:var(--r-xs);border:1px solid ${p === currentBrandPage ? 'var(--primary)' : 'var(--n200)'};background:${p === currentBrandPage ? 'var(--primary)' : 'var(--n0)'};color:${p === currentBrandPage ? '#fff' : 'var(--n700)'};cursor:pointer;font-weight:${p === currentBrandPage ? '800' : '600'};font-size:12px;">${p}</button>`;
          } else if (p === currentBrandPage - 2 || p === currentBrandPage + 2) {
            controlsHtml += `<span style="padding:4px 6px;color:var(--n400);font-size:12px;">...</span>`;
          }
        }

        controlsHtml += `<button type="button"class="page-btn btn-brands-page-next" ${currentBrandPage === totalPages ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''} style="padding:4px 8px;border-radius:var(--r-xs);border:1px solid var(--n200);background:var(--n0);cursor:pointer;font-size:12px;">Next &raquo;</button>`;
        paginationControls.innerHTML = controlsHtml;
      }

      tbody.innerHTML = pageBrands.map((b: any) => {
        const isDraft = b.status === 'draft' || b.status === 'inactive';
        const isActive = !isDraft;
        const retailersList: any[] = b.retailers || [];
        const retailerNames = retailersList.slice(0, 3).map((r: any) =>r.name || r).join(', ');
        const extraRetailersCount = retailersList.length >3 ? `+${retailersList.length - 3}` : '';

        return `
          <tr style="border-bottom:1px solid var(--n100);transition:background 0.15s ease;"onmouseover="this.style.background='var(--n50)'"onmouseout="this.style.background=''">
            <td style="padding:12px 18px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:40px;height:40px;border-radius:var(--r-sm);border:1px solid var(--n200);background:var(--n0);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;">
                  ${b.logo ? `<img src="${b.logo}"alt="${b.name}"style="max-width:100%;max-height:100%;object-fit:contain;" />` : `<span style="font-weight:900;color:var(--primary);font-size:16px;">${b.name.charAt(0)}</span>`}
                </div>
                <div>
                  <div style="font-weight:800;color:var(--n900);font-size:13px;display:flex;align-items:center;gap:6px;">
                    ${b.name}
                    ${b.isVerified !== false ? `<span class="badge badge-green"style="font-size:9px;padding:1px 5px;">VERIFIED</span>` : ''}
                  </div>
                  <div style="font-size:11px;color:var(--n500);margin-top:2px;">
                    ${b.category || 'Footwear & Sportswear'}
                  </div>
                </div>
              </div>
            </td>
            <td style="padding:12px 14px;">
              <code style="font-size:11px;color:var(--n700);background:var(--n100);padding:2px 6px;border-radius:4px;">/${b.slug}</code>
            </td>
            <td style="padding:12px 14px;">
              <div style="font-size:11px;color:var(--n700);max-width:200px;line-height:1.4;">
                <strong>${retailersList.length} Stores:</strong> ${retailerNames} ${extraRetailersCount ? `<span style="color:var(--primary);font-weight:700;">${extraRetailersCount}</span>` : ''}
              </div>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <span class="badge badge-blue"style="font-size:11px;font-weight:700;">
                ${b.dealCount || 20} Deals
              </span>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <span class="feat-badge ${b.isFeatured !== false ? 'feat-yes' : 'feat-no'}"style="font-size:10px;">
                ${b.isFeatured !== false ? '★ Yes' : 'No'}
              </span>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <button type="button" 
                      class="grid-status-toggle brand-status-toggle" 
                      data-brand-slug="${b.slug}" 
                      data-brand-name="${b.name}" 
                      data-active="${isActive ? 'true' : 'false'}" 
                      role="switch" 
                      aria-checked="${isActive ? 'true' : 'false'}" 
                      title="Brand is currently ${isActive ? 'Active' : 'Inactive'}. Click to toggle status.">
                <span class="grid-toggle-track"style="background:${isActive ? '#10b981' : '#cbd5e1'};">
                  <span class="grid-toggle-thumb"style="transform:${isActive ? 'translateX(18px)' : 'translateX(0)'};"></span>
                </span>
                <span class="grid-status-label"style="color:${isActive ? '#059669' : '#64748b'};">
                  ${isActive ? 'Active' : 'Inactive'}
                </span>
              </button>
            </td>
            <td style="padding:12px 18px;text-align:right;">
              <div class="row-actions">
                <a href="/brands/${b.slug}"target="_blank"class="row-action-btn view-action-btn"title="View Public Brand Page">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10"y1="14"x2="21"y2="3"/></svg>
                </a>
                <button type="button"class="row-action-btn edit-action-btn btn-brand-edit"data-brand-slug="${b.slug}"title="Edit Brand">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button type="button"class="row-action-btn delete-action-btn btn-brand-delete"data-brand-slug="${b.slug}"data-brand-name="${b.name}"title="Remove / Delete Brand">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    };

    const populateStockistsChecklist = (selectedNames: string[] = []) => {
      const checklist = container.querySelector<HTMLElement>('#cb-retailers-checklist');
      const rack = container.querySelector<HTMLElement>('#cb-selected-retailers-rack');
      if (!checklist) return;

      const allStores = getCombinedStores();
      checklist.innerHTML = allStores.map((s: any) => {
        const isChecked = selectedNames.some((n) =>n.toLowerCase() === s.name?.toLowerCase() || n.toLowerCase() === s.slug?.toLowerCase());
        return `
          <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
            <input type="checkbox"class="cb-retailer-checkbox"value="${s.name}"data-store-slug="${s.slug}"data-store-logo="${s.logo || ''}" ${isChecked ? 'checked' : ''} />
            <span>${s.name}</span>
          </label>
        `;
      }).join('');

      if (rack) {
        rack.innerHTML = selectedNames.length
          ? selectedNames.map(n => `<span class="badge badge-purple"style="font-size:11px;">${n}</span>`).join(' ')
          : '<span style="font-size:11px;color:var(--n400);font-style:italic;">Pick stores above.</span>';
      }
    };

    const populateCompetingBrandsChecklist = (selectedSlugs: string[] = []) => {
      const checklist = container.querySelector<HTMLElement>('#cb-competing-brands-checklist');
      const rack = container.querySelector<HTMLElement>('#cb-selected-brands-rack');
      if (!checklist) return;

      const allBrands = getCombinedBrands();
      checklist.innerHTML = allBrands.map((b: any) => {
        const isChecked = selectedSlugs.some((s) =>s.toLowerCase() === b.slug?.toLowerCase());
        return `
          <label style="display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;">
            <input type="checkbox"class="cb-competing-checkbox"value="${b.slug}"data-brand-name="${b.name}" ${isChecked ? 'checked' : ''} />
            <span>${b.name}</span>
          </label>
        `;
      }).join('');

      if (rack) {
        rack.innerHTML = selectedSlugs.length
          ? selectedSlugs.map(s => `<span class="badge badge-blue"style="font-size:11px;">${s}</span>`).join(' ')
          : '<span style="font-size:11px;color:var(--n400);font-style:italic;">Pick competing brands above.</span>';
      }
    };

    const switchToBrandDesign = () => {
      const formBox = container.querySelector<HTMLElement>('#cb-design-form-container');
      const previewBox = container.querySelector<HTMLElement>('#cb-live-brand-preview-container');
      const btnDesign = container.querySelector<HTMLButtonElement>('#btn-cb-mode-design');
      const btnPreview = container.querySelector<HTMLButtonElement>('#btn-cb-mode-preview');

      if (formBox) formBox.style.display = 'grid';
      if (previewBox) previewBox.style.display = 'none';

      if (btnDesign) {
        btnDesign.style.background = 'var(--n0)';
        btnDesign.style.color = 'var(--n900)';
      }
      if (btnPreview) {
        btnPreview.style.background = 'transparent';
        btnPreview.style.color = 'var(--n600)';
      }
    };

    resetCreateBrandForm = () => {
      editingBrandSlug = null;
      const headerTitle = container.querySelector<HTMLElement>('#page-create-brand .page-head h1');
      if (headerTitle) headerTitle.textContent = 'Add New Product Brand';

      const saveBtn = container.querySelector<HTMLButtonElement>('#btn-save-new-brand');
      if (saveBtn) {
        saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><line x1="12"y1="5"x2="12"y2="19"/><line x1="5"y1="12"x2="19"y2="12"/></svg>Save &amp; Publish Brand';
      }

      const nameInput = container.querySelector<HTMLInputElement>('#input-cb-name');
      if (nameInput) nameInput.value = '';
      const slugInput = container.querySelector<HTMLInputElement>('#input-cb-slug');
      if (slugInput) slugInput.value = '';
      const urlInput = container.querySelector<HTMLInputElement>('#input-cb-url');
      if (urlInput) urlInput.value = '';
      const logoInput = container.querySelector<HTMLInputElement>('#input-cb-logo');
      if (logoInput) logoInput.value = '';
      const bannerInput = container.querySelector<HTMLInputElement>('#input-cb-banner');
      if (bannerInput) bannerInput.value = '';
      const catSelect = container.querySelector<HTMLSelectElement>('#input-cb-cat');
      if (catSelect) catSelect.selectedIndex = 0;
      const countryInput = container.querySelector<HTMLInputElement>('#input-cb-country');
      if (countryInput) countryInput.value = 'United States';
      const yearInput = container.querySelector<HTMLInputElement>('#input-cb-year');
      if (yearInput) yearInput.value = '1964';
      const taglineInput = container.querySelector<HTMLInputElement>('#input-cb-tagline');
      if (taglineInput) taglineInput.value = 'Athletic Footwear, Sportswear & Performance Apparel.';
      const descInput = container.querySelector<HTMLTextAreaElement>('#input-cb-desc');
      if (descInput) descInput.value = 'Leading global brand with authentic products available across multi-store partner retailers.';

      populateStockistsChecklist(['Myntra', 'Amazon India', 'Ajio']);
      populateCompetingBrandsChecklist(['adidas', 'puma', 'under-armour']);
      switchToBrandDesign();
    };

    const getBrandFormData = () => {
      const name = container.querySelector<HTMLInputElement>('#input-cb-name')?.value.trim() || 'New Brand';
      const slug = container.querySelector<HTMLInputElement>('#input-cb-slug')?.value.trim().toLowerCase() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const websiteUrl = container.querySelector<HTMLInputElement>('#input-cb-url')?.value.trim() || `https://www.${slug}.com`;
      const logo = container.querySelector<HTMLInputElement>('#input-cb-logo')?.value.trim() || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';
      const banner = container.querySelector<HTMLInputElement>('#input-cb-banner')?.value.trim() || 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600&auto=format&fit=crop&q=80';
      const category = container.querySelector<HTMLSelectElement>('#input-cb-cat')?.value || 'Footwear & Sportswear';
      const country = container.querySelector<HTMLInputElement>('#input-cb-country')?.value.trim() || 'United States';
      const year = container.querySelector<HTMLInputElement>('#input-cb-year')?.value.trim() || '1964';
      const tagline = container.querySelector<HTMLInputElement>('#input-cb-tagline')?.value.trim() || `Official verified deals for ${name}`;
      const desc = container.querySelector<HTMLTextAreaElement>('#input-cb-desc')?.value.trim() || `${name} offers & coupons.`;

      const isFeatured = container.querySelector<HTMLElement>('#toggle-cb-featured')?.classList.contains('on') ?? true;
      const isVerified = container.querySelector<HTMLElement>('#toggle-cb-verified')?.classList.contains('on') ?? true;

      // Categories
      const categoriesList: string[] = [];
      container.querySelectorAll('#cb-preset-categories-grid .cb-cat-preset:checked').forEach((cb) => {
        const val = (cb as HTMLInputElement).value;
        if (val && !categoriesList.includes(val)) categoriesList.push(val);
      });
      container.querySelectorAll('#cb-category-tags-container .badge').forEach((b) => {
        const txt = b.textContent?.replace('×', '').trim();
        if (txt && !categoriesList.includes(txt)) categoriesList.push(txt);
      });

      // Retailers
      const retailers: any[] = [];
      container.querySelectorAll<HTMLInputElement>('#cb-retailers-checklist .cb-retailer-checkbox:checked').forEach((cb) => {
        retailers.push({
          name: cb.value,
          slug: cb.dataset.storeSlug || cb.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          logo: cb.dataset.storeLogo || '',
          websiteUrl: `https://www.${cb.value.toLowerCase().replace(/[^a-z0-9]+/g, '')}.com`,
          dealCount: 12
        });
      });

      // Affiliate
      const affiliateNetwork = container.querySelector<HTMLSelectElement>('#input-cb-network')?.value || 'Impact Radius Direct';
      const subId = container.querySelector<HTMLInputElement>('#input-cb-subid')?.value.trim() || `dealstry_brand_${slug}`;
      const cashbackText = container.querySelector<HTMLInputElement>('#input-cb-cashback')?.value.trim() || 'Up to 4.5% Real Cashback';
      const trackingTime = container.querySelector<HTMLInputElement>('#input-cb-tracking-time')?.value.trim() || 'Tracks in 24 Hours';
      const redirectTpl = container.querySelector<HTMLInputElement>('#input-cb-redirect-tpl')?.value.trim() || '';

      // Bank offers
      const bankOffers: any[] = [];
      container.querySelectorAll('.cb-bank-offer-row').forEach((row) => {
        const bank = (row.querySelector('.cb-bank-input') as HTMLInputElement)?.value.trim();
        const cardType = (row.querySelector('.cb-card-input') as HTMLInputElement)?.value.trim();
        const discount = (row.querySelector('.cb-disc-input') as HTMLInputElement)?.value.trim();
        const title = (row.querySelector('.cb-title-input') as HTMLInputElement)?.value.trim();
        const minSpend = (row.querySelector('.cb-spend-input') as HTMLInputElement)?.value.trim();
        const code = (row.querySelector('.cb-code-input') as HTMLInputElement)?.value.trim();
        if (bank && discount) {
          bankOffers.push({ bank, cardType, discount, title, minSpend, code });
        }
      });

      // Competing brands
      const similarBrands: string[] = [];
      container.querySelectorAll<HTMLInputElement>('#cb-competing-brands-checklist .cb-competing-checkbox:checked').forEach((cb) => {
        similarBrands.push(cb.value);
      });

      // About
      const about = {
        headline: container.querySelector<HTMLInputElement>('#input-cb-about-headline')?.value.trim() || `About ${name} — Deals, Sizing & Price Comparison Guide`,
        summary: container.querySelector<HTMLTextAreaElement>('#input-cb-about-overview')?.value.trim() || desc,
        sizingAndFitTips: container.querySelector<HTMLTextAreaElement>('#input-cb-about-sizing')?.value.trim().split('\n').filter(Boolean) || ['Check retailer-specific reviews for fit guidance.'],
        howToSpotAuthentic: container.querySelector<HTMLTextAreaElement>('#input-cb-about-auth')?.value.trim().split('\n').filter(Boolean) || ['Buy only through authorized partner stockists.'],
        warrantyAndReturns: container.querySelector<HTMLTextAreaElement>('#input-cb-about-warranty')?.value.trim() || 'Manufacturer warranty applies.'
      };

      // FAQs
      const faqs: any[] = [];
      container.querySelectorAll('.cb-faq-row').forEach((row) => {
        const q = (row.querySelector('.cb-faq-q') as HTMLInputElement)?.value.trim();
        const a = (row.querySelector('.cb-faq-a') as HTMLTextAreaElement)?.value.trim();
        if (q && a) {
          faqs.push({ question: q, answer: a });
        }
      });

      // Custom HTML
      const customHtml = container.querySelector<HTMLTextAreaElement>('#input-cb-custom-html')?.value.trim() || undefined;
      const customHtmlPlacement = (container.querySelector<HTMLSelectElement>('#input-cb-html-placement')?.value as any) || 'sidebar';

      // Sidebar Ad
      const isImageAd = (container.querySelector<HTMLInputElement>('#cb-ad-type-image')?.checked) ?? true;
      const sidebarAd = {
        enabled: true,
        format: isImageAd ? 'image' : 'html',
        imageUrl: isImageAd ? container.querySelector<HTMLInputElement>('#input-cb-ad-img')?.value.trim() : undefined,
        clickUrl: isImageAd ? container.querySelector<HTMLInputElement>('#input-cb-ad-url')?.value.trim() : undefined,
        badge: isImageAd ? container.querySelector<HTMLInputElement>('#input-cb-ad-badge')?.value.trim() : undefined,
        title: isImageAd ? container.querySelector<HTMLInputElement>('#input-cb-ad-title')?.value.trim() : undefined,
        htmlCode: !isImageAd ? container.querySelector<HTMLTextAreaElement>('#input-cb-ad-html')?.value.trim() : undefined
      };

      // Section visibility
      const sectionVisibility: Record<string, boolean> = {};
      container.querySelectorAll('#page-create-brand .panel-section-toggle').forEach((toggle) => {
        const key = (toggle as HTMLElement).dataset.panelKey;
        if (key) {
          sectionVisibility[key] = toggle.classList.contains('on');
        }
      });

      return {
        id: slug,
        name,
        slug,
        websiteUrl,
        logo,
        banner,
        category,
        country,
        year,
        tagline,
        desc,
        isFeatured,
        isVerified,
        dealCount: 25,
        categoriesList: categoriesList.length ? categoriesList : ['All Categories', 'Footwear', 'Sportswear'],
        retailers: retailers.length ? retailers : [
          { name: `${name} Official`, slug: `${slug}-official`, logo, websiteUrl, dealCount: 8, isOfficialD2C: true },
          { name: 'Myntra', slug: 'myntra', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.myntra.com', dealCount: 12 },
          { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&auto=format&fit=crop&q=80', websiteUrl: 'https://www.amazon.in', dealCount: 6 }
        ],
        affiliateNetwork,
        subId,
        cashbackText,
        trackingTime,
        redirectTpl,
        bankOffers: bankOffers.length ? bankOffers : [
          { bank: 'HDFC Bank', cardType: 'Credit & Debit Cards', discount: '10% INSTANT OFF', title: '10% Instant Discount on Minimum Spend', minSpend: '₹2,499', code: 'HDFCSAVE', terms: 'Applicable on select credit/debit cards' }
        ],
        similarBrands: similarBrands.length ? similarBrands : ['adidas', 'puma', 'under-armour'],
        about,
        faqs: faqs.length ? faqs : [
          { question: `How do I find verified discounts on ${name}?`, answer: `Dealstry tracks real-time prices across ${name}'s official website and authorized partner retailers.` }
        ],
        customHtml,
        customHtmlPlacement,
        sidebarAd,
        sectionVisibility
      };
    };

    const switchToBrandPreview = () => {
      const brandData = getBrandFormData();
      try {
        localStorage.setItem('dealstry_preview_brand', JSON.stringify(brandData));
      } catch (_) {}

      const formBox = container.querySelector<HTMLElement>('#cb-design-form-container');
      const previewBox = container.querySelector<HTMLElement>('#cb-live-brand-preview-container');
      const iframe = container.querySelector<HTMLIFrameElement>('#cb-brand-preview-iframe');
      const btnDesign = container.querySelector<HTMLButtonElement>('#btn-cb-mode-design');
      const btnPreview = container.querySelector<HTMLButtonElement>('#btn-cb-mode-preview');
      const btnOpenLive = container.querySelector<HTMLAnchorElement>('#btn-cb-open-live-preview');

      if (formBox) formBox.style.display = 'none';
      if (previewBox) previewBox.style.display = 'block';

      if (btnDesign) {
        btnDesign.style.background = 'transparent';
        btnDesign.style.color = 'var(--n600)';
      }
      if (btnPreview) {
        btnPreview.style.background = 'var(--n0)';
        btnPreview.style.color = 'var(--n900)';
      }

      const previewUrl = `/brands/${brandData.slug || 'nike'}?preview=true&t=${Date.now()}`;
      if (iframe) iframe.src = previewUrl;
      if (btnOpenLive) btnOpenLive.href = previewUrl;
    };

    editBrand = (slug: string) => {
      const allBrands = getCombinedBrands();
      const brand = allBrands.find((b: any) =>b.slug?.toLowerCase() === slug.toLowerCase());
      if (!brand) return;

      editingBrandSlug = brand.slug;

      const headerTitle = container.querySelector<HTMLElement>('#page-create-brand .page-head h1');
      if (headerTitle) headerTitle.textContent = `Edit Brand: ${brand.name}`;

      const crumb = container.querySelector<HTMLElement>('#page-brand-crumb');
      if (crumb) {
        crumb.innerHTML = `<span style="cursor:pointer;"onclick="showPage('brands')">Brands</span> / Edit: ${brand.name}`;
      }

      const saveBtn = container.querySelector<HTMLButtonElement>('#btn-save-new-brand');
      if (saveBtn) {
        saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>Save &amp; Update Brand';
      }

      // Card 1
      const nameInput = container.querySelector<HTMLInputElement>('#input-cb-name');
      if (nameInput) nameInput.value = brand.name || '';
      const slugInput = container.querySelector<HTMLInputElement>('#input-cb-slug');
      if (slugInput) slugInput.value = brand.slug || '';
      const urlInput = container.querySelector<HTMLInputElement>('#input-cb-url');
      if (urlInput) urlInput.value = brand.websiteUrl || '';
      const logoInput = container.querySelector<HTMLInputElement>('#input-cb-logo');
      if (logoInput) logoInput.value = brand.logo || '';
      const bannerInput = container.querySelector<HTMLInputElement>('#input-cb-banner');
      if (bannerInput) bannerInput.value = brand.banner || '';
      const catSelect = container.querySelector<HTMLSelectElement>('#input-cb-cat');
      if (catSelect && brand.category) catSelect.value = brand.category;
      const countryInput = container.querySelector<HTMLInputElement>('#input-cb-country');
      if (countryInput) countryInput.value = brand.country || 'United States';
      const yearInput = container.querySelector<HTMLInputElement>('#input-cb-year');
      if (yearInput) yearInput.value = brand.year || '1964';
      const taglineInput = container.querySelector<HTMLInputElement>('#input-cb-tagline');
      if (taglineInput) taglineInput.value = brand.tagline || '';
      const descInput = container.querySelector<HTMLTextAreaElement>('#input-cb-desc');
      if (descInput) descInput.value = brand.desc || '';

      const toggleFeatured = container.querySelector<HTMLElement>('#toggle-cb-featured');
      if (toggleFeatured) toggleFeatured.classList.toggle('on', brand.isFeatured !== false);
      const toggleVerified = container.querySelector<HTMLElement>('#toggle-cb-verified');
      if (toggleVerified) toggleVerified.classList.toggle('on', brand.isVerified !== false);

      // Card 2: Categories
      const catPresets = container.querySelectorAll<HTMLInputElement>('#cb-preset-categories-grid .cb-cat-preset');
      const catList: string[] = brand.categoriesList || ['Footwear', 'Sportswear'];
      catPresets.forEach((cb) => {
        cb.checked = catList.includes(cb.value);
      });
      const tagsBox = container.querySelector<HTMLElement>('#cb-category-tags-container');
      if (tagsBox) {
        tagsBox.innerHTML = catList.map(c => `
          <span class="badge badge-purple"style="display:inline-flex;align-items:center;gap:4px;padding:4px 8px;">
            ${c} <span class="remove-brand-cat-tag"style="cursor:pointer;">&times;</span>
          </span>
        `).join('');
      }

      // Card 3: Retailers / Stockists
      const retailerNames = (brand.retailers || []).map((r: any) =>r.name || r);
      populateStockistsChecklist(retailerNames);

      // Card 4: Affiliate
      const netSelect = container.querySelector<HTMLSelectElement>('#input-cb-network');
      if (netSelect && brand.affiliateNetwork) netSelect.value = brand.affiliateNetwork;
      const subidInput = container.querySelector<HTMLInputElement>('#input-cb-subid');
      if (subidInput) subidInput.value = brand.subId || '';
      const cashbackInput = container.querySelector<HTMLInputElement>('#input-cb-cashback');
      if (cashbackInput) cashbackInput.value = brand.cashbackText || 'Up to 4.5% Real Cashback';
      const trackingTimeInput = container.querySelector<HTMLInputElement>('#input-cb-tracking-time');
      if (trackingTimeInput) trackingTimeInput.value = brand.trackingTime || 'Tracks in 24 Hours';
      const redirectInput = container.querySelector<HTMLInputElement>('#input-cb-redirect-tpl');
      if (redirectInput) redirectInput.value = brand.redirectTpl || '';

      // Card 5: Bank offers
      const bankBox = container.querySelector<HTMLElement>('#cb-bank-offers-container');
      if (bankBox && brand.bankOffers) {
        bankBox.innerHTML = brand.bankOffers.map((bo: any) => `
          <div class="cb-bank-offer-row"style="background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;margin-bottom:12px;">
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;">&times;</button>
            <div class="form-grid"style="grid-template-columns:1fr 1fr 1fr;gap:12px;">
              <div class="form-group"><label class="form-label">Bank Provider</label><input type="text"class="form-input cb-bank-input"value="${bo.bank || ''}" /></div>
              <div class="form-group"><label class="form-label">Card Type</label><input type="text"class="form-input cb-card-input"value="${bo.cardType || ''}" /></div>
              <div class="form-group"><label class="form-label">Discount Badge</label><input type="text"class="form-input cb-disc-input"value="${bo.discount || ''}" /></div>
              <div class="form-group"style="grid-column:span 2;"><label class="form-label">Offer Title</label><input type="text"class="form-input cb-title-input"value="${bo.title || ''}" /></div>
              <div class="form-group"><label class="form-label">Min Spend</label><input type="text"class="form-input cb-spend-input"value="${bo.minSpend || ''}" /></div>
            </div>
          </div>
        `).join('');
      }

      // Card 6: Competing brands
      populateCompetingBrandsChecklist(brand.similarBrands || []);

      // Card 7: About
      if (brand.about) {
        const headlineInp = container.querySelector<HTMLInputElement>('#input-cb-about-headline');
        if (headlineInp) headlineInp.value = brand.about.headline || '';
        const overviewInp = container.querySelector<HTMLTextAreaElement>('#input-cb-about-overview');
        if (overviewInp) overviewInp.value = brand.about.summary || '';
        const sizingInp = container.querySelector<HTMLTextAreaElement>('#input-cb-about-sizing');
        if (sizingInp) sizingInp.value = (brand.about.sizingAndFitTips || []).join('\n');
        const authInp = container.querySelector<HTMLTextAreaElement>('#input-cb-about-auth');
        if (authInp) authInp.value = (brand.about.howToSpotAuthentic || []).join('\n');
        const warrantyInp = container.querySelector<HTMLTextAreaElement>('#input-cb-about-warranty');
        if (warrantyInp) warrantyInp.value = brand.about.warrantyAndReturns || '';
      }

      // Card 8: FAQs
      const faqsBox = container.querySelector<HTMLElement>('#cb-faqs-container');
      if (faqsBox && brand.faqs) {
        faqsBox.innerHTML = brand.faqs.map((f: any) => `
          <div class="cb-faq-row"style="background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;margin-bottom:12px;">
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;">&times;</button>
            <div style="margin-bottom:8px;"><label class="form-label">Question</label><input type="text"class="form-input cb-faq-q"value="${f.question || ''}" /></div>
            <div><label class="form-label">Answer</label><textarea class="form-textarea cb-faq-a"rows="2">${f.answer || ''}</textarea></div>
          </div>
        `).join('');
      }

      // Card 9: Custom HTML
      const customHtmlInput = container.querySelector<HTMLTextAreaElement>('#input-cb-custom-html');
      if (customHtmlInput) customHtmlInput.value = brand.customHtml || '';
      const htmlPlacement = container.querySelector<HTMLSelectElement>('#input-cb-html-placement');
      if (htmlPlacement && brand.customHtmlPlacement) htmlPlacement.value = brand.customHtmlPlacement;

      // Card 10: Sidebar Ad
      if (brand.sidebarAd) {
        const isImage = brand.sidebarAd.format !== 'html';
        const radImg = container.querySelector<HTMLInputElement>('#cb-ad-type-image');
        const radHtml = container.querySelector<HTMLInputElement>('#cb-ad-type-html');
        if (radImg) radImg.checked = isImage;
        if (radHtml) radHtml.checked = !isImage;
        const imgBlock = container.querySelector<HTMLElement>('#cb-ad-image-fields');
        const htmlBlock = container.querySelector<HTMLElement>('#cb-ad-html-block');
        if (imgBlock) imgBlock.style.display = isImage ? 'grid' : 'none';
        if (htmlBlock) htmlBlock.style.display = isImage ? 'none' : 'block';

        const imgInput = container.querySelector<HTMLInputElement>('#input-cb-ad-img');
        if (imgInput) imgInput.value = brand.sidebarAd.imageUrl || '';
        const clickInput = container.querySelector<HTMLInputElement>('#input-cb-ad-url');
        if (clickInput) clickInput.value = brand.sidebarAd.clickUrl || '';
        const badgeInput = container.querySelector<HTMLInputElement>('#input-cb-ad-badge');
        if (badgeInput) badgeInput.value = brand.sidebarAd.badge || '';
        const titleInput = container.querySelector<HTMLInputElement>('#input-cb-ad-title');
        if (titleInput) titleInput.value = brand.sidebarAd.title || '';
        const adHtmlInp = container.querySelector<HTMLTextAreaElement>('#input-cb-ad-html');
        if (adHtmlInp) adHtmlInp.value = brand.sidebarAd.htmlCode || '';
      }

      // Section visibility
      if (brand.sectionVisibility) {
        container.querySelectorAll('#page-create-brand .panel-section-toggle').forEach((toggle) => {
          const key = (toggle as HTMLElement).dataset.panelKey;
          if (key && key in brand.sectionVisibility) {
            const isVisible = brand.sectionVisibility[key];
            toggle.classList.toggle('on', isVisible);
          }
        });
      }

      switchToBrandDesign();
      navigateTo('create-brand');
      showToast(`Editing "${brand.name}". Make changes and click Save & Update Brand.`, 'info');
    };




    
    // ============================================================
    // CATEGORIES MANAGEMENT ENGINE
    // ============================================================
    const LOCAL_STORAGE_CATEGORIES_KEY = 'dealstry_admin_custom_categories_v1';
    let currentCategoryAlphabet = 'ALL';
    let categoriesSearchQuery = '';
    let categoriesStatusFilter = 'all';
    let categoriesDeptFilter = 'all';
    let categoriesPlacementFilter = 'all';
    let editingCategorySubcats: string[] = [
      'Smartphones & 5G Devices',
      'Laptops & Computing',
      'Wireless Headphones & Audio',
      'Smartwatches & Fitness Trackers'
    ];

    const getCombinedCategories = (): CategoryLandingDetails[] => {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_CATEGORIES_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length >0) return parsed;
        }
      } catch (_) {}
      return DEFAULT_CATEGORIES_DIRECTORY;
    };

    const saveCombinedCategories = (cats: CategoryLandingDetails[]) => {
      try {
        localStorage.setItem(LOCAL_STORAGE_CATEGORIES_KEY, JSON.stringify(cats));
      } catch (_) {}
    };

    const renderCategoriesAlphabetBar = () => {
      const bar = container.querySelector<HTMLElement>('#categories-alphabet-bar');
      if (!bar) return;
      const letters = ['ALL', '0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
      bar.innerHTML = letters
        .map((l) => {
          const isActive = currentCategoryAlphabet === l;
          return `
            <button type="button"class="category-alpha-btn ${isActive ? 'active' : ''}"data-letter="${l}"style="min-width:32px;height:28px;padding:0 6px;border-radius:4px;border:none;background:${isActive ? '#0284c7' : 'transparent'};color:${isActive ? '#ffffff' : '#0284c7'};font-weight:700;font-size:12px;cursor:pointer;transition:all 0.15s ease;">
              ${l}
            </button>
          `;
        })
        .join('');
    };

    const renderCategorySubcatChips = () => {
      const box = container.querySelector<HTMLElement>('#cc-subcats-container');
      if (!box) return;
      if (editingCategorySubcats.length === 0) {
        box.innerHTML = '<span style="font-size:11px;color:var(--n400);font-style:italic;">No subcategories added yet. Use the presets above or type a custom tag.</span>';
        return;
      }
      box.innerHTML = editingCategorySubcats
        .map(
          (sub, idx) => `
          <span class="badge badge-purple"style="display:inline-flex;align-items:center;gap:6px;padding:4px 8px;font-size:11px;">
            ${sub}
            <span class="remove-cc-subcat"data-index="${idx}"style="cursor:pointer;font-weight:bold;color:var(--error);">&times;</span>
          </span>
        `
        )
        .join('');
    };

    renderCategoriesTable = () => {
      const tbody = container.querySelector<HTMLTableSectionElement>('#categories-table-tbody');
      const emptyBox = container.querySelector<HTMLElement>('#categories-table-empty');
      const paginationBar = container.querySelector<HTMLElement>('#categories-pagination-bar');
      const paginationInfo = container.querySelector<HTMLElement>('#categories-pagination-info');
      if (!tbody) return;

      renderCategoriesAlphabetBar();

      const allCategories = getCombinedCategories();

      // Update KPI stats
      const totalStat = container.querySelector<HTMLElement>('#cat-stat-total');
      const subcatsStat = container.querySelector<HTMLElement>('#cat-stat-subcats');
      const navStat = container.querySelector<HTMLElement>('#cat-stat-nav');
      const dealsStat = container.querySelector<HTMLElement>('#cat-stat-deals');

      if (totalStat) totalStat.textContent = `${allCategories.filter((c) =>c.status !== 'draft').length}`;
      if (subcatsStat) {
        const totalSub = allCategories.reduce((acc, c) =>acc + (c.subcategories?.length || 0), 0);
        subcatsStat.textContent = `${totalSub}`;
      }
      if (navStat) {
        const totalNav = allCategories.filter((c) =>c.showInMegaMenu || c.showInHeader).length;
        navStat.textContent = `${totalNav}`;
      }
      if (dealsStat) {
        const totalDeals = allCategories.reduce((acc, c) =>acc + (c.activeDealsCount || 40), 0);
        dealsStat.textContent = `${totalDeals}+`;
      }

      // Filter categories
      let filtered = allCategories.filter((cat) => {
        // Alphabet
        if (currentCategoryAlphabet !== 'ALL') {
          const firstChar = cat.categoryName.charAt(0).toUpperCase();
          if (currentCategoryAlphabet === '0-9') {
            if (/[A-Z]/i.test(firstChar)) return false;
          } else if (firstChar !== currentCategoryAlphabet) {
            return false;
          }
        }

        // Search query
        if (categoriesSearchQuery.trim()) {
          const q = categoriesSearchQuery.toLowerCase().trim();
          const matchName = cat.categoryName.toLowerCase().includes(q);
          const matchSlug = cat.categorySlug.toLowerCase().includes(q);
          const matchDept = cat.department.toLowerCase().includes(q);
          const matchSubcat = cat.subcategories?.some((s) =>s.toLowerCase().includes(q));
          if (!matchName && !matchSlug && !matchDept && !matchSubcat) return false;
        }

        // Status filter
        if (categoriesStatusFilter !== 'all') {
          const isInactive = cat.status === 'draft' || cat.status === 'inactive';
          if ((categoriesStatusFilter === 'draft' || categoriesStatusFilter === 'inactive') && !isInactive) return false;
          if (categoriesStatusFilter === 'active' && isInactive) return false;
        }

        // Department filter
        if (categoriesDeptFilter !== 'all') {
          if (cat.department.toLowerCase() !== categoriesDeptFilter.toLowerCase()) return false;
        }

        // Placement filter
        if (categoriesPlacementFilter !== 'all') {
          if (categoriesPlacementFilter === 'featured' && !cat.featured) return false;
          if (categoriesPlacementFilter === 'nav' && !cat.showInHeader) return false;
        }

        return true;
      });

      if (filtered.length === 0) {
        tbody.innerHTML = '';
        if (emptyBox) emptyBox.style.display = 'block';
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      if (emptyBox) emptyBox.style.display = 'none';
      if (paginationBar) paginationBar.style.display = 'flex';

      // Render rows
      tbody.innerHTML = filtered
        .map((cat) => {
          const isDraft = cat.status === 'draft' || cat.status === 'inactive';
          const isActive = !isDraft;
          const subcats = cat.subcategories || [];
          const previewSubcats = subcats.slice(0, 2);
          const remainingSubcats = subcats.length - previewSubcats.length;

          // Theme colors
          let colorBg = 'var(--primary-50)';
          let colorTxt = 'var(--primary)';
          if (cat.colorPreset === 'purple') { colorBg = '#f3e8ff'; colorTxt = '#7c3aed'; }
          else if (cat.colorPreset === 'blue') { colorBg = '#e0f2fe'; colorTxt = '#0284c7'; }
          else if (cat.colorPreset === 'rose') { colorBg = '#ffe4e6'; colorTxt = '#e11d48'; }
          else if (cat.colorPreset === 'emerald') { colorBg = '#d1fae5'; colorTxt = '#059669'; }
          else if (cat.colorPreset === 'amber') { colorBg = '#fef3c7'; colorTxt = '#d97706'; }

          return `
            <tr style="border-bottom:1px solid var(--n200);">
              <td style="padding:12px 14px;text-align:center;">
                <input type="checkbox"class="cat-row-cb"data-slug="${cat.categorySlug}" />
              </td>

              <!-- Category & Taxonomy -->
              <td style="padding:12px 16px;">
                <div style="display:flex;align-items:center;gap:12px;">
                  <div style="width:40px;height:40px;border-radius:var(--r-sm);background:${colorBg};color:${colorTxt};display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;">
                    <svg class="icon icon-sm"viewBox="0 0 24 24"><rect x="3"y="3"width="7"height="7"/><rect x="14"y="3"width="7"height="7"/><rect x="14"y="14"width="7"height="7"/><rect x="3"y="14"width="7"height="7"/></svg>
                  </div>
                  <div>
                    <div style="font-size:13.5px;font-weight:800;color:var(--n900);line-height:1.3;">
                      ${cat.categoryName}
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">
                      <span class="badge"style="font-family:var(--font-mono);font-size:10px;padding:1px 6px;background:var(--n100);color:var(--n600);">/${cat.categorySlug}</span>
                      <span class="badge"style="font-size:10px;padding:1px 6px;background:var(--n100);color:var(--n600);">${cat.department}</span>
                    </div>
                  </div>
                </div>
              </td>

              <!-- Subcategories -->
              <td style="padding:12px 14px;">
                <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
                  ${previewSubcats
                    .map(
                      (s) => `
                    <span class="badge"style="font-size:10.5px;padding:2px 6px;background:var(--n50);border:1px solid var(--n200);color:var(--n700);">${s}</span>
                  `
                    )
                    .join('')}
                  ${
                    remainingSubcats >0
                      ? `<span class="badge badge-purple"style="font-size:10px;padding:1px 5px;">+${remainingSubcats} more</span>`
                      : ''
                  }
                </div>
              </td>

              <!-- Associated Stores & Brands -->
              <td style="padding:12px 14px;">
                <div style="display:flex;flex-direction:column;gap:2px;">
                  <span style="font-size:11px;font-weight:700;color:var(--n800);">
                     ${cat.partnerStores?.length || 8} Partner Stores
                  </span>
                  <span style="font-size:11px;font-weight:600;color:var(--n500);">
                     ${cat.partnerBrands?.length || 12} Top Brands
                  </span>
                </div>
              </td>

              <!-- Active Offers -->
              <td style="padding:12px 14px;text-align:center;">
                <span class="badge badge-green"style="font-size:11px;font-weight:800;padding:3px 8px;">
                  ${cat.activeDealsCount || 42} Offers
                </span>
              </td>

              <!-- Navigation & Placements -->
              <td style="padding:12px 14px;">
                <div style="display:flex;flex-wrap:wrap;gap:4px;">
                  ${cat.showInHeader ? '<span class="badge badge-blue"style="font-size:10px;">Header Nav</span>' : ''}
                  ${cat.showInMegaMenu ? '<span class="badge badge-purple"style="font-size:10px;">Mega Menu</span>' : ''}
                  ${cat.featured ? '<span class="badge badge-orange"style="font-size:10px;">Homepage</span>' : ''}
                </div>
              </td>

              <!-- Status -->
              <td style="padding:12px 14px;text-align:center;">
                <button type="button" 
                        class="grid-status-toggle cat-status-toggle" 
                        data-slug="${cat.categorySlug}" 
                        data-name="${cat.categoryName}" 
                        data-active="${isActive ? 'true' : 'false'}" 
                        role="switch" 
                        aria-checked="${isActive ? 'true' : 'false'}" 
                        title="Category is currently ${isActive ? 'Active' : 'Inactive'}. Click to toggle status.">
                  <span class="grid-toggle-track"style="background:${isActive ? '#10b981' : '#cbd5e1'};">
                    <span class="grid-toggle-thumb"style="transform:${isActive ? 'translateX(18px)' : 'translateX(0)'};"></span>
                  </span>
                  <span class="grid-status-label"style="color:${isActive ? '#059669' : '#64748b'};">
                    ${isActive ? 'Active' : 'Inactive'}
                  </span>
                </button>
              </td>

              <!-- Actions -->
              <td style="padding:12px 16px;text-align:right;">
                <div class="row-actions">
                  <a href="/categories/${cat.categorySlug}"target="_blank"class="row-action-btn view-action-btn"title="View Public Category Page">
                    <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10"y1="14"x2="21"y2="3"/></svg>
                  </a>
                  <button type="button"class="row-action-btn edit-action-btn btn-edit-category"data-slug="${cat.categorySlug}"title="Edit Category">
                    <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </button>
                  <button type="button"class="row-action-btn delete-action-btn btn-delete-category"data-slug="${cat.categorySlug}"data-name="${cat.categoryName}"title="Delete Category">
                    <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');

      // Pagination info
      if (paginationInfo) {
        paginationInfo.textContent = `Showing 1-${filtered.length} of ${filtered.length} categories`;
      }
    };

    resetCreateCategoryForm = () => {
      editingCategorySlug = null;
      editingCategorySubcats = [
        'Smartphones & 5G Devices',
        'Laptops & Computing',
        'Wireless Headphones & Audio',
        'Smartwatches & Fitness Trackers'
      ];

      const headerTitle = container.querySelector<HTMLElement>('#create-category-page-title');
      if (headerTitle) headerTitle.textContent = 'Add New Product Category';

      const saveBtn = container.querySelector<HTMLButtonElement>('#btn-save-new-category');
      if (saveBtn) {
        saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><line x1="12"y1="5"x2="12"y2="19"/><line x1="5"y1="12"x2="19"y2="12"/></svg>Save &amp; Publish Category';
      }

      const crumb = container.querySelector<HTMLElement>('#page-category-crumb');
      if (crumb) {
        crumb.innerHTML = '<span style="cursor:pointer;"onclick="showPage(\'categories\')">Categories</span> / Add New Category';
      }

      // Reset inputs
      const nameInp = container.querySelector<HTMLInputElement>('#input-cc-name');
      if (nameInp) nameInp.value = '';
      const slugInp = container.querySelector<HTMLInputElement>('#input-cc-slug');
      if (slugInp) slugInp.value = '';
      const deptInp = container.querySelector<HTMLSelectElement>('#input-cc-dept');
      if (deptInp) deptInp.value = 'Technology & Gadgets';
      const colorInp = container.querySelector<HTMLSelectElement>('#input-cc-color');
      if (colorInp) colorInp.value = 'blue';
      const bannerInp = container.querySelector<HTMLInputElement>('#input-cc-banner');
      if (bannerInp) bannerInp.value = '';
      const taglineInp = container.querySelector<HTMLInputElement>('#input-cc-tagline');
      if (taglineInp) taglineInp.value = 'Hand-tested coupons, promo codes & price drop alerts';
      const descInp = container.querySelector<HTMLTextAreaElement>('#input-cc-desc');
      if (descInp) descInp.value = '';
      const badgeInp = container.querySelector<HTMLInputElement>('#input-cc-badge');
      if (badgeInp) badgeInp.value = 'HOT';
      const prioInp = container.querySelector<HTMLInputElement>('#input-cc-priority');
      if (prioInp) prioInp.value = '90';

      renderCategorySubcatChips();
    };

    editCategory = (slug: string) => {
      const allCategories = getCombinedCategories();
      const cat = allCategories.find((c) =>c.categorySlug === slug);
      if (!cat) {
        showToast(`Category "${slug}"not found`, 'error');
        return;
      }

      editingCategorySlug = slug;
      editingCategorySubcats = [...(cat.subcategories || [])];

      const headerTitle = container.querySelector<HTMLElement>('#create-category-page-title');
      if (headerTitle) headerTitle.textContent = `Edit Category: ${cat.categoryName}`;

      const saveBtn = container.querySelector<HTMLButtonElement>('#btn-save-new-category');
      if (saveBtn) {
        saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>Save &amp; Update Category';
      }

      const crumb = container.querySelector<HTMLElement>('#page-category-crumb');
      if (crumb) {
        crumb.innerHTML = `<span style="cursor:pointer;"onclick="showPage('categories')">Categories</span> / Edit: ${cat.categoryName}`;
      }

      // Populate inputs
      const nameInp = container.querySelector<HTMLInputElement>('#input-cc-name');
      if (nameInp) nameInp.value = cat.categoryName || '';
      const slugInp = container.querySelector<HTMLInputElement>('#input-cc-slug');
      if (slugInp) slugInp.value = cat.categorySlug || '';
      const deptInp = container.querySelector<HTMLSelectElement>('#input-cc-dept');
      if (deptInp) deptInp.value = cat.department || 'Technology & Gadgets';
      const colorInp = container.querySelector<HTMLSelectElement>('#input-cc-color');
      if (colorInp) colorInp.value = cat.colorPreset || 'blue';
      const bannerInp = container.querySelector<HTMLInputElement>('#input-cc-banner');
      if (bannerInp) bannerInp.value = cat.banner || '';
      const taglineInp = container.querySelector<HTMLInputElement>('#input-cc-tagline');
      if (taglineInp) taglineInp.value = cat.tagline || '';
      const descInp = container.querySelector<HTMLTextAreaElement>('#input-cc-desc');
      if (descInp) descInp.value = cat.metaDescription || '';
      const badgeInp = container.querySelector<HTMLInputElement>('#input-cc-badge');
      if (badgeInp) badgeInp.value = cat.badgePromo || '';
      const prioInp = container.querySelector<HTMLInputElement>('#input-cc-priority');
      if (prioInp) prioInp.value = String(cat.priority || 90);

      const cashInp = container.querySelector<HTMLInputElement>('#input-cc-cashback-headline');
      if (cashInp) cashInp.value = cat.cashbackHeadline || '';
      const cashSubInp = container.querySelector<HTMLInputElement>('#input-cc-cashback-subtext');
      if (cashSubInp) cashSubInp.value = cat.cashbackSubtext || '';

      // Toggles
      const headerTog = container.querySelector<HTMLElement>('#toggle-cc-header');
      if (headerTog) headerTog.classList.toggle('on', cat.showInHeader !== false);
      const menuTog = container.querySelector<HTMLElement>('#toggle-cc-megamenu');
      if (menuTog) menuTog.classList.toggle('on', cat.showInMegaMenu !== false);
      const featTog = container.querySelector<HTMLElement>('#toggle-cc-featured');
      if (featTog) featTog.classList.toggle('on', cat.featured !== false);

      renderCategorySubcatChips();

      // Switch to design mode and navigate
      const designBtn = container.querySelector<HTMLElement>('#btn-cc-mode-design');
      if (designBtn) designBtn.click();
      navigateTo('create-category');
      showToast(`Editing category "${cat.categoryName}"`, 'info');
    };

    const getCategoryFormData = (): CategoryLandingDetails => {
      const name = (container.querySelector<HTMLInputElement>('#input-cc-name')?.value || '').trim();
      const slugVal = (container.querySelector<HTMLInputElement>('#input-cc-slug')?.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
      const dept = container.querySelector<HTMLSelectElement>('#input-cc-dept')?.value || 'Technology & Gadgets';
      const color = container.querySelector<HTMLSelectElement>('#input-cc-color')?.value || 'blue';
      const banner = (container.querySelector<HTMLInputElement>('#input-cc-banner')?.value || '').trim();
      const tagline = (container.querySelector<HTMLInputElement>('#input-cc-tagline')?.value || '').trim();
      const desc = (container.querySelector<HTMLTextAreaElement>('#input-cc-desc')?.value || '').trim();
      const badge = (container.querySelector<HTMLInputElement>('#input-cc-badge')?.value || '').trim();
      const priority = parseInt(container.querySelector<HTMLInputElement>('#input-cc-priority')?.value || '90', 10);
      const cashbackHeadline = (container.querySelector<HTMLInputElement>('#input-cc-cashback-headline')?.value || '').trim();
      const cashbackSubtext = (container.querySelector<HTMLInputElement>('#input-cc-cashback-subtext')?.value || '').trim();

      const showInHeader = container.querySelector<HTMLElement>('#toggle-cc-header')?.classList.contains('on') ?? true;
      const showInMegaMenu = container.querySelector<HTMLElement>('#toggle-cc-megamenu')?.classList.contains('on') ?? true;
      const featured = container.querySelector<HTMLElement>('#toggle-cc-featured')?.classList.contains('on') ?? true;

      // Existing category if editing
      const existing = editingCategorySlug
        ? getCombinedCategories().find((c) =>c.categorySlug === editingCategorySlug)
        : null;

      return {
        categorySlug: slugVal || (name.toLowerCase().replace(/[^a-z0-9-]/g, '-') || 'category'),
        categoryName: name || 'New Category',
        department: dept,
        iconName: 'Layers',
        colorPreset: color,
        banner: banner || existing?.banner,
        tagline: tagline || 'Hand-tested coupons, promo codes & price drop alerts',
        metaDescription: desc || 'Discover verified discount coupons, exclusive bank tie-up offers, and loot deals.',
        rating: existing?.rating || 4.8,
        votesCount: existing?.votesCount || 3420,
        verifiedCount: existing?.verifiedCount || 24,
        activeDealsCount: existing?.activeDealsCount || 42,
        cashbackHeadline: cashbackHeadline || 'Up to 8.5% Real Cashback via Dealstry',
        cashbackSubtext: cashbackSubtext || 'Transfers directly to your UPI/Bank Account with zero fees',
        badgePromo: badge,
        featured,
        showInHeader,
        showInMegaMenu,
        priority,
        status: existing?.status || 'active',
        subcategories: editingCategorySubcats.length >0 ? editingCategorySubcats : ['All Products'],
        partnerStores: existing?.partnerStores || [
          { name: 'Amazon India', slug: 'amazon', logo: 'https://images.unsplash.com/photo-1523474255658-40e4f2388221?w=120&auto=format&fit=crop&q=80', dealCount: 78 },
          { name: 'Flipkart', slug: 'flipkart', logo: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=120&auto=format&fit=crop&q=80', dealCount: 64 },
          { name: 'Croma', slug: 'croma', logo: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=120&auto=format&fit=crop&q=80', dealCount: 42 }
        ],
        partnerBrands: existing?.partnerBrands || [],
        bankOffers: existing?.bankOffers || [],
        vouchers: existing?.vouchers || []
      };
    };


    // ============================================================
    // SPOTLIGHT DEALS / COUPONS MANAGEMENT ENGINE
    // ============================================================
    let spotlightSearch = '';
    let spotlightTargetFilter = 'all';
    let spotlightStatusFilter = 'all';

    const getStoredSpotlights = (): SpotlightDeal[] => {
      try {
        const stored = localStorage.getItem('dealstry_spotlights');
        if (stored) {
          const parsed: SpotlightDeal[] = JSON.parse(stored);
          return parsed.map((s) => ({
            ...s,
            targetCategories: (s.targetCategories || []).filter((tc) =>tc && tc !== 'undefined')
          }));
        }
        localStorage.setItem('dealstry_spotlights', JSON.stringify(DEFAULT_SPOTLIGHTS));
        return DEFAULT_SPOTLIGHTS;
      } catch (_) {
        return DEFAULT_SPOTLIGHTS;
      }
    };

    const saveStoredSpotlights = (spotlights: SpotlightDeal[]) => {
      try {
        localStorage.setItem('dealstry_spotlights', JSON.stringify(spotlights));
      } catch (e) {
        console.error('Failed to save spotlights', e);
      }
    };

    renderSpotlightsTable = () => {
      const tbody = container.querySelector<HTMLTableSectionElement>('#spotlights-table-tbody');
      const emptyBox = container.querySelector<HTMLElement>('#spotlights-table-empty');
      const paginationBar = container.querySelector<HTMLElement>('#spotlights-pagination-bar');
      const paginationInfo = container.querySelector<HTMLElement>('#spotlights-pagination-info');
      if (!tbody) return;

      const all = getStoredSpotlights();
      const filtered = all.filter((s) => {
        if (spotlightSearch.trim()) {
          const q = spotlightSearch.toLowerCase().trim();
          const matchName = s.name?.toLowerCase().includes(q);
          const matchTitle = s.title?.toLowerCase().includes(q);
          const matchCode = s.code?.toLowerCase().includes(q);
          const matchStores = s.targetStores?.some((ts) =>ts.toLowerCase().includes(q));
          if (!matchName && !matchTitle && !matchCode && !matchStores) return false;
        }

        if (spotlightTargetFilter !== 'all') {
          if (s.target !== spotlightTargetFilter) return false;
        }

        if (spotlightStatusFilter !== 'all') {
          if (s.status !== spotlightStatusFilter) return false;
        }

        return true;
      });

      if (filtered.length === 0) {
        tbody.innerHTML = '';
        if (emptyBox) emptyBox.style.display = 'block';
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      if (emptyBox) emptyBox.style.display = 'none';
      if (paginationBar) paginationBar.style.display = 'flex';
      if (paginationInfo) paginationInfo.textContent = `Showing 1-${filtered.length} of ${filtered.length} spotlight campaigns`;

      tbody.innerHTML = filtered.map((s) => {
        const isActive = s.status === 'active';
        const presetColor = s.styling?.borderColor || '#f59e0b';
        const presetName = s.styling?.themePreset || 'amber';

        let targetLabel = 'All Stores (Sitewide)';
        let targetClass = 'badge-green';
        if (s.target === 'selected_stores') {
          targetLabel = s.targetStores && s.targetStores.length >0 ? `Stores: ${s.targetStores.join(', ')}` : 'Selected Stores';
          targetClass = 'badge-purple';
        } else if (s.target === 'all_brands') {
          targetLabel = 'All Brands Header';
          targetClass = 'badge-blue';
        } else if (s.target === 'selected_brands') {
          targetLabel = s.targetBrands && s.targetBrands.length >0 ? `Brands: ${s.targetBrands.join(', ')}` : 'Select Brand Only';
          targetClass = 'badge-blue';
        } else if (s.target === 'all_categories') {
          targetLabel = 'All Categories Header';
          targetClass = 'badge-purple';
        } else if (s.target === 'selected_categories') {
          const allCats = getCombinedCategories();
          const validSlugs = (s.targetCategories || []).filter((tc) =>tc && tc !== 'undefined');
          const catNames = validSlugs.map((slug) => {
            const found = allCats.find((c) =>c.categorySlug === slug);
            return found ? found.categoryName : slug;
          });
          targetLabel = catNames.length >0 ? `Categories: ${catNames.join(', ')}` : 'Selected Category Only';
          targetClass = 'badge-purple';
        } else if (s.target === 'homepage') {
          targetLabel = 'Homepage Featured';
          targetClass = 'badge-blue';
        } else if (s.target === 'sitewide') {
          targetLabel = 'Sitewide Global';
          targetClass = 'badge-purple';
        }

        return `
          <tr style="border-bottom:1px solid var(--n100);transition:background 0.15s ease;"onmouseover="this.style.background='var(--n50)'"onmouseout="this.style.background=''">
            <td style="padding:12px 16px;">
              <div style="display:flex;align-items:flex-start;gap:10px;">
                <div style="width:12px;height:12px;border-radius:50%;background:${presetColor};margin-top:4px;flex-shrink:0;box-shadow:0 0 0 2px rgba(0,0,0,0.05);"title="Theme Accent"></div>
                <div>
                  <div style="font-weight:800;color:var(--n900);font-size:13px;line-height:1.3;">
                    ${s.name || s.title}
                  </div>
                  <div style="font-size:11px;color:var(--n600);margin-top:2px;max-width:320px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${s.title}
                  </div>
                  <div style="margin-top:4px;display:flex;gap:4px;align-items:center;">
                    <span style="font-size:10px;font-weight:800;background:${s.styling?.discountBadgeBg || '#f59e0b'};color:${s.styling?.discountBadgeText || '#000'};padding:1px 6px;border-radius:3px;">
                      ${s.discountBadge}
                    </span>
                    <span style="font-size:10px;color:var(--n400);">${s.verifiedTime}</span>
                  </div>
                </div>
              </div>
            </td>
            <td style="padding:12px 14px;">
              <span class="badge ${s.offerType === 'code' ? 'badge-blue' : 'badge-green'}"style="font-size:10px;text-transform:uppercase;font-weight:700;">
                ${s.offerType === 'code' ? 'Promo Code' : 'Direct Deal'}
              </span>
              ${s.code ? `<div style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--n800);margin-top:4px;background:var(--n100);padding:2px 6px;border-radius:3px;display:inline-block;">${s.code}</div>` : ''}
            </td>
            <td style="padding:12px 14px;">
              <span class="badge ${targetClass}"style="font-size:10px;font-weight:700;display:inline-block;max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"title="${targetLabel}">
                ${targetLabel}
              </span>
              <div style="font-size:10px;color:var(--n400);margin-top:2px;">Priority: ${s.priority || 10}</div>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <div style="display:inline-flex;align-items:center;gap:6px;background:var(--n50);border:1px solid var(--n200);padding:3px 8px;border-radius:var(--r-full);">
                <span style="width:10px;height:10px;border-radius:50%;background:${presetColor};"></span>
                <span style="font-size:10px;font-weight:700;color:var(--n700);text-transform:capitalize;">${presetName}</span>
              </div>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <div style="font-size:12px;font-weight:700;color:var(--n900);">${(s.usedCount || 0).toLocaleString()} uses</div>
              <div style="font-size:10px;color:#10b981;font-weight:600;">✔ ${s.yesVotes || 143} votes (${s.noVotes ? Math.round(((s.yesVotes || 143) / ((s.yesVotes || 143) + s.noVotes)) * 100) : 98}%)</div>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <div style="display:inline-flex;align-items:center;gap:6px;justify-content:center;">
                <div class="toggle spl-status-toggle ${isActive ? 'on' : ''}"data-spotlight-id="${s.id}"style="display:inline-block;cursor:pointer;"title="Click to toggle Active / Draft"></div>
                <span class="badge ${isActive ? 'badge-green' : 'badge-gray'} spl-status-badge"data-spotlight-id="${s.id}"style="font-size:10px;padding:2px 6px;text-transform:uppercase;font-weight:700;cursor:pointer;"title="Click to toggle Active / Draft">${isActive ? 'Active' : 'Draft'}</span>
              </div>
            </td>
            <td style="padding:12px 16px;text-align:right;">
              <div class="row-actions"style="display:inline-flex;gap:6px;justify-content:flex-end;">
                <button type="button"class="row-action-btn edit btn-spl-edit"data-spotlight-id="${s.id}"title="Edit Spotlight Colors &amp; Content"style="cursor:pointer;">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button type="button"class="row-action-btn btn-spl-duplicate"data-spotlight-id="${s.id}"title="Duplicate Spotlight"style="cursor:pointer;color:var(--primary);">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><rect x="9"y="9"width="13"height="13"rx="2"ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
                <button type="button"class="row-action-btn delete btn-spl-delete"data-spotlight-id="${s.id}"data-spotlight-name="${s.name || s.title}"title="Delete Spotlight"style="cursor:pointer;color:#dc2626;">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    };

    syncSpotlightLivePreview = () => {
      const card = container.querySelector<HTMLElement>('#spl-card-preview');
      const ribbon = container.querySelector<HTMLElement>('#spl-prev-ribbon');
      const discBadge = container.querySelector<HTMLElement>('#spl-prev-discount-badge');
      const verified = container.querySelector<HTMLElement>('#spl-prev-verified-text');
      const title = container.querySelector<HTMLElement>('#spl-prev-title');
      const desc = container.querySelector<HTMLElement>('#spl-prev-desc');
      const ctaBtn = container.querySelector<HTMLElement>('#spl-prev-cta-btn');
      const usedText = container.querySelector<HTMLElement>('#spl-prev-used-text');
      const votesInfo = container.querySelector<HTMLElement>('#spl-prev-votes-info');
      const expiryText = container.querySelector<HTMLElement>('#spl-prev-expiry-text');

      if (!card) return;

      const borderColor = container.querySelector<HTMLInputElement>('#spl-color-border')?.value || '#f59e0b';
      const bgStart = container.querySelector<HTMLInputElement>('#spl-color-bg-start')?.value || '#fffbeb';
      const ribbonBg = container.querySelector<HTMLInputElement>('#spl-color-ribbon-bg')?.value || '#f59e0b';
      const btnBg = container.querySelector<HTMLInputElement>('#spl-color-btn-bg')?.value || '#090d16';

      const ribbonText = container.querySelector<HTMLInputElement>('#input-spl-ribbon-text')?.value || 'DEALSTRY EXCLUSIVE • STAFF PICK';
      const discountText = container.querySelector<HTMLInputElement>('#input-spl-discount-badge')?.value || 'FLAT ₹500 OFF';
      const verifiedText = container.querySelector<HTMLInputElement>('#input-spl-verified-text')?.value || 'Verified 1 hour ago';
      const titleText = container.querySelector<HTMLInputElement>('#input-spl-title')?.value || 'Spotlight Offer Title';
      const descText = container.querySelector<HTMLInputElement>('#input-spl-desc')?.value || 'Valid on minimum purchase across trending collections.';
      const minSpendText = container.querySelector<HTMLInputElement>('#input-spl-min-spend')?.value || '1999';
      const typeVal = container.querySelector<HTMLSelectElement>('#input-spl-type')?.value || 'code';
      const usedCount = container.querySelector<HTMLInputElement>('#input-spl-used')?.value || '2341';
      const likesCount = container.querySelector<HTMLInputElement>('#input-spl-likes')?.value || '143';
      const rateCount = container.querySelector<HTMLInputElement>('#input-spl-rate')?.value || '97';
      const expiryVal = container.querySelector<HTMLInputElement>('#input-spl-expiry')?.value || '30 Nov 2026';

      // Apply live colors
      card.style.borderColor = borderColor;
      card.style.background = `linear-gradient(to right, ${bgStart}, #ffffff)`;
      if (ribbon) {
        ribbon.style.background = ribbonBg;
        ribbon.textContent = ribbonText;
      }
      if (discBadge) {
        discBadge.style.background = borderColor;
        discBadge.textContent = discountText;
      }
      if (verified) verified.textContent = `✔ ${verifiedText}`;
      if (title) title.textContent = titleText;
      if (desc) desc.innerHTML = `Valid on minimum purchase of <strong>₹${Number(minSpendText).toLocaleString()}</strong>across trending collections.`;
      if (ctaBtn) {
        ctaBtn.style.background = btnBg;
        ctaBtn.innerHTML = `<span>${typeVal === 'code' ? 'SHOW COUPON CODE' : 'CLAIM THIS DEAL'}</span> <span>&rarr;</span>`;
      }
      if (usedText) usedText.textContent = `Used ${Number(usedCount).toLocaleString()} times`;
      if (votesInfo) votesInfo.textContent = `✔ ${likesCount} people liked this (${rateCount}% success rate)`;
      if (expiryText) expiryText.textContent = `Expires: ${expiryVal}`;
    };

    const applyThemePreset = (preset: string) => {
      const presets: Record<string, { border: string; bg: string; ribbon: string; btn: string }> = {
        amber: { border: '#f59e0b', bg: '#fffbeb', ribbon: '#f59e0b', btn: '#090d16' },
        emerald: { border: '#10b981', bg: '#ecfdf5', ribbon: '#10b981', btn: '#065f46' },
        violet: { border: '#8b5cf6', bg: '#f5f3ff', ribbon: '#8b5cf6', btn: '#4c1d95' },
        ruby: { border: '#ef4444', bg: '#fef2f2', ribbon: '#ef4444', btn: '#991b1b' },
        blue: { border: '#2563eb', bg: '#eff6ff', ribbon: '#2563eb', btn: '#1e40af' },
        midnight: { border: '#334155', bg: '#1e293b', ribbon: '#0f172a', btn: '#020617' }
      };

      const pal = presets[preset] || presets.amber;

      const borderPicker = container.querySelector<HTMLInputElement>('#spl-color-border');
      const borderHex = container.querySelector<HTMLInputElement>('#spl-hex-border');
      const bgPicker = container.querySelector<HTMLInputElement>('#spl-color-bg-start');
      const bgHex = container.querySelector<HTMLInputElement>('#spl-hex-bg-start');
      const ribbonPicker = container.querySelector<HTMLInputElement>('#spl-color-ribbon-bg');
      const ribbonHex = container.querySelector<HTMLInputElement>('#spl-hex-ribbon-bg');
      const btnPicker = container.querySelector<HTMLInputElement>('#spl-color-btn-bg');
      const btnHex = container.querySelector<HTMLInputElement>('#spl-hex-btn-bg');

      if (borderPicker) borderPicker.value = pal.border;
      if (borderHex) borderHex.value = pal.border;
      if (bgPicker) bgPicker.value = pal.bg;
      if (bgHex) bgHex.value = pal.bg;
      if (ribbonPicker) ribbonPicker.value = pal.ribbon;
      if (ribbonHex) ribbonHex.value = pal.ribbon;
      if (btnPicker) btnPicker.value = pal.btn;
      if (btnHex) btnHex.value = pal.btn;

      container.querySelectorAll('.spl-preset-btn').forEach((btn) => {
        const isCur = (btn as HTMLElement).dataset.preset === preset;
        btn.classList.toggle('active', isCur);
        (btn as HTMLElement).style.border = isCur ? `2px solid ${pal.border}` : '1px solid var(--n200)';
      });

      syncSpotlightLivePreview();
    };

    const updateTargetModeCards = (targetVal: string) => {
      container.querySelectorAll<HTMLElement>('.spl-target-card').forEach((card) => {
        const isMatch = card.dataset.target === targetVal;
        card.style.border = isMatch ? '2px solid #2563eb' : '1px solid var(--n200)';
        card.style.background = isMatch ? '#eff6ff' : 'var(--n50)';
        const radio = card.querySelector<HTMLInputElement>('input[type="radio"]');
        if (radio) radio.checked = isMatch;
      });
      const selContainer = container.querySelector<HTMLElement>('#spotlight-selected-stores-container');
      if (selContainer) selContainer.style.display = targetVal === 'selected_stores' ? 'block' : 'none';
      const selBrandsContainer = container.querySelector<HTMLElement>('#spotlight-selected-brands-container');
      if (selBrandsContainer) selBrandsContainer.style.display = targetVal === 'selected_brands' ? 'block' : 'none';
      const selCategoriesContainer = container.querySelector<HTMLElement>('#spotlight-selected-categories-container');
      if (selCategoriesContainer) selCategoriesContainer.style.display = targetVal === 'selected_categories' ? 'block' : 'none';
    };

    openSpotlightBuilder = (spotlightId?: string | null) => {
      editingSpotlightId = spotlightId || null;
      const tableView = container.querySelector<HTMLElement>('#spotlights-table-view');
      const builderView = container.querySelector<HTMLElement>('#spotlights-builder-view');
      const heading = container.querySelector<HTMLElement>('#spotlight-builder-heading');

      if (tableView) tableView.style.display = 'none';
      if (builderView) builderView.style.display = 'block';

      // Populate target store checklist from all platform stores
      const storeChecklist = container.querySelector<HTMLElement>('#spotlight-stores-checklist');
      if (storeChecklist) {
        const allStores = getCombinedStores();
        storeChecklist.innerHTML = allStores.map((st: any) => `
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;cursor:pointer;padding:3px 6px;border-radius:4px;"onmouseover="this.style.background='var(--n100)'"onmouseout="this.style.background=''">
            <input type="checkbox"class="spl-store-cb"value="${st.slug}" />
            <span>${st.name}</span>
          </label>
        `).join('');
      }

      // Populate target brand checklist from all platform brands
      const brandChecklist = container.querySelector<HTMLElement>('#spotlight-brands-checklist');
      if (brandChecklist) {
        const allBrands = getCombinedBrands();
        brandChecklist.innerHTML = allBrands.map((b: any) => `
          <label style="display:flex;align-items:center;gap:6px;font-size:11px;cursor:pointer;padding:3px 6px;border-radius:4px;"onmouseover="this.style.background='var(--n100)'"onmouseout="this.style.background=''">
            <input type="checkbox"class="spl-brand-cb"value="${b.slug}" />
            <span>${b.name}</span>
          </label>
        `).join('');
      }

      // Populate target category checklist from all platform categories
      const categoryChecklist = container.querySelector<HTMLElement>('#spotlight-categories-checklist');
      if (categoryChecklist) {
        const allCategories = getCombinedCategories();
        categoryChecklist.innerHTML = allCategories.map((c: any) => {
          const catSlug = c.categorySlug || c.slug || '';
          const catName = c.categoryName || c.name || '';
          return `
            <label style="display:flex;align-items:center;gap:6px;font-size:11px;cursor:pointer;padding:3px 6px;border-radius:4px;"onmouseover="this.style.background='var(--n100)'"onmouseout="this.style.background=''">
              <input type="checkbox"class="spl-category-cb"value="${catSlug}"data-name="${catName}" />
              <span>${catName}</span>
            </label>
          `;
        }).join('');
      }

      if (spotlightId) {
        const all = getStoredSpotlights();
        const s = all.find((item) =>item.id === spotlightId);
        if (s) {
          if (heading) heading.textContent = `Edit Spotlight: ${s.name || s.title}`;

          const nameInp = container.querySelector<HTMLInputElement>('#input-spl-name');
          if (nameInp) nameInp.value = s.name || '';
          const typeSel = container.querySelector<HTMLSelectElement>('#input-spl-type');
          if (typeSel) typeSel.value = s.offerType || 'code';
          const ribbonInp = container.querySelector<HTMLInputElement>('#input-spl-ribbon-text');
          if (ribbonInp) ribbonInp.value = s.styling?.ribbonTitle || 'DEALSTRY EXCLUSIVE • STAFF PICK';
          const discInp = container.querySelector<HTMLInputElement>('#input-spl-discount-badge');
          if (discInp) discInp.value = s.discountBadge || 'FLAT ₹500 OFF';
          const verInp = container.querySelector<HTMLInputElement>('#input-spl-verified-text');
          if (verInp) verInp.value = s.verifiedTime || 'Verified 1 hour ago';
          const titleInp = container.querySelector<HTMLInputElement>('#input-spl-title');
          if (titleInp) titleInp.value = s.title || '';
          const descInp = container.querySelector<HTMLInputElement>('#input-spl-desc');
          if (descInp) descInp.value = s.terms && s.terms[0] ? s.terms[0] : 'Valid on minimum purchase across trending collections.';
          const codeInp = container.querySelector<HTMLInputElement>('#input-spl-code');
          if (codeInp) codeInp.value = s.code || '';
          const minSpendInp = container.querySelector<HTMLInputElement>('#input-spl-min-spend');
          if (minSpendInp) minSpendInp.value = String(s.minOrder || 1999);
          const expiryInp = container.querySelector<HTMLInputElement>('#input-spl-expiry');
          if (expiryInp) expiryInp.value = s.expiryDate || '30 Nov 2026';
          const urlInp = container.querySelector<HTMLInputElement>('#input-spl-url');
          if (urlInp) urlInp.value = s.outboundUrl || 'https://www.myntra.com';
          const priorityInp = container.querySelector<HTMLInputElement>('#input-spl-priority');
          if (priorityInp) priorityInp.value = String(s.priority || 90);

          const termsArea = container.querySelector<HTMLTextAreaElement>('#input-spl-terms');
          if (termsArea) termsArea.value = (s.terms || []).join('\n');
          const usedInp = container.querySelector<HTMLInputElement>('#input-spl-used');
          if (usedInp) usedInp.value = String(s.usedCount || 2341);
          const likesInp = container.querySelector<HTMLInputElement>('#input-spl-likes');
          if (likesInp) likesInp.value = String(s.yesVotes || 143);
          const rateInp = container.querySelector<HTMLInputElement>('#input-spl-rate');
          if (rateInp) rateInp.value = String(s.noVotes ? Math.round(((s.yesVotes || 143) / ((s.yesVotes || 143) + s.noVotes)) * 100) : 97);

          // Target mode
          updateTargetModeCards(s.target || 'all_stores');

          // Target stores
          if (s.targetStores) {
            container.querySelectorAll<HTMLInputElement>('.spl-store-cb').forEach((cb) => {
              cb.checked = s.targetStores!.includes(cb.value);
            });
            updateSelectedStoreChips();
          }

          // Target brands
          if (s.targetBrands) {
            container.querySelectorAll<HTMLInputElement>('.spl-brand-cb').forEach((cb) => {
              cb.checked = s.targetBrands!.includes(cb.value);
            });
            updateSelectedBrandChips();
          }

          // Target categories
          if (s.targetCategories) {
            container.querySelectorAll<HTMLInputElement>('.spl-category-cb').forEach((cb) => {
              cb.checked = s.targetCategories!.includes(cb.value);
            });
            updateSelectedCategoryChips();
          }

          // Apply styling
          const preset = s.styling?.themePreset || 'amber';
          applyThemePreset(preset);

          if (s.styling?.borderColor) {
            const bp = container.querySelector<HTMLInputElement>('#spl-color-border');
            const bh = container.querySelector<HTMLInputElement>('#spl-hex-border');
            if (bp) bp.value = s.styling.borderColor;
            if (bh) bh.value = s.styling.borderColor;
          }
          if (s.styling?.bgGradientFrom) {
            const bgp = container.querySelector<HTMLInputElement>('#spl-color-bg-start');
            const bgh = container.querySelector<HTMLInputElement>('#spl-hex-bg-start');
            if (bgp) bgp.value = s.styling.bgGradientFrom;
            if (bgh) bgh.value = s.styling.bgGradientFrom;
          }
          if (s.styling?.ribbonBg) {
            const rp = container.querySelector<HTMLInputElement>('#spl-color-ribbon-bg');
            const rh = container.querySelector<HTMLInputElement>('#spl-hex-ribbon-bg');
            if (rp) rp.value = s.styling.ribbonBg;
            if (rh) rh.value = s.styling.ribbonBg;
          }
          if (s.styling?.btnBg) {
            const btp = container.querySelector<HTMLInputElement>('#spl-color-btn-bg');
            const bth = container.querySelector<HTMLInputElement>('#spl-hex-btn-bg');
            if (btp) btp.value = s.styling.btnBg;
            if (bth) bth.value = s.styling.btnBg;
          }
        }
      } else {
        if (heading) heading.textContent = 'Create New Spotlight Offer';
        applyThemePreset('amber');
        updateTargetModeCards('all_stores');
        container.querySelectorAll<HTMLInputElement>('.spl-store-cb').forEach((cb) => {
          cb.checked = false;
        });
        updateSelectedStoreChips();
        container.querySelectorAll<HTMLInputElement>('.spl-brand-cb').forEach((cb) => {
          cb.checked = false;
        });
        updateSelectedBrandChips();
        container.querySelectorAll<HTMLInputElement>('.spl-category-cb').forEach((cb) => {
          cb.checked = false;
        });
        updateSelectedCategoryChips();
      }

      syncSpotlightLivePreview();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const updateSelectedStoreChips = () => {
      const chips = container.querySelector<HTMLElement>('#spotlight-selected-stores-chips');
      if (!chips) return;
      const checked = container.querySelectorAll<HTMLInputElement>('.spl-store-cb:checked');
      if (checked.length === 0) {
        chips.innerHTML = '<span style="font-size:11px;color:var(--n400);font-style:italic;">No stores selected yet</span>';
      } else {
        chips.innerHTML = Array.from(checked).map((cb) => {
          const name = cb.parentElement?.textContent?.trim() || cb.value;
          return `<span class="badge badge-purple"style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px;font-size:11px;">${name}</span>`;
        }).join(' ');
      }
    };

    const updateSelectedBrandChips = () => {
      const chips = container.querySelector<HTMLElement>('#spotlight-selected-brands-chips');
      if (!chips) return;
      const checked = container.querySelectorAll<HTMLInputElement>('.spl-brand-cb:checked');
      if (checked.length === 0) {
        chips.innerHTML = '<span style="font-size:11px;color:var(--n400);font-style:italic;">No brands selected yet</span>';
      } else {
        chips.innerHTML = Array.from(checked).map((cb) => {
          const name = cb.parentElement?.textContent?.trim() || cb.value;
          return `<span class="badge badge-blue"style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px;font-size:11px;">${name}</span>`;
        }).join(' ');
      }
    };

    const updateSelectedCategoryChips = () => {
      const chips = container.querySelector<HTMLElement>('#spotlight-selected-categories-chips');
      if (!chips) return;
      const checked = container.querySelectorAll<HTMLInputElement>('.spl-category-cb:checked');
      if (checked.length === 0) {
        chips.innerHTML = '<span style="font-size:11px;color:var(--n400);font-style:italic;">No categories selected yet</span>';
      } else {
        chips.innerHTML = Array.from(checked).map((cb) => {
          const name = cb.dataset.name || cb.parentElement?.textContent?.trim() || cb.value;
          return `<span class="badge badge-purple"style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px;font-size:11px;">${name}</span>`;
        }).join(' ');
      }
    };

    const extractSpotlightFormData = (status: 'active' | 'draft'): SpotlightDeal => {
      const name = container.querySelector<HTMLInputElement>('#input-spl-name')?.value.trim() || 'Spotlight Campaign';
      const offerType = (container.querySelector<HTMLSelectElement>('#input-spl-type')?.value as any) || 'code';
      const ribbonTitle = container.querySelector<HTMLInputElement>('#input-spl-ribbon-text')?.value.trim() || 'DEALSTRY EXCLUSIVE • STAFF PICK';
      const discountBadge = container.querySelector<HTMLInputElement>('#input-spl-discount-badge')?.value.trim() || 'FLAT ₹500 OFF';
      const verifiedTime = container.querySelector<HTMLInputElement>('#input-spl-verified-text')?.value.trim() || 'Verified 1 hour ago';
      const title = container.querySelector<HTMLInputElement>('#input-spl-title')?.value.trim() || 'Dealstry Exclusive Spotlight Offer';
      const code = container.querySelector<HTMLInputElement>('#input-spl-code')?.value.trim() || 'DEALSTRY500';
      const minOrder = Number(container.querySelector<HTMLInputElement>('#input-spl-min-spend')?.value) || 1999;
      const expiryDate = container.querySelector<HTMLInputElement>('#input-spl-expiry')?.value.trim() || '30 Nov 2026';
      const outboundUrl = container.querySelector<HTMLInputElement>('#input-spl-url')?.value.trim() || 'https://www.myntra.com';
      const priority = Number(container.querySelector<HTMLInputElement>('#input-spl-priority')?.value) || 90;
      const usedCount = Number(container.querySelector<HTMLInputElement>('#input-spl-used')?.value) || 2341;
      const yesVotes = Number(container.querySelector<HTMLInputElement>('#input-spl-likes')?.value) || 143;

      const termsText = container.querySelector<HTMLTextAreaElement>('#input-spl-terms')?.value.trim() || '';
      const terms = termsText.split('\n').map((t) =>t.trim()).filter(Boolean);

      const targetModeRadio = container.querySelector<HTMLInputElement>('input[name="spotlight_target_mode"]:checked');
      const target = (targetModeRadio?.value as any) || 'all_stores';

      const targetStores: string[] = [];
      container.querySelectorAll<HTMLInputElement>('.spl-store-cb:checked').forEach((cb) => {
        targetStores.push(cb.value);
      });

      const targetBrands: string[] = [];
      container.querySelectorAll<HTMLInputElement>('.spl-brand-cb:checked').forEach((cb) => {
        targetBrands.push(cb.value);
      });

      const targetCategories: string[] = [];
      container.querySelectorAll<HTMLInputElement>('.spl-category-cb:checked').forEach((cb) => {
        if (cb.value && cb.value !== 'undefined') {
          targetCategories.push(cb.value);
        }
      });

      const activePresetBtn = container.querySelector<HTMLElement>('.spl-preset-btn.active');
      const themePreset = (activePresetBtn?.dataset.preset as any) || 'amber';
      const borderColor = container.querySelector<HTMLInputElement>('#spl-color-border')?.value || '#f59e0b';
      const bgGradientFrom = container.querySelector<HTMLInputElement>('#spl-color-bg-start')?.value || '#fffbeb';
      const ribbonBg = container.querySelector<HTMLInputElement>('#spl-color-ribbon-bg')?.value || '#f59e0b';
      const btnBg = container.querySelector<HTMLInputElement>('#spl-color-btn-bg')?.value || '#090d16';

      const id = editingSpotlightId || `spotlight-${Date.now()}`;

      return {
        id,
        name,
        title,
        code,
        discountBadge,
        offerType,
        category: 'Fashion & Apparel',
        verifiedTime,
        usedCount,
        expiryDate,
        minOrder,
        terms: terms.length ? terms : [
          'Valid on minimum cart spend across eligible merchant stores.',
          'Offer cannot be combined with existing buy-1-get-1 promos.',
          'Applicable once per registered Dealstry shopper account.'
        ],
        outboundUrl,
        yesVotes,
        noVotes: 4,
        target,
        targetStores,
        targetBrands,
        targetCategories,
        priority,
        status,
        createdAt: new Date().toISOString(),
        styling: {
          themePreset,
          borderColor,
          bgGradientFrom,
          bgGradientTo: '#ffffff',
          ribbonBg,
          ribbonText: '#ffffff',
          ribbonTitle,
          discountBadgeBg: borderColor,
          discountBadgeText: '#000000',
          btnBg,
          btnText: '#ffffff'
        }
      };
    };

    // Initial render of stores table
    setTimeout(() => {
      renderStoresTable();
      renderBrandsTable();
      renderCategoriesTable();
    }, 50);

    // Switch tab handler
    (window as any).switchTab = (btn: HTMLElement, panelId: string) => {
      const bar = btn.parentElement;
      if (!bar) return;
      bar.querySelectorAll('.tab-btn').forEach((b) =>b.classList.remove('active'));
      btn.classList.add('active');
      const parent = bar.parentElement;
      if (!parent) return;
      parent.querySelectorAll('.tab-panel').forEach((p) =>p.classList.remove('active'));
      const panel = container.querySelector<HTMLElement>('#' + panelId);
      if (panel) panel.classList.add('active');
    };

    // Segmented button switch handler
    (window as any).segSwitch = (btn: HTMLElement) => {
      const bar = btn.parentElement;
      if (!bar) return;
      bar.querySelectorAll('.segmented-btn').forEach((b) =>b.classList.remove('active'));
      btn.classList.add('active');
    };

    // Device preview switcher handler
    (window as any).deviceSwitch = (btn: HTMLElement) => {
      const bar = btn.parentElement;
      if (!bar) return;
      bar.querySelectorAll('.device-btn').forEach((b) =>b.classList.remove('active'));
      btn.classList.add('active');

      const section = btn.closest('.page-section');
      if (!section) return;
      const preview = section.querySelector<HTMLElement>('.preview-frame, .builder-preview, .preview-container, .builder-canvas');
      if (!preview) return;

      const text = btn.textContent?.toLowerCase() || '';
      const htmlStr = btn.innerHTML.toLowerCase();

      if (text.includes('mobile') || htmlStr.includes('smartphone') || htmlStr.includes('mobile')) {
        preview.style.maxWidth = '375px';
        preview.style.margin = '0 auto';
        preview.style.transition = 'max-width 0.3s ease';
      } else if (text.includes('tablet') || htmlStr.includes('tablet')) {
        preview.style.maxWidth = '768px';
        preview.style.margin = '0 auto';
        preview.style.transition = 'max-width 0.3s ease';
      } else {
        preview.style.maxWidth = '100%';
        preview.style.margin = '0';
        preview.style.transition = 'max-width 0.3s ease';
      }
    };

    // Toggle Kept-Aside Store Preview Drawer
    (window as any).toggleStorePreviewDrawer = (show?: boolean) => {
      const drawer = container.querySelector<HTMLElement>('#cs-aside-preview-drawer');
      const backdrop = container.querySelector<HTMLElement>('#cs-aside-preview-backdrop');
      if (!drawer) return;
      const isOpen = drawer.style.display !== 'none';
      const nextState = show !== undefined ? show : !isOpen;
      drawer.style.display = nextState ? 'block' : 'none';
      if (backdrop) backdrop.style.display = nextState ? 'block' : 'none';
    };

    // Toggle sidebar
    (window as any).toggleSidebar = () => {
      const sidebar = container.querySelector<HTMLElement>('#sidebar');
      if (sidebar) sidebar.classList.toggle('open');
    };


    // =========================================================================
    // =========================================================================
    // DEALS MANAGEMENT ENGINE
    // =========================================================================
    interface AdminDealItem {
      id: string;
      title: string;
      slug: string;
      storeName: string;
      storeSlug: string;
      storeLogo: string;
      brandName: string;
      brandSlug: string;
      category: string;
      currentPrice: number;
      mrp: number;
      discountPercentage: number;
      couponCode?: string;
      dealType: 'deal' | 'coupon' | 'loot' | 'glitch' | 'price_drop';
      trustScore: number;
      image: string;
      outboundUrl: string;
      description: string;
      status: 'published' | 'draft' | 'expired' | 'inactive';
      featured: boolean;
      createdAt: string;
    }

    const getCombinedDeals = (): AdminDealItem[] => {
      try {
        const stored = localStorage.getItem('dealstry_admin_custom_deals');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length >0) {
            let migrated = false;
            const updated = parsed.map((item: any) => {
              if (item?.id === 'deal-macbook-air-m2' && typeof item.image === 'string' && item.image.includes('photo-1517336714731-489689fd1ca8')) {
                migrated = true;
                return { ...item, image: '/images/macbook-air-m2-starlight.jpg' };
              }
              return item;
            });
            if (migrated) {
              try { localStorage.setItem('dealstry_admin_custom_deals', JSON.stringify(updated)); } catch (_) {}
            }
            return updated;
          }
        }
      } catch (_) {}

      // Seed from mock DEALS
      const initial: AdminDealItem[] = DEALS.map((d) => ({
        id: d.id,
        title: d.title,
        slug: d.slug,
        storeName: d.store?.name || 'Amazon India',
        storeSlug: d.store?.slug || 'amazon',
        storeLogo: d.store?.logo || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
        brandName: d.brand?.name || 'Sony',
        brandSlug: d.brand?.slug || 'sony',
        category: d.category || 'Electronics',
        currentPrice: d.currentPrice || 1499,
        mrp: d.mrp || 3999,
        discountPercentage: d.discountPercentage || 50,
        couponCode: d.couponCode || '',
        dealType: d.dealType || 'deal',
        trustScore: d.trustScore || 98,
        image: d.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
        outboundUrl: d.outboundUrl || 'https://www.amazon.in',
        description: d.description || 'Verified loot drop with instant checkout.',
        status: (d.status === 'active' ? 'published' : d.status === 'expired' ? 'expired' : 'draft') as 'published' | 'draft' | 'expired',
        featured: Boolean(d.isLoot || d.allTimeLow),
        createdAt: d.createdAt || '2026-11-12'
      }));

      try {
        localStorage.setItem('dealstry_admin_custom_deals', JSON.stringify(initial));
      } catch (_) {}

      return initial;
    };

    const saveCombinedDeals = (deals: AdminDealItem[]) => {
      try {
        localStorage.setItem('dealstry_admin_custom_deals', JSON.stringify(deals));
      } catch (_) {}
      const badge = container.querySelector<HTMLElement>('[data-page="deals"] .nav-badge');
      if (badge) badge.textContent = String(deals.length);
    };

    const populateDealStoreAndBrandSelects = () => {
      const stores = getCombinedStores();
      const brands = getCombinedBrands ? getCombinedBrands() : BRANDS;
      const categories = getCombinedCategories ? getCombinedCategories() : [];

      // Filter Store dropdown
      const filterStore = container.querySelector<HTMLSelectElement>('#deals-filter-store');
      if (filterStore && filterStore.children.length <= 1) {
        filterStore.innerHTML = '<option value="all">All Stores</option>' + stores.map((s) => `<option value="${s.name}">${s.name}</option>`).join('');
      }

      // Filter Category dropdown
      const filterCat = container.querySelector<HTMLSelectElement>('#deals-filter-category');
      if (filterCat && filterCat.children.length <= 1) {
        const catNames = new Set<string>();
        categories.forEach((c: any) => { if (c.categoryName) catNames.add(c.categoryName); });
        ['Electronics', 'Fashion', 'Audio & Gadgets', 'Footwear', 'Home & Kitchen', 'Beauty', 'Laptops'].forEach((c) =>catNames.add(c));
        filterCat.innerHTML = '<option value="all">All Categories</option>' + Array.from(catNames).map((cn) => `<option value="${cn}">${cn}</option>`).join('');
      }

      // Modal store select
      const modalStore = container.querySelector<HTMLSelectElement>('#input-modal-deal-store');
      if (modalStore && modalStore.children.length === 0) {
        let storeOpts = stores.map((s) => `<option value="${s.name}"data-slug="${s.slug}"data-logo="${s.logo || ''}">${s.name}</option>`).join('');
        storeOpts += `<option value="__custom_store__"style="color:var(--primary);font-weight:700;">+ Add New Store / Custom Merchant...</option>`;
        modalStore.innerHTML = storeOpts;
      }

      // Modal brand select
      const modalBrand = container.querySelector<HTMLSelectElement>('#input-modal-deal-brand');
      if (modalBrand && modalBrand.children.length === 0) {
        let brandOpts = `<option value="">None / Generic Brand</option>`;
        brandOpts += brands.map((b: any) => `<option value="${b.name}"data-slug="${b.slug}">${b.name}</option>`).join('');
        brandOpts += `<option value="__custom_brand__"style="color:var(--primary);font-weight:700;">+ Add New Brand...</option>`;
        modalBrand.innerHTML = brandOpts;
      }

      // Modal category select
      const modalCat = container.querySelector<HTMLSelectElement>('#input-modal-deal-category');
      if (modalCat && modalCat.children.length === 0) {
        const catNames = new Set<string>();
        categories.forEach((c: any) => { if (c.categoryName) catNames.add(c.categoryName); });
        ['Electronics', 'Fashion', 'Audio & Gadgets', 'Footwear', 'Home & Kitchen', 'Beauty', 'Laptops'].forEach((c) =>catNames.add(c));
        let catOpts = Array.from(catNames).map((cn) => `<option value="${cn}">${cn}</option>`).join('');
        catOpts += `<option value="__custom_category__"style="color:var(--primary);font-weight:700;">+ Add New Category...</option>`;
        modalCat.innerHTML = catOpts;
      }

      // Page #page-create-deal selects
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cd-store');
      if (storeSelect && storeSelect.children.length <= 1) {
        let storeOpts = stores.map((s) => `<option value="${s.name}"data-slug="${s.slug}"data-logo="${s.logo || ''}">${s.name}</option>`).join('');
        storeOpts += `<option value="__custom_store__"style="color:var(--primary);font-weight:700;">+ Add New Store / Custom Merchant...</option>`;
        storeSelect.innerHTML = storeOpts;
      }

      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cd-brand');
      if (brandSelect && brandSelect.children.length <= 1) {
        let brandOpts = `<option value="">None / Generic Brand</option>`;
        brandOpts += brands.map((b: any) => `<option value="${b.name}"data-slug="${b.slug}">${b.name}</option>`).join('');
        brandOpts += `<option value="__custom_brand__"style="color:var(--primary);font-weight:700;">+ Add New Brand...</option>`;
        brandSelect.innerHTML = brandOpts;
      }

      const pageCatSelect = container.querySelector<HTMLSelectElement>('#input-cd-cat');
      if (pageCatSelect && pageCatSelect.children.length <= 1) {
        const catNames = new Set<string>();
        categories.forEach((c: any) => { if (c.categoryName) catNames.add(c.categoryName); });
        ['Electronics', 'Fashion', 'Audio & Gadgets', 'Footwear', 'Home & Kitchen', 'Beauty', 'Laptops'].forEach((c) =>catNames.add(c));
        let catOpts = Array.from(catNames).map((cn) => `<option value="${cn}">${cn}</option>`).join('');
        catOpts += `<option value="__custom_category__"style="color:var(--primary);font-weight:700;">+ Add New Category...</option>`;
        pageCatSelect.innerHTML = catOpts;
      }
    };

    let dealsCurrentPage = 1;
    const dealsPerPage = 10;
    let dealsParsedImportItems: AdminDealItem[] = [];
    const renderDealsAlphabetBar = () => {
      const alphaBtns = container.querySelectorAll<HTMLButtonElement>('.deals-alpha-btn');
      alphaBtns.forEach((btn) => {
        const letter = btn.dataset.letter || 'ALL';
        const isActive = letter === selectedDealsAlphabet;
        if (isActive) {
          btn.classList.add('active');
          btn.style.background = '#0052cc';
          btn.style.color = '#fff';
          btn.style.fontWeight = '800';
        } else {
          btn.classList.remove('active');
          btn.style.background = 'transparent';
          btn.style.color = '#0052cc';
          btn.style.fontWeight = '700';
        }
      });
    };

    renderDealsTable = () => {
      const tbody = container.querySelector<HTMLTableSectionElement>('#deals-table-tbody');
      const emptyBox = container.querySelector<HTMLElement>('#deals-table-empty');
      const paginationBar = container.querySelector<HTMLElement>('#deals-pagination-bar');
      const paginationInfo = container.querySelector<HTMLElement>('#deals-pagination-info');
      const paginationControls = container.querySelector<HTMLElement>('#deals-pagination-controls');
      if (!tbody) return;

      populateDealStoreAndBrandSelects();
      renderDealsAlphabetBar();

      const allDeals = getCombinedDeals();

      // Update KPI Stat Cards
      const totalCount = allDeals.length;
      const pubCount = allDeals.filter((d) =>d.status === 'published').length;
      const lootCount = allDeals.filter((d) =>d.dealType === 'loot' || d.dealType === 'glitch' || d.featured).length;
      const expiredCount = allDeals.filter((d) =>d.status === 'expired' || d.status === 'draft' || d.status === 'inactive').length;

      const statTotal = container.querySelector<HTMLElement>('#deals-stat-total');
      const statPub = container.querySelector<HTMLElement>('#deals-stat-published');
      const statLoots = container.querySelector<HTMLElement>('#deals-stat-loots');
      const statExpired = container.querySelector<HTMLElement>('#deals-stat-expired');

      if (statTotal) statTotal.textContent = String(totalCount);
      if (statPub) statPub.textContent = String(pubCount);
      if (statLoots) statLoots.textContent = String(lootCount);
      if (statExpired) statExpired.textContent = String(expiredCount);

      const barTotal = container.querySelector<HTMLElement>('#deals-stat-total-bar');
      const barPub = container.querySelector<HTMLElement>('#deals-stat-published-bar');
      const barLoots = container.querySelector<HTMLElement>('#deals-stat-loots-bar');
      const barExp = container.querySelector<HTMLElement>('#deals-stat-expired-bar');

      if (barTotal) barTotal.style.width = '100%';
      if (barPub) barPub.style.width = totalCount >0 ? `${Math.round((pubCount / totalCount) * 100)}%` : '0%';
      if (barLoots) barLoots.style.width = totalCount >0 ? `${Math.round((lootCount / totalCount) * 100)}%` : '0%';
      if (barExp) barExp.style.width = totalCount >0 ? `${Math.round((expiredCount / totalCount) * 100)}%` : '0%';

      // Synchronize Deals Nav Badge in sidebar
      const navBadge = container.querySelector<HTMLElement>('[data-page="deals"] .nav-badge');
      if (navBadge) navBadge.textContent = String(totalCount);

      // Read filter values
      const searchVal = container.querySelector<HTMLInputElement>('#deals-filter-search')?.value.toLowerCase().trim() || '';
      const storeVal = container.querySelector<HTMLSelectElement>('#deals-filter-store')?.value || 'all';
      const catVal = container.querySelector<HTMLSelectElement>('#deals-filter-category')?.value || 'all';
      const typeVal = container.querySelector<HTMLSelectElement>('#deals-filter-type')?.value || 'all';
      const statusVal = container.querySelector<HTMLSelectElement>('#deals-filter-status')?.value || 'all';

      let filtered = allDeals.filter((d) => {
        // Alphabet filter
        if (selectedDealsAlphabet !== 'ALL') {
          const firstCharTitle = d.title.trim()[0]?.toUpperCase() || '';
          const firstCharStore = d.storeName.trim()[0]?.toUpperCase() || '';
          if (selectedDealsAlphabet === '0-9') {
            if (!/^[0-9]/.test(firstCharTitle) && !/^[0-9]/.test(firstCharStore)) return false;
          } else {
            if (firstCharTitle !== selectedDealsAlphabet && firstCharStore !== selectedDealsAlphabet) return false;
          }
        }

        // Search query
        if (searchVal) {
          const matchTitle = d.title.toLowerCase().includes(searchVal);
          const matchStore = d.storeName.toLowerCase().includes(searchVal);
          const matchBrand = d.brandName?.toLowerCase().includes(searchVal);
          const matchCat = d.category?.toLowerCase().includes(searchVal);
          const matchCode = d.couponCode?.toLowerCase().includes(searchVal);
          if (!matchTitle && !matchStore && !matchBrand && !matchCat && !matchCode) return false;
        }

        // Store filter
        if (storeVal !== 'all' && d.storeName.toLowerCase() !== storeVal.toLowerCase()) return false;

        // Category filter
        if (catVal !== 'all') {
          if (!d.category.toLowerCase().includes(catVal.toLowerCase()) && !catVal.toLowerCase().includes(d.category.toLowerCase())) return false;
        }

        // Deal type filter
        if (typeVal !== 'all' && d.dealType !== typeVal) return false;

        // Status filter
        if (statusVal !== 'all') {
          if (statusVal === 'published' && d.status !== 'published') return false;
          if (statusVal === 'inactive' && d.status !== 'draft' && d.status !== 'inactive') return false;
          if (statusVal === 'expired' && d.status !== 'expired') return false;
        }

        return true;
      });

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / dealsPerPage));
      if (dealsCurrentPage >totalPages) dealsCurrentPage = totalPages;

      const startIndex = (dealsCurrentPage - 1) * dealsPerPage;
      const paginated = filtered.slice(startIndex, startIndex + dealsPerPage);

      if (paginated.length === 0) {
        tbody.innerHTML = '';
        if (emptyBox) emptyBox.style.display = 'block';
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      if (emptyBox) emptyBox.style.display = 'none';
      if (paginationBar) paginationBar.style.display = 'flex';

      tbody.innerHTML = paginated.map((d) => {
        const typeBadge =
          d.dealType === 'loot'
            ? '<span class="badge"style="background:#fee2e2;color:#dc2626;font-weight:800;border:1px solid #fca5a5;">Loot</span>'
            : d.dealType === 'glitch'
            ? '<span class="badge"style="background:#fdf4ff;color:#a855f7;font-weight:800;border:1px solid #f0abfc;">Glitch</span>'
            : d.dealType === 'coupon'
            ? `<span class="badge"style="background:#eff6ff;color:#2563eb;font-weight:800;border:1px solid #bfdbfe;"> ${d.couponCode || 'Coupon'}</span>`
            : '<span class="badge"style="background:#f1f5f9;color:#475569;font-weight:700;">Deal</span>';

        const isPublished = d.status === 'published';

        const mrpFormatted = Number(d.mrp || 0).toLocaleString('en-IN');
        const priceFormatted = Number(d.currentPrice || 0).toLocaleString('en-IN');

        const safeTitleAttr = String(d.title || '').replace(/"/g, '&quot;');

        return `
          <tr data-deal-id="${d.id}">
            <td>
              <div style="display:flex;align-items:center;gap:12px;">
                <img src="${d.image}" alt="${safeTitleAttr}" style="width:42px;height:42px;border-radius:var(--r-sm);object-fit:cover;border:1px solid var(--n200);flex-shrink:0;" />
                <div>
                  <div class="cell-title" style="font-weight:800;color:var(--n900);line-height:1.3;max-width:280px;" title="${safeTitleAttr}">${d.title}</div>
                  <div class="cell-sub"style="font-size:11px;color:var(--n500);display:flex;align-items:center;gap:6px;margin-top:2px;">
                    <span style="color:#10b981;font-weight:700;">&#10003; ${d.trustScore || 98}% Verified</span>
                    <span>&bull;</span>
                    <span>Created ${d.createdAt || 'Recently'}</span>
                  </div>
                </div>
              </div>
            </td>
            <td>
              <div class="cell-store">
                <img src="${d.storeLogo}"alt="${d.storeName}"class="store-mini-logo"style="width:24px;height:24px;border-radius:4px;object-fit:cover;" />
                <span style="font-weight:700;">${d.storeName}</span>
              </div>
            </td>
            <td>
              <div style="display:flex;flex-direction:column;gap:3px;">
                <span class="badge"style="background:var(--n100);color:var(--n700);font-size:11px;align-self:flex-start;">${d.category}</span>
                ${d.brandName ? `<span style="font-size:11px;font-weight:700;color:var(--n600);">${d.brandName}</span>` : ''}
              </div>
            </td>
            <td>
              <div style="display:flex;flex-direction:column;">
                <span style="font-size:14px;font-weight:900;color:#15803d;font-family:var(--font-mono);">₹${priceFormatted}</span>
                <span style="font-size:11px;color:var(--n400);text-decoration:line-through;">₹${mrpFormatted}</span>
              </div>
            </td>
            <td>
              <div style="display:flex;flex-direction:column;gap:3px;align-items:flex-start;">
                <span class="badge"style="background:#fff7ed;color:#ea580c;font-weight:900;font-size:11px;border:1px solid #ffedd5;">${d.discountPercentage}% OFF</span>
                ${typeBadge}
              </div>
            </td>
            <td>
              <button type="button" 
                      class="grid-status-toggle deal-status-toggle" 
                      data-deal-id="${d.id}" 
                      data-deal-title="${d.title}" 
                      data-active="${isPublished ? 'true' : 'false'}" 
                      role="switch" 
                      aria-checked="${isPublished ? 'true' : 'false'}" 
                      title="Deal is currently ${isPublished ? 'Published' : 'Inactive'}. Click to toggle status.">
                <span class="grid-toggle-track"style="background:${isPublished ? '#10b981' : '#cbd5e1'};">
                  <span class="grid-toggle-thumb"style="transform:${isPublished ? 'translateX(18px)' : 'translateX(0)'};"></span>
                </span>
                <span class="grid-status-label"style="color:${isPublished ? '#059669' : '#64748b'};">
                  ${isPublished ? 'Published' : 'Inactive'}
                </span>
              </button>
            </td>
            <td>
              <label class="deal-featured-switch"style="position:relative;display:inline-block;width:36px;height:20px;margin:0;cursor:pointer;vertical-align:middle;">
                <input type="checkbox"class="deal-featured-toggle"data-deal-id="${d.id}" ${d.featured ? 'checked' : ''} style="opacity:0;width:0;height:0;position:absolute;" />
                <span style="position:absolute;cursor:pointer;inset:0;background-color:${d.featured ? '#f97316' : '#cbd5e1'};transition:.25s ease;border-radius:20px;display:block;height:20px;width:36px;">
                  <span style="position:absolute;top:2px;left:${d.featured ? '18px' : '2px'};width:16px;height:16px;background:#fff;border-radius:50%;transition:.25s ease;box-shadow:0 1px 3px rgba(0,0,0,0.25);display:block;"></span>
                </span>
              </label>
            </td>
            <td style="text-align:right;">
              <div class="row-actions"style="justify-content:flex-end;">
                <a href="/deals/${d.slug || d.id}"target="_blank"class="row-action-btn view"title="View Live on Dealstry">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12"cy="12"r="3"/></svg>
                </a>
                <button type="button"class="row-action-btn edit deal-action-edit"data-deal-id="${d.id}"title="Edit Deal">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button type="button"class="row-action-btn delete deal-action-delete"data-deal-id="${d.id}"title="Delete Deal">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');

      // Wire up status toggle
      tbody.querySelectorAll<HTMLButtonElement>('.deal-status-toggle').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const dealId = btn.dataset.dealId;
          if (!dealId) return;
          const currentDeals = getCombinedDeals();
          const item = currentDeals.find((d) =>d.id === dealId);
          if (item) {
            const willBeActive = item.status !== 'published';
            item.status = willBeActive ? 'published' : 'inactive';
            saveCombinedDeals(currentDeals);
            showToast(`Deal "${item.title}"set to ${willBeActive ? 'Published' : 'Inactive'}`, willBeActive ? 'success' : 'info');
            renderDealsTable();
          }
        });
      });

      // Wire up featured toggle
      tbody.querySelectorAll<HTMLInputElement>('.deal-featured-toggle').forEach((inp) => {
        inp.addEventListener('change', () => {
          const dealId = inp.dataset.dealId;
          if (!dealId) return;
          const currentDeals = getCombinedDeals();
          const item = currentDeals.find((d) =>d.id === dealId);
          if (item) {
            item.featured = inp.checked;
            saveCombinedDeals(currentDeals);
            showToast(`Deal "${item.title}"featured status ${inp.checked ? 'enabled' : 'disabled'}!`, 'info');
            renderDealsTable();
          }
        });
      });

      // Wire up edit deal button
      tbody.querySelectorAll<HTMLButtonElement>('.deal-action-edit').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const dealId = btn.dataset.dealId;
          if (dealId) editDeal(dealId);
        });
      });

      // Wire up delete deal button
      tbody.querySelectorAll<HTMLButtonElement>('.deal-action-delete').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const dealId = btn.dataset.dealId;
          if (dealId) deleteDeal(dealId);
        });
      });

      if (paginationInfo) {
        const start = startIndex + 1;
        const end = Math.min(startIndex + paginated.length, total);
        paginationInfo.textContent = `Showing ${start}-${end} of ${total} deals`;
      }

      if (paginationControls) {
        let btns = '';
        btns += `<button class="page-btn"id="deals-page-prev" ${dealsCurrentPage <= 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>&lt;</button>`;
        for (let p = 1; p <= totalPages; p++) {
          if (p === 1 || p === totalPages || (p >= dealsCurrentPage - 1 && p <= dealsCurrentPage + 1)) {
            btns += `<button class="page-btn ${p === dealsCurrentPage ? 'current' : ''}"data-deals-page="${p}">${p}</button>`;
          } else if (p === dealsCurrentPage - 2 || p === dealsCurrentPage + 2) {
            btns += `<span style="padding:0 4px;color:var(--n400);">...</span>`;
          }
        }
        btns += `<button class="page-btn"id="deals-page-next" ${dealsCurrentPage >= totalPages ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>&gt;</button>`;
        paginationControls.innerHTML = btns;
      }
    };

    syncDealLivePreview = () => {
      const title = container.querySelector<HTMLInputElement>('#input-cd-title')?.value || 'Sony WH-1000XM5 Wireless Headphones';
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cd-store');
      const customStoreInput = container.querySelector<HTMLInputElement>('#input-cd-custom-store');
      const storeName = storeSelect?.value === '__custom_store__' && customStoreInput?.value.trim() ? customStoreInput.value.trim() : (storeSelect?.value || 'Amazon India');

      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cd-brand');
      const customBrandInput = container.querySelector<HTMLInputElement>('#input-cd-custom-brand');
      const brandName = brandSelect?.value === '__custom_brand__' && customBrandInput?.value.trim() ? customBrandInput.value.trim() : (brandSelect?.value || 'Sony');

      const price = Number(container.querySelector<HTMLInputElement>('#input-cd-price')?.value) || 1499;
      const mrp = Number(container.querySelector<HTMLInputElement>('#input-cd-mrp')?.value) || 3999;
      const trust = container.querySelector<HTMLInputElement>('#input-cd-trust')?.value || '98';
      const image = container.querySelector<HTMLInputElement>('#input-cd-image')?.value || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';

      const disc = mrp >0 ? Math.max(0, Math.round(((mrp - price) / mrp) * 100)) : 0;

      const prevImg = container.querySelector<HTMLImageElement>('#cd-preview-img');
      const prevStore = container.querySelector<HTMLElement>('#cd-preview-store');
      const prevBrand = container.querySelector<HTMLElement>('#cd-preview-brand');
      const prevTrust = container.querySelector<HTMLElement>('#cd-preview-trust');
      const prevTitle = container.querySelector<HTMLElement>('#cd-preview-title');
      const prevPrice = container.querySelector<HTMLElement>('#cd-preview-price');
      const prevMrp = container.querySelector<HTMLElement>('#cd-preview-mrp');
      const prevDisc = container.querySelector<HTMLElement>('#cd-preview-disc');

      if (prevImg) prevImg.src = image;
      if (prevStore) prevStore.textContent = storeName;
      if (prevBrand) prevBrand.textContent = brandName;
      if (prevTrust) prevTrust.innerHTML = `&#10003; ${trust}% Verified`;
      if (prevTitle) prevTitle.textContent = title;
      if (prevPrice) prevPrice.textContent = `₹${price.toLocaleString('en-IN')}`;
      if (prevMrp) prevMrp.textContent = `₹${mrp.toLocaleString('en-IN')}`;
      if (prevDisc) prevDisc.textContent = `${disc}% OFF`;
    };

    resetCreateDealForm = () => {
      editingDealId = null;
      populateDealStoreAndBrandSelects();

      const titleInput = container.querySelector<HTMLInputElement>('#input-cd-title');
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cd-store');
      const customStoreWrap = container.querySelector<HTMLElement>('#wrap-cd-custom-store');
      const customStoreInput = container.querySelector<HTMLInputElement>('#input-cd-custom-store');

      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cd-brand');
      const customBrandWrap = container.querySelector<HTMLElement>('#wrap-cd-custom-brand');
      const customBrandInput = container.querySelector<HTMLInputElement>('#input-cd-custom-brand');

      const catSelect = container.querySelector<HTMLSelectElement>('#input-cd-cat');
      const customCatWrap = container.querySelector<HTMLElement>('#wrap-cd-custom-cat');
      const customCatInput = container.querySelector<HTMLInputElement>('#input-cd-custom-cat');

      const typeSelect = container.querySelector<HTMLSelectElement>('#input-cd-type');
      const priceInput = container.querySelector<HTMLInputElement>('#input-cd-price');
      const mrpInput = container.querySelector<HTMLInputElement>('#input-cd-mrp');
      const couponInput = container.querySelector<HTMLInputElement>('#input-cd-coupon');
      const trustInput = container.querySelector<HTMLInputElement>('#input-cd-trust');
      const imageInput = container.querySelector<HTMLInputElement>('#input-cd-image');
      const urlInput = container.querySelector<HTMLInputElement>('#input-cd-url');
      const descInput = container.querySelector<HTMLTextAreaElement>('#input-cd-desc');
      const statusSelect = container.querySelector<HTMLSelectElement>('#input-cd-status');
      const featuredInput = container.querySelector<HTMLInputElement>('#input-cd-featured');

      if (customStoreWrap) customStoreWrap.style.display = 'none';
      if (customBrandWrap) customBrandWrap.style.display = 'none';
      if (customCatWrap) customCatWrap.style.display = 'none';

      if (titleInput) titleInput.value = '';
      if (storeSelect) storeSelect.selectedIndex = 0;
      if (customStoreInput) customStoreInput.value = '';
      if (brandSelect) brandSelect.selectedIndex = 0;
      if (customBrandInput) customBrandInput.value = '';
      if (catSelect) catSelect.selectedIndex = 0;
      if (customCatInput) customCatInput.value = '';
      if (typeSelect) typeSelect.value = 'deal';
      if (priceInput) priceInput.value = '1499';
      if (mrpInput) mrpInput.value = '3999';
      if (couponInput) couponInput.value = '';
      if (trustInput) trustInput.value = '98';
      if (imageInput) imageInput.value = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
      if (urlInput) urlInput.value = 'https://www.amazon.in';
      if (descInput) descInput.value = 'Verified loot drop with instant checkout and affiliate attribution.';
      if (statusSelect) statusSelect.value = 'published';
      if (featuredInput) featuredInput.checked = false;

      const pageTitle = container.querySelector<HTMLElement>('#cd-page-title');
      const pageSub = container.querySelector<HTMLElement>('#cd-page-sub');
      const saveBtn = container.querySelector<HTMLElement>('#btn-save-new-deal');

      if (pageTitle) pageTitle.textContent = 'Create New Deal';
      if (pageSub) pageSub.textContent = 'Publish verified loot drops, glitch alerts, and exclusive vouchers (Sections A–O)';
      if (saveBtn) saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><line x1="12"y1="5"x2="12"y2="19"/><line x1="5"y1="12"x2="19"y2="12"/></svg>Publish Deal';

      syncDealLivePreview();
    };

    editDeal = (dealId: string) => {
      populateDealStoreAndBrandSelects();
      const allDeals = getCombinedDeals();
      const deal = allDeals.find((d) =>d.id === dealId);
      if (!deal) return;

      editingDealId = deal.id;

      const titleInput = container.querySelector<HTMLInputElement>('#input-cd-title');
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cd-store');
      const customStoreWrap = container.querySelector<HTMLElement>('#wrap-cd-custom-store');
      const customStoreInput = container.querySelector<HTMLInputElement>('#input-cd-custom-store');

      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cd-brand');
      const customBrandWrap = container.querySelector<HTMLElement>('#wrap-cd-custom-brand');
      const customBrandInput = container.querySelector<HTMLInputElement>('#input-cd-custom-brand');

      const catSelect = container.querySelector<HTMLSelectElement>('#input-cd-cat');
      const customCatWrap = container.querySelector<HTMLElement>('#wrap-cd-custom-cat');
      const customCatInput = container.querySelector<HTMLInputElement>('#input-cd-custom-cat');

      const typeSelect = container.querySelector<HTMLSelectElement>('#input-cd-type');
      const priceInput = container.querySelector<HTMLInputElement>('#input-cd-price');
      const mrpInput = container.querySelector<HTMLInputElement>('#input-cd-mrp');
      const couponInput = container.querySelector<HTMLInputElement>('#input-cd-coupon');
      const trustInput = container.querySelector<HTMLInputElement>('#input-cd-trust');
      const imageInput = container.querySelector<HTMLInputElement>('#input-cd-image');
      const urlInput = container.querySelector<HTMLInputElement>('#input-cd-url');
      const descInput = container.querySelector<HTMLTextAreaElement>('#input-cd-desc');
      const statusSelect = container.querySelector<HTMLSelectElement>('#input-cd-status');
      const featuredInput = container.querySelector<HTMLInputElement>('#input-cd-featured');

      const pageTitle = container.querySelector<HTMLElement>('#cd-page-title');
      const pageSub = container.querySelector<HTMLElement>('#cd-page-sub');
      const saveBtn = container.querySelector<HTMLElement>('#btn-save-new-deal');

      if (customStoreWrap) customStoreWrap.style.display = 'none';
      if (customBrandWrap) customBrandWrap.style.display = 'none';
      if (customCatWrap) customCatWrap.style.display = 'none';

      if (titleInput) titleInput.value = deal.title;

      // Store select
      if (storeSelect) {
        const hasStore = Array.from(storeSelect.options).some((o) =>o.value.toLowerCase() === deal.storeName.toLowerCase());
        if (hasStore) {
          const matchedOpt = Array.from(storeSelect.options).find((o) =>o.value.toLowerCase() === deal.storeName.toLowerCase());
          if (matchedOpt) storeSelect.value = matchedOpt.value;
        } else {
          storeSelect.value = '__custom_store__';
          if (customStoreWrap) customStoreWrap.style.display = 'block';
          if (customStoreInput) customStoreInput.value = deal.storeName;
        }
      }

      // Brand select
      if (brandSelect) {
        if (deal.brandName) {
          const hasBrand = Array.from(brandSelect.options).some((o) =>o.value.toLowerCase() === deal.brandName.toLowerCase());
          if (hasBrand) {
            const matchedOpt = Array.from(brandSelect.options).find((o) =>o.value.toLowerCase() === deal.brandName.toLowerCase());
            if (matchedOpt) brandSelect.value = matchedOpt.value;
          } else {
            brandSelect.value = '__custom_brand__';
            if (customBrandWrap) customBrandWrap.style.display = 'block';
            if (customBrandInput) customBrandInput.value = deal.brandName;
          }
        } else {
          brandSelect.value = '';
        }
      }

      // Category select
      if (catSelect) {
        const hasCat = Array.from(catSelect.options).some((o) =>o.value.toLowerCase() === deal.category.toLowerCase() || o.value.toLowerCase().includes(deal.category.toLowerCase()) || deal.category.toLowerCase().includes(o.value.toLowerCase()));
        if (hasCat) {
          const matchedOpt = Array.from(catSelect.options).find((o) =>o.value.toLowerCase() === deal.category.toLowerCase() || o.value.toLowerCase().includes(deal.category.toLowerCase()) || deal.category.toLowerCase().includes(o.value.toLowerCase()));
          if (matchedOpt) catSelect.value = matchedOpt.value;
        } else {
          catSelect.value = '__custom_category__';
          if (customCatWrap) customCatWrap.style.display = 'block';
          if (customCatInput) customCatInput.value = deal.category;
        }
      }

      if (typeSelect) typeSelect.value = deal.dealType || 'deal';
      if (priceInput) priceInput.value = String(deal.currentPrice);
      if (mrpInput) mrpInput.value = String(deal.mrp);
      if (couponInput) couponInput.value = deal.couponCode || '';
      if (trustInput) trustInput.value = String(deal.trustScore || 98);
      if (imageInput) imageInput.value = deal.image;
      if (urlInput) urlInput.value = deal.outboundUrl;
      if (descInput) descInput.value = deal.description;
      if (statusSelect) statusSelect.value = (deal.status === 'inactive' ? 'draft' : deal.status) || 'published';
      if (featuredInput) featuredInput.checked = Boolean(deal.featured);

      if (pageTitle) pageTitle.textContent = `Edit Deal: ${deal.title.slice(0, 32)}...`;
      if (pageSub) pageSub.textContent = 'Update pricing, images, discount rates, and merchant attribution';
      if (saveBtn) saveBtn.innerHTML = '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>Update Deal';

      syncDealLivePreview();
      navigateTo('create-deal');
    };

    deleteDeal = (dealId: string) => {
      const allDeals = getCombinedDeals();
      const deal = allDeals.find((d) =>d.id === dealId);
      if (!deal) return;

      pendingDeleteDealId = deal.id;
      const titleName = container.querySelector<HTMLElement>('#delete-deal-title-name');
      if (titleName) titleName.textContent = `"${deal.title}"`;
      const modal = container.querySelector<HTMLElement>('#modal-delete-deal');
      if (modal) modal.style.display = 'flex';
    };

    // =========================================================================
    // COUPONS MANAGEMENT ENGINE
    // =========================================================================
    interface AdminCouponItem {
      id: string;
      title: string;
      code?: string;
      storeName: string;
      storeSlug: string;
      storeLogo: string;
      brandName?: string;
      brandSlug?: string;
      discountBadge: string;
      offerType: 'code' | 'deal' | 'bank';
      category: string;
      minOrder?: number;
      expiryDate: string;
      outboundUrl: string;
      terms: string[];
      status: 'published' | 'draft' | 'expired';
      verified: boolean;
      usedCount: number;
      isExclusive?: boolean;
    }

    const getCombinedCoupons = (): AdminCouponItem[] => {
      try {
        const stored = localStorage.getItem('dealstry_admin_custom_coupons');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length >0) return parsed;
        }
      } catch (_) {}

      // Seed from STORE_LANDING_DATA vouchers
      const list: AdminCouponItem[] = [];
      const seen = new Set<string>();

      Object.entries(STORE_LANDING_DATA).forEach(([slug, sData]) => {
        const storeObj = STORES.find((s) =>s.slug === slug);
        const storeName = storeObj?.name || slug.toUpperCase();
        const storeLogo = storeObj?.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';

        if (sData.vouchers) {
          sData.vouchers.forEach((v) => {
            if (!seen.has(v.id)) {
              seen.add(v.id);
              list.push({
                id: v.id,
                title: v.title,
                code: v.code || '',
                storeName,
                storeSlug: slug,
                storeLogo,
                discountBadge: v.discountBadge || 'FLAT ₹500 OFF',
                offerType: v.offerType || (v.code ? 'code' : 'deal'),
                category: v.category || 'Fashion',
                minOrder: v.minOrder || 1999,
                expiryDate: v.expiryDate || '30 Nov 2026',
                outboundUrl: v.outboundUrl || storeObj?.websiteUrl || 'https://www.google.com',
                terms: v.terms || ['Valid on orders above ₹1,999.'],
                status: 'published',
                verified: true,
                usedCount: v.usedCount || 120,
                isExclusive: Boolean(v.isExclusive)
              });
            }
          });
        }
      });

      try {
        localStorage.setItem('dealstry_admin_custom_coupons', JSON.stringify(list));
      } catch (_) {}

      return list;
    };

    const saveCombinedCoupons = (coupons: AdminCouponItem[]) => {
      try {
        localStorage.setItem('dealstry_admin_custom_coupons', JSON.stringify(coupons));
      } catch (_) {}
      const badge = container.querySelector<HTMLElement>('[data-page="coupons"] .nav-badge');
      if (badge) badge.textContent = String(coupons.length);
    };

    const populateCouponStoreSelect = () => {
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cpn-store');
      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cpn-brand');
      const catSelect = container.querySelector<HTMLSelectElement>('#input-cpn-category');
      const filterStore = container.querySelector<HTMLSelectElement>('#coupons-filter-store');
      const stores = getCombinedStores();

      if (storeSelect && storeSelect.children.length === 0) {
        let storeOpts = stores.map((s) => `<option value="${s.slug}"data-name="${s.name}"data-logo="${s.logo || ''}">${s.name}</option>`).join('');
        storeOpts += `<option value="__custom_store__"style="color:var(--primary);font-weight:700;">+ Add New Store / Custom Merchant...</option>`;
        storeSelect.innerHTML = storeOpts;
      }

      if (brandSelect && brandSelect.children.length === 0) {
        const brands = getCombinedBrands ? getCombinedBrands() : [];
        let brandOpts = `<option value="">None / Store-Wide Offer</option>`;
        brandOpts += brands.map((b: any) => `<option value="${b.slug}"data-name="${b.name}"data-logo="${b.logo || ''}">${b.name}</option>`).join('');
        brandOpts += `<option value="__custom_brand__"style="color:var(--primary);font-weight:700;">+ Add New Brand...</option>`;
        brandSelect.innerHTML = brandOpts;
      }

      if (catSelect && catSelect.children.length === 0) {
        const categories = getCombinedCategories ? getCombinedCategories() : [];
        const catNames = new Set<string>();
        categories.forEach((c: any) => { if (c.categoryName) catNames.add(c.categoryName); });
        const fallbackCats = [
          'Fashion & Apparel',
          'Electronics & Gadgets',
          'Smart Wearables & Audio',
          'Footwear & Sportswear',
          'Home & Kitchen',
          'Beauty & Personal Care',
          'Laptops & Computing',
          'Food & Dining',
          'Travel & Hotels'
        ];
        fallbackCats.forEach((fc) =>catNames.add(fc));
        let catOpts = Array.from(catNames).map((cn) => `<option value="${cn}">${cn}</option>`).join('');
        catOpts += `<option value="__custom_category__"style="color:var(--primary);font-weight:700;">+ Add New Category...</option>`;
        catSelect.innerHTML = catOpts;
      }

      if (filterStore && filterStore.children.length <= 1) {
        filterStore.innerHTML = '<option value="all">All Stores</option>' + stores.map((s) => `<option value="${s.slug}">${s.name}</option>`).join('');
      }
    };

    let couponsCurrentPage = 1;
    const couponsPerPage = 10;
    let couponsParsedImportItems: AdminCouponItem[] = [];

    renderCouponsAlphabetBar = () => {
      const alphaBtns = container.querySelectorAll<HTMLButtonElement>('.coupons-alpha-btn');
      alphaBtns.forEach((btn) => {
        const letter = btn.dataset.letter || 'ALL';
        const isActive = letter === selectedCouponAlphabet;
        if (isActive) {
          btn.classList.add('active');
          btn.style.background = '#0052cc';
          btn.style.color = '#fff';
          btn.style.fontWeight = '800';
        } else {
          btn.classList.remove('active');
          btn.style.background = 'transparent';
          btn.style.color = '#0052cc';
          btn.style.fontWeight = '700';
        }
      });
    };

    renderCouponsTable = () => {
      const tbody = container.querySelector<HTMLTableSectionElement>('#coupons-table-tbody');
      const emptyBox = container.querySelector<HTMLElement>('#coupons-table-empty');
      const paginationBar = container.querySelector<HTMLElement>('#coupons-pagination-bar');
      const paginationInfo = container.querySelector<HTMLElement>('#coupons-pagination-info');
      const paginationControls = container.querySelector<HTMLElement>('#coupons-pagination-controls');
      if (!tbody) return;

      populateCouponStoreSelect();

      const allCoupons = getCombinedCoupons();

      // Update Coupons KPI Stats
      const totalCount = allCoupons.length;
      const pubCount = allCoupons.filter((c) =>c.status === 'published').length;
      const verifiedCount = allCoupons.filter((c) =>c.verified || c.isExclusive).length;
      const expiredCount = allCoupons.filter((c) =>c.status === 'expired' || c.status === 'draft').length;

      const statTotal = container.querySelector<HTMLElement>('#coupons-stat-total');
      const statPub = container.querySelector<HTMLElement>('#coupons-stat-published');
      const statVerified = container.querySelector<HTMLElement>('#coupons-stat-verified');
      const statExpired = container.querySelector<HTMLElement>('#coupons-stat-expired');

      if (statTotal) statTotal.textContent = String(totalCount);
      if (statPub) statPub.textContent = String(pubCount);
      if (statVerified) statVerified.textContent = String(verifiedCount);
      if (statExpired) statExpired.textContent = String(expiredCount);

      const barTotal = container.querySelector<HTMLElement>('#coupons-stat-total-bar');
      const barPub = container.querySelector<HTMLElement>('#coupons-stat-published-bar');
      const barVerified = container.querySelector<HTMLElement>('#coupons-stat-verified-bar');
      const barExp = container.querySelector<HTMLElement>('#coupons-stat-expired-bar');

      if (barTotal) barTotal.style.width = '100%';
      if (barPub) barPub.style.width = totalCount >0 ? `${Math.round((pubCount / totalCount) * 100)}%` : '0%';
      if (barVerified) barVerified.style.width = totalCount >0 ? `${Math.round((verifiedCount / totalCount) * 100)}%` : '0%';
      if (barExp) barExp.style.width = totalCount >0 ? `${Math.round((expiredCount / totalCount) * 100)}%` : '0%';

      // Synchronize Coupons Nav Badge in sidebar
      const navBadge = container.querySelector<HTMLElement>('[data-page="coupons"] .nav-badge');
      if (navBadge) navBadge.textContent = String(totalCount);

      renderCouponsAlphabetBar();

      const searchVal = container.querySelector<HTMLInputElement>('#coupons-filter-search')?.value.toLowerCase().trim() || '';
      const storeVal = container.querySelector<HTMLSelectElement>('#coupons-filter-store')?.value || 'all';
      const typeVal = container.querySelector<HTMLSelectElement>('#coupons-filter-type')?.value || 'all';
      const statusVal = container.querySelector<HTMLSelectElement>('#coupons-filter-status')?.value || 'all';

      let filtered = allCoupons.filter((c) => {
        // Alphabet filter
        if (selectedCouponAlphabet !== 'ALL') {
          const firstCharTitle = c.title.trim()[0]?.toUpperCase() || '';
          const firstCharStore = c.storeName.trim()[0]?.toUpperCase() || '';
          if (selectedCouponAlphabet === '0-9') {
            if (!/^[0-9]/.test(firstCharTitle) && !/^[0-9]/.test(firstCharStore)) return false;
          } else {
            if (firstCharTitle !== selectedCouponAlphabet && firstCharStore !== selectedCouponAlphabet) return false;
          }
        }

        if (searchVal) {
          const matchTitle = c.title.toLowerCase().includes(searchVal);
          const matchCode = c.code?.toLowerCase().includes(searchVal);
          const matchStore = c.storeName.toLowerCase().includes(searchVal);
          if (!matchTitle && !matchCode && !matchStore) return false;
        }
        if (storeVal !== 'all' && c.storeSlug !== storeVal) return false;
        if (typeVal !== 'all' && c.offerType !== typeVal) return false;
        if (statusVal !== 'all' && c.status !== statusVal) return false;
        return true;
      });

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / couponsPerPage));
      if (couponsCurrentPage >totalPages) couponsCurrentPage = totalPages;

      const startIndex = (couponsCurrentPage - 1) * couponsPerPage;
      const paginated = filtered.slice(startIndex, startIndex + couponsPerPage);

      if (paginated.length === 0) {
        tbody.innerHTML = '';
        if (emptyBox) emptyBox.style.display = 'block';
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      if (emptyBox) emptyBox.style.display = 'none';
      if (paginationBar) paginationBar.style.display = 'flex';

      tbody.innerHTML = paginated.map((c) => {
        const codeBlock = c.code
          ? `<div style="display:inline-flex;align-items:center;gap:6px;background:var(--primary-50);border:1px dashed var(--primary-300);padding:3px 8px;border-radius:6px;">
               <code style="color:var(--primary-700);font-family:var(--font-mono);font-weight:800;font-size:12px;">${c.code}</code>
               <button type="button"class="coupon-code-copy"data-code="${c.code}"style="background:none;border:none;cursor:pointer;padding:0;color:var(--primary);"title="Copy Code">&#128203;</button>
             </div>`
          : '<span style="font-size:11px;color:var(--n400);font-style:italic;">No code (Deal)</span>';

        const statusBadge =
          c.status === 'published'
            ? '<span class="status status-published"><span class="status-dot"style="background:#10b981;"></span>Published</span>'
            : c.status === 'draft'
            ? '<span class="status status-draft"><span class="status-dot"style="background:#f59e0b;"></span>Draft</span>'
            : '<span class="status status-expired"><span class="status-dot"style="background:#ef4444;"></span>Expired</span>';

        return `
          <tr data-coupon-id="${c.id}">
            <td>
              <div class="cell-title"style="font-weight:800;color:var(--n900);line-height:1.3;max-width:280px;">${c.title}</div>
              <div class="cell-sub"style="font-size:11px;color:var(--n500);display:flex;align-items:center;gap:6px;margin-top:2px;">
                <span class="badge"style="background:var(--n100);color:var(--n600);font-size:10px;">${c.category}</span>
                ${c.isExclusive ? '<span class="badge"style="background:#fef3c7;color:#b45309;font-size:10px;font-weight:800;">Exclusive</span>' : ''}
                <span>&bull;</span>
                <span>${c.terms ? c.terms.length : 1} Terms</span>
              </div>
            </td>
            <td>
              <div class="cell-store">
                <img src="${c.storeLogo}"alt="${c.storeName}"class="store-mini-logo"style="width:24px;height:24px;border-radius:4px;object-fit:cover;" />
                <span style="font-weight:700;">${c.storeName}</span>
              </div>
            </td>
            <td>${codeBlock}</td>
            <td>
              <span class="badge"style="background:#fff7ed;color:#ea580c;font-weight:900;font-size:11px;border:1px solid #ffedd5;">${c.discountBadge}</span>
            </td>
            <td>
              <div style="font-size:12px;font-weight:700;color:var(--n800);">Min: ₹${(c.minOrder || 0).toLocaleString('en-IN')}</div>
              <div style="font-size:11px;color:var(--n500);">${c.expiryDate}</div>
            </td>
            <td>${statusBadge}</td>
            <td>
              <span class="feat-badge feat-yes"style="font-size:11px;">100% Tested</span>
            </td>
            <td style="text-align:right;">
              <div class="row-actions"style="justify-content:flex-end;">
                <a href="/coupons"target="_blank"class="row-action-btn view"title="View on Coupons Page">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12"cy="12"r="3"/></svg>
                </a>
                <button type="button"class="row-action-btn edit coupon-action-edit"data-coupon-id="${c.id}"title="Edit Coupon">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button type="button"class="row-action-btn delete coupon-action-delete"data-coupon-id="${c.id}"title="Delete Coupon">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');

      if (paginationInfo) {
        const start = startIndex + 1;
        const end = Math.min(startIndex + paginated.length, total);
        paginationInfo.textContent = `Showing ${start}-${end} of ${total} coupons`;
      }

      if (paginationControls) {
        let btns = '';
        btns += `<button class="page-btn"id="coupons-page-prev" ${couponsCurrentPage <= 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>&lt;</button>`;
        for (let p = 1; p <= totalPages; p++) {
          if (p === 1 || p === totalPages || (p >= couponsCurrentPage - 1 && p <= couponsCurrentPage + 1)) {
            btns += `<button class="page-btn ${p === couponsCurrentPage ? 'current' : ''}"data-coupons-page="${p}">${p}</button>`;
          } else if (p === couponsCurrentPage - 2 || p === couponsCurrentPage + 2) {
            btns += `<span style="padding:0 4px;color:var(--n400);">...</span>`;
          }
        }
        btns += `<button class="page-btn"id="coupons-page-next" ${couponsCurrentPage >= totalPages ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>&gt;</button>`;
        paginationControls.innerHTML = btns;
      }
    };

    syncCouponLivePreview = () => {
      const title = container.querySelector<HTMLInputElement>('#input-cpn-title')?.value || 'Flat ₹500 Off on Orders Above ₹1,999';
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cpn-store');
      const customStoreInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-store');
      const isCustomStore = storeSelect?.value === '__custom_store__';
      
      let storeName = 'Myntra';
      let storeLogo = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';

      if (isCustomStore && customStoreInput?.value.trim()) {
        storeName = customStoreInput.value.trim();
        storeLogo = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';
      } else if (storeSelect && storeSelect.selectedIndex >= 0 && !isCustomStore) {
        storeName = storeSelect.options[storeSelect.selectedIndex]?.dataset.name || storeSelect.options[storeSelect.selectedIndex]?.text || 'Myntra';
        storeLogo = storeSelect.options[storeSelect.selectedIndex]?.dataset.logo || storeLogo;
      }

      // Brand preview
      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cpn-brand');
      const customBrandInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-brand');
      const isCustomBrand = brandSelect?.value === '__custom_brand__';
      let brandName = '';
      if (isCustomBrand && customBrandInput?.value.trim()) {
        brandName = customBrandInput.value.trim();
      } else if (brandSelect && brandSelect.value && !isCustomBrand) {
        brandName = brandSelect.options[brandSelect.selectedIndex]?.dataset.name || brandSelect.options[brandSelect.selectedIndex]?.text || '';
      }

      // Category preview
      const catSelect = container.querySelector<HTMLSelectElement>('#input-cpn-category');
      const customCatInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-category');
      const isCustomCat = catSelect?.value === '__custom_category__';
      let categoryName = 'Fashion';
      if (isCustomCat && customCatInput?.value.trim()) {
        categoryName = customCatInput.value.trim();
      } else if (catSelect && catSelect.value && !isCustomCat) {
        categoryName = catSelect.value;
      }

      const code = container.querySelector<HTMLInputElement>('#input-cpn-code')?.value || 'MYNTRA500';
      const discount = container.querySelector<HTMLInputElement>('#input-cpn-discount')?.value || 'FLAT ₹500 OFF';
      const minOrder = Number(container.querySelector<HTMLInputElement>('#input-cpn-min-order')?.value) || 1999;
      const expiry = container.querySelector<HTMLInputElement>('#input-cpn-expiry')?.value || '30 Nov 2026';

      const prevLogo = container.querySelector<HTMLImageElement>('#cpn-prev-logo');
      const prevStore = container.querySelector<HTMLElement>('#cpn-prev-store');
      const prevBrand = container.querySelector<HTMLElement>('#cpn-prev-brand');
      const prevBadge = container.querySelector<HTMLElement>('#cpn-prev-badge');
      const prevTitle = container.querySelector<HTMLElement>('#cpn-prev-title');
      const prevMin = container.querySelector<HTMLElement>('#cpn-prev-min');
      const prevCode = container.querySelector<HTMLElement>('#cpn-prev-code');
      const prevExpiry = container.querySelector<HTMLElement>('#cpn-prev-expiry');
      const prevCat = container.querySelector<HTMLElement>('#cpn-prev-category');

      if (prevLogo && storeLogo) prevLogo.src = storeLogo;
      if (prevStore) prevStore.textContent = storeName;
      if (prevBrand) {
        if (brandName) {
          prevBrand.textContent = `Brand: ${brandName}`;
          prevBrand.style.display = 'inline-block';
        } else {
          prevBrand.style.display = 'none';
        }
      }
      if (prevBadge) prevBadge.textContent = discount;
      if (prevTitle) prevTitle.textContent = title;
      if (prevMin) prevMin.textContent = `Min. Cart Value: ₹${minOrder.toLocaleString('en-IN')} • Verified Today`;
      if (prevCode) prevCode.textContent = code ? code.toUpperCase() : 'NO CODE REQUIRED';
      if (prevExpiry) prevExpiry.textContent = `Expires: ${expiry}`;
      if (prevCat) prevCat.textContent = categoryName;
    };

    openCreateCouponModal = (couponId?: string | null) => {
      populateCouponStoreSelect();
      const modal = container.querySelector<HTMLElement>('#modal-create-coupon');
      if (!modal) return;

      const titleInput = container.querySelector<HTMLInputElement>('#input-cpn-title');
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cpn-store');
      const customStoreWrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-store');
      const customStoreInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-store');

      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cpn-brand');
      const customBrandWrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-brand');
      const customBrandInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-brand');

      const catSelect = container.querySelector<HTMLSelectElement>('#input-cpn-category');
      const customCatWrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-category');
      const customCatInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-category');

      const codeInput = container.querySelector<HTMLInputElement>('#input-cpn-code');
      const discInput = container.querySelector<HTMLInputElement>('#input-cpn-discount');
      const typeSelect = container.querySelector<HTMLSelectElement>('#input-cpn-type');
      const minInput = container.querySelector<HTMLInputElement>('#input-cpn-min-order');
      const expInput = container.querySelector<HTMLInputElement>('#input-cpn-expiry');
      const statusSelect = container.querySelector<HTMLSelectElement>('#input-cpn-status');
      const urlInput = container.querySelector<HTMLInputElement>('#input-cpn-url');
      const termsInput = container.querySelector<HTMLTextAreaElement>('#input-cpn-terms');
      const exclInput = container.querySelector<HTMLInputElement>('#input-cpn-exclusive');
      const modalTitle = container.querySelector<HTMLElement>('#modal-coupon-title-text');
      const saveBtn = container.querySelector<HTMLElement>('#btn-save-coupon');

      if (couponId) {
        editingCouponId = couponId;
        const allCoupons = getCombinedCoupons();
        const cpn = allCoupons.find((c) =>c.id === couponId);
        if (cpn) {
          if (titleInput) titleInput.value = cpn.title;
          
          // Store select or custom
          if (storeSelect) {
            const hasStore = Array.from(storeSelect.options).some((o) =>o.value === cpn.storeSlug);
            if (hasStore) {
              storeSelect.value = cpn.storeSlug;
              if (customStoreWrap) customStoreWrap.style.display = 'none';
              if (customStoreInput) customStoreInput.value = '';
            } else {
              storeSelect.value = '__custom_store__';
              if (customStoreWrap) customStoreWrap.style.display = 'block';
              if (customStoreInput) customStoreInput.value = cpn.storeName;
            }
          }

          // Brand select or custom
          if (brandSelect) {
            if (cpn.brandSlug) {
              const hasBrand = Array.from(brandSelect.options).some((o) =>o.value === cpn.brandSlug);
              if (hasBrand) {
                brandSelect.value = cpn.brandSlug;
                if (customBrandWrap) customBrandWrap.style.display = 'none';
                if (customBrandInput) customBrandInput.value = '';
              } else {
                brandSelect.value = '__custom_brand__';
                if (customBrandWrap) customBrandWrap.style.display = 'block';
                if (customBrandInput) customBrandInput.value = cpn.brandName || '';
              }
            } else {
              brandSelect.value = '';
              if (customBrandWrap) customBrandWrap.style.display = 'none';
              if (customBrandInput) customBrandInput.value = '';
            }
          }

          // Category select or custom
          if (catSelect) {
            const hasCat = Array.from(catSelect.options).some((o) =>o.value.toLowerCase() === (cpn.category || '').toLowerCase());
            if (hasCat) {
              catSelect.value = cpn.category;
              if (customCatWrap) customCatWrap.style.display = 'none';
              if (customCatInput) customCatInput.value = '';
            } else {
              catSelect.value = '__custom_category__';
              if (customCatWrap) customCatWrap.style.display = 'block';
              if (customCatInput) customCatInput.value = cpn.category;
            }
          }

          if (codeInput) codeInput.value = cpn.code || '';
          if (discInput) discInput.value = cpn.discountBadge;
          if (typeSelect) typeSelect.value = cpn.offerType;
          if (minInput) minInput.value = String(cpn.minOrder || 1999);
          if (expInput) expInput.value = cpn.expiryDate;
          if (statusSelect) statusSelect.value = cpn.status;
          if (urlInput) urlInput.value = cpn.outboundUrl;
          if (termsInput) termsInput.value = (cpn.terms || []).join('\n');
          if (exclInput) exclInput.checked = Boolean(cpn.isExclusive);

          if (modalTitle) modalTitle.textContent = 'Edit Coupon Voucher';
          if (saveBtn) saveBtn.textContent = 'Update Coupon Voucher';
        }
      } else {
        editingCouponId = null;
        if (titleInput) titleInput.value = '';
        if (storeSelect && storeSelect.options.length >0) storeSelect.selectedIndex = 0;
        if (customStoreWrap) customStoreWrap.style.display = 'none';
        if (customStoreInput) customStoreInput.value = '';

        if (brandSelect && brandSelect.options.length >0) brandSelect.selectedIndex = 0;
        if (customBrandWrap) customBrandWrap.style.display = 'none';
        if (customBrandInput) customBrandInput.value = '';

        if (catSelect && catSelect.options.length >0) catSelect.selectedIndex = 0;
        if (customCatWrap) customCatWrap.style.display = 'none';
        if (customCatInput) customCatInput.value = '';

        if (codeInput) codeInput.value = '';
        if (discInput) discInput.value = 'FLAT ₹500 OFF';
        if (typeSelect) typeSelect.value = 'code';
        if (minInput) minInput.value = '1999';
        if (expInput) expInput.value = '30 Nov 2026';
        if (statusSelect) statusSelect.value = 'published';
        if (urlInput) urlInput.value = 'https://www.myntra.com';
        if (termsInput) termsInput.value = 'Valid on orders above ₹1,999\nApplicable on select styles';
        if (exclInput) exclInput.checked = false;

        if (modalTitle) modalTitle.textContent = 'Create New Promo Coupon';
        if (saveBtn) saveBtn.textContent = 'Save Coupon Voucher';
      }

      syncCouponLivePreview();
      modal.style.display = 'flex';
    };

    deleteCoupon = (couponId: string) => {
      const allCoupons = getCombinedCoupons();
      const cpn = allCoupons.find((c) =>c.id === couponId);
      if (!cpn) return;

      pendingDeleteCouponId = cpn.id;
      const titleName = container.querySelector<HTMLElement>('#delete-coupon-title-name');
      if (titleName) titleName.textContent = `"${cpn.title}"`;
      const modal = container.querySelector<HTMLElement>('#modal-delete-coupon');
      if (modal) modal.style.display = 'flex';
    };

    // Color swatch selection in Add Store
    let selectedStoreColor = '#FF5F2E';

    // Click delegation for interactive elements
    
    // =========================================================================
    // SUBMIT DEAL / COUPON FULL PAGE CONTROLLER ENGINE
    // =========================================================================
    let submitPageMode: 'deal' | 'coupon' = 'deal';
    let submitPageImages: string[] = [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80'
    ];

    const populateSubmitPageDropdowns = () => {
      // 1. Stores
      const storeSelect = container.querySelector<HTMLSelectElement>('#submit-page-store');
      if (storeSelect) {
        const currentVal = storeSelect.value;
        const allStores = getCombinedStores();
        const storeNames = Array.from(new Set(allStores.map((s) =>s.name).filter(Boolean)));
        storeSelect.innerHTML = storeNames
          .map((name) => `<option value="${name}" ${name === currentVal ? 'selected' : ''}>${name}</option>`)
          .join('');
        if (!storeSelect.value && storeNames.length >0) storeSelect.value = storeNames[0];
      }

      // 2. Brands
      const brandSelect = container.querySelector<HTMLSelectElement>('#submit-page-brand');
      if (brandSelect) {
        const currentVal = brandSelect.value;
        const allBrands = getCombinedBrands();
        const brandNames = Array.from(new Set(allBrands.map((b) =>b.name).filter(Boolean)));
        brandSelect.innerHTML = brandNames
          .map((name) => `<option value="${name}" ${name === currentVal ? 'selected' : ''}>${name}</option>`)
          .join('');
        if (!brandSelect.value && brandNames.length >0) brandSelect.value = brandNames[0];
      }

      // 3. Categories
      const catSelect = container.querySelector<HTMLSelectElement>('#submit-page-category');
      if (catSelect) {
        const currentVal = catSelect.value;
        const allCats = getCombinedCategories();
        const catNames = Array.from(new Set(allCats.map((c) =>c.categoryName).filter(Boolean)));
        catSelect.innerHTML = catNames
          .map((name) => `<option value="${name}" ${name === currentVal ? 'selected' : ''}>${name}</option>`)
          .join('');
        if (!catSelect.value && catNames.length >0) catSelect.value = catNames[0];
      }
    };

    const renderSubmitImageGallery = () => {
      const gallery = container.querySelector<HTMLElement>('#submit-image-gallery');
      const countEl = container.querySelector<HTMLElement>('#submit-gallery-count');
      if (countEl) countEl.textContent = `${submitPageImages.length}`;
      if (!gallery) return;

      if (submitPageImages.length === 0) {
        gallery.innerHTML = '<div style="font-size:12px;color:var(--n400);padding:12px;width:100%;text-align:center;">No images uploaded yet. Drop or upload images above.</div>';
        return;
      }

      gallery.innerHTML = submitPageImages
        .map(
          (src, idx) => `
        <div class="submit-image-thumb"data-idx="${idx}"data-img-src="${src}"style="position:relative;width:90px;height:90px;border-radius:6px;overflow:hidden;border:2px solid ${idx === 0 ? 'var(--primary)' : 'var(--n200)'};box-shadow:var(--shadow-sm);cursor:pointer;">
          <img src="${src}"style="width:100%;height:100%;object-fit:cover;" />
          ${idx === 0 ? '<span style="position:absolute;top:4px;left:4px;background:var(--primary);color:#fff;font-size:9px;font-weight:800;padding:1px 4px;border-radius:3px;">★ Primary</span>' : ''}
          <button type="button"class="btn-remove-thumb"data-idx="${idx}"style="position:absolute;top:4px;right:4px;width:18px;height:18px;border-radius:50%;background:rgba(0,0,0,0.6);color:#fff;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px;line-height:1;">✕</button>
        </div>
      `
        )
        .join('');
    };

    const updateSubmitLivePreview = () => {
      const dealCard = container.querySelector<HTMLElement>('#submit-preview-deal-card');
      const couponCard = container.querySelector<HTMLElement>('#submit-preview-coupon-card');

      const title = container.querySelector<HTMLInputElement>('#submit-page-title')?.value.trim() || 'Sample Deal / Coupon Headline';
      const store = container.querySelector<HTMLSelectElement>('#submit-page-store')?.value || 'Amazon India';
      const brand = container.querySelector<HTMLSelectElement>('#submit-page-brand')?.value || 'Top Brand';
      const primaryImg = submitPageImages[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';

      if (submitPageMode === 'deal') {
        if (dealCard) dealCard.style.display = 'block';
        if (couponCard) couponCard.style.display = 'none';

        const prevImg = container.querySelector<HTMLImageElement>('#submit-prev-deal-img');
        if (prevImg) prevImg.src = primaryImg;

        const prevStore = container.querySelector<HTMLElement>('#submit-prev-deal-store');
        if (prevStore) prevStore.textContent = store;

        const prevBrand = container.querySelector<HTMLElement>('#submit-prev-deal-brand');
        if (prevBrand) prevBrand.textContent = brand;

        const prevTitle = container.querySelector<HTMLElement>('#submit-prev-deal-title');
        if (prevTitle) prevTitle.textContent = title;

        const mrp = container.querySelector<HTMLInputElement>('#submit-page-mrp')?.value || '69999';
        const sale = container.querySelector<HTMLInputElement>('#submit-page-sale-price')?.value || '57999';
        const disc = container.querySelector<HTMLInputElement>('#submit-page-discount')?.value || '17% OFF';

        const prevPrice = container.querySelector<HTMLElement>('#submit-prev-deal-price');
        if (prevPrice) prevPrice.textContent = sale ? `₹${Number(sale).toLocaleString()}` : '₹--';

        const prevMrp = container.querySelector<HTMLElement>('#submit-prev-deal-mrp');
        if (prevMrp) prevMrp.textContent = mrp ? `₹${Number(mrp).toLocaleString()}` : '';

        const prevDisc = container.querySelector<HTMLElement>('#submit-prev-deal-disc');
        if (prevDisc) prevDisc.textContent = disc || 'DEAL';
      } else {
        if (dealCard) dealCard.style.display = 'none';
        if (couponCard) couponCard.style.display = 'block';

        const prevStore = container.querySelector<HTMLElement>('#submit-prev-coupon-store');
        if (prevStore) prevStore.textContent = store;

        const prevBrand = container.querySelector<HTMLElement>('#submit-prev-coupon-brand');
        if (prevBrand) prevBrand.textContent = brand;

        const prevHeadline = container.querySelector<HTMLElement>('#submit-prev-coupon-headline');
        const headlineVal = container.querySelector<HTMLInputElement>('#submit-page-coupon-headline')?.value.trim() || 'Special Merchant Discount';
        if (prevHeadline) prevHeadline.textContent = headlineVal;

        const prevTitle = container.querySelector<HTMLElement>('#submit-prev-coupon-title');
        if (prevTitle) prevTitle.textContent = title;

        const codeVal = container.querySelector<HTMLInputElement>('#submit-page-coupon-code')?.value.trim().toUpperCase() || 'DEALSTRY50';
        const prevCode = container.querySelector<HTMLElement>('#submit-prev-coupon-code');
        if (prevCode) prevCode.textContent = codeVal;

        const expireDate = container.querySelector<HTMLInputElement>('#submit-page-coupon-expire-date')?.value;
        const noExpiry = container.querySelector<HTMLInputElement>('#submit-page-coupon-no-expiry')?.checked;

        const prevDates = container.querySelector<HTMLElement>('#submit-prev-coupon-dates');
        if (prevDates) {
          if (noExpiry) {
            prevDates.textContent = 'Ongoing / Never Expires';
          } else if (expireDate) {
            prevDates.textContent = `Valid till ${expireDate}`;
          } else {
            prevDates.textContent = 'Limited Time Voucher';
          }
        }
      }
    };

    setSubmitMode = (mode: 'deal' | 'coupon') => {
      submitPageMode = mode;
      const dealBtn = container.querySelector<HTMLElement>('#btn-submit-mode-deal');
      const couponBtn = container.querySelector<HTMLElement>('#btn-submit-mode-coupon');
      const dealPanel = container.querySelector<HTMLElement>('#submit-panel-deal');
      const couponPanel = container.querySelector<HTMLElement>('#submit-panel-coupon');

      if (mode === 'deal') {
        if (dealBtn) {
          dealBtn.style.border = '2px solid var(--primary)';
          dealBtn.style.background = 'var(--primary-50)';
          dealBtn.style.color = 'var(--primary)';
          dealBtn.style.fontWeight = '800';
        }
        if (couponBtn) {
          couponBtn.style.border = '1px solid var(--n200)';
          couponBtn.style.background = '#fff';
          couponBtn.style.color = 'var(--n700)';
          couponBtn.style.fontWeight = '700';
        }
        if (dealPanel) dealPanel.style.display = 'block';
        if (couponPanel) couponPanel.style.display = 'none';
      } else {
        if (couponBtn) {
          couponBtn.style.border = '2px solid var(--primary)';
          couponBtn.style.background = 'var(--primary-50)';
          couponBtn.style.color = 'var(--primary)';
          couponBtn.style.fontWeight = '800';
        }
        if (dealBtn) {
          dealBtn.style.border = '1px solid var(--n200)';
          dealBtn.style.background = '#fff';
          dealBtn.style.color = 'var(--n700)';
          dealBtn.style.fontWeight = '700';
        }
        if (dealPanel) dealPanel.style.display = 'none';
        if (couponPanel) couponPanel.style.display = 'block';
      }
      updateSubmitLivePreview();
    };

    configureUnifiedPage = (context: 'deals' | 'coupons' | 'submissions') => {
      populateSubmitPageDropdowns();
      renderSubmitImageGallery();

      const backText = container.querySelector<HTMLElement>('#submit-page-back-text');
      const saveText = container.querySelector<HTMLElement>('#submit-page-save-text');
      const mainHead = container.querySelector<HTMLElement>('#submit-page-main-head');
      const mainSub = container.querySelector<HTMLElement>('#submit-page-main-sub');
      const dealBtn = container.querySelector<HTMLElement>('#btn-submit-mode-deal');
      const couponBtn = container.querySelector<HTMLElement>('#btn-submit-mode-coupon');
      const switcherWrap = container.querySelector<HTMLElement>('#wrap-submit-mode-switcher');

      if (context === 'deals') {
        if (backText) backText.textContent = 'Back to Deals';
        if (mainHead) mainHead.textContent = editingDealIdForUnified ? 'Edit Deal' : 'Create New Deal';
        if (mainSub) mainSub.textContent = 'Publish verified price drops, merchant loot deals, and glitch alerts';
        if (saveText) saveText.textContent = editingDealIdForUnified ? 'Update Deal' : 'Publish Deal';
        // In Deals section: remove It's Coupon
        if (couponBtn) couponBtn.style.display = 'none';
        if (dealBtn) dealBtn.style.display = 'flex';
        if (switcherWrap) switcherWrap.style.maxWidth = '280px';
        setSubmitMode('deal');
      } else if (context === 'coupons') {
        if (backText) backText.textContent = 'Back to Coupons';
        if (mainHead) mainHead.textContent = editingCouponIdForUnified ? 'Edit Coupon' : 'Create New Coupon';
        if (mainSub) mainSub.textContent = 'Publish verified promo codes, store vouchers, and instant bank discount codes';
        if (saveText) saveText.textContent = editingCouponIdForUnified ? 'Update Coupon' : 'Publish Coupon';
        // In Coupon section: remove It's Deal
        if (dealBtn) dealBtn.style.display = 'none';
        if (couponBtn) couponBtn.style.display = 'flex';
        if (switcherWrap) switcherWrap.style.maxWidth = '280px';
        setSubmitMode('coupon');
      } else {
        if (backText) backText.textContent = 'Back to Submissions';
        if (mainHead) mainHead.textContent = 'Submit Deal or Coupon';
        if (mainSub) mainSub.textContent = 'Curate community submissions, add merchant price drops, and manage verified voucher codes with live discovery preview';
        if (saveText) saveText.textContent = 'Submit Deal / Coupon';
        // In Submissions section: show both options
        if (dealBtn) dealBtn.style.display = 'flex';
        if (couponBtn) couponBtn.style.display = 'flex';
        if (switcherWrap) switcherWrap.style.maxWidth = '580px';
      }

      updateSubmitLivePreview();
    };

    resetUnifiedForm = (context: 'deals' | 'coupons' | 'submissions') => {
      editingDealIdForUnified = null;
      editingCouponIdForUnified = null;
      unifiedPageContext = context;

      populateSubmitPageDropdowns();

      const titleInp = container.querySelector<HTMLInputElement>('#submit-page-title');
      if (titleInp) titleInp.value = '';

      const storeSel = container.querySelector<HTMLSelectElement>('#submit-page-store');
      if (storeSel && storeSel.options.length >0) storeSel.selectedIndex = 0;

      const brandSel = container.querySelector<HTMLSelectElement>('#submit-page-brand');
      if (brandSel && brandSel.options.length >0) brandSel.selectedIndex = 0;

      const catSel = container.querySelector<HTMLSelectElement>('#submit-page-category');
      if (catSel && catSel.options.length >0) catSel.selectedIndex = 0;

      const urlInp = container.querySelector<HTMLInputElement>('#submit-page-url');
      if (urlInp) urlInp.value = 'https://www.amazon.in';

      const mrpInp = container.querySelector<HTMLInputElement>('#submit-page-mrp');
      if (mrpInp) mrpInp.value = '3999';

      const saleInp = container.querySelector<HTMLInputElement>('#submit-page-sale-price');
      if (saleInp) saleInp.value = '1499';

      const discInp = container.querySelector<HTMLInputElement>('#submit-page-discount');
      if (discInp) discInp.value = '62% OFF';

      const codeInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-code');
      if (codeInp) codeInp.value = '';

      const headlineInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-headline');
      if (headlineInp) headlineInp.value = 'FLAT ₹500 OFF';

      const startDateInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-start-date');
      const expireDateInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-expire-date');
      const today = new Date().toISOString().split('T')[0];
      const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      if (startDateInp) startDateInp.value = today;
      if (expireDateInp) expireDateInp.value = nextMonth;

      const noExpiry = container.querySelector<HTMLInputElement>('#submit-page-coupon-no-expiry');
      if (noExpiry) noExpiry.checked = false;

      const termsInp = container.querySelector<HTMLTextAreaElement>('#submit-page-coupon-terms');
      if (termsInp) termsInp.value = '';

      const descInp = container.querySelector<HTMLTextAreaElement>('#submit-page-desc');
      if (descInp) descInp.value = '';

      submitPageImages = ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80'];
      renderSubmitImageGallery();
      setSubmitMode(context === 'coupons' ? 'coupon' : 'deal');
    };

    editDeal = (dealId: string) => {
      const allDeals = getCombinedDeals();
      const deal = allDeals.find((d) =>d.id === dealId);
      if (!deal) return;

      editingDealIdForUnified = deal.id;
      editingCouponIdForUnified = null;
      unifiedPageContext = 'deals';

      populateSubmitPageDropdowns();

      const titleInp = container.querySelector<HTMLInputElement>('#submit-page-title');
      if (titleInp) titleInp.value = deal.title;

      const storeSel = container.querySelector<HTMLSelectElement>('#submit-page-store');
      if (storeSel) storeSel.value = deal.storeName;

      const brandSel = container.querySelector<HTMLSelectElement>('#submit-page-brand');
      if (brandSel && deal.brandName) brandSel.value = deal.brandName;

      const catSel = container.querySelector<HTMLSelectElement>('#submit-page-category');
      if (catSel) catSel.value = deal.category;

      const urlInp = container.querySelector<HTMLInputElement>('#submit-page-url');
      if (urlInp) urlInp.value = deal.outboundUrl;

      const mrpInp = container.querySelector<HTMLInputElement>('#submit-page-mrp');
      if (mrpInp) mrpInp.value = String(deal.mrp);

      const saleInp = container.querySelector<HTMLInputElement>('#submit-page-sale-price');
      if (saleInp) saleInp.value = String(deal.currentPrice);

      const discInp = container.querySelector<HTMLInputElement>('#submit-page-discount');
      if (discInp) discInp.value = `${deal.discountPercentage}% OFF`;

      const descInp = container.querySelector<HTMLTextAreaElement>('#submit-page-desc');
      if (descInp) descInp.value = deal.description;

      if (deal.image) {
        submitPageImages = [deal.image];
        renderSubmitImageGallery();
      }

      setSubmitMode('deal');
      navigateTo('create-deal');
    };

    editCoupon = (couponId: string) => {
      const allCoupons = getCombinedCoupons();
      const coupon = allCoupons.find((c) =>c.id === couponId);
      if (!coupon) return;

      editingCouponIdForUnified = coupon.id;
      editingDealIdForUnified = null;
      unifiedPageContext = 'coupons';

      populateSubmitPageDropdowns();

      const titleInp = container.querySelector<HTMLInputElement>('#submit-page-title');
      if (titleInp) titleInp.value = coupon.title;

      const codeInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-code');
      if (codeInp) codeInp.value = coupon.code || '';

      const headlineInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-headline');
      if (headlineInp) headlineInp.value = coupon.discountBadge || '';

      const storeSel = container.querySelector<HTMLSelectElement>('#submit-page-store');
      if (storeSel) storeSel.value = coupon.storeName;

      const brandSel = container.querySelector<HTMLSelectElement>('#submit-page-brand');
      if (brandSel && coupon.brandName) brandSel.value = coupon.brandName;

      const catSel = container.querySelector<HTMLSelectElement>('#submit-page-category');
      if (catSel) catSel.value = coupon.category;

      const urlInp = container.querySelector<HTMLInputElement>('#submit-page-url');
      if (urlInp) urlInp.value = coupon.outboundUrl;

      const expireDateInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-expire-date');
      if (expireDateInp) expireDateInp.value = coupon.expiryDate || '';

      const termsInp = container.querySelector<HTMLTextAreaElement>('#submit-page-coupon-terms');
      if (termsInp) termsInp.value = coupon.terms?.join('; ') || '';

      if (coupon.storeLogo) {
        submitPageImages = [coupon.storeLogo];
        renderSubmitImageGallery();
      }

      setSubmitMode('coupon');
      navigateTo('create-coupon');
    };

    initSubmitDealCouponPage = () => {
      populateSubmitPageDropdowns();
      renderSubmitImageGallery();

      const startDateInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-start-date');
      const expireDateInp = container.querySelector<HTMLInputElement>('#submit-page-coupon-expire-date');
      const today = new Date().toISOString().split('T')[0];
      const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      if (startDateInp && !startDateInp.value) startDateInp.value = today;
      if (expireDateInp && !expireDateInp.value) expireDateInp.value = nextMonth;

      updateSubmitLivePreview();
    };

    
    // ============================================================
    // USERS MANAGEMENT DATA TABLE & FILTER SYSTEM
    // ============================================================
    let currentUserSearch = '';
    let currentUserRoleFilter = 'all';
    let currentUserStatusFilter = 'all';
    let currentUserAlphabet = 'ALL';
    let currentUserPage = 1;
    const userPageSize = 8;
    let pendingDeleteUserId: string | null = null;
    let pendingDeleteUserName: string | null = null;
    let pendingBanUserId: string | null = null;
    let pendingBanUserName: string | null = null;
    let pendingBanIsBanned = false;
    let pendingImportUsersData: AdminUser[] = [];

    const renderUsersAlphabetBar = () => {
      const bar = container.querySelector<HTMLElement>('#users-alphabet-bar');
      if (!bar) return;
      const letters = ['ALL', '0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
      bar.innerHTML = letters.map((char) => {
        const isActive = currentUserAlphabet === char;
        return `<button type="button"class="btn-users-alphabet-pill"data-char="${char}"style="padding:4px 9px;border-radius:var(--r-xs);font-size:11px;font-weight:${isActive ? '800' : '600'};border:${isActive ? '1px solid var(--primary)' : '1px solid transparent'};background:${isActive ? 'var(--primary)' : 'transparent'};color:${isActive ? '#fff' : 'var(--n700)'};cursor:pointer;transition:all 0.15s ease;">${char}</button>`;
      }).join('');
    };

    renderUsersTable = () => {
      const tbody = container.querySelector<HTMLTableSectionElement>('#users-table-tbody');
      const emptyBox = container.querySelector<HTMLElement>('#users-table-empty');
      const paginationBar = container.querySelector<HTMLElement>('#users-pagination-bar');
      const paginationInfo = container.querySelector<HTMLElement>('#users-pagination-info');
      const paginationControls = container.querySelector<HTMLElement>('#users-pagination-controls');
      if (!tbody) return;

      renderUsersAlphabetBar();

      const allUsers = getCombinedUsers();

      // Update KPI Stat Cards
      const totalCount = allUsers.length;
      const regularCount = allUsers.filter((u) =>u.role === 'user').length;
      const editorsCount = allUsers.filter((u) =>u.role === 'editor').length;
      const adminsCount = allUsers.filter((u) =>u.role === 'admin').length;

      const usersStatTotal = container.querySelector<HTMLElement>('#users-stat-total');
      const usersStatRegular = container.querySelector<HTMLElement>('#users-stat-regular');
      const usersStatEditors = container.querySelector<HTMLElement>('#users-stat-editors');
      const usersStatAdmins = container.querySelector<HTMLElement>('#users-stat-admins');
      const usersStatTotalBar = container.querySelector<HTMLElement>('#users-stat-total-bar');
      const usersStatRegularBar = container.querySelector<HTMLElement>('#users-stat-regular-bar');
      const usersStatEditorsBar = container.querySelector<HTMLElement>('#users-stat-editors-bar');
      const usersStatAdminsBar = container.querySelector<HTMLElement>('#users-stat-admins-bar');

      if (usersStatTotal) usersStatTotal.textContent = `${totalCount}`;
      if (usersStatRegular) usersStatRegular.textContent = `${regularCount}`;
      if (usersStatEditors) usersStatEditors.textContent = `${editorsCount}`;
      if (usersStatAdmins) usersStatAdmins.textContent = `${adminsCount}`;

      if (usersStatTotalBar) usersStatTotalBar.style.width = '100%';
      if (usersStatRegularBar) usersStatRegularBar.style.width = `${totalCount >0 ? Math.round((regularCount / totalCount) * 100) : 0}%`;
      if (usersStatEditorsBar) usersStatEditorsBar.style.width = `${totalCount >0 ? Math.round((editorsCount / totalCount) * 100) : 0}%`;
      if (usersStatAdminsBar) usersStatAdminsBar.style.width = `${totalCount >0 ? Math.round((adminsCount / totalCount) * 100) : 0}%`;

      // Filter users
      let filtered = allUsers.filter((u) => {
        const q = currentUserSearch.toLowerCase().trim();
        if (q) {
          const matchName = u.name.toLowerCase().includes(q);
          const matchUsername = u.username.toLowerCase().includes(q);
          const matchEmail = u.email.toLowerCase().includes(q);
          const matchRole = u.role.toLowerCase().includes(q);
          if (!matchName && !matchUsername && !matchEmail && !matchRole) return false;
        }

        if (currentUserRoleFilter !== 'all') {
          if (u.role !== currentUserRoleFilter) return false;
        }

        if (currentUserStatusFilter !== 'all') {
          if (u.status !== currentUserStatusFilter) return false;
        }

        if (currentUserAlphabet !== 'ALL') {
          const firstChar = u.name.trim().charAt(0).toUpperCase();
          if (currentUserAlphabet === '0-9') {
            if (!/^[0-9]/.test(firstChar)) return false;
          } else {
            if (firstChar !== currentUserAlphabet) return false;
          }
        }

        return true;
      });

      const total = filtered.length;
      const totalPages = Math.ceil(total / userPageSize) || 1;
      if (currentUserPage >totalPages) currentUserPage = totalPages;

      const startIdx = (currentUserPage - 1) * userPageSize;
      const endIdx = Math.min(startIdx + userPageSize, total);
      const pageUsers = filtered.slice(startIdx, endIdx);

      if (total === 0) {
        tbody.innerHTML = '';
        if (emptyBox) emptyBox.style.display = 'block';
        if (paginationBar) paginationBar.style.display = 'none';
        return;
      }

      if (emptyBox) emptyBox.style.display = 'none';
      if (paginationBar) paginationBar.style.display = 'flex';

      if (paginationInfo) {
        paginationInfo.textContent = `Showing ${startIdx + 1}-${endIdx} of ${total} users`;
      }

      if (paginationControls) {
        let controlsHtml = '';
        controlsHtml += `<button type="button"class="page-btn btn-users-page-prev" ${currentUserPage === 1 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''} style="padding:4px 10px;border-radius:var(--r-xs);border:1px solid var(--n200);background:var(--n0);cursor:pointer;font-size:12px;white-space:nowrap;">&laquo; Prev</button>`;

        for (let p = 1; p <= totalPages; p++) {
          if (p === 1 || p === totalPages || (p >= currentUserPage - 1 && p <= currentUserPage + 1)) {
            controlsHtml += `<button type="button"class="page-btn btn-users-page-num ${p === currentUserPage ? 'current' : ''}"data-page="${p}"style="padding:4px 9px;border-radius:var(--r-xs);border:1px solid ${p === currentUserPage ? 'var(--primary)' : 'var(--n200)'};background:${p === currentUserPage ? 'var(--primary)' : 'var(--n0)'};color:${p === currentUserPage ? '#fff' : 'var(--n700)'};cursor:pointer;font-size:12px;font-weight:${p === currentUserPage ? '800' : '500'};">${p}</button>`;
          }
        }

        controlsHtml += `<button type="button"class="page-btn btn-users-page-next" ${currentUserPage === totalPages ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''} style="padding:4px 10px;border-radius:var(--r-xs);border:1px solid var(--n200);background:var(--n0);cursor:pointer;font-size:12px;white-space:nowrap;">Next &raquo;</button>`;
        paginationControls.innerHTML = controlsHtml;
      }

      tbody.innerHTML = pageUsers.map((u) => {
        const isActive = u.status === 'active';
        const initials = u.name.split(' ').map((n) =>n.charAt(0)).join('').toUpperCase().slice(0, 2) || 'U';
        const bg = u.avatarBg || 'linear-gradient(135deg,var(--primary),#fb923c)';

        let roleBadge = `<span class="feat-badge feat-no"style="font-size:11px;padding:3px 8px;">User</span>`;
        if (u.role === 'admin') {
          roleBadge = `<span class="feat-badge feat-yes"style="background:#eff6ff;color:#1d4ed8;font-size:11px;padding:3px 8px;font-weight:700;">Admin</span>`;
        } else if (u.role === 'editor') {
          roleBadge = `<span class="badge badge-purple"style="font-size:11px;padding:3px 8px;font-weight:700;">Editor</span>`;
        }

        return `
          <tr style="border-bottom:1px solid var(--n100);transition:background 0.15s ease;"onmouseover="this.style.background='var(--n50)'"onmouseout="this.style.background=''">
            <td style="padding:12px 18px;">
              <div style="display:flex;align-items:center;gap:12px;">
                <div style="width:38px;height:38px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:13px;flex-shrink:0;box-shadow:var(--shadow-xs);">
                  ${initials}
                </div>
                <div>
                  <div style="font-weight:800;color:var(--n900);font-size:13px;display:flex;align-items:center;gap:6px;">
                    ${u.name}
                  </div>
                  <div style="font-size:11px;color:var(--primary);font-weight:600;margin-top:2px;">
                    ${u.username}
                  </div>
                </div>
              </div>
            </td>
            <td style="padding:12px 14px;">
              <div style="font-size:12px;color:var(--n700);font-weight:500;">${u.email}</div>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              ${roleBadge}
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <span class="badge badge-blue"style="font-size:11px;font-weight:700;">
                ${u.submissions}
              </span>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <span style="font-size:12px;font-weight:800;color:#8b5cf6;background:#f5f3ff;padding:2px 8px;border-radius:12px;border:1px solid #ddd6fe;white-space:nowrap;display:inline-block;">
                 ${u.karma.toLocaleString()}
              </span>
            </td>
            <td style="padding:12px 14px;">
              <div style="font-size:11px;color:var(--n600);">${u.joined}</div>
            </td>
            <td style="padding:12px 14px;text-align:center;">
              <button type="button" 
                      class="grid-status-toggle user-status-toggle" 
                      data-user-id="${u.id}" 
                      data-user-name="${u.name}" 
                      data-active="${isActive ? 'true' : 'false'}" 
                      role="switch" 
                      aria-checked="${isActive ? 'true' : 'false'}" 
                      title="User account is currently ${isActive ? 'Active' : 'Inactive'}. Click to toggle status.">
                <span class="grid-toggle-track"style="background:${isActive ? '#10b981' : '#cbd5e1'};">
                  <span class="grid-toggle-thumb"style="transform:${isActive ? 'translateX(18px)' : 'translateX(0)'};"></span>
                </span>
                <span class="grid-status-label"style="color:${isActive ? '#059669' : '#64748b'};">
                  ${isActive ? 'Active' : 'Inactive'}
                </span>
              </button>
            </td>
            <td style="padding:12px 18px;text-align:right;">
              <div class="row-actions">
                <button type="button"class="row-action-btn view-action-btn btn-user-view"data-user-id="${u.id}"title="View User Profile">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12"cy="12"r="3"/></svg>
                </button>
                <button type="button"class="row-action-btn edit-action-btn btn-user-edit"data-user-id="${u.id}"title="Edit User">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                </button>
                <button type="button"class="row-action-btn ban-action-btn btn-user-ban ${isActive ? "" : "banned"}"data-user-id="${u.id}"data-user-name="${u.name}"data-is-banned="${isActive ? "false" : "true"}"title="${isActive ? "Ban User" : "Unban User"}"style="${isActive ? "" : "color:#ea580c;background:#fff7ed;border-color:#fdba74;"}">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><circle cx="12"cy="12"r="10"/><line x1="4.93"y1="4.93"x2="19.07"y2="19.07"/></svg>
                </button>
                <button type="button"class="row-action-btn delete-action-btn btn-user-delete"data-user-id="${u.id}"data-user-name="${u.name}"title="Delete User">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:16px;height:16px;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10"y1="11"x2="10"y2="17"/><line x1="14"y1="11"x2="14"y2="17"/></svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
    };

    const openEditUserModal = (userId: string) => {
      const allUsers = getCombinedUsers();
      const user = allUsers.find((u) =>u.id === userId);
      if (!user) return;

      const modal = container.querySelector<HTMLElement>('#modal-edit-user');
      const idInput = container.querySelector<HTMLInputElement>('#user-edit-id');
      const nameInput = container.querySelector<HTMLInputElement>('#user-edit-name');
      const usernameInput = container.querySelector<HTMLInputElement>('#user-edit-username');
      const emailInput = container.querySelector<HTMLInputElement>('#user-edit-email');
      const roleSelect = container.querySelector<HTMLSelectElement>('#user-edit-role');
      const statusSelect = container.querySelector<HTMLSelectElement>('#user-edit-status');
      const karmaInput = container.querySelector<HTMLInputElement>('#user-edit-karma');
      const subsInput = container.querySelector<HTMLInputElement>('#user-edit-submissions');
      const joinedInput = container.querySelector<HTMLInputElement>('#user-edit-joined');

      if (idInput) idInput.value = user.id;
      if (nameInput) nameInput.value = user.name;
      if (usernameInput) usernameInput.value = user.username;
      if (emailInput) emailInput.value = user.email;
      if (roleSelect) roleSelect.value = user.role;
      if (statusSelect) statusSelect.value = user.status;
      if (karmaInput) karmaInput.value = `${user.karma}`;
      if (subsInput) subsInput.value = `${user.submissions}`;
      if (joinedInput) joinedInput.value = user.joined;

      if (modal) modal.style.display = 'flex';
    };

    const handleUsersCsvFile = (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string;
          if (!text) return;
          const lines = text.split(/\r?\n/).filter((l) =>l.trim().length >0);
          if (lines.length < 2) {
            showToast('CSV must contain a header and at least one user row.', 'error');
            return;
          }
          const headers = lines[0].split(',').map((h) =>h.trim().toLowerCase().replace(/["']/g, ''));
          const nameIdx = headers.indexOf('name');
          const usernameIdx = headers.indexOf('username');
          const emailIdx = headers.indexOf('email');
          const roleIdx = headers.indexOf('role');
          const statusIdx = headers.indexOf('status');
          const karmaIdx = headers.indexOf('karma');
          const subsIdx = headers.indexOf('submissions');

          if (nameIdx === -1 || emailIdx === -1) {
            showToast('CSV must contain at least "name"and "email"columns.', 'error');
            return;
          }

          const parsed: AdminUser[] = [];
          for (let i = 1; i < lines.length; i++) {
            const row = lines[i].split(',').map((c) =>c.trim().replace(/^["']|["']$/g, ''));
            const name = row[nameIdx];
            const email = row[emailIdx];
            if (!name || !email) continue;
            let username = usernameIdx !== -1 && row[usernameIdx] ? row[usernameIdx] : '@' + name.toLowerCase().replace(/[^a-z0-9]/g, '_');
            if (!username.startsWith('@')) username = '@' + username;
            const role = (roleIdx !== -1 && ['admin', 'editor', 'user'].includes(row[roleIdx]?.toLowerCase()) ? row[roleIdx].toLowerCase() : 'user') as 'admin' | 'editor' | 'user';
            const status = (statusIdx !== -1 && ['active', 'inactive'].includes(row[statusIdx]?.toLowerCase()) ? row[statusIdx].toLowerCase() : 'active') as 'active' | 'inactive';
            const karma = karmaIdx !== -1 && !isNaN(parseInt(row[karmaIdx], 10)) ? parseInt(row[karmaIdx], 10) : 50;
            const submissions = subsIdx !== -1 && !isNaN(parseInt(row[subsIdx], 10)) ? parseInt(row[subsIdx], 10) : 0;

            parsed.push({
              id: `user-${Date.now()}-${i}`,
              name,
              username,
              email,
              role,
              status,
              karma,
              submissions,
              joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
              avatarBg: 'linear-gradient(135deg,var(--primary),#fb923c)',
              badges: role === 'admin' ? ['Admin', 'Staff'] : role === 'editor' ? ['Editor', 'Staff'] : ['Community Member']
            });
          }

          if (parsed.length === 0) {
            showToast('No valid user records found in CSV.', 'error');
            return;
          }

          pendingImportUsersData = parsed;
          const fileInfo = container.querySelector<HTMLElement>('#users-import-file-info');
          const fileNameEl = container.querySelector<HTMLElement>('#users-import-file-name');
          const previewCountEl = container.querySelector<HTMLElement>('#users-import-preview-count');
          const confirmBtn = container.querySelector<HTMLButtonElement>('#btn-modal-import-users-confirm');

          if (fileNameEl) fileNameEl.textContent = file.name;
          if (previewCountEl) previewCountEl.textContent = `${parsed.length} users found`;
          if (fileInfo) fileInfo.style.display = 'flex';
          if (confirmBtn) confirmBtn.disabled = false;
        } catch (err) {
          showToast('Failed to parse CSV file.', 'error');
        }
      };
      reader.readAsText(file);
    };

    
    // ============================================================
    // USER DETAIL PAGE CONTROLLER
    // ============================================================
    initUserDetailPage = (targetUserId?: string | null) => {
      let userId = targetUserId;
      if (!userId && typeof window !== 'undefined') {
        try {
          const url = new URL(window.location.href);
          userId = url.searchParams.get('userId') || url.searchParams.get('id');
        } catch (_) {}
      }
      if (!userId) userId = currentEditingUserId;

      const allUsers = getCombinedUsers();
      const user = allUsers.find((u) =>u.id === userId) || allUsers[0];
      if (!user) return;
      currentEditingUserId = user.id;

      // Update top crumb
      const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
      if (crumbEl) {
        crumbEl.innerHTML = `<span style="cursor:pointer;"onclick="showPage('users')">Users</span> / ${user.name}`;
      }

      // Populate Hero Banner
      const avatarEl = container.querySelector<HTMLElement>('#ud-header-avatar');
      const nameEl = container.querySelector<HTMLElement>('#ud-header-name');
      const usernameEl = container.querySelector<HTMLElement>('#ud-header-username');
      const emailEl = container.querySelector<HTMLElement>('#ud-header-email');
      const roleEl = container.querySelector<HTMLElement>('#ud-header-role');
      const statusEl = container.querySelector<HTMLElement>('#ud-header-status');
      const joinedEl = container.querySelector<HTMLElement>('#ud-header-joined');
      const mailtoEl = container.querySelector<HTMLAnchorElement>('#ud-header-mailto');

      if (avatarEl) {
        const initials = user.name.split(' ').map((n) =>n.charAt(0)).join('').toUpperCase().slice(0, 2) || 'U';
        avatarEl.textContent = initials;
        avatarEl.style.background = user.avatarBg || 'linear-gradient(135deg,var(--primary),#fb923c)';
      }
      if (nameEl) nameEl.textContent = user.name;
      if (usernameEl) usernameEl.textContent = user.username;
      if (emailEl) emailEl.textContent = user.email;
      if (joinedEl) joinedEl.textContent = user.joined;
      if (mailtoEl) {
        mailtoEl.href = `mailto:${user.email}`;
      }

      if (roleEl) {
        roleEl.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
        roleEl.className = user.role === 'admin' ? 'badge badge-green' : user.role === 'editor' ? 'badge badge-purple' : 'badge badge-blue';
      }

      const isActive = user.status === 'active';
      if (statusEl) {
        statusEl.className = isActive ? 'status status-published' : 'status status-draft';
        statusEl.innerHTML = `<span class="status-dot"></span>${isActive ? 'Active' : 'Inactive'}`;
      }

      // Ban Button Label in top action bar
      const banLabelEl = container.querySelector<HTMLElement>('#btn-user-detail-ban-label');
      if (banLabelEl) {
        banLabelEl.textContent = isActive ? 'Ban User' : 'Unban User';
      }
      const banBtn = container.querySelector<HTMLElement>('#btn-user-detail-ban');
      if (banBtn) {
        banBtn.style.color = isActive ? '#d97706' : '#10b981';
        banBtn.style.borderColor = isActive ? '#fcd34d' : '#86efac';
      }

      // Metric cards
      const statSubs = container.querySelector<HTMLElement>('#ud-stat-submissions');
      const statKarma = container.querySelector<HTMLElement>('#ud-stat-karma');
      const statStanding = container.querySelector<HTMLElement>('#ud-stat-standing');
      if (statSubs) statSubs.textContent = `${user.submissions}`;
      if (statKarma) statKarma.textContent = ` ${user.karma.toLocaleString()}`;
      if (statStanding) {
        statStanding.textContent = isActive ? 'Good' : 'Suspended';
        statStanding.style.color = isActive ? '#0ea5e9' : '#ea580c';
      }

      // Form inputs
      const inpId = container.querySelector<HTMLInputElement>('#ud-input-id');
      const inpName = container.querySelector<HTMLInputElement>('#ud-input-name');
      const inpUsername = container.querySelector<HTMLInputElement>('#ud-input-username');
      const inpEmail = container.querySelector<HTMLInputElement>('#ud-input-email');
      const inpPhone = container.querySelector<HTMLInputElement>('#ud-input-phone');
      const inpBio = container.querySelector<HTMLTextAreaElement>('#ud-input-bio');
      const selRole = container.querySelector<HTMLSelectElement>('#ud-select-role');
      const selStatus = container.querySelector<HTMLSelectElement>('#ud-select-status');
      const inpKarma = container.querySelector<HTMLInputElement>('#ud-input-karma');
      const inpSubs = container.querySelector<HTMLInputElement>('#ud-input-submissions');
      const inpJoined = container.querySelector<HTMLInputElement>('#ud-input-joined');

      if (inpId) inpId.value = user.id;
      if (inpName) inpName.value = user.name;
      if (inpUsername) inpUsername.value = user.username;
      if (inpEmail) inpEmail.value = user.email;
      if (inpPhone) inpPhone.value = user.phone || '+91 98765 43210';
      if (inpBio) inpBio.value = user.bio || `Active Dealstry contributor since ${user.joined}. Specializes in e-commerce coupon hunting and gadget loot deals.`;
      if (selRole) selRole.value = user.role;
      if (selStatus) selStatus.value = user.status;
      if (inpKarma) inpKarma.value = `${user.karma}`;
      if (inpSubs) inpSubs.value = `${user.submissions}`;
      if (inpJoined) inpJoined.value = user.joined;

      // Badges
      const userBadges = user.badges || ['Verified Scout', 'Top Contributor'];
      const badgeCheckboxes = container.querySelectorAll<HTMLInputElement>('.ud-badge-cb');
      badgeCheckboxes.forEach((cb) => {
        cb.checked = userBadges.includes(cb.value);
      });
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      // Sidebar Logout
      const logoutBtn = target.closest<HTMLElement>('.sidebar-logout');
      if (logoutBtn) {
        e.preventDefault();
        fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
        showToast('Signed out of Dealstry Admin. Returning to storefront...', 'info');
        setTimeout(() => {
          window.location.href = window.location.hostname.startsWith('admin.') ? '/login' : '/';
        }, 400);
        return;
      }

      // =========================================================================
      // USERS SECTION ACTIONS & MODALS
      // =========================================================================

      // User Status Toggle Switch (Active vs Inactive)
      const userStatusToggle = target.closest<HTMLElement>('.user-status-toggle');
      if (userStatusToggle) {
        e.preventDefault();
        e.stopPropagation();
        const id = userStatusToggle.dataset.userId;
        if (id) {
          const allUsers = getCombinedUsers();
          const user = allUsers.find((u) =>u.id === id);
          if (user) {
            const newStatus = user.status === 'active' ? 'inactive' : 'active';
            user.status = newStatus;
            saveCombinedUsers(allUsers);
            renderUsersTable();
            showToast(`User "${user.name}"is now ${newStatus === 'active' ? 'Active' : 'Inactive'}.`, newStatus === 'active' ? 'success' : 'info');
          }
        }
        return;
      }

      // User Alphabet Filter Pill
      const userAlphaPill = target.closest<HTMLElement>('.btn-users-alphabet-pill');
      if (userAlphaPill) {
        e.preventDefault();
        const char = userAlphaPill.dataset.char || 'ALL';
        currentUserAlphabet = char;
        currentUserPage = 1;
        renderUsersTable();
        return;
      }

      // User Pagination Prev / Next / Numbered Page
      const userPagePrev = target.closest<HTMLElement>('.btn-users-page-prev');
      if (userPagePrev) {
        e.preventDefault();
        if (currentUserPage >1) {
          currentUserPage--;
          renderUsersTable();
        }
        return;
      }
      const userPageNext = target.closest<HTMLElement>('.btn-users-page-next');
      if (userPageNext) {
        e.preventDefault();
        currentUserPage++;
        renderUsersTable();
        return;
      }
      const userPageNum = target.closest<HTMLElement>('.btn-users-page-num');
      if (userPageNum) {
        e.preventDefault();
        const pageVal = parseInt(userPageNum.dataset.page || '1', 10);
        currentUserPage = pageVal;
        renderUsersTable();
        return;
      }

      // Reset Filters
      if (target.id === 'btn-users-reset-filters' || target.id === 'btn-empty-reset-users') {
        e.preventDefault();
        currentUserSearch = '';
        currentUserRoleFilter = 'all';
        currentUserStatusFilter = 'all';
        currentUserAlphabet = 'ALL';
        currentUserPage = 1;
        const searchInput = container.querySelector<HTMLInputElement>('#input-users-search');
        if (searchInput) searchInput.value = '';
        const roleSelect = container.querySelector<HTMLSelectElement>('#users-table-role-filter');
        if (roleSelect) roleSelect.value = 'all';
        const statusSelect = container.querySelector<HTMLSelectElement>('#users-table-status-filter');
        if (statusSelect) statusSelect.value = 'all';
        renderUsersTable();
        showToast('User filters reset.', 'info');
        return;
      }

      // Add / Invite User Modal Open
      if (target.id === 'btn-users-add-main' || target.closest('#btn-users-add-main')) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-invite-user');
        if (modal) modal.style.display = 'flex';
        return;
      }
      if (target.id === 'btn-user-add-close-x' || target.id === 'btn-user-add-cancel') {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-invite-user');
        if (modal) modal.style.display = 'none';
        return;
      }

      // Add User Submit
      if (target.id === 'btn-user-add-submit') {
        e.preventDefault();
        const nameInput = container.querySelector<HTMLInputElement>('#user-add-name');
        const usernameInput = container.querySelector<HTMLInputElement>('#user-add-username');
        const emailInput = container.querySelector<HTMLInputElement>('#user-add-email');
        const roleSelect = container.querySelector<HTMLSelectElement>('#user-add-role');
        const statusSelect = container.querySelector<HTMLSelectElement>('#user-add-status');
        const karmaInput = container.querySelector<HTMLInputElement>('#user-add-karma');
        const subsInput = container.querySelector<HTMLInputElement>('#user-add-submissions');

        const name = nameInput?.value.trim();
        let username = usernameInput?.value.trim() || '';
        const email = emailInput?.value.trim();
        if (!name || !email) {
          showToast('Please provide both Full Name and Email Address.', 'error');
          return;
        }
        if (username && !username.startsWith('@')) username = '@' + username;
        if (!username) username = '@' + name.toLowerCase().replace(/[^a-z0-9]/g, '_');

        const role = (roleSelect?.value as 'user' | 'editor' | 'admin') || 'user';
        const status = (statusSelect?.value as 'active' | 'inactive') || 'active';
        const karma = parseInt(karmaInput?.value || '50', 10) || 50;
        const submissions = parseInt(subsInput?.value || '0', 10) || 0;

        const gradients = [
          'linear-gradient(135deg,var(--primary),#fb923c)',
          'linear-gradient(135deg,#8b5cf6,#a855f7)',
          'linear-gradient(135deg,#0ea5e9,#38bdf8)',
          'linear-gradient(135deg,#10b981,#34d399)',
          'linear-gradient(135deg,#ec4899,#f43f5e)',
          'linear-gradient(135deg,#f59e0b,#fbbf24)'
        ];
        const avatarBg = gradients[Math.floor(Math.random() * gradients.length)];

        const newUser: AdminUser = {
          id: `user-${Date.now()}`,
          name,
          username,
          email,
          role,
          status,
          submissions,
          karma,
          joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
          avatarBg,
          badges: role === 'admin' ? ['Admin', 'Staff'] : role === 'editor' ? ['Editor', 'Staff'] : ['Community Member']
        };

        const allUsers = getCombinedUsers();
        allUsers.unshift(newUser);
        saveCombinedUsers(allUsers);

        if (nameInput) nameInput.value = '';
        if (usernameInput) usernameInput.value = '';
        if (emailInput) emailInput.value = '';
        if (karmaInput) karmaInput.value = '50';
        if (subsInput) subsInput.value = '0';

        const modal = container.querySelector<HTMLElement>('#modal-invite-user');
        if (modal) modal.style.display = 'none';

        renderUsersTable();
        showToast(`User "${newUser.name}"added successfully!`, 'success');
        return;
      }

      // View User Modal Open
      const userViewBtn = target.closest<HTMLElement>('.btn-user-view');
      if (userViewBtn) {
        e.preventDefault();
        const id = userViewBtn.dataset.userId;
        if (id) {
          const allUsers = getCombinedUsers();
          const user = allUsers.find((u) =>u.id === id);
          if (user) {
            const modal = container.querySelector<HTMLElement>('#modal-view-user');
            const nameEl = container.querySelector<HTMLElement>('#user-view-name');
            const usernameEl = container.querySelector<HTMLElement>('#user-view-username');
            const emailEl = container.querySelector<HTMLElement>('#user-view-email');
            const avatarEl = container.querySelector<HTMLElement>('#user-view-avatar');
            const roleEl = container.querySelector<HTMLElement>('#user-view-role');
            const statusEl = container.querySelector<HTMLElement>('#user-view-status');
            const subsEl = container.querySelector<HTMLElement>('#user-view-submissions');
            const karmaEl = container.querySelector<HTMLElement>('#user-view-karma');
            const joinedEl = container.querySelector<HTMLElement>('#user-view-joined');
            const editBtn = container.querySelector<HTMLElement>('#btn-user-view-edit');

            if (nameEl) nameEl.textContent = user.name;
            if (usernameEl) usernameEl.textContent = user.username;
            if (emailEl) emailEl.textContent = user.email;
            if (subsEl) subsEl.textContent = `${user.submissions}`;
            if (karmaEl) karmaEl.textContent = `${user.karma.toLocaleString()}`;
            if (joinedEl) joinedEl.textContent = user.joined;
            if (avatarEl) {
              const initials = user.name.split(' ').map((n) =>n.charAt(0)).join('').toUpperCase().slice(0, 2) || 'U';
              avatarEl.textContent = initials;
              avatarEl.style.background = user.avatarBg || 'linear-gradient(135deg,var(--primary),#fb923c)';
            }
            if (roleEl) {
              roleEl.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
              roleEl.className = user.role === 'admin' ? 'feat-badge feat-yes' : user.role === 'editor' ? 'badge badge-purple' : 'feat-badge feat-no';
            }
            if (statusEl) {
              const isActive = user.status === 'active';
              statusEl.className = isActive ? 'status status-published' : 'status status-draft';
              statusEl.innerHTML = `<span class="status-dot"></span>${isActive ? 'Active' : 'Inactive'}`;
            }
            if (editBtn) editBtn.setAttribute('data-user-id', user.id);

            if (modal) modal.style.display = 'flex';
          }
        }
        return;
      }
      if (target.id === 'btn-user-view-close-x' || target.id === 'btn-user-view-close') {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-view-user');
        if (modal) modal.style.display = 'none';
        return;
      }
      if (target.id === 'btn-user-view-edit') {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-view-user');
        if (modal) modal.style.display = 'none';
        const userId = target.getAttribute('data-user-id');
        if (userId) {
          currentEditingUserId = userId;
          if (typeof window !== 'undefined') {
            try {
              const url = new URL(window.location.href);
              url.searchParams.set('page', 'user-detail');
              url.searchParams.set('userId', userId);
              window.history.pushState({ page: 'user-detail', userId }, '', url.toString());
            } catch (_) {}
          }
          navigateTo('user-detail');
          initUserDetailPage(userId);
        }
        return;
      }

      // Edit User Action: Redirect to dedicated User Detail & Edit Page
      const userEditBtn = target.closest<HTMLElement>('.btn-user-edit');
      if (userEditBtn) {
        e.preventDefault();
        const id = userEditBtn.dataset.userId;
        if (id) {
          currentEditingUserId = id;
          if (typeof window !== 'undefined') {
            try {
              const url = new URL(window.location.href);
              url.searchParams.set('page', 'user-detail');
              url.searchParams.set('userId', id);
              window.history.pushState({ page: 'user-detail', userId: id }, '', url.toString());
            } catch (_) {}
          }
          navigateTo('user-detail');
          initUserDetailPage(id);
        }
        return;
      }
      if (target.id === 'btn-user-edit-close-x' || target.id === 'btn-user-edit-cancel') {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-edit-user');
        if (modal) modal.style.display = 'none';
        return;
      }

      // Save Edit User
      
      // =========================================================================
      // USER DETAIL PAGE ACTIONS
      // =========================================================================

      // Save User Detail Changes
      if (target.id === 'btn-user-detail-save' || target.closest('#btn-user-detail-save')) {
        e.preventDefault();
        const inpId = container.querySelector<HTMLInputElement>('#ud-input-id');
        const inpName = container.querySelector<HTMLInputElement>('#ud-input-name');
        const inpUsername = container.querySelector<HTMLInputElement>('#ud-input-username');
        const inpEmail = container.querySelector<HTMLInputElement>('#ud-input-email');
        const inpPhone = container.querySelector<HTMLInputElement>('#ud-input-phone');
        const inpBio = container.querySelector<HTMLTextAreaElement>('#ud-input-bio');
        const selRole = container.querySelector<HTMLSelectElement>('#ud-select-role');
        const selStatus = container.querySelector<HTMLSelectElement>('#ud-select-status');
        const inpKarma = container.querySelector<HTMLInputElement>('#ud-input-karma');
        const inpSubs = container.querySelector<HTMLInputElement>('#ud-input-submissions');
        const inpJoined = container.querySelector<HTMLInputElement>('#ud-input-joined');

        const id = inpId?.value || currentEditingUserId;
        const name = inpName?.value.trim();
        let username = inpUsername?.value.trim() || '';
        const email = inpEmail?.value.trim();

        if (!id || !name || !email) {
          showToast('Please provide both Full Name and Email Address.', 'error');
          return;
        }

        if (username && !username.startsWith('@')) username = '@' + username;

        const allUsers = getCombinedUsers();
        const user = allUsers.find((u) =>u.id === id);
        if (user) {
          user.name = name;
          user.username = username || user.username;
          user.email = email;
          if (inpPhone) user.phone = inpPhone.value.trim();
          if (inpBio) user.bio = inpBio.value.trim();
          if (selRole) user.role = (selRole.value as 'user' | 'editor' | 'admin') || user.role;
          if (selStatus) {
            user.status = (selStatus.value as 'active' | 'inactive') || user.status;
            user.isBanned = user.status === 'inactive';
          }
          if (inpKarma) user.karma = parseInt(inpKarma.value || '0', 10);
          if (inpSubs) user.submissions = parseInt(inpSubs.value || '0', 10);
          if (inpJoined && inpJoined.value.trim()) user.joined = inpJoined.value.trim();

          const checkedBadges = Array.from(container.querySelectorAll<HTMLInputElement>('.ud-badge-cb:checked')).map((cb) =>cb.value);
          user.badges = checkedBadges;

          saveCombinedUsers(allUsers);
          initUserDetailPage(user.id);
          showToast(`User "${user.name}"updated successfully!`, 'success');
        }
        return;
      }

      // Ban / Unban User from Detail Page
      if (target.id === 'btn-user-detail-ban' || target.closest('#btn-user-detail-ban')) {
        e.preventDefault();
        const allUsers = getCombinedUsers();
        const user = allUsers.find((u) =>u.id === currentEditingUserId);
        if (user) {
          const isCurrentlyActive = user.status === 'active';
          user.status = isCurrentlyActive ? 'inactive' : 'active';
          user.isBanned = isCurrentlyActive;
          saveCombinedUsers(allUsers);
          initUserDetailPage(user.id);
          showToast(
            isCurrentlyActive
              ? `User "${user.name}"has been banned/suspended.`
              : `User "${user.name}"has been unbanned and restored to Active.`,
            isCurrentlyActive ? 'info' : 'success'
          );
        }
        return;
      }

      // Delete User from Detail Page
      if (target.id === 'btn-user-detail-delete' || target.closest('#btn-user-detail-delete')) {
        e.preventDefault();
        let allUsers = getCombinedUsers();
        const user = allUsers.find((u) =>u.id === currentEditingUserId);
        if (user) {
          const uName = user.name;
          if (confirm(`Are you sure you want to permanently delete user "${uName}"?`)) {
            allUsers = allUsers.filter((u) =>u.id !== user.id);
            saveCombinedUsers(allUsers);
            showToast(`User "${uName}"permanently deleted.`, 'success');
            navigateTo('users');
          }
        }
        return;
      }

      // Password Reset Link
      if (target.id === 'btn-user-reset-pwd') {
        e.preventDefault();
        showToast('Password reset instructions sent to user registered email inbox.', 'info');
        return;
      }

      if (target.id === 'btn-user-edit-save') {
        e.preventDefault();
        const idInput = container.querySelector<HTMLInputElement>('#user-edit-id');
        const nameInput = container.querySelector<HTMLInputElement>('#user-edit-name');
        const usernameInput = container.querySelector<HTMLInputElement>('#user-edit-username');
        const emailInput = container.querySelector<HTMLInputElement>('#user-edit-email');
        const roleSelect = container.querySelector<HTMLSelectElement>('#user-edit-role');
        const statusSelect = container.querySelector<HTMLSelectElement>('#user-edit-status');
        const karmaInput = container.querySelector<HTMLInputElement>('#user-edit-karma');
        const subsInput = container.querySelector<HTMLInputElement>('#user-edit-submissions');
        const joinedInput = container.querySelector<HTMLInputElement>('#user-edit-joined');

        const id = idInput?.value;
        const name = nameInput?.value.trim();
        let username = usernameInput?.value.trim() || '';
        const email = emailInput?.value.trim();

        if (!id || !name || !email) {
          showToast('Please provide Name and Email.', 'error');
          return;
        }
        if (username && !username.startsWith('@')) username = '@' + username;

        const allUsers = getCombinedUsers();
        const user = allUsers.find((u) =>u.id === id);
        if (user) {
          user.name = name;
          user.username = username || user.username;
          user.email = email;
          user.role = (roleSelect?.value as 'user' | 'editor' | 'admin') || user.role;
          user.status = (statusSelect?.value as 'active' | 'inactive') || user.status;
          user.karma = parseInt(karmaInput?.value || `${user.karma}`, 10);
          user.submissions = parseInt(subsInput?.value || `${user.submissions}`, 10);
          if (joinedInput?.value.trim()) user.joined = joinedInput.value.trim();

          saveCombinedUsers(allUsers);
          renderUsersTable();
          const modal = container.querySelector<HTMLElement>('#modal-edit-user');
          if (modal) modal.style.display = 'none';
          showToast(`User "${user.name}"updated successfully!`, 'success');
        }
        return;
      }

      
      // Ban User Modal Open
      const userBanBtn = target.closest<HTMLElement>(".btn-user-ban");
      if (userBanBtn) {
        e.preventDefault();
        const id = userBanBtn.dataset.userId;
        const name = userBanBtn.dataset.userName || "this user";
        const isBanned = userBanBtn.dataset.isBanned === "true";

        if (id) {
          pendingBanUserId = id;
          pendingBanUserName = name;
          pendingBanIsBanned = isBanned;

          const modal = container.querySelector<HTMLElement>("#modal-user-ban");
          const titleEl = container.querySelector<HTMLElement>("#user-ban-modal-title");
          const subtitleEl = container.querySelector<HTMLElement>("#user-ban-modal-subtitle");
          const descEl = container.querySelector<HTMLElement>("#user-ban-desc");
          const reasonBox = container.querySelector<HTMLElement>("#user-ban-reason-box");
          const revokeBox = container.querySelector<HTMLElement>("#user-ban-revoke-box");
          const confirmBtn = container.querySelector<HTMLButtonElement>("#btn-user-ban-confirm");
          const iconContainer = container.querySelector<HTMLElement>("#user-ban-icon-container");

          if (isBanned) {
            if (titleEl) titleEl.textContent = "Unban User Account";
            if (subtitleEl) subtitleEl.textContent = `Are you sure you want to lift the ban for "${name}"?`;
            if (descEl) descEl.innerHTML = "Unbanning this user will restore community privileges and set their account status back to <strong>Active</strong>.";
            if (reasonBox) reasonBox.style.display = "none";
            if (revokeBox) revokeBox.style.display = "none";
            if (iconContainer) {
              iconContainer.textContent = "✅";
              iconContainer.style.background = "#ecfdf5";
              iconContainer.style.color = "#10b981";
            }
            if (confirmBtn) {
              confirmBtn.textContent = "Confirm Unban";
              confirmBtn.style.background = "#10b981";
            }
          } else {
            if (titleEl) titleEl.textContent = "Ban User Account";
            if (subtitleEl) subtitleEl.textContent = `Are you sure you want to ban "${name}"?`;
            if (descEl) descEl.innerHTML = "Banning this user will immediately revoke login access, deactivate permissions, and mark their account status as <strong>Inactive / Suspended</strong>.";
            if (reasonBox) reasonBox.style.display = "block";
            if (revokeBox) revokeBox.style.display = "flex";
            if (iconContainer) {
              iconContainer.textContent = "";
              iconContainer.style.background = "#fff7ed";
              iconContainer.style.color = "#ea580c";
            }
            if (confirmBtn) {
              confirmBtn.textContent = "Confirm Ban";
              confirmBtn.style.background = "#ea580c";
            }
          }

          if (modal) modal.style.display = "flex";
        }
        return;
      }

      if (target.id === "btn-user-ban-cancel") {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>("#modal-user-ban");
        if (modal) modal.style.display = "none";
        pendingBanUserId = null;
        return;
      }

      if (target.id === "btn-user-ban-confirm") {
        e.preventDefault();
        if (pendingBanUserId) {
          const allUsers = getCombinedUsers();
          const user = allUsers.find((u) =>u.id === pendingBanUserId);
          if (user) {
            const wasBanned = pendingBanIsBanned;
            user.status = wasBanned ? "active" : "inactive";
            user.isBanned = !wasBanned;
            const reasonSelect = container.querySelector<HTMLSelectElement>("#user-ban-reason");
            if (!wasBanned && reasonSelect) {
              user.banReason = reasonSelect.value;
            }
            saveCombinedUsers(allUsers);
            renderUsersTable();
            showToast(
              wasBanned
                ? `User "${user.name}"has been unbanned and restored to Active.`
                : `User "${user.name}"has been banned and suspended.`,
              wasBanned ? "success" : "info"
            );
          }
          const modal = container.querySelector<HTMLElement>("#modal-user-ban");
          if (modal) modal.style.display = "none";
          pendingBanUserId = null;
        }
        return;
      }

      // Delete User Modal Open
      const userDeleteBtn = target.closest<HTMLElement>('.btn-user-delete');
      if (userDeleteBtn) {
        e.preventDefault();
        const id = userDeleteBtn.dataset.userId;
        const name = userDeleteBtn.dataset.userName;
        if (id) {
          pendingDeleteUserId = id;
          pendingDeleteUserName = name || 'this user';
          const modal = container.querySelector<HTMLElement>('#modal-user-delete');
          const nameEl = container.querySelector<HTMLElement>('#user-delete-name');
          if (nameEl) nameEl.textContent = `Are you sure you want to remove "${pendingDeleteUserName}"?`;
          if (modal) modal.style.display = 'flex';
        }
        return;
      }
      if (target.id === 'btn-user-delete-cancel') {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-user-delete');
        if (modal) modal.style.display = 'none';
        pendingDeleteUserId = null;
        return;
      }
      if (target.id === 'btn-user-delete-inactive') {
        e.preventDefault();
        if (pendingDeleteUserId) {
          const allUsers = getCombinedUsers();
          const user = allUsers.find((u) =>u.id === pendingDeleteUserId);
          if (user) {
            user.status = 'inactive';
            saveCombinedUsers(allUsers);
            renderUsersTable();
            showToast(`User "${user.name}"marked as Inactive.`, 'info');
          }
          const modal = container.querySelector<HTMLElement>('#modal-user-delete');
          if (modal) modal.style.display = 'none';
          pendingDeleteUserId = null;
        }
        return;
      }
      if (target.id === 'btn-user-delete-confirm') {
        e.preventDefault();
        if (pendingDeleteUserId) {
          let allUsers = getCombinedUsers();
          const user = allUsers.find((u) =>u.id === pendingDeleteUserId);
          const uName = user ? user.name : 'User';
          allUsers = allUsers.filter((u) =>u.id !== pendingDeleteUserId);
          saveCombinedUsers(allUsers);
          renderUsersTable();
          showToast(`User "${uName}"permanently deleted.`, 'success');
          const modal = container.querySelector<HTMLElement>('#modal-user-delete');
          if (modal) modal.style.display = 'none';
          pendingDeleteUserId = null;
        }
        return;
      }

      // Export Users to CSV
      if (target.id === 'btn-users-export' || target.closest('#btn-users-export')) {
        e.preventDefault();
        const allUsers = getCombinedUsers();
        const csvHeader = 'Name,Username,Email,Role,Status,Karma,Submissions,Joined\n';
        const csvRows = allUsers.map((u) => {
          return `"${(u.name || '').replace(/"/g, '""')}","${(u.username || '').replace(/"/g, '""')}","${(u.email || '').replace(/"/g, '""')}","${u.role}","${u.status}",${u.karma},${u.submissions},"${u.joined}"`;
        }).join('\n');
        const blob = new Blob([csvHeader + csvRows], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.setAttribute('download', `dealstry_users_export_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(`Exported ${allUsers.length} users to CSV.`, 'success');
        return;
      }

      // Download Users CSV Template
      if (target.id === 'btn-users-download-template' || target.closest('#btn-users-download-template') || target.id === 'btn-modal-users-download-csv-sample') {
        e.preventDefault();
        const sampleCsv = 'name,username,email,role,status,karma,submissions\n' +
          'Ramesh Kumar,@ramesh_k,ramesh.kumar@example.com,user,active,50,0\n' +
          'Deepa Patel,@deepa_p,deepa.patel@example.com,editor,active,120,5\n' +
          'Kiran Roy,@kiran_r,kiran.roy@example.com,user,inactive,20,1\n';
        const blob = new Blob([sampleCsv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.setAttribute('download', 'dealstry_users_template.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('CSV Template downloaded.', 'info');
        return;
      }

      // Bulk Import Users Modal Open & Actions
      if (target.id === 'btn-users-import' || target.closest('#btn-users-import')) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-import-users');
        if (modal) modal.style.display = 'flex';
        return;
      }
      if (target.id === 'btn-modal-import-users-close-x' || target.id === 'btn-modal-import-users-cancel') {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-import-users');
        if (modal) modal.style.display = 'none';
        pendingImportUsersData = [];
        const fileInput = container.querySelector<HTMLInputElement>('#input-users-import-file');
        if (fileInput) fileInput.value = '';
        const fileInfo = container.querySelector<HTMLElement>('#users-import-file-info');
        if (fileInfo) fileInfo.style.display = 'none';
        const confirmBtn = container.querySelector<HTMLButtonElement>('#btn-modal-import-users-confirm');
        if (confirmBtn) confirmBtn.disabled = true;
        return;
      }
      if (target.id === 'users-import-dropzone' || target.closest('#users-import-dropzone')) {
        if (target.id !== 'input-users-import-file') {
          const fileInput = container.querySelector<HTMLInputElement>('#input-users-import-file');
          if (fileInput) fileInput.click();
          return;
        }
      }
      if (target.id === 'btn-modal-import-users-confirm') {
        e.preventDefault();
        if (pendingImportUsersData.length >0) {
          const allUsers = getCombinedUsers();
          pendingImportUsersData.forEach((importedUser) => {
            const existingIdx = allUsers.findIndex((u) =>u.email.toLowerCase() === importedUser.email.toLowerCase());
            if (existingIdx !== -1) {
              allUsers[existingIdx] = { ...allUsers[existingIdx], ...importedUser };
            } else {
              allUsers.unshift(importedUser);
            }
          });
          saveCombinedUsers(allUsers);
          renderUsersTable();
          showToast(`Successfully imported ${pendingImportUsersData.length} users!`, 'success');
          const modal = container.querySelector<HTMLElement>('#modal-import-users');
          if (modal) modal.style.display = 'none';
          pendingImportUsersData = [];
        }
        return;
      }


      // Handle Phase 2 · E-Commerce ON/OFF toggle
      if (target.closest('#btn-phase2-toggle')) {
        e.preventDefault();
        const wrap = container.querySelector<HTMLElement>('#phase2-ecommerce-items');
        const btn = container.querySelector<HTMLButtonElement>('#btn-phase2-toggle');
        const knob = container.querySelector<HTMLElement>('#phase2-toggle-knob');
        if (wrap && btn) {
          const isCurrentlyOn = wrap.style.display !== 'none';
          const nextOn = !isCurrentlyOn;
          wrap.style.display = nextOn ? 'block' : 'none';
          btn.setAttribute('aria-checked', nextOn ? 'true' : 'false');
          btn.style.background = nextOn ? '#17F989' : '#4b5563';
          if (knob) knob.style.left = nextOn ? '16px' : '2px';
          try {
            localStorage.setItem('dealstry_phase2_enabled', nextOn ? 'true' : 'false');
          } catch (_) {}
          showToast(`Phase 2 · E-Commerce ${nextOn ? 'enabled (ON)' : 'hidden (OFF)'}`, 'info');
        }
        return;
      }

      // Handle collapsible sidebar section headers (+/-)
      const sidebarSecToggle = target.closest<HTMLElement>('.sidebar-section-label.is-collapsible');
      if (sidebarSecToggle && !target.closest('#btn-phase2-toggle')) {
        e.preventDefault();
        const grp = sidebarSecToggle.nextElementSibling as HTMLElement | null;
        if (grp && grp.classList.contains('sidebar-section-group')) {
          const isOpen = grp.classList.toggle('is-open');
          sidebarSecToggle.classList.toggle('is-open', isOpen);
          const icon = sidebarSecToggle.querySelector<HTMLElement>('.sidebar-section-toggle-icon');
          if (icon) icon.textContent = isOpen ? '−' : '+';
        }
        return;
      }

      // Handle Topbar Notifications dropdown toggle & close
      const notifMenu = container.querySelector<HTMLElement>('#topbar-notif-menu');
      if (target.closest('#btn-topbar-notif')) {
        e.preventDefault();
        if (notifMenu) {
          notifMenu.style.display = notifMenu.style.display === 'block' ? 'none' : 'block';
        }
        return;
      }
      if (notifMenu && notifMenu.style.display === 'block' && !target.closest('#topbar-notif-wrap')) {
        notifMenu.style.display = 'none';
      }
      if (notifMenu && target.closest('.topbar-notif-link')) {
        notifMenu.style.display = 'none';
      }

      // Handle Topbar Global Search jump-to result
      const searchResultBtn = target.closest<HTMLElement>('.topbar-search-jump');
      if (searchResultBtn) {
        e.preventDefault();
        const searchBox = container.querySelector<HTMLInputElement>('#topbar-global-search');
        const searchResults = container.querySelector<HTMLElement>('#topbar-search-results');
        if (searchResults) searchResults.style.display = 'none';
        if (searchBox) searchBox.value = '';
        if (searchResultBtn.dataset.jumpPage) {
          navigateTo(searchResultBtn.dataset.jumpPage);
        } else if (searchResultBtn.dataset.jumpVireo) {
          const targetLink = container.querySelector<HTMLElement>(`.vireo-leaf-link[data-vireo-path="${searchResultBtn.dataset.jumpVireo}"]`);
          targetLink?.click();
        }
        return;
      }
      const searchResultsWrap = container.querySelector<HTMLElement>('#topbar-search-results');
      if (searchResultsWrap && searchResultsWrap.style.display === 'block' && !target.closest('.topbar-search')) {
        searchResultsWrap.style.display = 'none';
      }

      // Handle Topbar Admin Profile dropdown toggle & close
      const profileMenu = container.querySelector<HTMLElement>('#topbar-profile-menu');
      if (target.closest('#btn-topbar-profile')) {
        e.preventDefault();
        if (profileMenu) {
          profileMenu.style.display = profileMenu.style.display === 'block' ? 'none' : 'block';
        }
        return;
      }
      if (profileMenu && profileMenu.style.display === 'block' && !target.closest('#topbar-admin-profile')) {
        profileMenu.style.display = 'none';
      }
      if (profileMenu && target.closest('.topbar-profile-item')) {
        profileMenu.style.display = 'none';
      }

      // Handle Official-Source Icon Library (.ds-icon-link, .ds-icon-tab, .ds-icon-card)
      const iconLibTrigger = target.closest<HTMLElement>('.ds-icon-link, .ds-icon-tab');
      if (iconLibTrigger && iconLibTrigger.dataset.iconLib) {
        e.preventDefault();
        openIconLibrary(iconLibTrigger.dataset.iconLib as 'bootstrap' | 'fontawesome' | 'lucide' | 'phosphor');
        return;
      }
      const iconCopyCard = target.closest<HTMLElement>('.ds-icon-card');
      if (iconCopyCard && iconCopyCard.dataset.iconSnippet) {
        e.preventDefault();
        navigator.clipboard?.writeText(iconCopyCard.dataset.iconSnippet).catch(() => {});
        showToast(`Copied ${iconCopyCard.dataset.iconSnippet}`, 'success');
        return;
      }

      // Handle Vireo Pages & UI & Forms accordion toggles and leaf previews
      const vireoToggle = target.closest<HTMLElement>('.vireo-group-toggle');
      if (vireoToggle && vireoToggle.dataset.vireoToggle) {
        e.preventDefault();
        const grpId = vireoToggle.dataset.vireoToggle;
        const grpEl = container.querySelector<HTMLElement>(`#${grpId}-group`);
        const chevEl = container.querySelector<HTMLElement>(`#${grpId}-chevron`);
        if (grpEl) {
          const isOpen = grpEl.style.display === 'flex';
          grpEl.style.display = isOpen ? 'none' : 'flex';
          if (chevEl) chevEl.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(90deg)';
        }
        return;
      }

      const siteLeaf = target.closest<HTMLElement>('.site-page-link');
      if (siteLeaf && siteLeaf.dataset.sitePath) {
        e.preventDefault();
        const sPath = siteLeaf.dataset.sitePath;
        const sTitle = siteLeaf.dataset.siteTitle || 'Website Page';
        const sParent = siteLeaf.dataset.siteParent || 'Pages / Website Pages';

        container.querySelectorAll('.page-section').forEach((s) =>s.classList.remove('active'));
        const viewerSec = container.querySelector<HTMLElement>('#page-vireo-viewer');
        if (viewerSec) viewerSec.classList.add('active');

        container.querySelectorAll('.nav-item').forEach((n) =>n.classList.remove('active'));
        if (siteLeaf.classList.contains('nav-item')) siteLeaf.classList.add('active');

        const titleEl = container.querySelector<HTMLElement>('#page-title');
        const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
        if (titleEl) titleEl.textContent = sTitle;
        if (crumbEl) crumbEl.textContent = `${sParent} / ${sTitle}`;

        const vTitleEl = container.querySelector<HTMLElement>('#vireo-viewer-title');
        const vParentEl = container.querySelector<HTMLElement>('#vireo-viewer-parent');
        const vPathEl = container.querySelector<HTMLElement>('#vireo-viewer-path');
        const vExtEl = container.querySelector<HTMLAnchorElement>('#btn-vireo-external');
        const vIframe = container.querySelector<HTMLIFrameElement>('#vireo-preview-iframe');

        if (vTitleEl) vTitleEl.textContent = sTitle;
        if (vParentEl) vParentEl.textContent = sParent.toUpperCase();
        if (vPathEl) vPathEl.textContent = sPath;
        if (vExtEl) vExtEl.href = sPath;
        if (vIframe) vIframe.src = sPath;
        return;
      }

      const vireoLeaf = target.closest<HTMLElement>('.vireo-leaf-link');
      if (vireoLeaf && vireoLeaf.dataset.vireoPath) {
        e.preventDefault();
        const vPath = vireoLeaf.dataset.vireoPath;
        const vTitle = vireoLeaf.dataset.vireoTitle || 'Preview';
        const vParent = vireoLeaf.dataset.vireoParent || 'Pages & UI';

        container.querySelectorAll('.page-section').forEach((s) =>s.classList.remove('active'));
        const viewerSec = container.querySelector<HTMLElement>('#page-vireo-viewer');
        if (viewerSec) viewerSec.classList.add('active');

        container.querySelectorAll('.nav-item').forEach((n) =>n.classList.remove('active'));
        vireoLeaf.classList.add('active');

        const titleEl = container.querySelector<HTMLElement>('#page-title');
        const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
        if (titleEl) titleEl.textContent = vTitle;
        if (crumbEl) crumbEl.textContent = `${vParent} / ${vTitle}`;

        const vTitleEl = container.querySelector<HTMLElement>('#vireo-viewer-title');
        const vParentEl = container.querySelector<HTMLElement>('#vireo-viewer-parent');
        const vPathEl = container.querySelector<HTMLElement>('#vireo-viewer-path');
        const vExtEl = container.querySelector<HTMLAnchorElement>('#btn-vireo-external');
        const vIframe = container.querySelector<HTMLIFrameElement>('#vireo-preview-iframe');

        if (vTitleEl) vTitleEl.textContent = vTitle;
        if (vParentEl) vParentEl.textContent = vParent.toUpperCase();
        if (vPathEl) vPathEl.textContent = vPath;
        if (vExtEl) vExtEl.href = `https://vireo.jawad.work${vPath}`;
        if (vIframe) vIframe.src = `/api/vireo-preview?path=${encodeURIComponent(vPath)}`;
        return;
      }

      if (target.closest('#btn-vireo-reload')) {
        e.preventDefault();
        const vIframe = container.querySelector<HTMLIFrameElement>('#vireo-preview-iframe');
        if (vIframe) vIframe.src = vIframe.src;
        return;
      }

      // Handle Design System sidebar sub-items & page controls
      const dsSubItem = target.closest<HTMLElement>('.ds-sub-item');
      if (dsSubItem && dsSubItem.dataset.dsTarget) {
        e.preventDefault();
        const dsSection = container.querySelector<HTMLElement>('#page-design-system');
        if (dsSection && !dsSection.classList.contains('active')) {
          container.querySelectorAll('.page-section').forEach((s) =>s.classList.remove('active'));
          dsSection.classList.add('active');
          const titleEl = container.querySelector<HTMLElement>('#page-title');
          const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
          if (titleEl) titleEl.textContent = 'Design System';
          if (crumbEl) crumbEl.textContent = 'Design System';
        }
        container.querySelectorAll('.nav-item').forEach((n) =>n.classList.remove('active'));
        dsSubItem.classList.add('active');
        const dsIframe = container.querySelector<HTMLIFrameElement>('#ds-preview-iframe');
        dsIframe?.contentWindow?.postMessage({ type: 'ds-scroll', id: dsSubItem.dataset.dsTarget }, '*');
        return;
      }

      const dsCatPill = target.closest<HTMLElement>('.ds-cat-pill');
      if (dsCatPill && dsCatPill.dataset.dsCat) {
        e.preventDefault();
        container.querySelectorAll<HTMLElement>('.ds-cat-pill').forEach((pill) => {
          pill.classList.remove('active');
          pill.style.background = '#f8fafc';
          pill.style.color = 'var(--n700)';
          pill.style.borderColor = 'var(--n200)';
        });
        dsCatPill.classList.add('active');
        dsCatPill.style.background = '#0f172a';
        dsCatPill.style.color = '#fff';
        dsCatPill.style.borderColor = '#0f172a';
        const dsIframe = container.querySelector<HTMLIFrameElement>('#ds-preview-iframe');
        dsIframe?.contentWindow?.postMessage({ type: 'ds-category', category: dsCatPill.dataset.dsCat }, '*');
        return;
      }

      if (target.closest('#btn-ds-copy-css')) {
        e.preventDefault();
        const dsIframe = container.querySelector<HTMLIFrameElement>('#ds-preview-iframe');
        dsIframe?.contentWindow?.postMessage({ type: 'ds-copy-css' }, '*');
        showToast('Design System CSS copied to clipboard!', 'success');
        return;
      }

      if (target.closest('#btn-ds-reload')) {
        e.preventDefault();
        const dsIframe = container.querySelector<HTMLIFrameElement>('#ds-preview-iframe');
        if (dsIframe) dsIframe.src = '/design-system.html?embed=1';
        return;
      }

      // Handle sidebar nav links (skip if inline onclick="showPage(...)"already triggered navigateTo)
      const navItem = target.closest<HTMLElement>('.nav-item');
      if (navItem && navItem.dataset.page) {
        e.preventDefault();
        if (!navItem.hasAttribute('onclick')) {
          navigateTo(navItem.dataset.page);
        }
        return;
      }

      // Toggle or close store preview drawer
      const togglePreviewBtn = target.closest<HTMLElement>('#btn-toggle-store-preview');
      if (togglePreviewBtn) {
        e.preventDefault();
        (window as any).toggleStorePreviewDrawer?.();
        return;
      }
      if (target.id === 'cs-aside-preview-backdrop' || target.closest('#cs-aside-preview-drawer button[title="Close Preview"]')) {
        e.preventDefault();
        (window as any).toggleStorePreviewDrawer?.(false);
        return;
      }

      // Handle color swatches in Add Store
      const swatch = target.closest<HTMLElement>('.color-swatch');
      if (swatch) {
        const color = swatch.dataset.color || '#FF5F2E';
        selectedStoreColor = color;
        container.querySelectorAll('.color-swatch').forEach((s) => ((s as HTMLElement).style.borderColor = 'transparent'));
        swatch.style.borderColor = '#000';
        const previewAvatar = container.querySelector<HTMLElement>('#cs-preview-avatar');
        if (previewAvatar) previewAvatar.style.backgroundColor = color;
        const heroAvatar = container.querySelector<HTMLElement>('#cs-hero-preview-avatar');
        if (heroAvatar) heroAvatar.style.backgroundColor = color;
        return;
      }

      // Spotlights Management: Status Toggle Switch & Badge Click (Active vs Draft)
      const splStatusToggle = target.closest<HTMLElement>('.spl-status-toggle, .spl-status-badge');
      if (splStatusToggle) {
        e.preventDefault();
        const id = splStatusToggle.dataset.spotlightId;
        if (id) {
          const all = getStoredSpotlights();
          const s = all.find((item) =>item.id === id);
          if (s) {
            s.status = s.status === 'active' ? 'draft' : 'active';
            saveStoredSpotlights(all);
            showToast(`Spotlight "${s.name || s.title}"is now ${s.status === 'active' ? 'Active' : 'Draft / Paused'}`, s.status === 'active' ? 'success' : 'info');
            renderSpotlightsTable();
          }
        }
        return;
      }

      // Brands Management: Status Toggle Switch (Active vs Draft)
      const brandStatusToggle = target.closest<HTMLElement>('.brand-status-toggle');
      if (brandStatusToggle) {
        e.preventDefault();
        e.stopPropagation();
        const slug = brandStatusToggle.dataset.brandSlug;
        if (slug) {
          const allBrands = getCombinedBrands();
          const brand = allBrands.find((b: any) =>b.slug?.toLowerCase() === slug.toLowerCase());
          if (brand) {
            const currentIsInactive = brand.status === 'draft' || brand.status === 'inactive';
            const newStatus = currentIsInactive ? 'active' : 'inactive';
            brand.status = newStatus;
            try {
              const saved = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
              const filtered = saved.filter((b: any) =>b.slug?.toLowerCase() !== slug.toLowerCase());
              filtered.unshift(brand);
              localStorage.setItem('dealstry_custom_brands', JSON.stringify(filtered));
            } catch (_) {}
            window.dispatchEvent(new Event('storage'));
            renderBrandsTable();
            showToast(`Brand "${brand.name}"is now ${newStatus === 'active' ? 'Active' : 'Inactive'}.`, newStatus === 'active' ? 'success' : 'info');
          }
        }
        return;
      }

      // Handle Panel Section ON/OFF Switches (Cards 1 to 10 in Add/Edit Store)
      const sectionToggle = target.closest<HTMLElement>('.panel-section-toggle');
      if (sectionToggle) {
        e.preventDefault();
        sectionToggle.classList.toggle('on');
        const isOn = sectionToggle.classList.contains('on');
        const card = sectionToggle.closest<HTMLElement>('.card, .panel');
        const body = card?.querySelector<HTMLElement>('.card-body, .panel-body');
        const statusTxt = card?.querySelector<HTMLElement>('.panel-status-txt');
        if (body) {
          body.style.opacity = isOn ? '1' : '0.35';
          body.style.pointerEvents = isOn ? 'auto' : 'none';
          body.style.transition = 'opacity 0.2s ease';
        }
        if (statusTxt) {
          statusTxt.textContent = isOn ? 'Section Active' : 'Section Inactive';
          statusTxt.style.color = isOn ? 'var(--success-600)' : 'var(--n400)';
        }
        const key = sectionToggle.dataset.panelKey || 'section';
        showToast(`Section "${key}" ${isOn ? 'Enabled' : 'Hidden from store page'}`, 'info');
        return;
      }

      // Handle Featured / Verified merchant toggles in Add Store
      const storeFeaturedToggle = target.closest<HTMLElement>('#toggle-cs-featured');
      if (storeFeaturedToggle) {
        storeFeaturedToggle.classList.toggle('on');
        const isFeatured = storeFeaturedToggle.classList.contains('on');
        const featEl = container.querySelector<HTMLElement>('#cs-preview-feat');
        if (featEl) {
          featEl.className = `feat-badge ${isFeatured ? 'feat-yes' : 'feat-no'}`;
          featEl.textContent = isFeatured ? 'Featured' : 'Not Featured';
        }
        showToast(`Store ${isFeatured ? 'featured on homepage' : 'removed from featured'}`, 'info');
        return;
      }

      const storeVerifiedToggle = target.closest<HTMLElement>('#toggle-cs-verified');
      if (storeVerifiedToggle) {
        storeVerifiedToggle.classList.toggle('on');
        const isVerified = storeVerifiedToggle.classList.contains('on');
        showToast(`Store trust seal ${isVerified ? 'enabled' : 'disabled'}`, 'info');
        return;
      }

      // Fallback for other generic toggle switches
      const otherToggle = target.closest<HTMLElement>('.toggle');
      if (otherToggle) {
        otherToggle.classList.toggle('on');
        showToast('Setting preference updated', 'info');
        return;
      }

      // Helper: Extract complete 9-Panel Store Data from Add Store Form
      const getStoreFormData = () => {
        const nameInput = container.querySelector<HTMLInputElement>('#input-cs-name');
        const slugInput = container.querySelector<HTMLInputElement>('#input-cs-slug');
        const urlInput = container.querySelector<HTMLInputElement>('#input-cs-url');
        const logoInput = container.querySelector<HTMLInputElement>('#input-cs-logo');
        const bannerInput = container.querySelector<HTMLInputElement>('#input-cs-banner');
        const descInput = container.querySelector<HTMLTextAreaElement>('#input-cs-desc');
        const catSelect = container.querySelector<HTMLSelectElement>('#input-cs-cat');
        const audienceSelect = container.querySelector<HTMLSelectElement>('#input-cs-audience');
        const networkSelect = container.querySelector<HTMLSelectElement>('#input-cs-network');
        const subidInput = container.querySelector<HTMLInputElement>('#input-cs-subid');
        const deepLinkInput = container.querySelector<HTMLInputElement>('#input-cs-deeplink');
        const cashbackInput = container.querySelector<HTMLInputElement>('#input-cs-cashback');
        const trackingTimeInput = container.querySelector<HTMLInputElement>('#input-cs-tracking-time');
        const toggleFeatured = container.querySelector<HTMLElement>('#toggle-cs-featured');
        const toggleVerified = container.querySelector<HTMLElement>('#toggle-cs-verified');
        const aboutHeadlineInput = container.querySelector<HTMLInputElement>('#input-cs-about-headline');
        const aboutOverviewInput = container.querySelector<HTMLTextAreaElement>('#input-cs-about-overview');
        const aboutTipsInput = container.querySelector<HTMLTextAreaElement>('#input-cs-about-tips');
        const aboutShippingInput = container.querySelector<HTMLTextAreaElement>('#input-cs-about-shipping');
        const htmlEmbedInput = container.querySelector<HTMLTextAreaElement>('#input-cs-custom-html, #input-cs-html-code');
        const htmlPlacementSelect = container.querySelector<HTMLSelectElement>('#input-cs-html-placement, #select-cs-html-placement');
        const adTypeImage = container.querySelector<HTMLInputElement>('#cs-ad-type-image');
        const adImageUrlInput = container.querySelector<HTMLInputElement>('#input-cs-ad-img');
        const adClickUrlInput = container.querySelector<HTMLInputElement>('#input-cs-ad-url');
        const adBadgeInput = container.querySelector<HTMLInputElement>('#input-cs-ad-badge');
        const adTitleInput = container.querySelector<HTMLInputElement>('#input-cs-ad-title');
        const adHtmlInput = container.querySelector<HTMLTextAreaElement>('#input-cs-ad-html');

        const name = nameInput?.value.trim() || 'New Store';
        const slug = slugInput?.value.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const websiteUrl = urlInput?.value.trim() || 'https://www.google.com';
        const logo = logoInput?.value.trim() || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';
        const banner = bannerInput?.value.trim() || '';
        const desc = descInput?.value.trim() || 'Official retail merchant on Dealstry';
        const category = catSelect?.value || 'Fashion & Apparel';
        const targetAudience = audienceSelect?.value || 'All Shoppers';
        const affiliateNetwork = networkSelect?.value || 'Cuelinks Express';
        const subId = subidInput?.value.trim() || `dealstry_${slug}`;
        const deepLinkPrefix = deepLinkInput?.value.trim() || '';
        const cashback = cashbackInput?.value.trim() || 'Up to 5% Cashback';
        const trackingTime = trackingTimeInput?.value.trim() || 'Automatically tracked in 24 hours';
        const isFeatured = toggleFeatured?.classList.contains('on') ?? true;
        const isVerified = toggleVerified?.classList.contains('on') ?? true;

        // Panel 2: Brand & Department Assignment
        const brandTierSelect = container.querySelector<HTMLSelectElement>('#input-cs-brand-tier');
        const flagshipBrandInput = container.querySelector<HTMLInputElement>('#input-cs-flagship-brand');
        const brandRelationshipTier = brandTierSelect?.value || 'Multi-Brand Fashion & Lifestyle Hub (e.g. Myntra, Ajio)';
        const flagshipBrand = flagshipBrandInput?.value?.trim() || '';

        const brandsList: string[] = [];
        container.querySelectorAll('#cs-brand-tags-container .badge').forEach((tag) => {
          const text = tag.textContent?.replace('×', '').trim();
          if (text && !brandsList.includes(text)) brandsList.push(text);
        });
        container.querySelectorAll('#cs-preset-brands-grid .cs-brand-preset:checked').forEach((cb) => {
          const val = (cb as HTMLInputElement).value;
          if (val && !brandsList.includes(val)) brandsList.push(val);
        });

        // Panel 3: Categories (preset checkboxes + tag rack)
        const categoryTags: string[] = [];
        container.querySelectorAll('#cs-category-tags-container .badge').forEach((tag) => {
          const text = tag.textContent?.replace('×', '').trim();
          if (text && !categoryTags.includes(text)) categoryTags.push(text);
        });
        container.querySelectorAll('#cs-preset-categories-grid .cs-cat-preset:checked').forEach((cb) => {
          const val = (cb as HTMLInputElement).value;
          if (val && !categoryTags.includes(val)) categoryTags.push(val);
        });

        // Panel 4: Bank offers with custom editable labels and terms
        const bankOffers: any[] = [];
        container.querySelectorAll('#cs-bank-offers-container .bank-offer-row').forEach((row) => {
          const bank = (row.querySelector<HTMLInputElement | HTMLSelectElement>('.bo-input-bank')?.value) || 'HDFC Bank';
          const cardType = (row.querySelector<HTMLInputElement>('.bo-input-card')?.value) || 'Credit & Debit Cards';
          const discount = (row.querySelector<HTMLInputElement>('.bo-input-discount')?.value) || '10% INSTANT OFF';
          const title = (row.querySelector<HTMLInputElement>('.bo-input-title')?.value) || `${bank} Instant Discount`;
          const minSpend = (row.querySelector<HTMLInputElement>('.bo-input-min')?.value) || '₹2,499';
          const code = (row.querySelector<HTMLInputElement>('.bo-input-code')?.value?.trim()) || undefined;
          const terms = (row.querySelector<HTMLTextAreaElement>('.bo-input-terms')?.value?.trim()) || undefined;

          // Custom field labels
          const labelInputs = row.querySelectorAll<HTMLInputElement>('.bo-label-input');
          const labels: Record<string, string> = {};
          labelInputs.forEach((inp) => {
            const field = inp.dataset.field;
            if (field && inp.value.trim()) {
              labels[field] = inp.value.trim();
            }
          });

          bankOffers.push({ bank, cardType, discount, title, minSpend, code, terms, labels });
        });

        // Panel 5: Similar stores
        const similarStores: string[] = [];
        container.querySelectorAll('#cs-manual-stores-checklist .cs-similar-cb:checked').forEach((cb) => {
          similarStores.push((cb as HTMLInputElement).value);
        });

        // Panel 6: About store
        const about = {
          headline: aboutHeadlineInput?.value?.trim() || `About ${name} — Offers, Coupons & Savings Guide`,
          summary: aboutOverviewInput?.value?.trim() || `${name} is one of India's favorite shopping destinations for ${category}. With Dealstry, you get verified coupon codes, cashback tracking, and exclusive discounts tested every single day.`,
          shoppingTips: aboutTipsInput?.value?.trim()
            ? aboutTipsInput.value.split('\n').map((t) =>t.trim()).filter(Boolean)
            : [
                `Always check Dealstry before placing an order on ${name} to grab hand-tested coupon codes.`,
                'Look for partner bank card tie-ups to stack with promo codes for combined savings.',
                `Join ${name}'s loyalty or subscription program for free express delivery perks.`
              ],
          shippingAndReturns: aboutShippingInput?.value?.trim() || `${name} provides fast, reliable delivery across all major Indian cities and standard customer-friendly return/replacement guarantees.`
        };

        // Panel 7: FAQs
        const faqs: any[] = [];
        container.querySelectorAll('#cs-faqs-container .faq-row').forEach((row) => {
          const q = row.querySelector<HTMLInputElement>('.faq-input-q')?.value?.trim();
          const a = row.querySelector<HTMLTextAreaElement>('.faq-input-a')?.value?.trim();
          if (q && a) {
            faqs.push({ question: q, answer: a });
          }
        });

        // Panel 8: Custom HTML Embed
        const customHtml = htmlEmbedInput?.value?.trim() || undefined;
        const customHtmlPlacement = (htmlPlacementSelect?.value as any) || 'sidebar';

        // Panel 9: Sidebar Ad & Banner
        const isImageAd = adTypeImage ? adTypeImage.checked : true;
        const sidebarAd = {
          enabled: true,
          format: isImageAd ? 'image' : 'html',
          imageUrl: isImageAd ? adImageUrlInput?.value?.trim() : undefined,
          clickUrl: isImageAd ? adClickUrlInput?.value?.trim() : undefined,
          badge: isImageAd ? adBadgeInput?.value?.trim() : undefined,
          title: isImageAd ? adTitleInput?.value?.trim() : undefined,
          htmlCode: !isImageAd ? adHtmlInput?.value?.trim() : undefined
        };

        // Section ON/OFF switches (Cards 1 to 9)
        const sectionVisibility: Record<string, boolean> = {};
        container.querySelectorAll('.panel-section-toggle').forEach((toggle) => {
          const key = (toggle as HTMLElement).dataset.panelKey;
          if (key) {
            sectionVisibility[key] = toggle.classList.contains('on');
          }
        });

        return {
          id: slug,
          name,
          slug,
          websiteUrl,
          logo,
          banner,
          desc,
          tagline: desc,
          category,
          targetAudience,
          brandRelationshipTier,
          flagshipBrand,
          brandsList: brandsList.length ? brandsList : ['All Brands', 'Nike', 'Adidas', 'Puma', "Levi's", 'H&M', 'Zara'],
          categoryTags: categoryTags.length ? categoryTags : ['Accessories', 'Activewear', 'Backpacks', 'Bags', 'Clothing', 'Footwear'],
          affiliateNetwork,
          subId,
          deepLinkPrefix,
          cashbackText: cashback,
          trackingTime,
          isFeatured,
          isVerified,
          bankOffers,
          similarStores: similarStores.length ? similarStores : ['ajio', 'tata-cliq', 'nykaa', 'amazon'],
          about,
          faqs: faqs.length ? faqs : [
            {
              question: `How do I find verified coupon codes for ${name}?`,
              answer: `All coupons and deals for ${name} on Dealstry are hand-verified daily. Click "Show Coupon Code"to copy the code and apply it at checkout.`
            },
            {
              question: `Can I earn cashback on ${name} via Dealstry?`,
              answer: `Yes! When you click through Dealstry to shop at ${name}, your visit is attributed to your account and cashback is automatically tracked into your Dealstry wallet.`
            }
          ],
          customHtml,
          customHtmlPlacement,
          sidebarAd,
          sectionVisibility
        };
      };

      // Mode Switcher Functions (Design Form vs Live Store Preview)
      const switchToPreview = () => {
        const storeData = getStoreFormData();
        try {
          localStorage.setItem('dealstry_preview_store', JSON.stringify(storeData));
        } catch (_) {}

        const formBox = container.querySelector<HTMLElement>('#cs-design-form-container');
        const previewBox = container.querySelector<HTMLElement>('#cs-live-store-preview-container');
        const iframe = container.querySelector<HTMLIFrameElement>('#cs-store-preview-iframe');
        const btnDesign = container.querySelector<HTMLButtonElement>('#btn-cs-mode-design');
        const btnPreview = container.querySelector<HTMLButtonElement>('#btn-cs-mode-preview');

        if (formBox) formBox.style.display = 'none';
        if (previewBox) previewBox.style.display = 'block';

        if (iframe) {
          const targetSlug = storeData.slug || 'myntra';
          iframe.src = `/stores/${targetSlug}?preview=true&_t=${Date.now()}`;
        }

        if (btnDesign) {
          btnDesign.classList.remove('active');
          btnDesign.style.background = 'transparent';
          btnDesign.style.color = 'var(--n600)';
          btnDesign.style.boxShadow = 'none';
        }
        if (btnPreview) {
          btnPreview.classList.add('active');
          btnPreview.style.background = 'var(--primary)';
          btnPreview.style.color = '#fff';
          btnPreview.style.boxShadow = 'var(--shadow-sm)';
        }
        showToast('Live store preview loaded!', 'info');
      };

      const switchToDesign = () => {
        const formBox = container.querySelector<HTMLElement>('#cs-design-form-container');
        const previewBox = container.querySelector<HTMLElement>('#cs-live-store-preview-container');
        const btnDesign = container.querySelector<HTMLButtonElement>('#btn-cs-mode-design');
        const btnPreview = container.querySelector<HTMLButtonElement>('#btn-cs-mode-preview');

        if (formBox) formBox.style.display = 'block';
        if (previewBox) previewBox.style.display = 'none';

        if (btnDesign) {
          btnDesign.classList.add('active');
          btnDesign.style.background = 'var(--primary)';
          btnDesign.style.color = '#fff';
          btnDesign.style.boxShadow = 'var(--shadow-sm)';
        }
        if (btnPreview) {
          btnPreview.classList.remove('active');
          btnPreview.style.background = 'transparent';
          btnPreview.style.color = 'var(--n600)';
          btnPreview.style.boxShadow = 'none';
        }
      };

      // Handle Title Line Mode Toggle
      const btnModePreview = target.closest<HTMLButtonElement>('#btn-cs-mode-preview');
      if (btnModePreview) {
        e.preventDefault();
        switchToPreview();
        return;
      }

      const btnModeDesign = target.closest<HTMLButtonElement>('#btn-cs-mode-design');
      if (btnModeDesign) {
        e.preventDefault();
        switchToDesign();
        return;
      }

      const btnReturnDesign = target.closest<HTMLButtonElement>('#btn-return-to-design');
      if (btnReturnDesign) {
        e.preventDefault();
        switchToDesign();
        return;
      }

      // Handle Top Cancel button
      const btnCsCancel = target.closest<HTMLButtonElement>('#btn-cs-cancel');
      if (btnCsCancel) {
        e.preventDefault();
        navigateTo('stores');
        return;
      }

      // Handle "Save as Draft"Button
      const btnSaveDraft = target.closest<HTMLButtonElement>('#btn-save-store-draft');
      if (btnSaveDraft) {
        e.preventDefault();
        const draftData = { ...getStoreFormData(), status: 'draft' };
        try {
          const saved = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
          const targetSlug = editingStoreSlug ? editingStoreSlug.toLowerCase() : draftData.slug.toLowerCase();
          const filtered = saved.filter((s: any) =>s.slug?.toLowerCase() !== targetSlug && s.slug?.toLowerCase() !== draftData.slug.toLowerCase());
          filtered.unshift(draftData);
          localStorage.setItem('dealstry_custom_stores', JSON.stringify(filtered));
        } catch (_) {}
        const wasEditing = Boolean(editingStoreSlug);
        editingStoreSlug = null;
        resetCreateStoreForm();
        showToast(`Store draft "${draftData.name}"saved!`, 'success');
        navigateTo('stores');
        renderStoresTable();
        return;
      }

      // Handle Add Brand Tag in create-store (Custom input or preset)
      const addBrandBtn = target.closest<HTMLButtonElement>('#btn-cs-add-brand');
      if (addBrandBtn) {
        e.preventDefault();
        const inputNewBrand = container.querySelector<HTMLInputElement>('#input-cs-new-brand');
        const brandVal = inputNewBrand?.value.trim();
        if (brandVal) {
          const tagsContainer = container.querySelector<HTMLElement>('#cs-brand-tags-container');
          if (tagsContainer) {
            const badge = document.createElement('span');
            badge.className = 'badge badge-blue';
            badge.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;');
            badge.setAttribute('data-preset-brand', brandVal);
            badge.innerHTML = `${brandVal} <span class="remove-brand-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span>`;
            tagsContainer.appendChild(badge);
          }
          const presetCb = container.querySelector<HTMLInputElement>(`#cs-preset-brands-grid .cs-brand-preset[value="${brandVal}"]`);
          if (presetCb) presetCb.checked = true;
          if (inputNewBrand) inputNewBrand.value = '';
          showToast(`Brand "${brandVal}"added to store!`, 'success');
        } else {
          inputNewBrand?.focus();
          showToast('Please type a brand name', 'info');
        }
        return;
      }

      // Handle Brand Tag Removal (.remove-brand-tag)
      const removeBrandTagBtn = target.closest<HTMLElement>('.remove-brand-tag');
      if (removeBrandTagBtn) {
        e.preventDefault();
        const badge = removeBrandTagBtn.closest('.badge');
        const text = badge?.textContent?.replace('×', '').trim();
        if (text) {
          const presetCb = container.querySelector<HTMLInputElement>(`#cs-preset-brands-grid .cs-brand-preset[value="${text}"]`);
          if (presetCb) presetCb.checked = false;
        }
        badge?.remove();
        return;
      }

      // Handle Add Category Tag in create-store (Custom input or preset)
      const addCatBtn = target.closest<HTMLButtonElement>('#btn-cs-add-category-tag, #btn-cs-add-cat');
      if (addCatBtn) {
        e.preventDefault();
        const inputNewCat = container.querySelector<HTMLInputElement>('#cs-cat-custom-input, #input-cs-new-cat');
        const catVal = inputNewCat?.value.trim();
        if (catVal) {
          const tagsContainer = container.querySelector<HTMLElement>('#cs-category-tags-container');
          if (tagsContainer) {
            const badge = document.createElement('span');
            badge.className = 'badge badge-purple';
            badge.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;');
            badge.innerHTML = `${catVal} <span class="remove-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span>`;
            tagsContainer.appendChild(badge);
          }
          if (inputNewCat) inputNewCat.value = '';
          showToast(`Category "${catVal}"added to store!`, 'success');
        } else {
          inputNewCat?.focus();
          showToast('Please type a category or department name', 'info');
        }
        return;
      }

      // Handle Category Tag Removal (.remove-tag)
      const removeTagBtn = target.closest<HTMLElement>('.remove-tag');
      if (removeTagBtn) {
        e.preventDefault();
        const badge = removeTagBtn.closest('.badge');
        const text = badge?.textContent?.replace('×', '').trim();
        if (text) {
          const presetCb = container.querySelector<HTMLInputElement>(`#cs-preset-categories-grid .cs-cat-preset[value="${text}"]`);
          if (presetCb) presetCb.checked = false;
        }
        badge?.remove();
        return;
      }

      // Handle Similar Store Chip Removal (.cs-store-chip-remove)
      const storeChipRemove = target.closest<HTMLElement>('.cs-store-chip-remove');
      if (storeChipRemove) {
        e.preventDefault();
        const chip = storeChipRemove.closest<HTMLElement>('.badge');
        const val = chip?.dataset.storeVal;
        if (val) {
          const cb = container.querySelector<HTMLInputElement>(`#cs-manual-stores-checklist .cs-similar-cb[value="${val}"]`);
          if (cb) {
            cb.checked = false;
            cb.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
        chip?.remove();
        return;
      }

      // Handle Add Bank Offer repeater in create-store (with all editable labels!)
      const addBankOfferBtn = target.closest<HTMLButtonElement>('#btn-cs-add-bank-offer');
      if (addBankOfferBtn) {
        e.preventDefault();
        const bankContainer = container.querySelector<HTMLElement>('#cs-bank-offers-container');
        if (bankContainer) {
          const row = document.createElement('div');
          row.className = 'bank-offer-row';
          row.setAttribute('style', 'background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;animation:fadeIn 0.2s ease;');
          row.innerHTML = `
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;line-height:1;"title="Remove Offer">&times;</button>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <span class="badge badge-purple"style="font-size:10px;">PARTNER TIE-UP</span>
              <span style="font-size:12px;font-weight:700;color:var(--n800);">Bank / Payment Wallet Discount Card</span>
            </div>
            <div class="form-grid"style="grid-template-columns:1fr 1fr 1fr;gap:12px;">
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Bank Partner</span>
                  <input type="text"class="bo-label-input"data-field="bank"placeholder="✎ Label"value="Bank Partner"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <select class="form-select bo-input-bank"style="padding:6px 10px;font-size:12px;">
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>SBI Card</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra</option>
                  <option>OneCard</option>
                  <option>Paytm / UPI</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Card / Method</span>
                  <input type="text"class="bo-label-input"data-field="cardType"placeholder="✎ Label"value="Card / Method"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-card"value="Credit & Debit Cards"style="padding:6px 10px;font-size:12px;" />
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Discount Badge</span>
                  <input type="text"class="bo-label-input"data-field="discount"placeholder="✎ Label"value="Discount Badge"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-discount"value="10% INSTANT OFF"style="padding:6px 10px;font-size:12px;font-weight:700;" />
              </div>
              <div class="form-group form-grid-full">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Offer Headline / Title</span>
                  <input type="text"class="bo-label-input"data-field="title"placeholder="✎ Label"value="Offer Headline"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-title"placeholder="e.g. Extra 10% Instant Discount up to ₹1,250 on Orders"style="padding:6px 10px;font-size:12px;" />
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Min Spend</span>
                  <input type="text"class="bo-label-input"data-field="minSpend"placeholder="✎ Label"value="Min Spend"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-min"value="₹2,499"style="padding:6px 10px;font-size:12px;" />
              </div>
              <div class="form-group">
                <label class="form-label"style="font-size:11px;display:flex;align-items:center;justify-content:space-between;">
                  <span>Coupon Code</span>
                  <input type="text"class="bo-label-input"data-field="code"placeholder="✎ Label"value="Coupon Code"style="font-size:10px;width:75px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                </label>
                <input type="text"class="form-input bo-input-code"placeholder="e.g. BANK10"style="padding:6px 10px;font-size:12px;text-transform:uppercase;font-family:var(--font-mono);font-weight:700;" />
              </div>
              <div class="form-group form-grid-full"style="margin-top:6px;">
                <label class="form-label"style="font-size:11px;display:flex;justify-content:space-between;align-items:center;">
                  <span style="display:flex;align-items:center;gap:6px;">
                    <span>Terms &amp; Conditions / Details</span>
                    <input type="text"class="bo-label-input"data-field="terms"placeholder="✎ Label"value="Terms &amp; Conditions"style="font-size:10px;width:105px;padding:1px 4px;border:1px dashed var(--n300);border-radius:3px;background:#fff;" />
                  </span>
                  <span style="color:var(--n400);font-weight:normal;font-size:10px;">Rendered as expand/collapse (+) on store landing page</span>
                </label>
                <textarea class="form-textarea bo-input-terms"rows="2"placeholder="e.g. Applicable on select credit &amp; debit cards on checkout. Maximum instant discount ₹1,000. Excludes gift cards."></textarea>
              </div>
            </div>
          `;
          bankContainer.appendChild(row);
          showToast('Added new bank discount card row.', 'info');
        }
        return;
      }

      // Handle Add FAQ repeater in create-store
      const addFaqBtn = target.closest<HTMLButtonElement>('#btn-cs-add-faq');
      if (addFaqBtn) {
        e.preventDefault();
        const faqContainer = container.querySelector<HTMLElement>('#cs-faqs-container');
        if (faqContainer) {
          const row = document.createElement('div');
          row.className = 'faq-row';
          row.setAttribute('style', 'background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;animation:fadeIn 0.2s ease;');
          row.innerHTML = `
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;line-height:1;"title="Remove FAQ">&times;</button>
            <div style="margin-bottom:8px;">
              <label class="form-label"style="font-size:11px;">Question</label>
              <input type="text"class="form-input faq-input-q"placeholder="e.g. How do I get verified promo codes for this store?"style="padding:8px 10px;font-size:12px;" />
            </div>
            <div>
              <label class="form-label"style="font-size:11px;">Answer</label>
              <textarea class="form-textarea faq-input-a"rows="2"placeholder="Answer explanation..."style="padding:8px 10px;font-size:12px;"></textarea>
            </div>
          `;
          faqContainer.appendChild(row);
          showToast('Added new FAQ item.', 'info');
        }
        return;
      }

      // Handle dynamic row delete in create-store (bank offers & faqs)
      const rowDelBtn = target.closest<HTMLButtonElement>('.row-delete-btn');
      if (rowDelBtn) {
        e.preventDefault();
        const bankRow = rowDelBtn.closest('.bank-offer-row');
        if (bankRow) {
          bankRow.remove();
          return;
        }
        const faqRow = rowDelBtn.closest('.faq-row');
        if (faqRow) {
          faqRow.remove();
          return;
        }
      }

      // Spotlights Management: Create Spotlight Button
      const createSplBtn = target.closest<HTMLElement>('#btn-create-spotlight-main, #btn-spotlights-empty-create');
      if (createSplBtn) {
        e.preventDefault();
        openSpotlightBuilder(null);
        return;
      }

      // Spotlights Management: Back to Directory List Button
      const backSplBtn = target.closest<HTMLElement>('#btn-spotlight-back-list, #btn-spotlight-cancel');
      if (backSplBtn) {
        e.preventDefault();
        const tableView = container.querySelector<HTMLElement>('#spotlights-table-view');
        const builderView = container.querySelector<HTMLElement>('#spotlights-builder-view');
        if (tableView) tableView.style.display = 'block';
        if (builderView) builderView.style.display = 'none';
        renderSpotlightsTable();
        return;
      }

      // Spotlights Management: Edit Spotlight Action
      const editSplBtn = target.closest<HTMLElement>('.btn-spl-edit');
      if (editSplBtn) {
        e.preventDefault();
        const id = editSplBtn.dataset.spotlightId;
        if (id) openSpotlightBuilder(id);
        return;
      }

      // Spotlights Management: Duplicate Spotlight Action
      const dupSplBtn = target.closest<HTMLElement>('.btn-spl-duplicate');
      if (dupSplBtn) {
        e.preventDefault();
        const id = dupSplBtn.dataset.spotlightId;
        if (id) {
          const all = getStoredSpotlights();
          const orig = all.find((item) =>item.id === id);
          if (orig) {
            const clone: SpotlightDeal = {
              ...orig,
              id: `spotlight-${Date.now()}`,
              name: `${orig.name || orig.title} (Copy)`,
              title: `${orig.title}`,
              status: 'draft'
            };
            all.unshift(clone);
            saveStoredSpotlights(all);
            showToast(`Spotlight "${clone.name}"duplicated as draft!`, 'success');
            renderSpotlightsTable();
          }
        }
        return;
      }

      // Spotlights Management: Delete Spotlight Action
      const delSplBtn = target.closest<HTMLElement>('.btn-spl-delete');
      if (delSplBtn) {
        e.preventDefault();
        const id = delSplBtn.dataset.spotlightId;
        const name = delSplBtn.dataset.spotlightName || 'this spotlight';
        if (id) {
          const all = getStoredSpotlights();
          const filtered = all.filter((item) =>item.id !== id);
          saveStoredSpotlights(filtered);
          showToast(`Spotlight "${name}"deleted.`, 'error');
          renderSpotlightsTable();
        }
        return;
      }

      // Spotlights Management: 1-Click Theme Preset Buttons
      const splPresetBtn = target.closest<HTMLElement>('.spl-preset-btn');
      if (splPresetBtn) {
        e.preventDefault();
        const preset = splPresetBtn.dataset.preset || 'amber';
        applyThemePreset(preset);
        return;
      }

      // Spotlights Management: Target Placement Card Click
      const splTargetCard = target.closest<HTMLElement>('.spl-target-card');
      if (splTargetCard) {
        const targetVal = splTargetCard.dataset.target;
        if (targetVal) {
          updateTargetModeCards(targetVal);
        }
      }

      // Spotlights Management: Save & Publish Button
      const savePublishSplBtn = target.closest<HTMLElement>('#btn-spotlight-save-publish');
      if (savePublishSplBtn) {
        e.preventDefault();
        const splData = extractSpotlightFormData('active');
        const all = getStoredSpotlights();
        const filtered = all.filter((item) =>item.id !== splData.id);
        filtered.unshift(splData);
        saveStoredSpotlights(filtered);

        const tableView = container.querySelector<HTMLElement>('#spotlights-table-view');
        const builderView = container.querySelector<HTMLElement>('#spotlights-builder-view');
        if (tableView) tableView.style.display = 'block';
        if (builderView) builderView.style.display = 'none';

        showToast(`Spotlight campaign "${splData.name}"published live!`, 'success');
        renderSpotlightsTable();
        return;
      }

      // Spotlights Management: Save as Draft Button
      const saveDraftSplBtn = target.closest<HTMLElement>('#btn-spotlight-save-draft');
      if (saveDraftSplBtn) {
        e.preventDefault();
        const splData = extractSpotlightFormData('draft');
        const all = getStoredSpotlights();
        const filtered = all.filter((item) =>item.id !== splData.id);
        filtered.unshift(splData);
        saveStoredSpotlights(filtered);

        const tableView = container.querySelector<HTMLElement>('#spotlights-table-view');
        const builderView = container.querySelector<HTMLElement>('#spotlights-builder-view');
        if (tableView) tableView.style.display = 'block';
        if (builderView) builderView.style.display = 'none';

        showToast(`Spotlight "${splData.name}"saved as draft!`, 'info');
        renderSpotlightsTable();
        return;
      }

      // Spotlights Management: Reset Filters Button
      const resetSplFiltersBtn = target.closest<HTMLElement>('#btn-spotlights-reset-filters');
      if (resetSplFiltersBtn) {
        e.preventDefault();
        spotlightSearch = '';
        spotlightTargetFilter = 'all';
        spotlightStatusFilter = 'all';
        const searchInp = container.querySelector<HTMLInputElement>('#spotlights-search-input');
        if (searchInp) searchInp.value = '';
        const targetSel = container.querySelector<HTMLSelectElement>('#spotlights-filter-target');
        if (targetSel) targetSel.value = 'all';
        const statusSel = container.querySelector<HTMLSelectElement>('#spotlights-filter-status');
        if (statusSel) statusSel.value = 'all';
        renderSpotlightsTable();
        showToast('Spotlight filters reset', 'info');
        return;
      }

      // Stores Management Alphabetical Filter Click (A-Z)
      const alphaBtn = target.closest<HTMLElement>('.alpha-filter-btn');
      if (alphaBtn) {
        e.preventDefault();
        const letter = alphaBtn.dataset.letter || alphaBtn.textContent?.trim() || 'ALL';
        currentAlphabet = letter;
        container.querySelectorAll('.alpha-filter-btn').forEach((b) => {
          b.classList.remove('active');
          (b as HTMLElement).style.background = 'transparent';
          (b as HTMLElement).style.color = '#0052cc';
        });
        alphaBtn.classList.add('active');
        alphaBtn.style.background = '#0052cc';
        alphaBtn.style.color = '#ffffff';
        currentPage = 1;
        renderStoresTable();
        return;
      }

      // Stores Management Reset Filters Button
      const resetStoresFilterBtn = target.closest<HTMLElement>('#btn-stores-reset-filter');
      if (resetStoresFilterBtn) {
        e.preventDefault();
        currentAlphabet = 'ALL';
        currentSearch = '';
        currentStatus = 'all';
        currentCategory = 'all';
        currentPage = 1;
        const searchInp = container.querySelector<HTMLInputElement>('#stores-table-search');
        if (searchInp) searchInp.value = '';
        const statusSel = container.querySelector<HTMLSelectElement>('#stores-table-status-filter');
        if (statusSel) statusSel.value = 'all';
        const catSel = container.querySelector<HTMLSelectElement>('#stores-table-cat-filter');
        if (catSel) catSel.value = 'all';
        container.querySelectorAll('.alpha-filter-btn').forEach((b) => {
          const isAll = (b as HTMLElement).dataset.letter === 'ALL';
          b.classList.toggle('active', isAll);
          (b as HTMLElement).style.background = isAll ? '#0052cc' : 'transparent';
          (b as HTMLElement).style.color = isAll ? '#ffffff' : '#0052cc';
        });
        renderStoresTable();
        showToast('Stores filter reset', 'info');
        return;
      }

      // Stores Table Pagination Controls
      const prevStoresPageBtn = target.closest<HTMLElement>('.btn-stores-page-prev');
      if (prevStoresPageBtn) {
        e.preventDefault();
        if (currentPage >1) {
          currentPage--;
          renderStoresTable();
        }
        return;
      }

      const nextStoresPageBtn = target.closest<HTMLElement>('.btn-stores-page-next');
      if (nextStoresPageBtn) {
        e.preventDefault();
        currentPage++;
        renderStoresTable();
        return;
      }

      const numStoresPageBtn = target.closest<HTMLElement>('.btn-stores-page-num');
      if (numStoresPageBtn) {
        e.preventDefault();
        const p = Number(numStoresPageBtn.dataset.pageNum);
        if (p && p !== currentPage) {
          currentPage = p;
          renderStoresTable();
        }
        return;
      }

      // Stores Management: Edit Store Action (opens prefilled 9-panel form)
      // Stores Management: Toggle Store Status (Active / Inactive switch)
      const btnToggleStatus = target.closest<HTMLElement>('.btn-store-status-toggle');
      if (btnToggleStatus) {
        e.preventDefault();
        e.stopPropagation();
        const slug = btnToggleStatus.dataset.storeSlug;
        if (slug) {
          toggleStoreStatus(slug);
        }
        return;
      }

      const editStoreBtn = target.closest<HTMLElement>('.btn-store-edit');
      if (editStoreBtn) {
        e.preventDefault();
        const slug = editStoreBtn.dataset.storeSlug;
        if (slug) {
          editStore(slug);
        }
        return;
      }

      // Stores Management: Download CSV Template
      const btnDownloadTemplate = target.closest<HTMLElement>('#btn-stores-download-template, #btn-modal-import-download-template');
      if (btnDownloadTemplate) {
        e.preventDefault();
        downloadStoresCsvTemplate();
        return;
      }

      // Stores Management: Import Stores Modal Open
      const btnOpenImport = target.closest<HTMLElement>('#btn-stores-import');
      if (btnOpenImport) {
        e.preventDefault();
        parsedImportStores = [];
        const modal = container.querySelector<HTMLElement>('#modal-import-stores');
        const fileInfo = container.querySelector<HTMLElement>('#stores-import-file-info');
        const fileInput = container.querySelector<HTMLInputElement>('#stores-import-file-input');
        const confirmBtn = container.querySelector<HTMLButtonElement>('#btn-confirm-import-stores');
        if (fileInput) fileInput.value = '';
        if (fileInfo) fileInfo.style.display = 'none';
        if (confirmBtn) {
          confirmBtn.disabled = true;
          confirmBtn.style.opacity = '0.6';
          confirmBtn.style.cursor = 'not-allowed';
        }
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Stores Management: Import Stores Modal Close / Cancel
      const btnCloseImport = target.closest<HTMLElement>('#btn-modal-import-close-x, #btn-modal-import-cancel');
      if (btnCloseImport) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-import-stores');
        if (modal) modal.style.display = 'none';
        parsedImportStores = [];
        return;
      }

      // Stores Management: Click dropzone to open file picker
      const dropzone = target.closest<HTMLElement>('#stores-import-dropzone');
      if (dropzone && target.id !== 'stores-import-file-input') {
        const fileInput = container.querySelector<HTMLInputElement>('#stores-import-file-input');
        if (fileInput) fileInput.click();
        return;
      }

      // Stores Management: Confirm & Execute Bulk Import
      const btnConfirmImport = target.closest<HTMLElement>('#btn-confirm-import-stores');
      if (btnConfirmImport) {
        e.preventDefault();
        if (parsedImportStores.length === 0) {
          showToast('Please select a valid CSV file first.', 'error');
          return;
        }

        const overwriteOpt = container.querySelector<HTMLInputElement>('#stores-import-opt-overwrite');
        const activeOpt = container.querySelector<HTMLInputElement>('#stores-import-opt-active');
        const shouldOverwrite = overwriteOpt ? overwriteOpt.checked : true;
        const forceActive = activeOpt ? activeOpt.checked : true;

        try {
          const saved = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
          let updated = [...saved];

          parsedImportStores.forEach((store) => {
            if (forceActive) store.status = 'active';

            if (shouldOverwrite) {
              updated = updated.filter((s: any) =>s.slug?.toLowerCase() !== store.slug?.toLowerCase());
            } else {
              const alreadyExists = updated.some((s: any) =>s.slug?.toLowerCase() === store.slug?.toLowerCase());
              if (alreadyExists) return;
            }
            updated.unshift(store);

            // Also un-delete if it was previously marked deleted
            const deleted = JSON.parse(localStorage.getItem('dealstry_deleted_stores') || '[]');
            const newDeleted = deleted.filter((d: string) =>d !== store.slug?.toLowerCase());
            localStorage.setItem('dealstry_deleted_stores', JSON.stringify(newDeleted));
          });

          localStorage.setItem('dealstry_custom_stores', JSON.stringify(updated));
          showToast(`Successfully imported ${parsedImportStores.length} stores into Dealstry!`, 'success');

          const modal = container.querySelector<HTMLElement>('#modal-import-stores');
          if (modal) modal.style.display = 'none';
          parsedImportStores = [];
          renderStoresTable();
        } catch (err) {
          showToast('Failed to import stores. Please check file data.', 'error');
        }
        return;
      }

      // Stores Management: Export Stores Modal Open
      const btnOpenExport = target.closest<HTMLElement>('#btn-stores-export');
      if (btnOpenExport) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-export-stores');
        const searchInput = container.querySelector<HTMLInputElement>('#stores-export-search');
        if (searchInput) searchInput.value = '';
        renderStoresExportChecklist();
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Stores Management: Export Stores Modal Close / Cancel
      const btnCloseExport = target.closest<HTMLElement>('#btn-modal-export-close-x, #btn-modal-export-cancel');
      if (btnCloseExport) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-export-stores');
        if (modal) modal.style.display = 'none';
        return;
      }

      // Stores Management: Export Modal Select All
      const btnExportSelectAll = target.closest<HTMLElement>('#btn-export-select-all');
      if (btnExportSelectAll) {
        e.preventDefault();
        container.querySelectorAll<HTMLInputElement>('.stores-export-cb').forEach((cb) => {
          cb.checked = true;
        });
        updateStoresExportCount();
        return;
      }

      // Stores Management: Export Modal Deselect All
      const btnExportDeselectAll = target.closest<HTMLElement>('#btn-export-deselect-all');
      if (btnExportDeselectAll) {
        e.preventDefault();
        container.querySelectorAll<HTMLInputElement>('.stores-export-cb').forEach((cb) => {
          cb.checked = false;
        });
        updateStoresExportCount();
        return;
      }

      // Stores Management: Confirm & Execute CSV Export
      const btnConfirmExport = target.closest<HTMLElement>('#btn-confirm-export-stores');
      if (btnConfirmExport) {
        e.preventDefault();
        const checkedBoxes = container.querySelectorAll<HTMLInputElement>('.stores-export-cb:checked');
        const slugs = Array.from(checkedBoxes).map((cb) =>cb.value.toLowerCase());

        if (slugs.length === 0) {
          showToast('Please select at least one store to export.', 'error');
          return;
        }

        const schemaRadio = container.querySelector<HTMLInputElement>('input[name="export_schema_mode"]:checked');
        const isFull = schemaRadio ? schemaRadio.value === 'full' : true;

        exportStoresToCsv(slugs, isFull);
        const modal = container.querySelector<HTMLElement>('#modal-export-stores');
        if (modal) modal.style.display = 'none';
        return;
      }

      // =========================================================================
      // BRANDS IMPORT & EXPORT ACTIONS
      // =========================================================================
      const btnBrandsDownloadTemplate = target.closest<HTMLElement>("#btn-brands-download-template, #btn-modal-import-brands-template");
      if (btnBrandsDownloadTemplate) {
        e.preventDefault();
        downloadBrandsCsvTemplate();
        return;
      }

      const btnBrandsExport = target.closest<HTMLElement>("#btn-brands-export");
      if (btnBrandsExport) {
        e.preventDefault();
        exportBrandsToCsv();
        return;
      }

      const btnBrandsOpenImport = target.closest<HTMLElement>("#btn-brands-import");
      if (btnBrandsOpenImport) {
        e.preventDefault();
        parsedImportBrands = [];
        const modal = container.querySelector<HTMLElement>("#modal-import-brands");
        const fileInfo = container.querySelector<HTMLElement>("#brands-import-file-info");
        const fileInput = container.querySelector<HTMLInputElement>("#brands-import-file-input");
        const confirmBtn = container.querySelector<HTMLButtonElement>("#btn-confirm-import-brands");
        if (fileInput) fileInput.value = "";
        if (fileInfo) fileInfo.style.display = "none";
        if (confirmBtn) {
          confirmBtn.disabled = true;
          confirmBtn.style.opacity = "0.6";
          confirmBtn.style.cursor = "not-allowed";
        }
        if (modal) modal.style.display = "flex";
        return;
      }

      const btnBrandsCloseImport = target.closest<HTMLElement>("#btn-modal-import-brands-close-x, #btn-modal-import-brands-cancel");
      if (btnBrandsCloseImport) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>("#modal-import-brands");
        if (modal) modal.style.display = "none";
        parsedImportBrands = [];
        return;
      }

      const brandsDropzoneClick = target.closest<HTMLElement>("#brands-import-dropzone");
      if (brandsDropzoneClick && target.id !== "brands-import-file-input") {
        const fileInput = container.querySelector<HTMLInputElement>("#brands-import-file-input");
        if (fileInput) fileInput.click();
        return;
      }

      const btnBrandsConfirmImport = target.closest<HTMLElement>("#btn-confirm-import-brands");
      if (btnBrandsConfirmImport) {
        e.preventDefault();
        if (parsedImportBrands.length === 0) {
          showToast("Please select a valid CSV file first.", "error");
          return;
        }

        const overwriteOpt = container.querySelector<HTMLInputElement>("#brands-import-opt-overwrite");
        const activeOpt = container.querySelector<HTMLInputElement>("#brands-import-opt-active");
        const shouldOverwrite = overwriteOpt ? overwriteOpt.checked : true;
        const forceActive = activeOpt ? activeOpt.checked : true;

        try {
          const saved = JSON.parse(localStorage.getItem("dealstry_custom_brands") || "[]");
          let updated = [...saved];

          parsedImportBrands.forEach((brand: any) => {
            if (forceActive) brand.status = "active";
            if (shouldOverwrite) {
              updated = updated.filter((b: any) =>b.slug?.toLowerCase() !== brand.slug?.toLowerCase());
            } else {
              const alreadyExists = updated.some((b: any) =>b.slug?.toLowerCase() === brand.slug?.toLowerCase());
              if (alreadyExists) return;
            }
            updated.unshift(brand);

            const deleted = JSON.parse(localStorage.getItem("dealstry_deleted_brands") || "[]");
            const newDeleted = deleted.filter((d: string) =>d !== brand.slug?.toLowerCase());
            localStorage.setItem("dealstry_deleted_brands", JSON.stringify(newDeleted));
          });

          localStorage.setItem("dealstry_custom_brands", JSON.stringify(updated));
          showToast(`Successfully imported ${parsedImportBrands.length} brands into Dealstry!`, "success");

          const modal = container.querySelector<HTMLElement>("#modal-import-brands");
          if (modal) modal.style.display = "none";
          parsedImportBrands = [];
          renderBrandsTable();
        } catch (err) {
          showToast("Failed to import brands. Please check file data.", "error");
        }
        return;
      }

      // =========================================================================
      // CATEGORIES IMPORT & EXPORT ACTIONS
      // =========================================================================
      const btnCategoriesDownloadTemplate = target.closest<HTMLElement>("#btn-categories-download-template, #btn-modal-import-categories-template");
      if (btnCategoriesDownloadTemplate) {
        e.preventDefault();
        downloadCategoriesCsvTemplate();
        return;
      }

      const btnCategoriesExport = target.closest<HTMLElement>("#btn-categories-export");
      if (btnCategoriesExport) {
        e.preventDefault();
        exportCategoriesToCsv();
        return;
      }

      const btnCategoriesOpenImport = target.closest<HTMLElement>("#btn-categories-import");
      if (btnCategoriesOpenImport) {
        e.preventDefault();
        parsedImportCategories = [];
        const modal = container.querySelector<HTMLElement>("#modal-import-categories");
        const fileInfo = container.querySelector<HTMLElement>("#categories-import-file-info");
        const fileInput = container.querySelector<HTMLInputElement>("#categories-import-file-input");
        const confirmBtn = container.querySelector<HTMLButtonElement>("#btn-confirm-import-categories");
        if (fileInput) fileInput.value = "";
        if (fileInfo) fileInfo.style.display = "none";
        if (confirmBtn) {
          confirmBtn.disabled = true;
          confirmBtn.style.opacity = "0.6";
          confirmBtn.style.cursor = "not-allowed";
        }
        if (modal) modal.style.display = "flex";
        return;
      }

      const btnCategoriesCloseImport = target.closest<HTMLElement>("#btn-modal-import-categories-close-x, #btn-modal-import-categories-cancel");
      if (btnCategoriesCloseImport) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>("#modal-import-categories");
        if (modal) modal.style.display = "none";
        parsedImportCategories = [];
        return;
      }

      const categoriesDropzoneClick = target.closest<HTMLElement>("#categories-import-dropzone");
      if (categoriesDropzoneClick && target.id !== "categories-import-file-input") {
        const fileInput = container.querySelector<HTMLInputElement>("#categories-import-file-input");
        if (fileInput) fileInput.click();
        return;
      }

      const btnCategoriesConfirmImport = target.closest<HTMLElement>("#btn-confirm-import-categories");
      if (btnCategoriesConfirmImport) {
        e.preventDefault();
        if (parsedImportCategories.length === 0) {
          showToast("Please select a valid CSV file first.", "error");
          return;
        }

        const overwriteOpt = container.querySelector<HTMLInputElement>("#categories-import-opt-overwrite");
        const activeOpt = container.querySelector<HTMLInputElement>("#categories-import-opt-active");
        const shouldOverwrite = overwriteOpt ? overwriteOpt.checked : true;
        const forceActive = activeOpt ? activeOpt.checked : true;

        try {
          const allCats = getCombinedCategories();
          let updated = [...allCats];

          parsedImportCategories.forEach((cat: any) => {
            if (forceActive) cat.status = "active";
            if (shouldOverwrite) {
              updated = updated.filter((c: any) =>c.slug?.toLowerCase() !== cat.slug?.toLowerCase());
            } else {
              const alreadyExists = updated.some((c: any) =>c.slug?.toLowerCase() === cat.slug?.toLowerCase());
              if (alreadyExists) return;
            }
            updated.unshift(cat);
          });

          saveCombinedCategories(updated);
          showToast(`Successfully imported ${parsedImportCategories.length} categories into Dealstry!`, "success");

          const modal = container.querySelector<HTMLElement>("#modal-import-categories");
          if (modal) modal.style.display = "none";
          parsedImportCategories = [];
          renderCategoriesTable();
        } catch (err) {
          showToast("Failed to import categories. Please check file data.", "error");
        }
        return;
      }

      // Stores Management: Remove Store Action (opens Draft vs Delete modal)
      const removeStoreBtn = target.closest<HTMLElement>('.btn-store-remove');
      if (removeStoreBtn) {
        e.preventDefault();
        const slug = removeStoreBtn.dataset.storeSlug || '';
        const name = removeStoreBtn.dataset.storeName || slug;
        pendingRemoveSlug = slug;
        const modal = container.querySelector<HTMLElement>('#modal-store-remove');
        const nameEl = container.querySelector<HTMLElement>('#modal-store-remove-name, #store-remove-name');
        if (nameEl) nameEl.textContent = name;
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Store Remove Modal: Cancel Buttons
      const modalStoreCancel = target.closest<HTMLElement>('#btn-modal-store-cancel, #btn-modal-store-cancel-x, #btn-store-remove-cancel');
      if (modalStoreCancel) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-store-remove');
        if (modal) modal.style.display = 'none';
        pendingRemoveSlug = null;
        return;
      }

      // Store Remove Modal: Save as Draft Action
      const modalStoreDraft = target.closest<HTMLElement>('#btn-modal-store-draft, #btn-store-remove-draft');
      if (modalStoreDraft) {
        e.preventDefault();
        if (pendingRemoveSlug) {
          const allStores = getCombinedStores();
          const store = allStores.find((s: any) =>s.slug?.toLowerCase() === pendingRemoveSlug?.toLowerCase());
          try {
            const saved = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
            const filtered = saved.filter((s: any) =>s.slug?.toLowerCase() !== pendingRemoveSlug?.toLowerCase());
            if (store) {
              filtered.unshift({ ...store, status: 'draft' });
            } else {
              filtered.unshift({ slug: pendingRemoveSlug, name: pendingRemoveSlug, status: 'draft' });
            }
            localStorage.setItem('dealstry_custom_stores', JSON.stringify(filtered));
          } catch (_) {}

          const modal = container.querySelector<HTMLElement>('#modal-store-remove');
          if (modal) modal.style.display = 'none';
          showToast(`Store "${store?.name || pendingRemoveSlug}"saved as Draft (unlisted from directory).`, 'info');
          pendingRemoveSlug = null;
          renderStoresTable();
        }
        return;
      }

      // Store Remove Modal: Delete Permanently Action
      const modalStoreDelete = target.closest<HTMLElement>('#btn-modal-store-delete, #btn-store-remove-confirm');
      if (modalStoreDelete) {
        e.preventDefault();
        if (pendingRemoveSlug) {
          const slugToDelete = pendingRemoveSlug.toLowerCase();
          try {
            const saved = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
            const filtered = saved.filter((s: any) =>s.slug?.toLowerCase() !== slugToDelete);
            localStorage.setItem('dealstry_custom_stores', JSON.stringify(filtered));

            const deleted = JSON.parse(localStorage.getItem('dealstry_deleted_stores') || '[]');
            if (!deleted.includes(slugToDelete)) {
              deleted.push(slugToDelete);
              localStorage.setItem('dealstry_deleted_stores', JSON.stringify(deleted));
            }
          } catch (_) {}

          const modal = container.querySelector<HTMLElement>('#modal-store-remove');
          if (modal) modal.style.display = 'none';
          showToast(`Store "${pendingRemoveSlug}"permanently deleted.`, 'error');
          pendingRemoveSlug = null;
          renderStoresTable();
        }
        return;
      }

      // Handle Save & Publish / Save & Update Store button click (Full 9-Panel Engine)
      const saveStoreBtn = target.closest<HTMLButtonElement>('#btn-save-new-store');
      if (saveStoreBtn) {
        e.preventDefault();
        const storeData = { ...getStoreFormData(), status: 'active' };

        const nameInput = container.querySelector<HTMLInputElement>('#input-cs-name');
        if (!storeData.name || storeData.name === 'New Store') {
          nameInput?.focus();
          showToast('Please enter a Store Name', 'error');
          return;
        }

        // Persist to localStorage
        try {
          const saved = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
          const targetSlug = editingStoreSlug ? editingStoreSlug.toLowerCase() : storeData.slug.toLowerCase();
          const filtered = saved.filter((s: any) =>s.slug?.toLowerCase() !== targetSlug && s.slug?.toLowerCase() !== storeData.slug.toLowerCase());
          filtered.unshift(storeData);
          localStorage.setItem('dealstry_custom_stores', JSON.stringify(filtered));

          // Also remove from deleted stores if present
          const deleted = JSON.parse(localStorage.getItem('dealstry_deleted_stores') || '[]');
          const newDeleted = deleted.filter((d: string) =>d !== storeData.slug.toLowerCase());
          localStorage.setItem('dealstry_deleted_stores', JSON.stringify(newDeleted));
        } catch (err) {
          console.error('Failed to save store to localStorage', err);
        }

        const wasEditing = Boolean(editingStoreSlug);
        editingStoreSlug = null;
        resetCreateStoreForm();

        showToast(`Store "${storeData.name}" ${wasEditing ? 'updated successfully' : 'published'}!`, 'success');
        navigateTo('stores');
        renderStoresTable();
        return;
      }

      // Brands Management Alphabetical Filter Click (A-Z)
      const brandAlphaBtn = target.closest<HTMLElement>('.brand-alpha-btn');
      if (brandAlphaBtn) {
        e.preventDefault();
        const letter = brandAlphaBtn.dataset.letter || brandAlphaBtn.textContent?.trim() || 'ALL';
        currentBrandAlphabet = letter;
        container.querySelectorAll('.brand-alpha-btn').forEach((b) => {
          b.classList.remove('active');
          (b as HTMLElement).style.background = 'transparent';
          (b as HTMLElement).style.color = '#0052cc';
        });
        brandAlphaBtn.classList.add('active');
        brandAlphaBtn.style.background = '#0052cc';
        brandAlphaBtn.style.color = '#ffffff';
        currentBrandPage = 1;
        renderBrandsTable();
        return;
      }

      // Brands Management Reset Filters Button
      const resetBrandsFilterBtn = target.closest<HTMLElement>('#btn-brands-reset-filters');
      if (resetBrandsFilterBtn) {
        e.preventDefault();
        currentBrandAlphabet = 'ALL';
        currentBrandSearch = '';
        currentBrandStatus = 'all';
        currentBrandCategory = 'all';
        currentBrandPage = 1;
        const searchInp = container.querySelector<HTMLInputElement>('#input-brands-search');
        if (searchInp) searchInp.value = '';
        const statusSel = container.querySelector<HTMLSelectElement>('#brands-table-status-filter');
        if (statusSel) statusSel.value = 'all';
        const catSel = container.querySelector<HTMLSelectElement>('#brands-table-cat-filter');
        if (catSel) catSel.value = 'all';
        container.querySelectorAll('.brand-alpha-btn').forEach((b) => {
          const isAll = (b as HTMLElement).dataset.letter === 'ALL';
          b.classList.toggle('active', isAll);
          (b as HTMLElement).style.background = isAll ? '#0052cc' : 'transparent';
          (b as HTMLElement).style.color = isAll ? '#ffffff' : '#0052cc';
        });
        renderBrandsTable();
        showToast('Brands filters reset', 'info');
        return;
      }

      // Brands Table Pagination Controls
      const prevBrandsPageBtn = target.closest<HTMLElement>('.btn-brands-page-prev');
      if (prevBrandsPageBtn) {
        e.preventDefault();
        if (currentBrandPage >1) {
          currentBrandPage--;
          renderBrandsTable();
        }
        return;
      }

      const nextBrandsPageBtn = target.closest<HTMLElement>('.btn-brands-page-next');
      if (nextBrandsPageBtn) {
        e.preventDefault();
        currentBrandPage++;
        renderBrandsTable();
        return;
      }

      const numBrandsPageBtn = target.closest<HTMLElement>('.btn-brands-page-num');
      if (numBrandsPageBtn) {
        e.preventDefault();
        const p = Number(numBrandsPageBtn.dataset.pageNum);
        if (p && p !== currentBrandPage) {
          currentBrandPage = p;
          renderBrandsTable();
        }
        return;
      }

      // Brands Management: Edit Brand Action
      const editBrandBtn = target.closest<HTMLElement>('.btn-brand-edit');
      if (editBrandBtn) {
        e.preventDefault();
        const slug = editBrandBtn.dataset.brandSlug;
        if (slug) {
          editBrand(slug);
        }
        return;
      }

      // Brands Management: Remove Brand Action
      const removeBrandBtn = target.closest<HTMLElement>('.btn-brand-delete');
      if (removeBrandBtn) {
        e.preventDefault();
        const slug = removeBrandBtn.dataset.brandSlug || '';
        const name = removeBrandBtn.dataset.brandName || slug;
        pendingRemoveBrandSlug = slug;
        pendingRemoveBrandName = name;
        const modal = container.querySelector<HTMLElement>('#modal-brand-remove');
        const titleEl = container.querySelector<HTMLElement>('#modal-brand-remove-title, #brand-remove-name');
        if (titleEl) titleEl.textContent = titleEl.id === 'modal-brand-remove-title' ? `Remove Brand: ${name}` : name;
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Brand Remove Modal: Cancel Buttons
      const modalBrandCancel = target.closest<HTMLElement>('#btn-modal-brand-cancel, #btn-modal-brand-cancel-x, #btn-brand-remove-cancel');
      if (modalBrandCancel) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-brand-remove');
        if (modal) modal.style.display = 'none';
        pendingRemoveBrandSlug = null;
        pendingRemoveBrandName = null;
        return;
      }

      // Brand Remove Modal: Save as Draft Action
      const modalBrandDraft = target.closest<HTMLElement>('#btn-modal-brand-draft, #btn-brand-remove-draft');
      if (modalBrandDraft) {
        e.preventDefault();
        if (pendingRemoveBrandSlug) {
          const allBrands = getCombinedBrands();
          const brand = allBrands.find((b: any) =>b.slug?.toLowerCase() === pendingRemoveBrandSlug?.toLowerCase());
          try {
            const saved = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
            const filtered = saved.filter((b: any) =>b.slug?.toLowerCase() !== pendingRemoveBrandSlug?.toLowerCase());
            if (brand) {
              filtered.unshift({ ...brand, status: 'draft' });
            } else {
              filtered.unshift({ slug: pendingRemoveBrandSlug, name: pendingRemoveBrandName || pendingRemoveBrandSlug, status: 'draft' });
            }
            localStorage.setItem('dealstry_custom_brands', JSON.stringify(filtered));
          } catch (_) {}

          const modal = container.querySelector<HTMLElement>('#modal-brand-remove');
          if (modal) modal.style.display = 'none';
          showToast(`Brand "${pendingRemoveBrandName || pendingRemoveBrandSlug}"saved as Draft (unlisted from directory).`, 'info');
          pendingRemoveBrandSlug = null;
          pendingRemoveBrandName = null;
          renderBrandsTable();
        }
        return;
      }

      // Brand Remove Modal: Delete Permanently Action
      const modalBrandDelete = target.closest<HTMLElement>('#btn-modal-brand-delete, #btn-brand-remove-confirm');
      if (modalBrandDelete) {
        e.preventDefault();
        if (pendingRemoveBrandSlug) {
          const slugToDelete = pendingRemoveBrandSlug.toLowerCase();
          try {
            const saved = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
            const filtered = saved.filter((b: any) =>b.slug?.toLowerCase() !== slugToDelete);
            localStorage.setItem('dealstry_custom_brands', JSON.stringify(filtered));

            const deleted = JSON.parse(localStorage.getItem('dealstry_deleted_brands') || '[]');
            if (!deleted.includes(slugToDelete)) {
              deleted.push(slugToDelete);
              localStorage.setItem('dealstry_deleted_brands', JSON.stringify(deleted));
            }
          } catch (_) {}

          const modal = container.querySelector<HTMLElement>('#modal-brand-remove');
          if (modal) modal.style.display = 'none';
          showToast(`Brand "${pendingRemoveBrandName || pendingRemoveBrandSlug}"permanently deleted.`, 'error');
          pendingRemoveBrandSlug = null;
          pendingRemoveBrandName = null;
          renderBrandsTable();
        }
        return;
      }

      // Brand Design vs Live Preview Mode Switches
      const btnCbModeDesign = target.closest<HTMLElement>('#btn-cb-mode-design, #btn-return-to-brand-design');
      if (btnCbModeDesign) {
        e.preventDefault();
        switchToBrandDesign();
        return;
      }

      const btnCbModePreview = target.closest<HTMLElement>('#btn-cb-mode-preview');
      if (btnCbModePreview) {
        e.preventDefault();
        switchToBrandPreview();
        return;
      }

      const btnCbCancel = target.closest<HTMLElement>('#btn-cb-cancel');
      if (btnCbCancel) {
        e.preventDefault();
        navigateTo('brands');
        return;
      }

      // Add Category Tag in create-brand
      const btnCbAddCat = target.closest<HTMLElement>('#btn-cb-add-cat');
      if (btnCbAddCat) {
        e.preventDefault();
        const inputNewCat = container.querySelector<HTMLInputElement>('#input-cb-new-cat');
        const catVal = inputNewCat?.value.trim();
        if (catVal) {
          const tagsBox = container.querySelector<HTMLElement>('#cb-category-tags-container');
          if (tagsBox) {
            const span = document.createElement('span');
            span.className = 'badge badge-purple';
            span.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;');
            span.innerHTML = `${catVal} <span class="remove-brand-cat-tag"style="cursor:pointer;">&times;</span>`;
            tagsBox.appendChild(span);
          }
          if (inputNewCat) inputNewCat.value = '';
        }
        return;
      }

      const removeBrandCatTag = target.closest<HTMLElement>('.remove-brand-cat-tag');
      if (removeBrandCatTag) {
        e.preventDefault();
        removeBrandCatTag.closest('.badge')?.remove();
        return;
      }

      // Add Bank Offer in create-brand
      const btnCbAddBankOffer = target.closest<HTMLElement>('#btn-cb-add-bank-offer');
      if (btnCbAddBankOffer) {
        e.preventDefault();
        const bankBox = container.querySelector<HTMLElement>('#cb-bank-offers-container');
        if (bankBox) {
          const row = document.createElement('div');
          row.className = 'cb-bank-offer-row';
          row.setAttribute('style', 'background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;margin-bottom:12px;animation:fadeIn 0.2s ease;');
          row.innerHTML = `
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;">&times;</button>
            <div class="form-grid"style="grid-template-columns:1fr 1fr 1fr;gap:12px;">
              <div class="form-group"><label class="form-label">Bank Provider</label><input type="text"class="form-input cb-bank-input"placeholder="e.g. ICICI Bank" /></div>
              <div class="form-group"><label class="form-label">Card Type</label><input type="text"class="form-input cb-card-input"placeholder="Credit Cards" /></div>
              <div class="form-group"><label class="form-label">Discount Badge</label><input type="text"class="form-input cb-disc-input"placeholder="FLAT 15% OFF" /></div>
              <div class="form-group"style="grid-column:span 2;"><label class="form-label">Offer Title</label><input type="text"class="form-input cb-title-input"placeholder="Instant Savings Title" /></div>
              <div class="form-group"><label class="form-label">Min Spend</label><input type="text"class="form-input cb-spend-input"placeholder="₹1,999" /></div>
            </div>
          `;
          bankBox.appendChild(row);
        }
        return;
      }

      // Add FAQ in create-brand
      const btnCbAddFaq = target.closest<HTMLElement>('#btn-cb-add-faq');
      if (btnCbAddFaq) {
        e.preventDefault();
        const faqsBox = container.querySelector<HTMLElement>('#cb-faqs-container');
        if (faqsBox) {
          const row = document.createElement('div');
          row.className = 'cb-faq-row';
          row.setAttribute('style', 'background:var(--n50);border:1px solid var(--n200);border-radius:var(--r-sm);padding:14px;position:relative;margin-bottom:12px;animation:fadeIn 0.2s ease;');
          row.innerHTML = `
            <button type="button"class="row-delete-btn"style="position:absolute;top:10px;right:10px;background:none;border:none;cursor:pointer;color:var(--n400);font-size:16px;">&times;</button>
            <div style="margin-bottom:8px;"><label class="form-label">Question</label><input type="text"class="form-input cb-faq-q"placeholder="e.g. Are products authentic?" /></div>
            <div><label class="form-label">Answer</label><textarea class="form-textarea cb-faq-a"rows="2"placeholder="FAQ Answer explanation..."></textarea></div>
          `;
          faqsBox.appendChild(row);
        }
        return;
      }

      // Handle Save as Draft Brand button click
      const btnSaveBrandDraft = target.closest<HTMLButtonElement>('#btn-save-brand-draft');
      if (btnSaveBrandDraft) {
        e.preventDefault();
        const brandData = { ...getBrandFormData(), status: 'draft' };
        try {
          const saved = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
          const targetSlug = editingBrandSlug ? editingBrandSlug.toLowerCase() : brandData.slug.toLowerCase();
          const filtered = saved.filter((b: any) =>b.slug?.toLowerCase() !== targetSlug && b.slug?.toLowerCase() !== brandData.slug.toLowerCase());
          filtered.unshift(brandData);
          localStorage.setItem('dealstry_custom_brands', JSON.stringify(filtered));
        } catch (_) {}
        const wasEditing = Boolean(editingBrandSlug);
        editingBrandSlug = null;
        resetCreateBrandForm();
        showToast(`Brand draft "${brandData.name}"saved!`, 'success');
        navigateTo('brands');
        renderBrandsTable();
        return;
      }

      // Handle Save & Publish / Save & Update Brand button click
      const saveBrandBtn = target.closest<HTMLButtonElement>('#btn-save-new-brand');
      if (saveBrandBtn) {
        e.preventDefault();
        const brandData = { ...getBrandFormData(), status: 'active' };

        const nameInput = container.querySelector<HTMLInputElement>('#input-cb-name');
        if (!brandData.name || brandData.name === 'New Brand') {
          nameInput?.focus();
          showToast('Please enter a Brand Name', 'error');
          return;
        }

        try {
          const saved = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
          const targetSlug = editingBrandSlug ? editingBrandSlug.toLowerCase() : brandData.slug.toLowerCase();
          const filtered = saved.filter((b: any) =>b.slug?.toLowerCase() !== targetSlug && b.slug?.toLowerCase() !== brandData.slug.toLowerCase());
          filtered.unshift(brandData);
          localStorage.setItem('dealstry_custom_brands', JSON.stringify(filtered));

          const deleted = JSON.parse(localStorage.getItem('dealstry_deleted_brands') || '[]');
          const newDeleted = deleted.filter((d: string) =>d !== brandData.slug.toLowerCase());
          localStorage.setItem('dealstry_deleted_brands', JSON.stringify(newDeleted));
        } catch (err) {
          console.error('Failed to save brand to localStorage', err);
        }

        const wasEditing = Boolean(editingBrandSlug);
        editingBrandSlug = null;
        resetCreateBrandForm();

        showToast(`Brand "${brandData.name}" ${wasEditing ? 'updated successfully' : 'published'}!`, 'success');
        navigateTo('brands');
        renderBrandsTable();
        return;
      }

      // Alphabet Filter for Categories
      const catAlphaBtn = target.closest<HTMLButtonElement>('.category-alpha-btn');
      if (catAlphaBtn) {
        e.preventDefault();
        const letter = catAlphaBtn.dataset.letter || 'ALL';
        currentCategoryAlphabet = letter;
        renderCategoriesTable();
        return;
      }

      // Reset categories filter
      const btnResetCat = target.closest<HTMLButtonElement>('#btn-reset-categories-filter') || target.closest<HTMLButtonElement>('#btn-empty-reset-categories');
      if (btnResetCat) {
        e.preventDefault();
        currentCategoryAlphabet = 'ALL';
        categoriesSearchQuery = '';
        categoriesStatusFilter = 'all';
        categoriesDeptFilter = 'all';
        categoriesPlacementFilter = 'all';
        const sInp = container.querySelector<HTMLInputElement>('#categories-table-search');
        if (sInp) sInp.value = '';
        const stSel = container.querySelector<HTMLSelectElement>('#categories-table-status-filter');
        if (stSel) stSel.value = 'all';
        const dpSel = container.querySelector<HTMLSelectElement>('#categories-table-dept-filter');
        if (dpSel) dpSel.value = 'all';
        const tpSel = container.querySelector<HTMLSelectElement>('#categories-table-type-filter');
        if (tpSel) tpSel.value = 'all';
        renderCategoriesTable();
        return;
      }

      // Edit Category button
      const btnEditCat = target.closest<HTMLButtonElement>('.btn-edit-category');
      if (btnEditCat) {
        e.preventDefault();
        const slug = btnEditCat.dataset.slug;
        if (slug) editCategory(slug);
        return;
      }

      // Delete Category button
      const btnDelCat = target.closest<HTMLButtonElement>('.btn-delete-category');
      if (btnDelCat) {
        e.preventDefault();
        pendingRemoveCategorySlug = btnDelCat.dataset.slug || null;
        pendingRemoveCategoryName = btnDelCat.dataset.name || pendingRemoveCategorySlug;
        const nameEl = container.querySelector<HTMLElement>('#delete-category-name');
        if (nameEl && pendingRemoveCategoryName) nameEl.textContent = pendingRemoveCategoryName;
        const modal = container.querySelector<HTMLElement>('#modal-delete-category');
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Cancel delete modal
      const btnCancelDelCat = target.closest<HTMLButtonElement>('#btn-cancel-delete-category');
      if (btnCancelDelCat) {
        e.preventDefault();
        pendingRemoveCategorySlug = null;
        const modal = container.querySelector<HTMLElement>('#modal-delete-category');
        if (modal) modal.style.display = 'none';
        return;
      }

      // Confirm delete category
      const btnConfirmDelCat = target.closest<HTMLButtonElement>('#btn-confirm-delete-category');
      if (btnConfirmDelCat && pendingRemoveCategorySlug) {
        e.preventDefault();
        const targetSlug = pendingRemoveCategorySlug;
        const allCats = getCombinedCategories();
        const updated = allCats.filter((c) =>c.categorySlug !== targetSlug);
        saveCombinedCategories(updated);
        pendingRemoveCategorySlug = null;
        const modal = container.querySelector<HTMLElement>('#modal-delete-category');
        if (modal) modal.style.display = 'none';
        renderCategoriesTable();
        showToast('Category successfully deleted', 'info');
        return;
      }

      // Category status toggle
      const catStatusBtn = target.closest<HTMLElement>('.cat-status-toggle');
      if (catStatusBtn) {
        e.preventDefault();
        e.stopPropagation();
        const slug = catStatusBtn.dataset.slug;
        if (slug) {
          const allCats = getCombinedCategories();
          const targetCat = allCats.find((c) =>c.categorySlug === slug);
          if (targetCat) {
            const currentIsInactive = targetCat.status === 'draft' || targetCat.status === 'inactive';
            const newStatus = currentIsInactive ? 'active' : 'inactive';
            targetCat.status = newStatus;
            saveCombinedCategories(allCats);
            renderCategoriesTable();
            showToast(`Category "${targetCat.categoryName}"is now ${newStatus === 'active' ? 'Active' : 'Inactive'}.`, newStatus === 'active' ? 'success' : 'info');
          }
        }
        return;
      }

      // Category Mode Switcher
      const btnCcModeDesign = target.closest<HTMLButtonElement>('#btn-cc-mode-design');
      if (btnCcModeDesign) {
        e.preventDefault();
        btnCcModeDesign.style.background = 'var(--n0)';
        btnCcModeDesign.style.color = 'var(--n900)';
        const previewBtn = container.querySelector<HTMLButtonElement>('#btn-cc-mode-preview');
        if (previewBtn) { previewBtn.style.background = 'transparent'; previewBtn.style.color = 'var(--n600)'; }
        const designBox = container.querySelector<HTMLElement>('#cc-design-form-container');
        if (designBox) designBox.style.display = 'grid';
        const previewBox = container.querySelector<HTMLElement>('#cc-preview-container');
        if (previewBox) previewBox.style.display = 'none';
        return;
      }

      const btnCcModePreview = target.closest<HTMLButtonElement>('#btn-cc-mode-preview');
      if (btnCcModePreview) {
        e.preventDefault();
        btnCcModePreview.style.background = 'var(--n0)';
        btnCcModePreview.style.color = 'var(--n900)';
        const designBtn = container.querySelector<HTMLButtonElement>('#btn-cc-mode-design');
        if (designBtn) { designBtn.style.background = 'transparent'; designBtn.style.color = 'var(--n600)'; }
        const designBox = container.querySelector<HTMLElement>('#cc-design-form-container');
        if (designBox) designBox.style.display = 'none';
        const previewBox = container.querySelector<HTMLElement>('#cc-preview-container');
        if (previewBox) {
          previewBox.style.display = 'block';
          const slugInp = container.querySelector<HTMLInputElement>('#input-cc-slug');
          const slug = slugInp?.value.trim() || 'electronics';
          const iframe = container.querySelector<HTMLIFrameElement>('#cc-category-preview-iframe');
          if (iframe) iframe.src = `/categories/${slug}`;
          const label = container.querySelector<HTMLElement>('#cc-preview-url-label');
          if (label) label.textContent = `/categories/${slug}`;
        }
        return;
      }

      // Add Subcategory Tag
      const btnAddSubcat = target.closest<HTMLButtonElement>('#btn-cc-add-subcat');
      if (btnAddSubcat) {
        e.preventDefault();
        const inp = container.querySelector<HTMLInputElement>('#input-cc-new-subcat');
        const val = inp?.value.trim();
        if (val && !editingCategorySubcats.includes(val)) {
          editingCategorySubcats.push(val);
          renderCategorySubcatChips();
          if (inp) inp.value = '';
        }
        return;
      }

      // Remove Subcategory Tag
      const removeSubcatBtn = target.closest<HTMLElement>('.remove-cc-subcat');
      if (removeSubcatBtn) {
        e.preventDefault();
        const idx = parseInt(removeSubcatBtn.dataset.index || '-1', 10);
        if (idx >= 0) {
          editingCategorySubcats.splice(idx, 1);
          renderCategorySubcatChips();
        }
        return;
      }

      // Subcategory Preset Tag
      const subcatPresetBtn = target.closest<HTMLButtonElement>('.cc-subcat-preset');
      if (subcatPresetBtn) {
        e.preventDefault();
        const sub = subcatPresetBtn.dataset.sub;
        if (sub && !editingCategorySubcats.includes(sub)) {
          editingCategorySubcats.push(sub);
          renderCategorySubcatChips();
          showToast(`Added "${sub}"`, 'info');
        }
        return;
      }

      // Icon Selector Choice
      const iconChoiceBtn = target.closest<HTMLButtonElement>('.cc-icon-choice');
      if (iconChoiceBtn) {
        e.preventDefault();
        container.querySelectorAll('.cc-icon-choice').forEach((b) => {
          (b as HTMLElement).style.borderColor = '';
          (b as HTMLElement).style.background = '';
          (b as HTMLElement).style.color = '';
        });
        iconChoiceBtn.style.borderColor = 'var(--primary)';
        iconChoiceBtn.style.background = 'var(--primary-50)';
        iconChoiceBtn.style.color = 'var(--primary)';
        const iconName = iconChoiceBtn.dataset.icon;
        const iconInp = container.querySelector<HTMLInputElement>('#input-cc-icon');
        if (iconInp && iconName) iconInp.value = iconName;
        return;
      }

      // Cancel Category Builder
      const btnCcCancel = target.closest<HTMLButtonElement>('#btn-cc-cancel');
      if (btnCcCancel) {
        e.preventDefault();
        navigateTo('categories');
        return;
      }

      // Save as Draft Category
      const btnSaveCatDraft = target.closest<HTMLButtonElement>('#btn-save-category-draft');
      if (btnSaveCatDraft) {
        e.preventDefault();
        const catData = { ...getCategoryFormData(), status: 'draft'as const };
        const allCats = getCombinedCategories();
        const filtered = allCats.filter((c) =>c.categorySlug !== catData.categorySlug && c.categorySlug !== (editingCategorySlug || ''));
        filtered.unshift(catData);
        saveCombinedCategories(filtered);
        editingCategorySlug = null;
        showToast(`Category draft "${catData.categoryName}"saved!`, 'success');
        navigateTo('categories');
        renderCategoriesTable();
        return;
      }

      // Save & Publish Category
      const btnSaveNewCat = target.closest<HTMLButtonElement>('#btn-save-new-category');
      if (btnSaveNewCat) {
        e.preventDefault();
        const catData = { ...getCategoryFormData(), status: 'active'as const };
        if (!catData.categoryName || catData.categoryName === 'New Category') {
          showToast('Please enter a Category Name', 'error');
          container.querySelector<HTMLInputElement>('#input-cc-name')?.focus();
          return;
        }

        const allCats = getCombinedCategories();
        const filtered = allCats.filter((c) =>c.categorySlug !== catData.categorySlug && c.categorySlug !== (editingCategorySlug || ''));
        filtered.unshift(catData);
        saveCombinedCategories(filtered);
        const wasEditing = Boolean(editingCategorySlug);
        editingCategorySlug = null;
        showToast(`Category "${catData.categoryName}" ${wasEditing ? 'updated' : 'published'} successfully!`, 'success');
        navigateTo('categories');
        renderCategoriesTable();
        return;
      }

      // =========================================================================
      // SUBMISSIONS: SUBMIT DEAL / COUPON MODAL HANDLERS
      // =========================================================================
      const btnOpenSubmitDealCoupon = target.closest<HTMLElement>('#btn-submit-deal-coupon');
      if (btnOpenSubmitDealCoupon) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-submit-deal-coupon');
        if (modal) {
          modal.style.display = 'flex';
          const titleInp = container.querySelector<HTMLInputElement>('#sub-input-title');
          if (titleInp) setTimeout(() =>titleInp.focus(), 50);
        }
        return;
      }

      const btnCloseSubmitDealCoupon = target.closest<HTMLElement>('#btn-modal-submit-close-x, #btn-modal-submit-cancel');
      if (btnCloseSubmitDealCoupon) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-submit-deal-coupon');
        if (modal) modal.style.display = 'none';
        return;
      }

      const btnResetSubmissionsFilter = target.closest<HTMLElement>('#btn-submissions-reset-filter');
      if (btnResetSubmissionsFilter) {
        e.preventDefault();
        const sel = container.querySelector<HTMLSelectElement>('#submissions-status-filter');
        if (sel) {
          sel.value = 'all';
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        return;
      }

      const btnSubTypeDeal = target.closest<HTMLElement>('#btn-sub-type-deal');
      if (btnSubTypeDeal) {
        e.preventDefault();
        currentSubmissionType = 'deal';
        const dealBtn = container.querySelector<HTMLElement>('#btn-sub-type-deal');
        const couponBtn = container.querySelector<HTMLElement>('#btn-sub-type-coupon');
        const dealGroup = container.querySelector<HTMLElement>('#sub-group-deal');
        const couponGroup = container.querySelector<HTMLElement>('#sub-group-coupon');
        if (dealBtn) {
          dealBtn.style.border = '2px solid var(--primary)';
          dealBtn.style.background = 'var(--primary-50)';
          dealBtn.style.color = 'var(--primary)';
          dealBtn.style.fontWeight = '800';
        }
        if (couponBtn) {
          couponBtn.style.border = '1px solid var(--n200)';
          couponBtn.style.background = '#fff';
          couponBtn.style.color = 'var(--n700)';
          couponBtn.style.fontWeight = '700';
        }
        if (dealGroup) dealGroup.style.display = 'grid';
        if (couponGroup) couponGroup.style.display = 'none';
        return;
      }

      const btnSubTypeCoupon = target.closest<HTMLElement>('#btn-sub-type-coupon');
      if (btnSubTypeCoupon) {
        e.preventDefault();
        currentSubmissionType = 'coupon';
        const dealBtn = container.querySelector<HTMLElement>('#btn-sub-type-deal');
        const couponBtn = container.querySelector<HTMLElement>('#btn-sub-type-coupon');
        const dealGroup = container.querySelector<HTMLElement>('#sub-group-deal');
        const couponGroup = container.querySelector<HTMLElement>('#sub-group-coupon');
        if (couponBtn) {
          couponBtn.style.border = '2px solid var(--primary)';
          couponBtn.style.background = 'var(--primary-50)';
          couponBtn.style.color = 'var(--primary)';
          couponBtn.style.fontWeight = '800';
        }
        if (dealBtn) {
          dealBtn.style.border = '1px solid var(--n200)';
          dealBtn.style.background = '#fff';
          dealBtn.style.color = 'var(--n700)';
          dealBtn.style.fontWeight = '700';
        }
        if (dealGroup) dealGroup.style.display = 'none';
        if (couponGroup) couponGroup.style.display = 'grid';
        return;
      }

      const btnConfirmSubmitDealCoupon = target.closest<HTMLElement>('#btn-confirm-submit-deal-coupon');
      if (btnConfirmSubmitDealCoupon) {
        e.preventDefault();
        const title = container.querySelector<HTMLInputElement>('#sub-input-title')?.value.trim();
        const store = container.querySelector<HTMLSelectElement>('#sub-input-store')?.value || 'Amazon India';
        const category = container.querySelector<HTMLSelectElement>('#sub-input-category')?.value || 'General';
        const url = container.querySelector<HTMLInputElement>('#sub-input-url')?.value.trim() || 'https://www.dealstry.com';
        const desc = container.querySelector<HTMLTextAreaElement>('#sub-input-desc')?.value.trim() || '';
        const username = container.querySelector<HTMLInputElement>('#sub-input-username')?.value.trim() || 'admin_curator';
        const autoApprove = container.querySelector<HTMLInputElement>('#sub-input-auto-approve')?.checked || false;

        if (!title) {
          showToast('Please enter a Deal / Coupon title', 'error');
          return;
        }

        let mrp = '';
        let salePrice = '';
        let discount = '';
        let code = '';
        let couponDiscount = '';

        if (currentSubmissionType === 'deal') {
          mrp = container.querySelector<HTMLInputElement>('#sub-input-mrp')?.value.trim() || '';
          salePrice = container.querySelector<HTMLInputElement>('#sub-input-sale-price')?.value.trim() || '';
          discount = container.querySelector<HTMLInputElement>('#sub-input-discount')?.value.trim() || '';
          if (!salePrice) {
            showToast('Please enter the Deal / Sale Price', 'error');
            return;
          }
        } else {
          code = container.querySelector<HTMLInputElement>('#sub-input-code')?.value.trim().toUpperCase() || '';
          couponDiscount = container.querySelector<HTMLInputElement>('#sub-input-coupon-discount')?.value.trim() || '';
          if (!code) {
            showToast('Please enter a Promo / Voucher Code', 'error');
            return;
          }
        }

        const newId = 'sub-' + Date.now();
        const status = autoApprove ? 'approved' : 'pending';

        const newItem = document.createElement('div');
        newItem.className = 'submission-item';
        newItem.dataset.submissionId = newId;
        newItem.dataset.status = status;
        newItem.style.animation = 'fadeIn 0.3s ease';

        const priceDisplay = currentSubmissionType === 'coupon' ? `
          <span>Code: <strong style="color:var(--primary)">${code}</strong></span>
          <span>Offer: <strong style="color:var(--n700)">${couponDiscount || 'Special Discount'}</strong></span>
          <span>Type: <strong style="color:var(--n700)">Coupon</strong></span>
        ` : `
          ${mrp ? `<span>Original: <strong style="color:var(--n700)">₹${Number(mrp).toLocaleString()}</strong></span>` : ''}
          <span>Sale: <strong style="color:var(--primary)">₹${Number(salePrice).toLocaleString()}</strong></span>
          ${discount ? `<span>Discount: <strong style="color:var(--success-600)">${discount}</strong></span>` : ''}
          <span>Type: <strong style="color:var(--n700)">Deal</strong></span>
        `;

        const actionButtons = status === 'approved' ? `
          <span class="badge badge-green"style="font-size:12px;padding:6px 12px;font-weight:700;">✓ Approved &amp; Published</span>
        ` : `
          <button type="button"class="btn btn-primary btn-sm btn-sub-approve"data-sub-id="${newId}">
            <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            Approve &amp; Publish
          </button>
          <button type="button"class="btn btn-danger btn-sm btn-sub-reject"data-sub-id="${newId}">
            <svg class="icon icon-sm"viewBox="0 0 24 24"><line x1="18"y1="6"x2="6"y2="18"/><line x1="6"y1="6"x2="18"y2="18"/></svg>
            Reject
          </button>
          <a href="${url}"target="_blank"class="btn btn-ghost btn-sm">View Link</a>
        `;

        newItem.innerHTML = `
          <div class="submission-head">
            <div>
              <div class="submission-title">${title}</div>
              <div class="submission-meta">
                <span><svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12"cy="7"r="4"/></svg> ${username}</span>
                <span><svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg> ${store}</span>
                <span><svg class="icon icon-sm"viewBox="0 0 24 24"><circle cx="12"cy="12"r="10"/><polyline points="12 6 12 12 16 14"/></svg>Just now</span>
              </div>
            </div>
            <span class="status ${status === 'approved' ? 'status-active' : 'status-pending'}">
              <span class="status-dot"style="background:${status === 'approved' ? '#10b981' : '#3b82f6'}"></span>
              ${status === 'approved' ? 'Approved' : 'Pending'}
            </span>
          </div>
          <div class="submission-body">
            ${desc || (currentSubmissionType === 'coupon' ? `User submitted promo code: <code style="background:var(--primary-50);color:var(--primary-600);padding:2px 8px;border-radius:4px;font-family:var(--font-mono);font-weight:700">${code}</code>for ${store}.` : `User submitted hot price drop at ${store}.`)}
          </div>
          <div style="display:flex;gap:20px;font-size:12px;color:var(--n500);margin-bottom:12px;">
            ${priceDisplay}
          </div>
          <div class="submission-actions">
            ${actionButtons}
          </div>
        `;

        const listContainer = container.querySelector<HTMLElement>('#submissions-list-container');
        if (listContainer) {
          listContainer.prepend(newItem);
        }

        // Update stats
        if (status === 'pending') {
          const pendingStat = container.querySelector<HTMLElement>('#submissions-stat-pending');
          const pendingFilterCount = container.querySelector<HTMLElement>('#submissions-filter-pending-count');
          const navBadge = container.querySelector<HTMLElement>('.nav-item[data-page="submissions"] .nav-badge');
          const panelSubtitle = container.querySelector<HTMLElement>('#submissions-panel-subtitle');
          const currentCount = parseInt(pendingStat?.textContent || '4', 10);
          const newCount = currentCount + 1;
          if (pendingStat) pendingStat.textContent = `${newCount}`;
          if (pendingFilterCount) pendingFilterCount.textContent = `${newCount}`;
          if (navBadge) navBadge.textContent = `${newCount}`;
          if (panelSubtitle) panelSubtitle.textContent = `${newCount} submissions awaiting review`;
        } else {
          const approvedStat = container.querySelector<HTMLElement>('#submissions-stat-approved');
          const curApproved = parseInt(approvedStat?.textContent || '18', 10);
          if (approvedStat) approvedStat.textContent = `${curApproved + 1}`;
        }

        // Reset inputs
        const titleInp = container.querySelector<HTMLInputElement>('#sub-input-title');
        const urlInp = container.querySelector<HTMLInputElement>('#sub-input-url');
        const mrpInp = container.querySelector<HTMLInputElement>('#sub-input-mrp');
        const saleInp = container.querySelector<HTMLInputElement>('#sub-input-sale-price');
        const discInp = container.querySelector<HTMLInputElement>('#sub-input-discount');
        const codeInp = container.querySelector<HTMLInputElement>('#sub-input-code');
        const cDiscInp = container.querySelector<HTMLInputElement>('#sub-input-coupon-discount');
        const descInp = container.querySelector<HTMLTextAreaElement>('#sub-input-desc');
        if (titleInp) titleInp.value = '';
        if (urlInp) urlInp.value = '';
        if (mrpInp) mrpInp.value = '';
        if (saleInp) saleInp.value = '';
        if (discInp) discInp.value = '';
        if (codeInp) codeInp.value = '';
        if (cDiscInp) cDiscInp.value = '';
        if (descInp) descInp.value = '';

        const modal = container.querySelector<HTMLElement>('#modal-submit-deal-coupon');
        if (modal) modal.style.display = 'none';

        showToast(autoApprove ? 'Deal/Coupon submitted and published live!' : 'Deal/Coupon submitted for review successfully!', 'success');
        return;
      }


      // =========================================================================
      // SUBMIT DEAL / COUPON FULL PAGE ACTIONS
      // =========================================================================
      // Open Submit Deal / Coupon Page from Submissions
      const btnOpenSubmitPage = target.closest<HTMLElement>('#btn-submit-deal-coupon');
      if (btnOpenSubmitPage) {
        e.preventDefault();
        navigateTo('submit-deal-coupon');
        return;
      }

      // Back / Cancel button from Submit Deal/Coupon Page
      const btnBackFromSubmitPage = target.closest<HTMLElement>('#btn-submit-page-back, #btn-submit-page-cancel');
      if (btnBackFromSubmitPage) {
        e.preventDefault();
        if (unifiedPageContext === 'deals') {
          editingDealIdForUnified = null;
          navigateTo('deals');
        } else if (unifiedPageContext === 'coupons') {
          editingCouponIdForUnified = null;
          navigateTo('coupons');
        } else {
          navigateTo('submissions');
        }
        return;
      }

      // Switch to Deal mode
      const btnModeDeal = target.closest<HTMLElement>('#btn-submit-mode-deal');
      if (btnModeDeal) {
        e.preventDefault();
        submitPageMode = 'deal';
        const dealBtn = container.querySelector<HTMLElement>('#btn-submit-mode-deal');
        const couponBtn = container.querySelector<HTMLElement>('#btn-submit-mode-coupon');
        const dealPanel = container.querySelector<HTMLElement>('#submit-panel-deal');
        const couponPanel = container.querySelector<HTMLElement>('#submit-panel-coupon');
        if (dealBtn) {
          dealBtn.style.border = '2px solid var(--primary)';
          dealBtn.style.background = 'var(--primary-50)';
          dealBtn.style.color = 'var(--primary)';
          dealBtn.style.fontWeight = '800';
        }
        if (couponBtn) {
          couponBtn.style.border = '1px solid var(--n200)';
          couponBtn.style.background = '#fff';
          couponBtn.style.color = 'var(--n700)';
          couponBtn.style.fontWeight = '700';
        }
        if (dealPanel) dealPanel.style.display = 'block';
        if (couponPanel) couponPanel.style.display = 'none';
        updateSubmitLivePreview();
        return;
      }

      // Switch to Coupon mode
      const btnModeCoupon = target.closest<HTMLElement>('#btn-submit-mode-coupon');
      if (btnModeCoupon) {
        e.preventDefault();
        submitPageMode = 'coupon';
        const dealBtn = container.querySelector<HTMLElement>('#btn-submit-mode-deal');
        const couponBtn = container.querySelector<HTMLElement>('#btn-submit-mode-coupon');
        const dealPanel = container.querySelector<HTMLElement>('#submit-panel-deal');
        const couponPanel = container.querySelector<HTMLElement>('#submit-panel-coupon');
        if (couponBtn) {
          couponBtn.style.border = '2px solid var(--primary)';
          couponBtn.style.background = 'var(--primary-50)';
          couponBtn.style.color = 'var(--primary)';
          couponBtn.style.fontWeight = '800';
        }
        if (dealBtn) {
          dealBtn.style.border = '1px solid var(--n200)';
          dealBtn.style.background = '#fff';
          dealBtn.style.color = 'var(--n700)';
          dealBtn.style.fontWeight = '700';
        }
        if (dealPanel) dealPanel.style.display = 'none';
        if (couponPanel) couponPanel.style.display = 'block';
        updateSubmitLivePreview();
        return;
      }

      // Quick-Add Store: Open Modal
      const btnOpenQuickStore = target.closest<HTMLElement>('#btn-quick-store-open');
      if (btnOpenQuickStore) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-quick-add-store');
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Quick-Add Brand: Open Modal
      const btnOpenQuickBrand = target.closest<HTMLElement>('#btn-quick-brand-open');
      if (btnOpenQuickBrand) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-quick-add-brand');
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Quick-Add Category: Open Modal
      const btnOpenQuickCat = target.closest<HTMLElement>('#btn-quick-category-open');
      if (btnOpenQuickCat) {
        e.preventDefault();
        const modal = container.querySelector<HTMLElement>('#modal-quick-add-category');
        if (modal) modal.style.display = 'flex';
        return;
      }

      // Close Quick-Add Modals
      const btnCloseQuickModal = target.closest<HTMLElement>('.btn-quick-close');
      if (btnCloseQuickModal) {
        e.preventDefault();
        const modalId = btnCloseQuickModal.dataset.modal;
        if (modalId) {
          const m = container.querySelector<HTMLElement>('#' + modalId);
          if (m) m.style.display = 'none';
        }
        return;
      }

      // Quick-Add Store: Save Store
      const btnSaveQuickStore = target.closest<HTMLElement>('#btn-save-quick-store');
      if (btnSaveQuickStore) {
        e.preventDefault();
        const name = container.querySelector<HTMLInputElement>('#quick-store-name')?.value.trim();
        const url = container.querySelector<HTMLInputElement>('#quick-store-url')?.value.trim();
        const cat = container.querySelector<HTMLInputElement>('#quick-store-category')?.value.trim() || 'General';
        const cashback = container.querySelector<HTMLInputElement>('#quick-store-cashback')?.value.trim() || 'Up to 5% Rewards';

        if (!name) {
          showToast('Please enter a store name', 'error');
          return;
        }

        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const newStore = {
          id: slug,
          name,
          slug,
          websiteUrl: url || 'https://www.' + slug + '.com',
          category: cat,
          cashbackRate: cashback,
          categoryTags: [cat, 'Top Deals'],
          brandsList: ['All Brands'],
          featured: true,
          status: 'active',
          activeOffersCount: 1,
          activeCodesCount: 1,
          rating: 4.8,
          logo: '',
          banner: ''
        };

        try {
          const custom = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
          custom.unshift(newStore);
          localStorage.setItem('dealstry_custom_stores', JSON.stringify(custom));
        } catch (_) {}

        populateSubmitPageDropdowns();
        const storeSel = container.querySelector<HTMLSelectElement>('#submit-page-store');
        if (storeSel) storeSel.value = name;

        const modal = container.querySelector<HTMLElement>('#modal-quick-add-store');
        if (modal) modal.style.display = 'none';

        // Clear quick store inputs
        const nameInp = container.querySelector<HTMLInputElement>('#quick-store-name');
        if (nameInp) nameInp.value = '';
        const urlInp = container.querySelector<HTMLInputElement>('#quick-store-url');
        if (urlInp) urlInp.value = '';

        showToast(`Store "${name}"added to database and selected!`, 'success');
        updateSubmitLivePreview();
        return;
      }

      // Quick-Add Brand: Save Brand
      const btnSaveQuickBrand = target.closest<HTMLElement>('#btn-save-quick-brand');
      if (btnSaveQuickBrand) {
        e.preventDefault();
        const name = container.querySelector<HTMLInputElement>('#quick-brand-name')?.value.trim();
        const url = container.querySelector<HTMLInputElement>('#quick-brand-url')?.value.trim();
        const cat = container.querySelector<HTMLInputElement>('#quick-brand-category')?.value.trim() || 'General';

        if (!name) {
          showToast('Please enter a brand name', 'error');
          return;
        }

        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const newBrand = {
          id: slug,
          name,
          slug,
          websiteUrl: url || 'https://www.' + slug + '.com',
          category: cat,
          featured: true,
          status: 'active',
          logo: '',
          banner: '',
          desc: `${name} official store offers and verified discounts.`
        };

        try {
          const custom = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
          custom.unshift(newBrand);
          localStorage.setItem('dealstry_custom_brands', JSON.stringify(custom));
        } catch (_) {}

        populateSubmitPageDropdowns();
        const brandSel = container.querySelector<HTMLSelectElement>('#submit-page-brand');
        if (brandSel) brandSel.value = name;

        const modal = container.querySelector<HTMLElement>('#modal-quick-add-brand');
        if (modal) modal.style.display = 'none';

        const nameInp = container.querySelector<HTMLInputElement>('#quick-brand-name');
        if (nameInp) nameInp.value = '';
        const urlInp = container.querySelector<HTMLInputElement>('#quick-brand-url');
        if (urlInp) urlInp.value = '';

        showToast(`Brand "${name}"added to database and selected!`, 'success');
        updateSubmitLivePreview();
        return;
      }

      // Quick-Add Category: Save Category
      const btnSaveQuickCategory = target.closest<HTMLElement>('#btn-save-quick-category');
      if (btnSaveQuickCategory) {
        e.preventDefault();
        const name = container.querySelector<HTMLInputElement>('#quick-category-name')?.value.trim();
        const dept = container.querySelector<HTMLInputElement>('#quick-category-dept')?.value.trim() || 'General';
        const icon = container.querySelector<HTMLInputElement>('#quick-category-icon')?.value.trim() || '';

        if (!name) {
          showToast('Please enter a category name', 'error');
          return;
        }

        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const newCat: any = {
          id: slug,
          categoryName: name,
          categorySlug: slug,
          department: dept,
          icon,
          status: 'active',
          isFeatured: true,
          subcategories: ['General Deals', 'Trending Offers']
        };

        const allCats = getCombinedCategories();
        allCats.unshift(newCat);
        saveCombinedCategories(allCats);

        populateSubmitPageDropdowns();
        const catSel = container.querySelector<HTMLSelectElement>('#submit-page-category');
        if (catSel) catSel.value = name;

        const modal = container.querySelector<HTMLElement>('#modal-quick-add-category');
        if (modal) modal.style.display = 'none';

        const nameInp = container.querySelector<HTMLInputElement>('#quick-category-name');
        if (nameInp) nameInp.value = '';

        showToast(`Category "${name}"added to database and selected!`, 'success');
        updateSubmitLivePreview();
        return;
      }

      // Media: Click dropzone triggers file dialog
      const submitDropzone = target.closest<HTMLElement>('#submit-image-dropzone');
      if (submitDropzone) {
        const fileInp = container.querySelector<HTMLInputElement>('#submit-page-image-files');
        if (fileInp) fileInp.click();
        return;
      }

      // Media: Add Image URL button
      const btnAddImgUrl = target.closest<HTMLElement>('#btn-submit-add-image-url');
      if (btnAddImgUrl) {
        e.preventDefault();
        const urlInp = container.querySelector<HTMLInputElement>('#submit-page-image-url-input');
        const urlVal = urlInp?.value.trim();
        if (!urlVal) {
          showToast('Please enter an image URL', 'error');
          return;
        }
        submitPageImages.push(urlVal);
        if (urlInp) urlInp.value = '';
        renderSubmitImageGallery();
        updateSubmitLivePreview();
        showToast('Image added to gallery!', 'success');
        return;
      }

      // Media: Remove thumbnail
      const btnRemoveThumb = target.closest<HTMLElement>('.btn-remove-thumb');
      if (btnRemoveThumb) {
        e.preventDefault();
        e.stopPropagation();
        const idx = parseInt(btnRemoveThumb.dataset.idx || '0', 10);
        if (!isNaN(idx) && idx >= 0 && idx < submitPageImages.length) {
          submitPageImages.splice(idx, 1);
          renderSubmitImageGallery();
          updateSubmitLivePreview();
        }
        return;
      }

      // Media: Click thumbnail to make primary (index 0)
      const thumb = target.closest<HTMLElement>('.submit-image-thumb');
      if (thumb && !target.closest('.btn-remove-thumb')) {
        const idx = parseInt(thumb.dataset.idx || '0', 10);
        if (!isNaN(idx) && idx >0 && idx < submitPageImages.length) {
          const [moved] = submitPageImages.splice(idx, 1);
          submitPageImages.unshift(moved);
          renderSubmitImageGallery();
          updateSubmitLivePreview();
        }
        return;
      }

      // Primary Submit Button on unified page: #btn-submit-page-save
      const btnSubmitPageSave = target.closest<HTMLElement>('#btn-submit-page-save');
      if (btnSubmitPageSave) {
        e.preventDefault();
        const title = container.querySelector<HTMLInputElement>('#submit-page-title')?.value.trim();
        const store = container.querySelector<HTMLSelectElement>('#submit-page-store')?.value || 'Amazon India';
        const brand = container.querySelector<HTMLSelectElement>('#submit-page-brand')?.value || 'General';
        const category = container.querySelector<HTMLSelectElement>('#submit-page-category')?.value || 'General';
        const url = container.querySelector<HTMLInputElement>('#submit-page-url')?.value.trim() || 'https://www.google.com';
        const desc = container.querySelector<HTMLTextAreaElement>('#submit-page-desc')?.value.trim() || '';
        const username = container.querySelector<HTMLInputElement>('#submit-page-username')?.value.trim() || 'admin_curator';
        const autoApprove = container.querySelector<HTMLInputElement>('#submit-page-auto-approve')?.checked || false;
        const primaryImage = submitPageImages[0] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';

        if (!title) {
          showToast('Please enter a Deal / Coupon title', 'error');
          container.querySelector<HTMLInputElement>('#submit-page-title')?.focus();
          return;
        }

        let mrp = '';
        let salePrice = '';
        let discount = '';
        let code = '';
        let couponHeadline = '';
        let startDate = '';
        let expireDate = '';

        if (submitPageMode === 'deal') {
          mrp = container.querySelector<HTMLInputElement>('#submit-page-mrp')?.value.trim() || '';
          salePrice = container.querySelector<HTMLInputElement>('#submit-page-sale-price')?.value.trim() || '';
          discount = container.querySelector<HTMLInputElement>('#submit-page-discount')?.value.trim() || '';
          if (!salePrice) {
            showToast('Please enter the Deal / Sale Price', 'error');
            container.querySelector<HTMLInputElement>('#submit-page-sale-price')?.focus();
            return;
          }
        } else {
          code = container.querySelector<HTMLInputElement>('#submit-page-coupon-code')?.value.trim().toUpperCase() || '';
          couponHeadline = container.querySelector<HTMLInputElement>('#submit-page-coupon-headline')?.value.trim() || '';
          startDate = container.querySelector<HTMLInputElement>('#submit-page-coupon-start-date')?.value || '';
          expireDate = container.querySelector<HTMLInputElement>('#submit-page-coupon-expire-date')?.value || '';
          const noExpiry = container.querySelector<HTMLInputElement>('#submit-page-coupon-no-expiry')?.checked;

          if (!code) {
            showToast('Please enter a Promo / Voucher Code', 'error');
            container.querySelector<HTMLInputElement>('#submit-page-coupon-code')?.focus();
            return;
          }
          if (!couponHeadline) {
            showToast('Please enter a Discount Offer Headline', 'error');
            container.querySelector<HTMLInputElement>('#submit-page-coupon-headline')?.focus();
            return;
          }
          if (!noExpiry && !expireDate) {
            showToast('Please set a Coupon Expiry Date or check "No Expiry"', 'error');
            return;
          }
        }

        // --- CONTEXT A: DEALS MANAGEMENT (?page=create-deal) ---
        if (unifiedPageContext === 'deals') {
          if (submitPageMode === 'deal') {
            const currentDeals = getCombinedDeals();
            const numSale = Number(salePrice) || 0;
            const numMrp = Number(mrp) || numSale;
            const discPercent = numMrp >0 ? Math.max(0, Math.round(((numMrp - numSale) / numMrp) * 100)) : 0;
            const storeSlug = store.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const brandSlug = brand.toLowerCase().replace(/[^a-z0-9]+/g, '-');

            if (editingDealIdForUnified) {
              const idx = currentDeals.findIndex((d) =>d.id === editingDealIdForUnified);
              if (idx !== -1) {
                currentDeals[idx] = {
                  ...currentDeals[idx],
                  title,
                  storeName: store,
                  storeSlug,
                  brandName: brand,
                  brandSlug,
                  category,
                  currentPrice: numSale,
                  mrp: numMrp,
                  discountPercentage: discPercent,
                  image: primaryImage,
                  outboundUrl: url,
                  description: desc || 'Verified price drop with instant checkout.',
                };
                saveCombinedDeals(currentDeals);
                showToast(`Deal "${title}"updated successfully!`, 'success');
              }
            } else {
              const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
              const newDeal: AdminDealItem = {
                id: 'deal-custom-' + Date.now(),
                title,
                slug,
                storeName: store,
                storeSlug,
                storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
                brandName: brand,
                brandSlug,
                category,
                dealType: 'deal',
                currentPrice: numSale,
                mrp: numMrp,
                discountPercentage: discPercent,
                couponCode: '',
                trustScore: 98,
                image: primaryImage,
                outboundUrl: url,
                description: desc || 'Verified price drop with instant checkout.',
                status: 'published',
                featured: false,
                createdAt: 'Just now',
              };
              currentDeals.unshift(newDeal);
              saveCombinedDeals(currentDeals);
              showToast(`Deal "${title}"published successfully!`, 'success');
            }

            editingDealIdForUnified = null;
            navigateTo('deals');
            renderDealsTable();
            return;
          } else {
            // User switched to Coupon mode while in deals context
            const currentCoupons = getCombinedCoupons();
            const newCoupon: AdminCouponItem = {
              id: 'coupon-custom-' + Date.now(),
              title,
              code,
              storeName: store,
              storeSlug: store.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              storeLogo: primaryImage,
              brandName: brand,
              brandSlug: brand.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              discountBadge: couponHeadline,
              offerType: 'code',
              category,
              expiryDate: expireDate || 'Ongoing',
              outboundUrl: url,
              terms: [desc || 'Valid on select catalog purchases'],
              status: 'published',
              verified: true,
              usedCount: 0,
              isExclusive: false,
            };
            currentCoupons.unshift(newCoupon);
            saveCombinedCoupons(currentCoupons);
            showToast(`Coupon "${title}"published successfully!`, 'success');
            navigateTo('coupons');
            renderCouponsTable();
            return;
          }
        }

        // --- CONTEXT B: COUPONS MANAGEMENT (?page=create-coupon) ---
        if (unifiedPageContext === 'coupons') {
          if (submitPageMode === 'coupon') {
            const currentCoupons = getCombinedCoupons();
            const storeSlug = store.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const brandSlug = brand.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            const termsArr = desc ? [desc] : ['Valid on select catalog purchases'];

            if (editingCouponIdForUnified) {
              const idx = currentCoupons.findIndex((c) =>c.id === editingCouponIdForUnified);
              if (idx !== -1) {
                currentCoupons[idx] = {
                  ...currentCoupons[idx],
                  title,
                  code,
                  discountBadge: couponHeadline,
                  storeName: store,
                  storeSlug,
                  brandName: brand,
                  brandSlug,
                  category,
                  expiryDate: expireDate || 'Ongoing',
                  outboundUrl: url,
                  terms: termsArr,
                };
                saveCombinedCoupons(currentCoupons);
                showToast(`Coupon "${title}"updated successfully!`, 'success');
              }
            } else {
              const newCoupon: AdminCouponItem = {
                id: 'coupon-custom-' + Date.now(),
                title,
                code,
                storeName: store,
                storeSlug,
                storeLogo: primaryImage,
                brandName: brand,
                brandSlug,
                discountBadge: couponHeadline,
                offerType: 'code',
                category,
                expiryDate: expireDate || 'Ongoing',
                outboundUrl: url,
                terms: termsArr,
                status: 'published',
                verified: true,
                usedCount: 0,
                isExclusive: false,
              };
              currentCoupons.unshift(newCoupon);
              saveCombinedCoupons(currentCoupons);
              showToast(`Coupon "${title}"published successfully!`, 'success');
            }

            editingCouponIdForUnified = null;
            navigateTo('coupons');
            renderCouponsTable();
            return;
          } else {
            // User switched to Deal mode while in coupons context
            const currentDeals = getCombinedDeals();
            const numSale = Number(salePrice) || 0;
            const numMrp = Number(mrp) || numSale;
            const discPercent = numMrp >0 ? Math.max(0, Math.round(((numMrp - numSale) / numMrp) * 100)) : 0;
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
            const newDeal: AdminDealItem = {
              id: 'deal-custom-' + Date.now(),
              title,
              slug,
              storeName: store,
              storeSlug: store.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              storeLogo: primaryImage,
              brandName: brand,
              brandSlug: brand.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              category,
              dealType: 'deal',
              currentPrice: numSale,
              mrp: numMrp,
              discountPercentage: discPercent,
              couponCode: '',
              trustScore: 98,
              image: primaryImage,
              outboundUrl: url,
              description: desc || 'Verified price drop with instant checkout.',
              status: 'published',
              featured: false,
              createdAt: 'Just now',
            };
            currentDeals.unshift(newDeal);
            saveCombinedDeals(currentDeals);
            showToast(`Deal "${title}"published successfully!`, 'success');
            navigateTo('deals');
            renderDealsTable();
            return;
          }
        }

        // --- CONTEXT C: SUBMISSIONS REVIEW (?page=submit-deal-coupon) ---
        const newId = 'sub-' + Date.now();
        const status = autoApprove ? 'approved' : 'pending';

        const newItem = document.createElement('div');
        newItem.className = 'submission-item';
        newItem.dataset.submissionId = newId;
        newItem.dataset.status = status;
        newItem.style.animation = 'fadeIn 0.3s ease';

        const priceDisplay = submitPageMode === 'coupon' ? `
          <span>Code: <strong style="color:var(--primary)">${code}</strong></span>
          <span>Offer: <strong style="color:var(--n700)">${couponHeadline}</strong></span>
          <span>Brand: <strong style="color:var(--primary)">${brand}</strong></span>
          <span>Type: <strong style="color:var(--n700)">Coupon</strong></span>
          ${expireDate ? `<span>Expires: <strong style="color:var(--warning-600)">${expireDate}</strong></span>` : ''}
        ` : `
          ${mrp ? `<span>Original: <strong style="color:var(--n700)">₹${Number(mrp).toLocaleString()}</strong></span>` : ''}
          <span>Sale: <strong style="color:var(--primary)">₹${Number(salePrice).toLocaleString()}</strong></span>
          ${discount ? `<span>Discount: <strong style="color:var(--success-600)">${discount}</strong></span>` : ''}
          <span>Brand: <strong style="color:var(--primary)">${brand}</strong></span>
          <span>Type: <strong style="color:var(--n700)">Deal</strong></span>
        `;

        const actionButtons = status === 'approved' ? `
          <span class="badge badge-green"style="font-size:12px;padding:6px 12px;font-weight:700;">✓ Approved &amp; Published</span>
        ` : `
          <button type="button"class="btn btn-primary btn-sm btn-sub-approve"data-sub-id="${newId}">
            <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            Approve &amp; Publish
          </button>
          <button type="button"class="btn btn-danger btn-sm btn-sub-reject"data-sub-id="${newId}">
            <svg class="icon icon-sm"viewBox="0 0 24 24"><line x1="18"y1="6"x2="6"y2="18"/><line x1="6"y1="6"x2="18"y2="18"/></svg>
            Reject
          </button>
          <a href="${url}"target="_blank"class="btn btn-ghost btn-sm">View Link</a>
        `;

        newItem.innerHTML = `
          <div class="submission-head">
            <div>
              <div class="submission-title">${title}</div>
              <div class="submission-meta">
                <span><svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12"cy="7"r="4"/></svg> ${username}</span>
                <span><svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg> ${store}</span>
                <span> ${brand}</span>
                <span><svg class="icon icon-sm"viewBox="0 0 24 24"><circle cx="12"cy="12"r="10"/><polyline points="12 6 12 12 16 14"/></svg>Just now</span>
              </div>
            </div>
            <span class="status ${status === 'approved' ? 'status-active' : 'status-pending'}">
              <span class="status-dot"style="background:${status === 'approved' ? '#10b981' : '#3b82f6'}"></span>
              ${status === 'approved' ? 'Approved' : 'Pending'}
            </span>
          </div>
          <div class="submission-body">
            ${desc || (submitPageMode === 'coupon' ? `User submitted promo code: <code style="background:var(--primary-50);color:var(--primary-600);padding:2px 8px;border-radius:4px;font-family:var(--font-mono);font-weight:700">${code}</code>for ${store}.` : `User submitted hot price drop on ${brand} at ${store}.`)}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:16px;font-size:12px;color:var(--n500);margin-bottom:12px;">
            ${priceDisplay}
          </div>
          <div class="submission-actions">
            ${actionButtons}
          </div>
        `;

        const listContainer = container.querySelector<HTMLElement>('#submissions-list-container');
        if (listContainer) {
          listContainer.prepend(newItem);
        }

        // Update stats
        if (status === 'pending') {
          const pendingStat = container.querySelector<HTMLElement>('#submissions-stat-pending');
          const pendingFilterCount = container.querySelector<HTMLElement>('#submissions-filter-pending-count');
          const navBadge = container.querySelector<HTMLElement>('.nav-item[data-page="submissions"] .nav-badge');
          const panelSubtitle = container.querySelector<HTMLElement>('#submissions-panel-subtitle');
          const currentCount = parseInt(pendingStat?.textContent || '4', 10);
          const newCount = currentCount + 1;
          if (pendingStat) pendingStat.textContent = `${newCount}`;
          if (pendingFilterCount) pendingFilterCount.textContent = `${newCount}`;
          if (navBadge) navBadge.textContent = `${newCount}`;
          if (panelSubtitle) panelSubtitle.textContent = `${newCount} submissions awaiting review`;
        } else {
          const approvedStat = container.querySelector<HTMLElement>('#submissions-stat-approved');
          const curApproved = parseInt(approvedStat?.textContent || '18', 10);
          if (approvedStat) approvedStat.textContent = `${curApproved + 1}`;
        }

        showToast(autoApprove ? 'Deal/Coupon submitted and published live!' : 'Deal/Coupon submitted for review successfully!', 'success');
        navigateTo('submissions');
        return;
      }

      // Handle general button clicks
      const button = target.closest<HTMLButtonElement>('button, a');
      if (button) {
        const text = button.textContent?.trim().toLowerCase() || '';
        // Deals Management: Import, Export, Download Template, Create Deal
        if (button.id === 'btn-deals-import') {
          e.preventDefault();
          const modal = container.querySelector<HTMLElement>('#modal-import-deals');
          if (modal) modal.style.display = 'flex';
          return;
        }

        if (button.id === 'btn-deals-export') {
          e.preventDefault();
          const modal = container.querySelector<HTMLElement>('#modal-export-deals');
          if (modal) {
            modal.style.display = 'flex';
            const checklist = container.querySelector<HTMLElement>('#deals-export-checklist');
            if (checklist) {
              const all = getCombinedDeals();
              checklist.innerHTML = all.map((d) => `
                <label style="display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:4px;cursor:pointer;font-size:12px;color:var(--n800);">
                  <input type="checkbox"class="deal-export-cb"value="${d.id}"checked style="width:15px;height:15px;cursor:pointer;" />
                  <span style="font-weight:700;">${d.title}</span>
                  <span style="color:var(--n500);font-size:11px;">(${d.storeName} • ₹${d.currentPrice})</span>
                </label>
              `).join('');
              const countEl = container.querySelector<HTMLElement>('#deals-export-selected-count');
              if (countEl) countEl.textContent = `${all.length} deals selected`;
            }
          }
          return;
        }

        if (button.id === 'btn-deals-download-template') {
          e.preventDefault();
          const csvTemplate = 'Title,Store,Brand,Category,DealType,Price,MRP,CouponCode,TrustScore,ImageUrl,OutboundUrl,Description,Status,Featured\n' +
            '"Sony WH-1000XM5 Wireless Headphones","Amazon India","Sony","Electronics","loot",22490,34990,"AUDIO500",98,"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80","https://www.amazon.in","Premium noise cancelling headphones","published",true\n' +
            '"Nike Air Zoom Pegasus 40","Myntra","Nike","Footwear","deal",4999,11995,"SNEAKERMAX",95,"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80","https://www.myntra.com","Authentic responsive running shoes","published",true';
          const blob = new Blob([csvTemplate], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'dealstry_deals_template.csv';
          link.click();
          URL.revokeObjectURL(url);
          showToast('Deals CSV Template downloaded!', 'success');
          return;
        }

        if (button.id === 'btn-create-deal-main' || button.id === 'btn-deals-empty-create') {
          e.preventDefault();
          resetUnifiedForm('deals');
          navigateTo('create-deal');
          return;
        }

        // Coupons Management: Import, Export, Download Template, Create Coupon
        if (button.id === 'btn-coupons-import') {
          e.preventDefault();
          const modal = container.querySelector<HTMLElement>('#modal-import-coupons');
          if (modal) modal.style.display = 'flex';
          return;
        }

        if (button.id === 'btn-coupons-export') {
          e.preventDefault();
          const modal = container.querySelector<HTMLElement>('#modal-export-coupons');
          if (modal) {
            modal.style.display = 'flex';
            const checklist = container.querySelector<HTMLElement>('#coupons-export-checklist');
            if (checklist) {
              const all = getCombinedCoupons();
              checklist.innerHTML = all.map((c) => `
                <label style="display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:4px;cursor:pointer;font-size:12px;color:var(--n800);">
                  <input type="checkbox"class="coupon-export-cb"value="${c.id}"checked style="width:15px;height:15px;cursor:pointer;" />
                  <span style="font-weight:700;">${c.title}</span>
                  <span style="color:var(--primary);font-weight:800;font-size:11px;">[${c.code || c.discountBadge}]</span>
                  <span style="color:var(--n500);font-size:11px;">(${c.storeName})</span>
                </label>
              `).join('');
              const countEl = container.querySelector<HTMLElement>('#coupons-export-selected-count');
              if (countEl) countEl.textContent = `${all.length} coupons selected`;
            }
          }
          return;
        }

        if (button.id === 'btn-coupons-download-template') {
          e.preventDefault();
          const csvTemplate = 'Title,Store,Code,DiscountBadge,OfferType,Category,MinOrder,ExpiryDate,OutboundUrl,Terms,Status,Exclusive\n' +
            '"Flat ₹500 Off on Orders Above ₹1,999","myntra","MYNTRA500","FLAT ₹500 OFF","code","Fashion",1999,"30 Nov 2026","https://www.myntra.com","Valid on select fashion styles;Min cart value ₹1,999","published",true\n' +
            '"Extra 10% Instant Bank Discount","amazon","HDFCCARDS","10% INSTANT","bank","Electronics",3000,"30 Nov 2026","https://www.amazon.in","Valid on HDFC Credit & Debit Cards","published",false';
          const blob = new Blob([csvTemplate], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'dealstry_coupons_template.csv';
          link.click();
          URL.revokeObjectURL(url);
          showToast('Coupons CSV Template downloaded!', 'success');
          return;
        }

        if (button.id === 'btn-create-coupon-main' || button.id === 'btn-coupons-empty-create') {
          e.preventDefault();
          resetUnifiedForm('coupons');
          navigateTo('create-coupon');
          return;
        }

        // Deal table action delegations
        const editDealBtn = target.closest<HTMLElement>('.deal-action-edit');
        if (editDealBtn) {
          e.preventDefault();
          const dealId = editDealBtn.dataset.dealId;
          if (dealId) editDeal(dealId);
          return;
        }

        const deleteDealBtn = target.closest<HTMLElement>('.deal-action-delete');
        if (deleteDealBtn) {
          e.preventDefault();
          const dealId = deleteDealBtn.dataset.dealId;
          if (dealId) deleteDeal(dealId);
          return;
        }

        // Coupon table action delegations
        const editCouponBtn = target.closest<HTMLElement>('.coupon-action-edit');
        if (editCouponBtn) {
          e.preventDefault();
          const cpnId = editCouponBtn.dataset.couponId;
          if (cpnId) editCoupon(cpnId);
          return;
        }

        const deleteCouponBtn = target.closest<HTMLElement>('.coupon-action-delete');
        if (deleteCouponBtn) {
          e.preventDefault();
          const cpnId = deleteCouponBtn.dataset.couponId;
          if (cpnId) deleteCoupon(cpnId);
          return;
        }

        const copyCodeBtn = target.closest<HTMLElement>('.coupon-code-copy');
        if (copyCodeBtn) {
          e.preventDefault();
          const codeToCopy = copyCodeBtn.dataset.code;
          if (codeToCopy) {
            navigator.clipboard.writeText(codeToCopy);
            showToast(`Copied code: ${codeToCopy}`, 'success');
          }
          return;
        }


        // Add Category Button
        if (button.id === 'btn-add-category' || text === 'add category' || text === '+ add category') {
          e.preventDefault();
          resetCreateCategoryForm();
          navigateTo('create-category');
          return;
        }

        // Add Store Button ->Activates split-screen Add Store section (Sidebar stays as-is!)
        if (button.id === 'btn-add-store-main' || text === 'add store' || text === '+ add store' || text.includes('add store')) {
          e.preventDefault();
          resetCreateStoreForm();
          switchToDesign();
          navigateTo('create-store');
          return;
        }
        
        // Create Deal Button ->Activates split-screen Create Deal section (Sidebar stays as-is!)
        if (button.id === 'btn-create-deal-main' || text.includes('create deal') || text.includes('new deal')) {
          e.preventDefault();
          navigateTo('create-deal');
          return;
        }

        // Export Buttons
        if (text.includes('export') || text.includes('download')) {
          e.preventDefault();
          showToast('Generating CSV report export...', 'info');
          setTimeout(() =>showToast('Data exported successfully!', 'success'), 1200);
          return;
        }

        // =========================================================================
        // SUBMISSIONS REVIEW: APPROVE / REJECT ACTIONS
        // =========================================================================
        const inSubmissionsPage = Boolean(button.closest('#page-submissions'));
        const btnApprove = button.classList.contains('btn-sub-approve') || (inSubmissionsPage && (text === 'approve' || text.includes('approve & publish')));
        if (btnApprove) {
          e.preventDefault();
          const subId = button.dataset.subId || '';
          const item = button.closest<HTMLElement>('.submission-item, .submission-card, .data-table tr, .card');
          if (item) {
            item.dataset.status = 'approved';
            const statusPill = item.querySelector<HTMLElement>('.status');
            if (statusPill) {
              statusPill.className = 'status status-active';
              statusPill.innerHTML = '<span class="status-dot"style="background:#10b981"></span>Approved';
            }
            const actions = item.querySelector<HTMLElement>('.submission-actions');
            if (actions) {
              actions.innerHTML = '<span class="badge badge-green"style="font-size:12px;padding:6px 12px;font-weight:700;">Approved &amp; Published</span>';
            } else {
              item.style.opacity = '0.7';
            }

            // Persist approval to dealstry_community_submissions & publish to dealstry_admin_custom_deals
            try {
              const subs = JSON.parse(localStorage.getItem('dealstry_community_submissions') || '[]');
              let matchedSub: any = null;
              const updatedSubs = Array.isArray(subs)
                ? subs.map((s: any) => {
                    if (subId && s.id === subId) {
                      matchedSub = { ...s, status: 'approved' };
                      return matchedSub;
                    }
                    return s;
                  })
                : [];
              if (matchedSub) {
                localStorage.setItem('dealstry_community_submissions', JSON.stringify(updatedSubs));
                const existingDeals = getCombinedDeals();
                const slugBase = String(matchedSub.title || 'community-deal')
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-|-$/g, '');
                const dealSlug = `${slugBase}-${String(matchedSub.id || Date.now()).slice(-4)}`;
                if (!existingDeals.some((d) => d.id === matchedSub.id || d.slug === dealSlug)) {
                  const storeObj = getCombinedStores().find((st: any) => st.name?.toLowerCase() === String(matchedSub.store || '').toLowerCase());
                  const mrpNum = Number(matchedSub.mrp) || Number(matchedSub.salePrice) || 1999;
                  const saleNum = Number(matchedSub.salePrice) || mrpNum;
                  const discPct = mrpNum > saleNum ? Math.round(((mrpNum - saleNum) / mrpNum) * 100) : 25;
                  const newDeal: AdminDealItem = {
                    id: matchedSub.id || `sub_deal_${Date.now()}`,
                    title: matchedSub.title || 'Community Deal',
                    slug: dealSlug,
                    storeName: matchedSub.store || 'Amazon India',
                    storeSlug: storeObj?.slug || 'amazon',
                    storeLogo: storeObj?.logo || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
                    brandName: matchedSub.brand || 'Featured',
                    brandSlug: String(matchedSub.brand || 'featured').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                    category: matchedSub.category || 'Electronics',
                    currentPrice: saleNum,
                    mrp: mrpNum,
                    discountPercentage: discPct,
                    couponCode: matchedSub.couponCode || '',
                    dealType: matchedSub.type === 'coupon' ? 'coupon' : 'deal',
                    trustScore: 95,
                    image: matchedSub.coverImage || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
                    outboundUrl: matchedSub.url || 'https://www.amazon.in',
                    description: matchedSub.desc || 'Community submitted & admin verified deal.',
                    status: 'published',
                    featured: false,
                    createdAt: new Date().toISOString().split('T')[0],
                  };
                  saveCombinedDeals([newDeal, ...existingDeals]);
                  renderDealsTable();
                }
              }
            } catch (_) {}

            // Update KPI stats
            const pendingStat = container.querySelector<HTMLElement>('#submissions-stat-pending');
            const approvedStat = container.querySelector<HTMLElement>('#submissions-stat-approved');
            const pendingFilterCount = container.querySelector<HTMLElement>('#submissions-filter-pending-count');
            const navBadge = container.querySelector<HTMLElement>('.nav-item[data-page="submissions"] .nav-badge');
            const panelSubtitle = container.querySelector<HTMLElement>('#submissions-panel-subtitle');
            const realPending = container.querySelectorAll('#submissions-list-container .submission-item[data-status="pending"]').length;
            if (pendingStat) {
              pendingStat.textContent = `${realPending}`;
              if (pendingFilterCount) pendingFilterCount.textContent = `${realPending}`;
              if (navBadge) navBadge.textContent = `${realPending}`;
              if (panelSubtitle) panelSubtitle.textContent = `${realPending} submissions awaiting review`;
            }
            if (approvedStat) {
              approvedStat.textContent = `${parseInt(approvedStat.textContent || '18', 10) + 1}`;
            }
          }
          showToast('Deal submission approved & published to live feed!', 'success');
          return;
        }

        const btnReject = button.classList.contains('btn-sub-reject') || (inSubmissionsPage && text === 'reject');
        if (btnReject) {
          e.preventDefault();
          const subId = button.dataset.subId || '';
          const item = button.closest<HTMLElement>('.submission-item, .submission-card, .data-table tr, .card');
          if (item) {
            item.dataset.status = 'rejected';
            const statusPill = item.querySelector<HTMLElement>('.status');
            if (statusPill) {
              statusPill.className = 'status status-draft';
              statusPill.innerHTML = '<span class="status-dot"style="background:#ef4444"></span>Rejected';
            }
            const actions = item.querySelector<HTMLElement>('.submission-actions');
            if (actions) {
              actions.innerHTML = '<span class="badge badge-red"style="font-size:12px;padding:6px 12px;font-weight:700;background:#fee2e2;color:#dc2626;">Rejected &amp; Archived</span>';
            } else {
              item.style.opacity = '0.5';
              item.style.filter = 'grayscale(1)';
            }

            try {
              const subs = JSON.parse(localStorage.getItem('dealstry_community_submissions') || '[]');
              if (Array.isArray(subs) && subId) {
                const updatedSubs = subs.map((s: any) => (s.id === subId ? { ...s, status: 'rejected' } : s));
                localStorage.setItem('dealstry_community_submissions', JSON.stringify(updatedSubs));
              }
            } catch (_) {}

            // Update KPI stats
            const pendingStat = container.querySelector<HTMLElement>('#submissions-stat-pending');
            const rejectedStat = container.querySelector<HTMLElement>('#submissions-stat-rejected');
            const pendingFilterCount = container.querySelector<HTMLElement>('#submissions-filter-pending-count');
            const navBadge = container.querySelector<HTMLElement>('.nav-item[data-page="submissions"] .nav-badge');
            const panelSubtitle = container.querySelector<HTMLElement>('#submissions-panel-subtitle');
            const realPending = container.querySelectorAll('#submissions-list-container .submission-item[data-status="pending"]').length;
            if (pendingStat) {
              pendingStat.textContent = `${realPending}`;
              if (pendingFilterCount) pendingFilterCount.textContent = `${realPending}`;
              if (navBadge) navBadge.textContent = `${realPending}`;
              if (panelSubtitle) panelSubtitle.textContent = `${realPending} submissions awaiting review`;
            }
            if (rejectedStat) {
              rejectedStat.textContent = `${parseInt(rejectedStat.textContent || '3', 10) + 1}`;
            }
          }
          showToast('Submission rejected and archived.', 'info');
          return;
        }
      }
    };

    // Live input synchronization for Add Store and Create Deal
    const handleInput = (e: Event) => {
      const input = e.target as HTMLInputElement;
      if (!input) return;
      if (input.id === 'icon-lib-search') {
        renderIconGrid(currentIconLib, input.value);
      }
      if (input.id === 'topbar-global-search') {
        const resultsEl = container.querySelector<HTMLElement>('#topbar-search-results');
        const q = input.value.toLowerCase().trim();
        if (resultsEl) {
          if (!q) {
            resultsEl.style.display = 'none';
            resultsEl.innerHTML = '';
          } else {
            const items: { label: string; sub: string; page?: string; vireo?: string }[] = [];
            Object.entries(titles).forEach(([pid, title]) => {
              if (title.toLowerCase().includes(q) || pid.toLowerCase().includes(q)) {
                items.push({ label: title, sub: 'Admin Section', page: pid });
              }
            });
            DEALS.forEach((d) => {
              const sName = d.store?.name || '';
              if (d.title.toLowerCase().includes(q) || sName.toLowerCase().includes(q)) {
                items.push({ label: d.title, sub: `Deal · ${sName}`, page: 'deals' });
              }
            });
            STORES.forEach((s) => {
              if (s.name.toLowerCase().includes(q)) {
                items.push({ label: s.name, sub: 'Partner Store', page: 'stores' });
              }
            });
            container.querySelectorAll<HTMLElement>('.vireo-leaf-link').forEach((el) => {
              const t = el.dataset.vireoTitle || el.textContent?.trim() || '';
              const p = el.dataset.vireoPath || '';
              if (t.toLowerCase().includes(q) && p && items.length < 14) {
                items.push({ label: t, sub: el.dataset.vireoParent || 'Showcase', vireo: p });
              }
            });
            const top = items.slice(0, 8);
            resultsEl.innerHTML = top.length >0
              ? top.map((it) => `
                <button type="button"class="topbar-search-jump" ${it.page ? `data-jump-page="${it.page}"` : `data-jump-vireo="${it.vireo}"`} style="width:100%;text-align:left;padding:8px 10px;border:none;background:transparent;border-radius:8px;cursor:pointer;display:flex;flex-direction:column;gap:2px;">
                  <span style="font-size:12.5px;font-weight:700;color:var(--n900);">${it.label}</span>
                  <span style="font-size:11px;color:var(--n500);">${it.sub}</span>
                </button>
              `).join('')
              : '<div style="padding:10px;font-size:12px;color:var(--n500);text-align:center;">No matching deals, stores, or sections</div>';
            resultsEl.style.display = 'block';
          }
        }
      }
      if (input.id === 'ds-sidebar-search') {
        const q = input.value.toLowerCase().trim();
        container.querySelectorAll<HTMLElement>('.ds-sub-item').forEach((el) => {
          el.style.display = !q || (el.textContent || '').toLowerCase().includes(q) ? '' : 'none';
        });
      }
      if (input.id === 'ds-page-search') {
        const dsIframe = container.querySelector<HTMLIFrameElement>('#ds-preview-iframe');
        dsIframe?.contentWindow?.postMessage({ type: 'ds-search', query: input.value }, '*');
      }
      // Users real-time search
      if (input.id === 'input-users-search') {
        currentUserSearch = input.value;
        currentUserPage = 1;
        renderUsersTable();
      }


      // Submit Deal/Coupon Page discount calculation & live preview updates
      if (input.id === 'submit-page-mrp' || input.id === 'submit-page-sale-price') {
        const mrp = parseFloat(container.querySelector<HTMLInputElement>('#submit-page-mrp')?.value || '0');
        const price = parseFloat(container.querySelector<HTMLInputElement>('#submit-page-sale-price')?.value || '0');
        const discInp = container.querySelector<HTMLInputElement>('#submit-page-discount');
        if (discInp && mrp >0 && price >0 && mrp >price) {
          discInp.value = `${Math.round(((mrp - price) / mrp) * 100)}% OFF`;
        }
        updateSubmitLivePreview();
        return;
      }

      if (input.closest('#page-submit-deal-coupon')) {
        updateSubmitLivePreview();
      }

      // Submissions modal auto-calculate discount %
      if (input.id === 'sub-input-mrp' || input.id === 'sub-input-sale-price') {
        const mrp = parseFloat(container.querySelector<HTMLInputElement>('#sub-input-mrp')?.value || '0');
        const price = parseFloat(container.querySelector<HTMLInputElement>('#sub-input-sale-price')?.value || '0');
        const discInp = container.querySelector<HTMLInputElement>('#sub-input-discount');
        if (discInp && mrp >0 && price >0 && mrp >price) {
          discInp.value = `${Math.round(((mrp - price) / mrp) * 100)}% OFF`;
        }
        return;
      }


      // Stores export checklist search
      if (input.id === 'stores-export-search') {
        renderStoresExportChecklist(input.value);
        return;
      }

      // Categories search filter
      if (input.id === 'categories-table-search') {
        categoriesSearchQuery = input.value;
        renderCategoriesTable();
        return;
      }

      // Live slug generation for Category name
      if (input.id === 'input-cc-name' && !editingCategorySlug) {
        const slugInp = container.querySelector<HTMLInputElement>('#input-cc-slug');
        if (slugInp) {
          slugInp.value = input.value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
        }
      }


      // Brands Search Filter
      if (input.id === 'input-brands-search') {
        currentBrandSearch = input.value;
        currentBrandPage = 1;
        renderBrandsTable();
        return;
      }

      // Auto-generate brand URL slug from name if creating brand
      if (input.id === 'input-cb-name' && !editingBrandSlug) {
        const slugInput = container.querySelector<HTMLInputElement>('#input-cb-slug');
        if (slugInput) {
          slugInput.value = input.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        }
      }

      // Spotlights Search Filter
      if (input.id === 'spotlights-search-input') {
        spotlightSearch = input.value;
        renderSpotlightsTable();
        return;
      }

      // Spotlight Store Targeting Search Filter
      if (input.id === 'spotlight-stores-search') {
        const q = input.value.toLowerCase().trim();
        container.querySelectorAll<HTMLElement>('#spotlight-stores-checklist label').forEach((lbl) => {
          const txt = lbl.textContent?.toLowerCase() || '';
          lbl.style.display = q === '' || txt.includes(q) ? 'flex' : 'none';
        });
        return;
      }

      // Spotlight Brand Targeting Search Filter
      if (input.id === 'spotlight-brands-search') {
        const q = input.value.toLowerCase().trim();
        container.querySelectorAll<HTMLElement>('#spotlight-brands-checklist label').forEach((lbl) => {
          const txt = lbl.textContent?.toLowerCase() || '';
          lbl.style.display = q === '' || txt.includes(q) ? 'flex' : 'none';
        });
        return;
      }

      // Spotlight Category Targeting Search Filter
      if (input.id === 'spotlight-categories-search') {
        const q = input.value.toLowerCase().trim();
        container.querySelectorAll<HTMLElement>('#spotlight-categories-checklist label').forEach((lbl) => {
          const txt = lbl.textContent?.toLowerCase() || '';
          lbl.style.display = q === '' || txt.includes(q) ? 'flex' : 'none';
        });
        return;
      }

      // Live Color Picker Sync (Color Picker ->Hex input)
      if (input.id === 'spl-color-border') {
        const hexInp = container.querySelector<HTMLInputElement>('#spl-hex-border');
        if (hexInp) hexInp.value = input.value;
        syncSpotlightLivePreview();
        return;
      }
      if (input.id === 'spl-color-bg-start') {
        const hexInp = container.querySelector<HTMLInputElement>('#spl-hex-bg-start');
        if (hexInp) hexInp.value = input.value;
        syncSpotlightLivePreview();
        return;
      }
      if (input.id === 'spl-color-ribbon-bg') {
        const hexInp = container.querySelector<HTMLInputElement>('#spl-hex-ribbon-bg');
        if (hexInp) hexInp.value = input.value;
        syncSpotlightLivePreview();
        return;
      }
      if (input.id === 'spl-color-btn-bg') {
        const hexInp = container.querySelector<HTMLInputElement>('#spl-hex-btn-bg');
        if (hexInp) hexInp.value = input.value;
        syncSpotlightLivePreview();
        return;
      }

      // Live Hex Input Sync (Hex input ->Color Picker)
      if (input.id === 'spl-hex-border' && /^#[0-9a-f]{6}$/i.test(input.value)) {
        const clr = container.querySelector<HTMLInputElement>('#spl-color-border');
        if (clr) clr.value = input.value;
        syncSpotlightLivePreview();
        return;
      }
      if (input.id === 'spl-hex-bg-start' && /^#[0-9a-f]{6}$/i.test(input.value)) {
        const clr = container.querySelector<HTMLInputElement>('#spl-color-bg-start');
        if (clr) clr.value = input.value;
        syncSpotlightLivePreview();
        return;
      }
      if (input.id === 'spl-hex-ribbon-bg' && /^#[0-9a-f]{6}$/i.test(input.value)) {
        const clr = container.querySelector<HTMLInputElement>('#spl-color-ribbon-bg');
        if (clr) clr.value = input.value;
        syncSpotlightLivePreview();
        return;
      }
      if (input.id === 'spl-hex-btn-bg' && /^#[0-9a-f]{6}$/i.test(input.value)) {
        const clr = container.querySelector<HTMLInputElement>('#spl-color-btn-bg');
        if (clr) clr.value = input.value;
        syncSpotlightLivePreview();
        return;
      }

      // Live Text Fields Sync to Preview Card
      if ([
        'input-spl-name',
        'input-spl-title',
        'input-spl-discount-badge',
        'input-spl-ribbon-text',
        'input-spl-verified-text',
        'input-spl-desc',
        'input-spl-min-spend',
        'input-spl-code',
        'input-spl-used',
        'input-spl-likes',
        'input-spl-rate',
        'input-spl-expiry'
      ].includes(input.id)) {
        syncSpotlightLivePreview();
      }

      // Stores Data Table Search Filter
      if (input.id === 'stores-table-search') {
        currentSearch = input.value;
        currentPage = 1;
        renderStoresTable();
        return;
      }

      // 1. Add Store Live Sync
      if (input.id === 'input-cs-name') {
        const val = input.value.trim();
        const slugInput = container.querySelector<HTMLInputElement>('#input-cs-slug');
        const previewName = container.querySelector<HTMLElement>('#cs-preview-name');
        const previewSlug = container.querySelector<HTMLElement>('#cs-preview-slug');
        const previewAvatarLetter = container.querySelector<HTMLElement>('#cs-preview-avatar-letter');
        const heroPreviewName = container.querySelector<HTMLElement>('#cs-hero-preview-name');
        const heroPreviewAvatar = container.querySelector<HTMLElement>('#cs-hero-preview-avatar');

        const slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        if (slugInput) slugInput.value = slug;
        if (previewName) previewName.textContent = val || 'Store Name';
        if (previewSlug) previewSlug.textContent = slug || 'store-slug';
        if (heroPreviewName) heroPreviewName.textContent = val || 'Store Name';
        const initial = val ? val.charAt(0).toUpperCase() : 'S';
        if (previewAvatarLetter) previewAvatarLetter.textContent = initial;
        if (heroPreviewAvatar && !heroPreviewAvatar.querySelector('img')) heroPreviewAvatar.textContent = initial;
      }

      if (input.id === 'input-cs-slug') {
        const previewSlug = container.querySelector<HTMLElement>('#cs-preview-slug');
        if (previewSlug) previewSlug.textContent = input.value.trim() || 'store-slug';
      }

      if (input.id === 'input-cs-logo') {
        const logoUrl = input.value.trim();
        const avatarImg = container.querySelector<HTMLImageElement>('#cs-preview-avatar-img');
        const avatarLetter = container.querySelector<HTMLElement>('#cs-preview-avatar-letter');
        const heroAvatar = container.querySelector<HTMLElement>('#cs-hero-preview-avatar');
        if (logoUrl) {
          if (avatarImg) {
            avatarImg.src = logoUrl;
            avatarImg.style.display = 'block';
          }
          if (avatarLetter) avatarLetter.style.display = 'none';
          if (heroAvatar) {
            heroAvatar.innerHTML = `<img src="${logoUrl}"style="width:100%;height:100%;object-fit:cover;border-radius:var(--r-sm);"onerror="this.parentElement.textContent='S'" />`;
          }
        } else {
          if (avatarImg) avatarImg.style.display = 'none';
          if (avatarLetter) avatarLetter.style.display = 'block';
          if (heroAvatar) {
            const nameInput = container.querySelector<HTMLInputElement>('#input-cs-name');
            heroAvatar.textContent = nameInput?.value.trim() ? nameInput.value.trim().charAt(0).toUpperCase() : 'S';
          }
        }
      }

      if (input.id === 'input-cs-desc') {
        const previewDesc = container.querySelector<HTMLElement>('#cs-preview-desc');
        if (previewDesc) previewDesc.textContent = input.value.trim() || 'Official merchant retailer on Dealstry';
      }

      if (input.id === 'input-cs-cashback') {
        const previewCashback = container.querySelector<HTMLElement>('#cs-preview-cashback');
        const heroCashback = container.querySelector<HTMLElement>('#cs-hero-preview-cashback');
        if (previewCashback) previewCashback.textContent = input.value.trim() || 'Up to 5% Cashback';
        if (heroCashback) heroCashback.textContent = input.value.trim() ? `${input.value.trim()} via Dealstry` : 'Up to 8.5% Real Cashback via Dealstry';
      }

      // 2. Create Deal Live Sync
      if (input.id === 'input-cd-title') {
        const previewTitle = container.querySelector<HTMLElement>('#cd-preview-title');
        if (previewTitle) previewTitle.textContent = input.value.trim() || 'Product Title';
      }

      if (input.id === 'input-cd-price' || input.id === 'input-cd-mrp') {
        const priceInput = container.querySelector<HTMLInputElement>('#input-cd-price');
        const mrpInput = container.querySelector<HTMLInputElement>('#input-cd-mrp');
        const previewPrice = container.querySelector<HTMLElement>('#cd-preview-price');
        const previewMrp = container.querySelector<HTMLElement>('#cd-preview-mrp');
        const previewDisc = container.querySelector<HTMLElement>('#cd-preview-disc');

        const price = Number(priceInput?.value) || 1499;
        const mrp = Number(mrpInput?.value) || 3999;
        const disc = Math.round(((mrp - price) / mrp) * 100);

        if (previewPrice) previewPrice.textContent = `₹${price.toLocaleString('en-IN')}`;
        if (previewMrp) previewMrp.textContent = `₹${mrp.toLocaleString('en-IN')}`;
        if (previewDisc) previewDisc.textContent = `${disc}% OFF`;
      }

      if (input.id === 'input-cd-image') {
        const previewImg = container.querySelector<HTMLImageElement>('#cd-preview-img');
        if (previewImg && input.value.trim()) previewImg.src = input.value.trim();
      }

      // 3. Similar Stores Manual Search Filter
      if (input.id === 'cs-search-similar-stores') {
        const query = input.value.toLowerCase().trim();
        const storeLabels = container.querySelectorAll<HTMLElement>('#cs-manual-stores-checklist label');
        storeLabels.forEach((label) => {
          const text = label.textContent?.toLowerCase() || '';
          label.style.display = query === '' || text.includes(query) ? 'flex' : 'none';
        });
      }

      // 4. Search Filter in tables
      if (input.classList.contains('filter-search')) {
        const query = input.value.toLowerCase().trim();
        const section = input.closest('.page-section');
        if (!section) return;

        const tableRows = section.querySelectorAll<HTMLTableRowElement>('.data-table tbody tr');
        tableRows.forEach((row) => {
          const text = row.textContent?.toLowerCase() || '';
          row.style.display = query === '' || text.includes(query) ? '' : 'none';
        });

        if (section.id === 'page-stores') {
          const storeCards = section.querySelectorAll<HTMLElement>('#stores-cards-grid >div, .stores-grid >div, [style*="border-radius:var(--r-md)"]');
          storeCards.forEach((card) => {
            const text = card.textContent?.toLowerCase() || '';
            card.style.display = query === '' || text.includes(query) ? '' : 'none';
          });
        }
      }
    };

    const handleChange = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      // Users role and status filters
      if (target.id === 'users-table-role-filter') {
        currentUserRoleFilter = (target as HTMLSelectElement).value;
        currentUserPage = 1;
        renderUsersTable();
      }
      if (target.id === 'users-table-status-filter') {
        currentUserStatusFilter = (target as HTMLSelectElement).value;
        currentUserPage = 1;
        renderUsersTable();
      }
      if (target.id === 'input-users-import-file') {
        const fileInput = target as HTMLInputElement;
        if (fileInput.files && fileInput.files.length >0) {
          handleUsersCsvFile(fileInput.files[0]);
        }
      }


      // File uploads on submit-deal-coupon page
      if (target.id === 'submit-page-image-files') {
        const fileInput = target as HTMLInputElement;
        const files = fileInput.files;
        if (files && files.length >0) {
          Array.from(files).forEach((file) => {
            const reader = new FileReader();
            reader.onload = (re) => {
              const res = re.target?.result as string;
              if (res) {
                submitPageImages.push(res);
                renderSubmitImageGallery();
                updateSubmitLivePreview();
              }
            };
            reader.readAsDataURL(file);
          });
          showToast(`Uploaded ${files.length} image(s)!`, 'success');
        }
        return;
      }

      // Dropdown changes on submit-deal-coupon page
      if (target.id === 'submit-page-store' || target.id === 'submit-page-brand' || target.id === 'submit-page-category' || target.id === 'submit-page-coupon-no-expiry' || target.id === 'submit-page-coupon-expire-date' || target.id === 'submit-page-coupon-start-date') {
        updateSubmitLivePreview();
        return;
      }

      // Submissions status filter dropdown
      if (target.id === 'submissions-status-filter') {
        const filterVal = (target as HTMLSelectElement).value;
        const items = container.querySelectorAll<HTMLElement>('#submissions-list-container .submission-item');
        let visibleCount = 0;
        items.forEach((item) => {
          const status = item.dataset.status || 'pending';
          if (filterVal === 'all' || status === filterVal) {
            item.style.display = 'block';
            visibleCount++;
          } else {
            item.style.display = 'none';
          }
        });
        const emptyState = container.querySelector<HTMLElement>('#submissions-empty-state');
        if (emptyState) {
          emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
        return;
      }


      // Stores import CSV file input
      if (target.id === 'brands-import-file-input') {
        const fileInp = target as HTMLInputElement;
        if (fileInp.files && fileInp.files[0]) {
          processBrandsCsvFile(fileInp.files[0]);
        }
        return;
      }

      if (target.id === 'categories-import-file-input') {
        const fileInp = target as HTMLInputElement;
        if (fileInp.files && fileInp.files[0]) {
          processCategoriesCsvFile(fileInp.files[0]);
        }
        return;
      }

      if (target.id === 'stores-import-file-input') {
        const fileInp = target as HTMLInputElement;
        if (fileInp.files && fileInp.files[0]) {
          processStoresCsvFile(fileInp.files[0]);
        }
        return;
      }

      // Stores export checklist item toggle
      if (target.classList.contains('stores-export-cb')) {
        updateStoresExportCount();
        return;
      }

      // Categories dropdown filters
      if (target.id === 'categories-table-status-filter') {
        categoriesStatusFilter = (target as HTMLSelectElement).value;
        renderCategoriesTable();
        return;
      }
      if (target.id === 'categories-table-dept-filter') {
        categoriesDeptFilter = (target as HTMLSelectElement).value;
        renderCategoriesTable();
        return;
      }
      if (target.id === 'categories-table-type-filter') {
        categoriesPlacementFilter = (target as HTMLSelectElement).value;
        renderCategoriesTable();
        return;
      }


      // Spotlights Filter Dropdowns
      if (target.id === 'spotlights-filter-target') {
        spotlightTargetFilter = (target as HTMLSelectElement).value;
        renderSpotlightsTable();
        return;
      }
      if (target.id === 'spotlights-filter-status') {
        spotlightStatusFilter = (target as HTMLSelectElement).value;
        renderSpotlightsTable();
        return;
      }

      // Spotlight Target Mode Radio (all_stores vs selected_stores vs homepage vs sitewide)
      if ((target as HTMLInputElement).name === 'spotlight_target_mode') {
        const targetVal = (target as HTMLInputElement).value;
        updateTargetModeCards(targetVal);
        return;
      }

      // Spotlight Offer Type Select
      if (target.id === 'input-spl-type') {
        syncSpotlightLivePreview();
        return;
      }

      // Spotlight Store Checkbox Selection
      if (target.classList.contains('spl-store-cb')) {
        updateSelectedStoreChips();
        return;
      }

      // Spotlight Brand Checkbox Selection
      if (target.classList.contains('spl-brand-cb')) {
        updateSelectedBrandChips();
        return;
      }

      // Spotlight Category Checkbox Selection
      if (target.classList.contains('spl-category-cb')) {
        updateSelectedCategoryChips();
        return;
      }

      // Stores Data Table Status & Category Filters
      if (target.id === 'stores-table-status-filter') {
        currentStatus = (target as HTMLSelectElement).value;
        currentPage = 1;
        renderStoresTable();
        return;
      }

      if (target.id === 'stores-table-cat-filter') {
        currentCategory = (target as HTMLSelectElement).value;
        currentPage = 1;
        renderStoresTable();
        return;
      }

      // Brands Data Table Status & Category Filters
      if (target.id === 'brands-table-status-filter') {
        currentBrandStatus = (target as HTMLSelectElement).value;
        currentBrandPage = 1;
        renderBrandsTable();
        return;
      }

      if (target.id === 'brands-table-cat-filter') {
        currentBrandCategory = (target as HTMLSelectElement).value;
        currentBrandPage = 1;
        renderBrandsTable();
        return;
      }

      // Brand Sidebar Ad Type Toggle (image vs html)
      if ((target as HTMLInputElement).name === 'cb_ad_type') {
        const isImage = (target as HTMLInputElement).value === 'image';
        const imgBlock = container.querySelector<HTMLElement>('#cb-ad-image-fields');
        const htmlBlock = container.querySelector<HTMLElement>('#cb-ad-html-block');
        if (imgBlock) imgBlock.style.display = isImage ? 'grid' : 'none';
        if (htmlBlock) htmlBlock.style.display = isImage ? 'none' : 'block';
        return;
      }

      // Brand Preset Category Checkboxes
      if (target.classList.contains('cb-cat-preset')) {
        const cb = target as HTMLInputElement;
        const catVal = cb.value;
        const tagsBox = container.querySelector<HTMLElement>('#cb-category-tags-container');
        if (cb.checked) {
          const exists = Array.from(tagsBox?.querySelectorAll('.badge') || []).some(
            b =>b.textContent?.replace('×', '').trim() === catVal
          );
          if (!exists && tagsBox) {
            const span = document.createElement('span');
            span.className = 'badge badge-purple';
            span.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;');
            span.innerHTML = `${catVal} <span class="remove-brand-cat-tag"style="cursor:pointer;">&times;</span>`;
            tagsBox.appendChild(span);
          }
        } else {
          tagsBox?.querySelectorAll('.badge').forEach((b) => {
            if (b.textContent?.replace('×', '').trim() === catVal) {
              b.remove();
            }
          });
        }
        return;
      }

      // Brand Stockists / Retailers Checkbox Change
      if (target.classList.contains('cb-retailer-checkbox')) {
        const checkedNames: string[] = [];
        container.querySelectorAll<HTMLInputElement>('#cb-retailers-checklist .cb-retailer-checkbox:checked').forEach(c =>checkedNames.push(c.value));
        const rack = container.querySelector<HTMLElement>('#cb-selected-retailers-rack');
        if (rack) {
          rack.innerHTML = checkedNames.length
            ? checkedNames.map(n => `<span class="badge badge-purple"style="font-size:11px;">${n}</span>`).join(' ')
            : '<span style="font-size:11px;color:var(--n400);font-style:italic;">Pick stores above.</span>';
        }
        return;
      }

      // Brand Competing Brands Checkbox Change
      if (target.classList.contains('cb-competing-checkbox')) {
        const checkedSlugs: string[] = [];
        container.querySelectorAll<HTMLInputElement>('#cb-competing-brands-checklist .cb-competing-checkbox:checked').forEach(c =>checkedSlugs.push(c.value));
        const rack = container.querySelector<HTMLElement>('#cb-selected-brands-rack');
        if (rack) {
          rack.innerHTML = checkedSlugs.length
            ? checkedSlugs.map(s => `<span class="badge badge-blue"style="font-size:11px;">${s}</span>`).join(' ')
            : '<span style="font-size:11px;color:var(--n400);font-style:italic;">Pick competing brands above.</span>';
        }
        return;
      }

      // Handle Preset Brand Checkbox change ->sync with tag rack
      if (target.classList.contains('cs-brand-preset')) {
        const cb = target as HTMLInputElement;
        const brandName = cb.value;
        const tagsContainer = container.querySelector<HTMLElement>('#cs-brand-tags-container');
        if (cb.checked) {
          const exists = Array.from(tagsContainer?.querySelectorAll('.badge') || []).some(
            (b) =>b.textContent?.replace('×', '').trim() === brandName
          );
          if (!exists && tagsContainer) {
            const badge = document.createElement('span');
            badge.className = 'badge badge-blue';
            badge.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;');
            badge.setAttribute('data-preset-brand', brandName);
            badge.innerHTML = `${brandName} <span class="remove-brand-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span>`;
            tagsContainer.appendChild(badge);
          }
        } else {
          const badge = Array.from(tagsContainer?.querySelectorAll('.badge') || []).find(
            (b) =>b.textContent?.replace('×', '').trim() === brandName
          );
          badge?.remove();
        }
        return;
      }

      // Handle Preset Category Checkbox change ->sync with tag rack
      if (target.classList.contains('cs-cat-preset')) {
        const cb = target as HTMLInputElement;
        const catName = cb.value;
        const tagsContainer = container.querySelector<HTMLElement>('#cs-category-tags-container');
        if (cb.checked) {
          const exists = Array.from(tagsContainer?.querySelectorAll('.badge') || []).some(
            (b) =>b.textContent?.replace('×', '').trim() === catName
          );
          if (!exists && tagsContainer) {
            const badge = document.createElement('span');
            badge.className = 'badge badge-purple';
            badge.setAttribute('style', 'display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font-size:11px;');
            badge.setAttribute('data-preset-cat', catName);
            badge.innerHTML = `${catName} <span class="remove-tag"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span>`;
            tagsContainer.appendChild(badge);
          }
        } else {
          const badge = Array.from(tagsContainer?.querySelectorAll('.badge') || []).find(
            (b) =>b.textContent?.replace('×', '').trim() === catName
          );
          badge?.remove();
        }
        return;
      }

      // Handle Similar Store Checkbox change ->sync with selected stores chips rack
      if (target.classList.contains('cs-similar-cb')) {
        const rack = container.querySelector<HTMLElement>('#cs-selected-stores-rack');
        if (rack) {
          const checked = container.querySelectorAll<HTMLInputElement>('#cs-manual-stores-checklist .cs-similar-cb:checked');
          if (checked.length === 0) {
            rack.innerHTML = '<span style="font-size:11px;color:var(--n400);font-style:italic;">No stores selected yet. Pick stores below.</span>';
          } else {
            rack.innerHTML = Array.from(checked)
              .map((cb) => {
                const name = cb.parentElement?.textContent?.replace('×', '').trim() || cb.value;
                return `<span class="badge badge-purple"style="display:inline-flex;align-items:center;gap:4px;padding:3px 8px;font-size:11px;"data-store-val="${cb.value}">${name} <span class="cs-store-chip-remove"style="cursor:pointer;font-weight:bold;margin-left:2px;">&times;</span></span>`;
              })
              .join(' ');
          }
        }
        return;
      }

      // Handle Ad Format Radio Switcher (Image Banner vs HTML script)
      if ((target as HTMLInputElement).name === 'cs_ad_type') {
        const isImage = (target as HTMLInputElement).value === 'image';
        const imgBlock = container.querySelector<HTMLElement>('#cs-ad-image-fields');
        const htmlBlock = container.querySelector<HTMLElement>('#cs-ad-html-block');
        if (imgBlock) imgBlock.style.display = isImage ? 'grid' : 'none';
        if (htmlBlock) htmlBlock.style.display = isImage ? 'none' : 'block';
        return;
      }

      // Handle Similar Stores Mode Radio Switcher (Auto vs Manual)
      if ((target as HTMLInputElement).name === 'cs_similar_mode') {
        const isManual = (target as HTMLInputElement).value === 'manual';
        const manualBlock = container.querySelector<HTMLElement>('#cs-manual-similar-block');
        if (manualBlock) manualBlock.style.display = isManual ? 'block' : 'none';
        return;
      }

      const select = target as HTMLSelectElement;
      if (select.tagName === 'SELECT') {
        if (select.id === 'input-cd-store') {
          const previewStore = container.querySelector<HTMLElement>('#cd-preview-store');
          if (previewStore) previewStore.textContent = select.value;
        }

        if (select.id === 'input-cd-brand') {
          const previewBrand = container.querySelector<HTMLElement>('#cd-preview-brand');
          if (previewBrand) previewBrand.textContent = select.value;
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        const target = e.target as HTMLElement;
        if (target.id === 'input-cs-new-brand') {
          e.preventDefault();
          container.querySelector<HTMLButtonElement>('#btn-cs-add-brand')?.click();
        } else if (target.id === 'input-cs-new-cat') {
          e.preventDefault();
          container.querySelector<HTMLButtonElement>('#btn-cs-add-cat')?.click();
        }
      }
    };

    const handleDragOver = (e: DragEvent) => {
      const brandsDropzone = (e.target as HTMLElement)?.closest<HTMLElement>('#brands-import-dropzone');
      if (brandsDropzone) {
        e.preventDefault();
        brandsDropzone.style.borderColor = '#3b82f6';
        brandsDropzone.style.background = '#f8fafc';
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          processBrandsCsvFile(e.dataTransfer.files[0]);
        }
        return;
      }

      const categoriesDropzone = (e.target as HTMLElement)?.closest<HTMLElement>('#categories-import-dropzone');
      if (categoriesDropzone) {
        e.preventDefault();
        categoriesDropzone.style.borderColor = '#3b82f6';
        categoriesDropzone.style.background = '#f8fafc';
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          processCategoriesCsvFile(e.dataTransfer.files[0]);
        }
        return;
      }

      const dropzone = (e.target as HTMLElement)?.closest<HTMLElement>('#stores-import-dropzone');
      if (dropzone) {
        e.preventDefault();
        dropzone.style.borderColor = '#2563eb';
        dropzone.style.background = '#eff6ff';
      }
    };

    const handleDragLeave = (e: DragEvent) => {
      const dropzone = (e.target as HTMLElement)?.closest<HTMLElement>('#stores-import-dropzone');
      if (dropzone) {
        dropzone.style.borderColor = '#3b82f6';
        dropzone.style.background = '#f8fafc';
      }
    };

    const handleDrop = (e: DragEvent) => {
      const usersDropzone = (e.target as HTMLElement)?.closest<HTMLElement>('#users-import-dropzone');
      if (usersDropzone) {
        e.preventDefault();
        usersDropzone.style.borderColor = '#3b82f6';
        usersDropzone.style.background = '#f8fafc';
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleUsersCsvFile(e.dataTransfer.files[0]);
        }
      }

      const dropzone = (e.target as HTMLElement)?.closest<HTMLElement>('#stores-import-dropzone');
      if (dropzone) {
        e.preventDefault();
        dropzone.style.borderColor = '#3b82f6';
        dropzone.style.background = '#f8fafc';
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          processStoresCsvFile(e.dataTransfer.files[0]);
        }
      }
    };

    container.addEventListener('click', handleClick);
    container.addEventListener('input', handleInput);
    container.addEventListener('change', handleChange);
    container.addEventListener('keydown', handleKeyDown);
    container.addEventListener('dragover', handleDragOver);
    container.addEventListener('dragleave', handleDragLeave);
    container.addEventListener('drop', handleDrop);


    // =========================================================================
    // DEALS & COUPONS FORM & MODAL LISTENERS
    // =========================================================================
    // Save New Deal / Update Deal Button on #page-create-deal
    const btnSaveNewDeal = container.querySelector<HTMLButtonElement>('#btn-save-new-deal');
    if (btnSaveNewDeal) {
      btnSaveNewDeal.addEventListener('click', (e) => {
        e.preventDefault();
        const title = container.querySelector<HTMLInputElement>('#input-cd-title')?.value.trim();
        const storeSelect = container.querySelector<HTMLSelectElement>('#input-cd-store');
        const customStoreInput = container.querySelector<HTMLInputElement>('#input-cd-custom-store');
        const isCustomStore = storeSelect?.value === '__custom_store__';

        let storeName = 'Amazon India';
        let storeSlug = 'amazon';
        let storeLogo = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80';

        if (isCustomStore && customStoreInput?.value.trim()) {
          storeName = customStoreInput.value.trim();
          storeSlug = storeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'custom-store';
          try {
            const currentStores = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
            if (!currentStores.some((s: any) =>s.slug?.toLowerCase() === storeSlug.toLowerCase())) {
              currentStores.unshift({
                id: storeSlug,
                name: storeName,
                slug: storeSlug,
                websiteUrl: container.querySelector<HTMLInputElement>('#input-cd-url')?.value.trim() || 'https://www.google.com',
                logo: storeLogo,
                category: 'Shopping',
                status: 'active',
                isVerified: true
              });
              localStorage.setItem('dealstry_custom_stores', JSON.stringify(currentStores));
            }
          } catch (_) {}
        } else if (storeSelect && storeSelect.selectedIndex >= 0 && !isCustomStore) {
          storeName = storeSelect.value || 'Amazon India';
          storeSlug = storeSelect.options[storeSelect.selectedIndex]?.dataset.slug || storeName.toLowerCase().replace(/\s+/g, '-');
          storeLogo = storeSelect.options[storeSelect.selectedIndex]?.dataset.logo || storeLogo;
        }

        // Brand
        const brandSelect = container.querySelector<HTMLSelectElement>('#input-cd-brand');
        const customBrandInput = container.querySelector<HTMLInputElement>('#input-cd-custom-brand');
        const isCustomBrand = brandSelect?.value === '__custom_brand__';
        let brandName = 'Sony';
        let brandSlug = 'sony';

        if (isCustomBrand && customBrandInput?.value.trim()) {
          brandName = customBrandInput.value.trim();
          brandSlug = brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'custom-brand';
          try {
            const currentBrands = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
            if (!currentBrands.some((b: any) =>b.slug?.toLowerCase() === brandSlug?.toLowerCase())) {
              currentBrands.unshift({
                id: brandSlug,
                name: brandName,
                slug: brandSlug,
                status: 'active',
                category: 'General',
                verified: true
              });
              localStorage.setItem('dealstry_custom_brands', JSON.stringify(currentBrands));
            }
          } catch (_) {}
        } else if (brandSelect && brandSelect.value && !isCustomBrand) {
          brandName = brandSelect.value;
          brandSlug = brandSelect.options[brandSelect.selectedIndex]?.dataset.slug || brandName.toLowerCase();
        }

        // Category
        const catSelect = container.querySelector<HTMLSelectElement>('#input-cd-cat');
        const customCatInput = container.querySelector<HTMLInputElement>('#input-cd-custom-cat');
        const isCustomCat = catSelect?.value === '__custom_category__';
        let category = 'Electronics';

        if (isCustomCat && customCatInput?.value.trim()) {
          category = customCatInput.value.trim();
          try {
            const currentCats = JSON.parse(localStorage.getItem('dealstry_custom_categories') || '[]');
            if (!currentCats.some((c: any) =>c.categoryName?.toLowerCase() === category.toLowerCase())) {
              currentCats.unshift({
                id: 'cat-' + Date.now(),
                categoryName: category,
                categorySlug: category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                status: 'active',
                dealCount: 1
              });
              localStorage.setItem('dealstry_custom_categories', JSON.stringify(currentCats));
            }
          } catch (_) {}
        } else if (catSelect && catSelect.value && !isCustomCat) {
          category = catSelect.value;
        }

        const dealType = (container.querySelector<HTMLSelectElement>('#input-cd-type')?.value as any) || 'deal';
        const price = Number(container.querySelector<HTMLInputElement>('#input-cd-price')?.value) || 0;
        const mrp = Number(container.querySelector<HTMLInputElement>('#input-cd-mrp')?.value) || price;
        const couponCode = container.querySelector<HTMLInputElement>('#input-cd-coupon')?.value.trim() || '';
        const trustScore = Number(container.querySelector<HTMLInputElement>('#input-cd-trust')?.value) || 98;
        const image = container.querySelector<HTMLInputElement>('#input-cd-image')?.value.trim() || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
        const outboundUrl = container.querySelector<HTMLInputElement>('#input-cd-url')?.value.trim() || 'https://www.google.com';
        const description = container.querySelector<HTMLTextAreaElement>('#input-cd-desc')?.value.trim() || 'Verified loot drop with instant checkout.';
        const status = (container.querySelector<HTMLSelectElement>('#input-cd-status')?.value as any) || 'published';
        const featured = Boolean(container.querySelector<HTMLInputElement>('#input-cd-featured')?.checked);

        if (!title) {
          showToast('Please enter a product title.', 'error');
          container.querySelector<HTMLInputElement>('#input-cd-title')?.focus();
          return;
        }

        const disc = mrp >0 ? Math.max(0, Math.round(((mrp - price) / mrp) * 100)) : 0;
        const allDeals = getCombinedDeals();

        if (editingDealId) {
          const idx = allDeals.findIndex((d) =>d.id === editingDealId);
          if (idx !== -1) {
            allDeals[idx] = {
              ...allDeals[idx],
              title,
              storeName,
              storeSlug,
              storeLogo,
              brandName,
              brandSlug,
              category,
              dealType,
              currentPrice: price,
              mrp,
              discountPercentage: disc,
              couponCode,
              trustScore,
              image,
              outboundUrl,
              description,
              status,
              featured,
            };
            saveCombinedDeals(allDeals);
            showToast(`Deal "${title}"updated successfully!`, 'success');
          }
        } else {
          const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
          const newDeal: AdminDealItem = {
            id: 'deal-custom-' + Date.now(),
            title,
            slug,
            storeName,
            storeSlug,
            storeLogo,
            brandName,
            brandSlug,
            category,
            dealType,
            currentPrice: price,
            mrp,
            discountPercentage: disc,
            couponCode,
            trustScore,
            image,
            outboundUrl,
            description,
            status,
            featured,
            createdAt: 'Just now',
          };
          allDeals.unshift(newDeal);
          saveCombinedDeals(allDeals);
          showToast(`Deal "${title}"published successfully!`, 'success');
        }

        resetCreateDealForm();
        navigateTo('deals');
        renderDealsTable();
      });
    }

    // Page-create-deal controls: Cancel button, Custom toggles & Live Sync
    container.querySelector('#btn-cancel-create-deal')?.addEventListener('click', (e) => {
      e.preventDefault();
      resetCreateDealForm();
      navigateTo('deals');
    });

    container.querySelector('#btn-cd-toggle-custom-store')?.addEventListener('click', (e) => {
      e.preventDefault();
      const wrap = container.querySelector<HTMLElement>('#wrap-cd-custom-store');
      const sel = container.querySelector<HTMLSelectElement>('#input-cd-store');
      if (wrap && sel) {
        const isHidden = wrap.style.display === 'none' || !wrap.style.display;
        wrap.style.display = isHidden ? 'block' : 'none';
        if (isHidden) {
          sel.value = '__custom_store__';
          container.querySelector<HTMLInputElement>('#input-cd-custom-store')?.focus();
        }
      }
    });

    container.querySelector('#btn-cd-toggle-custom-brand')?.addEventListener('click', (e) => {
      e.preventDefault();
      const wrap = container.querySelector<HTMLElement>('#wrap-cd-custom-brand');
      const sel = container.querySelector<HTMLSelectElement>('#input-cd-brand');
      if (wrap && sel) {
        const isHidden = wrap.style.display === 'none' || !wrap.style.display;
        wrap.style.display = isHidden ? 'block' : 'none';
        if (isHidden) {
          sel.value = '__custom_brand__';
          container.querySelector<HTMLInputElement>('#input-cd-custom-brand')?.focus();
        }
      }
    });

    container.querySelector('#btn-cd-toggle-custom-cat')?.addEventListener('click', (e) => {
      e.preventDefault();
      const wrap = container.querySelector<HTMLElement>('#wrap-cd-custom-cat');
      const sel = container.querySelector<HTMLSelectElement>('#input-cd-cat');
      if (wrap && sel) {
        const isHidden = wrap.style.display === 'none' || !wrap.style.display;
        wrap.style.display = isHidden ? 'block' : 'none';
        if (isHidden) {
          sel.value = '__custom_category__';
          container.querySelector<HTMLInputElement>('#input-cd-custom-cat')?.focus();
        }
      }
    });

    container.querySelector<HTMLSelectElement>('#input-cd-store')?.addEventListener('change', (e) => {
      const sel = e.target as HTMLSelectElement;
      const wrap = container.querySelector<HTMLElement>('#wrap-cd-custom-store');
      if (wrap) {
        wrap.style.display = sel.value === '__custom_store__' ? 'block' : 'none';
        if (sel.value === '__custom_store__') {
          container.querySelector<HTMLInputElement>('#input-cd-custom-store')?.focus();
        }
      }
      syncDealLivePreview();
    });

    container.querySelector<HTMLSelectElement>('#input-cd-brand')?.addEventListener('change', (e) => {
      const sel = e.target as HTMLSelectElement;
      const wrap = container.querySelector<HTMLElement>('#wrap-cd-custom-brand');
      if (wrap) {
        wrap.style.display = sel.value === '__custom_brand__' ? 'block' : 'none';
        if (sel.value === '__custom_brand__') {
          container.querySelector<HTMLInputElement>('#input-cd-custom-brand')?.focus();
        }
      }
      syncDealLivePreview();
    });

    container.querySelector<HTMLSelectElement>('#input-cd-cat')?.addEventListener('change', (e) => {
      const sel = e.target as HTMLSelectElement;
      const wrap = container.querySelector<HTMLElement>('#wrap-cd-custom-cat');
      if (wrap) {
        wrap.style.display = sel.value === '__custom_category__' ? 'block' : 'none';
        if (sel.value === '__custom_category__') {
          container.querySelector<HTMLInputElement>('#input-cd-custom-cat')?.focus();
        }
      }
    });

    [
      '#input-cd-title',
      '#input-cd-store',
      '#input-cd-custom-store',
      '#input-cd-brand',
      '#input-cd-custom-brand',
      '#input-cd-price',
      '#input-cd-mrp',
      '#input-cd-trust',
      '#input-cd-image',
    ].forEach((sel) => {
      const el = container.querySelector(sel);
      el?.addEventListener('input', () =>syncDealLivePreview());
      el?.addEventListener('change', () =>syncDealLivePreview());
    });

    // Alphabet Filter and Clear Filters for Deals
    container.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const alphaBtn = target.closest<HTMLButtonElement>('.deals-alpha-btn');
      if (alphaBtn) {
        e.preventDefault();
        selectedDealsAlphabet = alphaBtn.dataset.letter || 'ALL';
        dealsCurrentPage = 1;
        renderDealsAlphabetBar();
        renderDealsTable();
        return;
      }
    });

    container.querySelector('#deals-btn-clear-filters')?.addEventListener('click', () => {
      const searchInput = container.querySelector<HTMLInputElement>('#deals-filter-search');
      const storeSelect = container.querySelector<HTMLSelectElement>('#deals-filter-store');
      const catSelect = container.querySelector<HTMLSelectElement>('#deals-filter-category');
      const typeSelect = container.querySelector<HTMLSelectElement>('#deals-filter-type');
      const statusSelect = container.querySelector<HTMLSelectElement>('#deals-filter-status');

      if (searchInput) searchInput.value = '';
      if (storeSelect) storeSelect.value = 'all';
      if (catSelect) catSelect.value = 'all';
      if (typeSelect) typeSelect.value = 'all';
      if (statusSelect) statusSelect.value = 'all';
      selectedDealsAlphabet = 'ALL';
      dealsCurrentPage = 1;
      renderDealsAlphabetBar();
      renderDealsTable();
    });

    // Save Coupon Button in Modal
    const btnSaveCoupon = container.querySelector<HTMLButtonElement>('#btn-save-coupon');
    if (btnSaveCoupon) {
      btnSaveCoupon.addEventListener('click', (e) => {
        e.preventDefault();
        const title = container.querySelector<HTMLInputElement>('#input-cpn-title')?.value.trim();
        const storeSelect = container.querySelector<HTMLSelectElement>('#input-cpn-store');
        const customStoreInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-store');
        const isCustomStore = storeSelect?.value === '__custom_store__';
        
        let storeName = 'Myntra';
        let storeSlug = 'myntra';
        let storeLogo = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';

        if (isCustomStore && customStoreInput?.value.trim()) {
          storeName = customStoreInput.value.trim();
          storeSlug = storeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'custom-store';
          try {
            const currentStores = JSON.parse(localStorage.getItem('dealstry_custom_stores') || '[]');
            if (!currentStores.some((s: any) =>s.slug?.toLowerCase() === storeSlug.toLowerCase())) {
              currentStores.unshift({
                id: storeSlug,
                name: storeName,
                slug: storeSlug,
                websiteUrl: container.querySelector<HTMLInputElement>('#input-cpn-url')?.value.trim() || 'https://www.google.com',
                logo: storeLogo,
                category: 'Shopping',
                status: 'active',
                isVerified: true
              });
              localStorage.setItem('dealstry_custom_stores', JSON.stringify(currentStores));
            }
          } catch (_) {}
        } else if (storeSelect && storeSelect.selectedIndex >= 0 && !isCustomStore) {
          storeSlug = storeSelect.value || 'myntra';
          storeName = storeSelect.options[storeSelect.selectedIndex]?.dataset.name || storeSelect.options[storeSelect.selectedIndex]?.text || 'Myntra';
          storeLogo = storeSelect.options[storeSelect.selectedIndex]?.dataset.logo || storeLogo;
        }

        // Brand extraction (dropdown or custom)
        const brandSelect = container.querySelector<HTMLSelectElement>('#input-cpn-brand');
        const customBrandInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-brand');
        const isCustomBrand = brandSelect?.value === '__custom_brand__';
        let brandName: string | undefined = undefined;
        let brandSlug: string | undefined = undefined;

        if (isCustomBrand && customBrandInput?.value.trim()) {
          brandName = customBrandInput.value.trim();
          brandSlug = brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          try {
            const currentBrands = JSON.parse(localStorage.getItem('dealstry_custom_brands') || '[]');
            if (!currentBrands.some((b: any) =>b.slug?.toLowerCase() === brandSlug?.toLowerCase())) {
              currentBrands.unshift({
                id: brandSlug,
                name: brandName,
                slug: brandSlug,
                status: 'active',
                category: 'General',
                verified: true
              });
              localStorage.setItem('dealstry_custom_brands', JSON.stringify(currentBrands));
            }
          } catch (_) {}
        } else if (brandSelect && brandSelect.value && !isCustomBrand) {
          brandSlug = brandSelect.value;
          brandName = brandSelect.options[brandSelect.selectedIndex]?.dataset.name || brandSelect.options[brandSelect.selectedIndex]?.text || '';
        }

        // Category extraction (dropdown or custom)
        const catSelect = container.querySelector<HTMLSelectElement>('#input-cpn-category');
        const customCatInput = container.querySelector<HTMLInputElement>('#input-cpn-custom-category');
        const isCustomCat = catSelect?.value === '__custom_category__';
        let category = 'Fashion';

        if (isCustomCat && customCatInput?.value.trim()) {
          category = customCatInput.value.trim();
        } else if (catSelect && catSelect.value && !isCustomCat) {
          category = catSelect.value;
        }

        const code = container.querySelector<HTMLInputElement>('#input-cpn-code')?.value.trim().toUpperCase() || '';
        const discountBadge = container.querySelector<HTMLInputElement>('#input-cpn-discount')?.value.trim() || 'FLAT ₹500 OFF';
        const offerType = (container.querySelector<HTMLSelectElement>('#input-cpn-type')?.value as any) || 'code';
        const minOrder = Number(container.querySelector<HTMLInputElement>('#input-cpn-min-order')?.value) || 0;
        const expiryDate = container.querySelector<HTMLInputElement>('#input-cpn-expiry')?.value.trim() || '30 Nov 2026';
        const status = (container.querySelector<HTMLSelectElement>('#input-cpn-status')?.value as any) || 'published';
        const outboundUrl = container.querySelector<HTMLInputElement>('#input-cpn-url')?.value.trim() || 'https://www.google.com';
        const termsRaw = container.querySelector<HTMLTextAreaElement>('#input-cpn-terms')?.value.trim() || '';
        const terms = termsRaw ? termsRaw.split('\n').map((t) =>t.trim()).filter(Boolean) : ['Valid on orders above minimum spend.'];
        const isExclusive = Boolean(container.querySelector<HTMLInputElement>('#input-cpn-exclusive')?.checked);

        if (!title) {
          showToast('Please enter a coupon headline title.', 'error');
          container.querySelector<HTMLInputElement>('#input-cpn-title')?.focus();
          return;
        }

        const allCoupons = getCombinedCoupons();

        if (editingCouponId) {
          const idx = allCoupons.findIndex((c) =>c.id === editingCouponId);
          if (idx !== -1) {
            allCoupons[idx] = {
              ...allCoupons[idx],
              title,
              code,
              storeName,
              storeSlug,
              storeLogo,
              brandName,
              brandSlug,
              discountBadge,
              offerType,
              category,
              minOrder,
              expiryDate,
              status,
              outboundUrl,
              terms,
              isExclusive,
            };
            saveCombinedCoupons(allCoupons);
            showToast(`Coupon "${title}"updated successfully!`, 'success');
          }
        } else {
          const newCoupon: AdminCouponItem = {
            id: 'cpn-custom-' + Date.now(),
            title,
            code,
            storeName,
            storeSlug,
            storeLogo,
            brandName,
            brandSlug,
            discountBadge,
            offerType,
            category,
            minOrder,
            expiryDate,
            status,
            outboundUrl,
            terms,
            verified: true,
            usedCount: 142,
            isExclusive,
          };
          allCoupons.unshift(newCoupon);
          saveCombinedCoupons(allCoupons);
          showToast(`Coupon "${title}"created successfully!`, 'success');
        }

        const modal = container.querySelector<HTMLElement>('#modal-create-coupon');
        if (modal) modal.style.display = 'none';
        renderCouponsTable();
      });
    }

    // Modal Close Buttons
    container.querySelector('#btn-close-modal-coupon')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-create-coupon');
      if (modal) modal.style.display = 'none';
    });
    container.querySelector('#btn-cancel-modal-coupon')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-create-coupon');
      if (modal) modal.style.display = 'none';
    });

    // Delete Modals
    container.querySelector('#btn-cancel-delete-deal')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-delete-deal');
      if (modal) modal.style.display = 'none';
      pendingDeleteDealId = null;
    });
    container.querySelector('#btn-confirm-delete-deal')?.addEventListener('click', () => {
      if (!pendingDeleteDealId) return;
      const allDeals = getCombinedDeals().filter((d) =>d.id !== pendingDeleteDealId);
      saveCombinedDeals(allDeals);
      showToast('Deal deleted successfully!', 'success');
      const modal = container.querySelector<HTMLElement>('#modal-delete-deal');
      if (modal) modal.style.display = 'none';
      pendingDeleteDealId = null;
      renderDealsTable();
    });

    container.querySelector('#btn-cancel-delete-coupon')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-delete-coupon');
      if (modal) modal.style.display = 'none';
      pendingDeleteCouponId = null;
    });
    container.querySelector('#btn-confirm-delete-coupon')?.addEventListener('click', () => {
      if (!pendingDeleteCouponId) return;
      const allCoupons = getCombinedCoupons().filter((c) =>c.id !== pendingDeleteCouponId);
      saveCombinedCoupons(allCoupons);
      showToast('Coupon deleted successfully!', 'success');
      const modal = container.querySelector<HTMLElement>('#modal-delete-coupon');
      if (modal) modal.style.display = 'none';
      pendingDeleteCouponId = null;
      renderCouponsTable();
    });

    // Live preview listeners for Create Deal
    ['#input-cd-title', '#input-cd-store', '#input-cd-brand', '#input-cd-price', '#input-cd-mrp', '#input-cd-trust', '#input-cd-image'].forEach((sel) => {
      container.querySelector(sel)?.addEventListener('input', syncDealLivePreview);
      container.querySelector(sel)?.addEventListener('change', syncDealLivePreview);
    });

    // Live preview listeners for Create Coupon
    [
      '#input-cpn-title',
      '#input-cpn-store',
      '#input-cpn-custom-store',
      '#input-cpn-brand',
      '#input-cpn-custom-brand',
      '#input-cpn-category',
      '#input-cpn-custom-category',
      '#input-cpn-code',
      '#input-cpn-discount',
      '#input-cpn-min-order',
      '#input-cpn-expiry'
    ].forEach((sel) => {
      container.querySelector(sel)?.addEventListener('input', syncCouponLivePreview);
      container.querySelector(sel)?.addEventListener('change', syncCouponLivePreview);
    });

    // Custom dropdown toggles and select change listeners
    container.querySelector('#btn-toggle-custom-store')?.addEventListener('click', (e) => {
      e.preventDefault();
      const storeSelect = container.querySelector<HTMLSelectElement>('#input-cpn-store');
      const wrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-store');
      const input = container.querySelector<HTMLInputElement>('#input-cpn-custom-store');
      if (!wrap || !storeSelect) return;
      if (wrap.style.display === 'none') {
        wrap.style.display = 'block';
        storeSelect.value = '__custom_store__';
        input?.focus();
      } else {
        wrap.style.display = 'none';
        if (storeSelect.options.length >0) storeSelect.selectedIndex = 0;
      }
      syncCouponLivePreview();
    });

    container.querySelector('#input-cpn-store')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value;
      const wrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-store');
      const input = container.querySelector<HTMLInputElement>('#input-cpn-custom-store');
      if (wrap) {
        wrap.style.display = val === '__custom_store__' ? 'block' : 'none';
        if (val === '__custom_store__') input?.focus();
      }
      syncCouponLivePreview();
    });

    container.querySelector('#btn-toggle-custom-brand')?.addEventListener('click', (e) => {
      e.preventDefault();
      const brandSelect = container.querySelector<HTMLSelectElement>('#input-cpn-brand');
      const wrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-brand');
      const input = container.querySelector<HTMLInputElement>('#input-cpn-custom-brand');
      if (!wrap || !brandSelect) return;
      if (wrap.style.display === 'none') {
        wrap.style.display = 'block';
        brandSelect.value = '__custom_brand__';
        input?.focus();
      } else {
        wrap.style.display = 'none';
        brandSelect.value = '';
      }
      syncCouponLivePreview();
    });

    container.querySelector('#input-cpn-brand')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value;
      const wrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-brand');
      const input = container.querySelector<HTMLInputElement>('#input-cpn-custom-brand');
      if (wrap) {
        wrap.style.display = val === '__custom_brand__' ? 'block' : 'none';
        if (val === '__custom_brand__') input?.focus();
      }
      syncCouponLivePreview();
    });

    container.querySelector('#btn-toggle-custom-category')?.addEventListener('click', (e) => {
      e.preventDefault();
      const catSelect = container.querySelector<HTMLSelectElement>('#input-cpn-category');
      const wrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-category');
      const input = container.querySelector<HTMLInputElement>('#input-cpn-custom-category');
      if (!wrap || !catSelect) return;
      if (wrap.style.display === 'none') {
        wrap.style.display = 'block';
        catSelect.value = '__custom_category__';
        input?.focus();
      } else {
        wrap.style.display = 'none';
        if (catSelect.options.length >0) catSelect.selectedIndex = 0;
      }
      syncCouponLivePreview();
    });

    container.querySelector('#input-cpn-category')?.addEventListener('change', (e) => {
      const val = (e.target as HTMLSelectElement).value;
      const wrap = container.querySelector<HTMLElement>('#wrap-cpn-custom-category');
      const input = container.querySelector<HTMLInputElement>('#input-cpn-custom-category');
      if (wrap) {
        wrap.style.display = val === '__custom_category__' ? 'block' : 'none';
        if (val === '__custom_category__') input?.focus();
      }
      syncCouponLivePreview();
    });

    // Filters event listeners for Deals
    ['#deals-filter-search', '#deals-filter-store', '#deals-filter-category', '#deals-filter-type', '#deals-filter-status'].forEach((sel) => {
      container.querySelector(sel)?.addEventListener('input', () => { dealsCurrentPage = 1; renderDealsTable(); });
      container.querySelector(sel)?.addEventListener('change', () => { dealsCurrentPage = 1; renderDealsTable(); });
    });
    container.querySelector('#deals-btn-clear-filters')?.addEventListener('click', () => {
      const s = container.querySelector<HTMLInputElement>('#deals-filter-search'); if (s) s.value = '';
      const st = container.querySelector<HTMLSelectElement>('#deals-filter-store'); if (st) st.value = 'all';
      const c = container.querySelector<HTMLSelectElement>('#deals-filter-category'); if (c) c.value = 'all';
      const t = container.querySelector<HTMLSelectElement>('#deals-filter-type'); if (t) t.value = 'all';
      const stt = container.querySelector<HTMLSelectElement>('#deals-filter-status'); if (stt) stt.value = 'all';
      dealsCurrentPage = 1;
      renderDealsTable();
    });

    // Filters event listeners for Coupons
    ['#coupons-filter-search', '#coupons-filter-store', '#coupons-filter-type', '#coupons-filter-status'].forEach((sel) => {
      container.querySelector(sel)?.addEventListener('input', () => { couponsCurrentPage = 1; renderCouponsTable(); });
      container.querySelector(sel)?.addEventListener('change', () => { couponsCurrentPage = 1; renderCouponsTable(); });
    });
    // Alphabet filter click listener for Coupons
    container.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const alphaBtn = target.closest<HTMLButtonElement>('.coupons-alpha-btn');
      if (alphaBtn) {
        e.preventDefault();
        selectedCouponAlphabet = alphaBtn.dataset.letter || 'ALL';
        couponsCurrentPage = 1;
        renderCouponsAlphabetBar();
        renderCouponsTable();
        return;
      }
    });

    container.querySelector('#coupons-btn-clear-filters')?.addEventListener('click', () => {
      const s = container.querySelector<HTMLInputElement>('#coupons-filter-search'); if (s) s.value = '';
      const st = container.querySelector<HTMLSelectElement>('#coupons-filter-store'); if (st) st.value = 'all';
      const t = container.querySelector<HTMLSelectElement>('#coupons-filter-type'); if (t) t.value = 'all';
      const stt = container.querySelector<HTMLSelectElement>('#coupons-filter-status'); if (stt) stt.value = 'all';
      selectedCouponAlphabet = 'ALL';
      couponsCurrentPage = 1;
      renderCouponsAlphabetBar();
      renderCouponsTable();
    });

    // Featured toggle click listener in deals table
    container.addEventListener('change', (e) => {
      const target = e.target as HTMLInputElement;
      if (target && target.classList.contains('deal-featured-toggle')) {
        const dealId = target.dataset.dealId;
        const allDeals = getCombinedDeals();
        const deal = allDeals.find((d) =>d.id === dealId);
        if (deal) {
          deal.featured = target.checked;
          saveCombinedDeals(allDeals);
          showToast(`Deal "${deal.title}"featured status updated!`, 'info');
        }
      }
    });

    // Pagination clicks for Deals
    container.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const pageBtn = target.closest<HTMLElement>('[data-deals-page]');
      if (pageBtn) {
        dealsCurrentPage = Number(pageBtn.dataset.dealsPage);
        renderDealsTable();
        return;
      }
      if (target.closest('#deals-page-prev')) {
        if (dealsCurrentPage >1) { dealsCurrentPage--; renderDealsTable(); }
        return;
      }
      if (target.closest('#deals-page-next')) {
        dealsCurrentPage++;
        renderDealsTable();
        return;
      }

      // Pagination clicks for Coupons
      const cpnPageBtn = target.closest<HTMLElement>('[data-coupons-page]');
      if (cpnPageBtn) {
        couponsCurrentPage = Number(cpnPageBtn.dataset.couponsPage);
        renderCouponsTable();
        return;
      }
      if (target.closest('#coupons-page-prev')) {
        if (couponsCurrentPage >1) { couponsCurrentPage--; renderCouponsTable(); }
        return;
      }
      if (target.closest('#coupons-page-next')) {
        couponsCurrentPage++;
        renderCouponsTable();
        return;
      }
    });

    // Deals Import file handling
    const dealsFileInput = container.querySelector<HTMLInputElement>('#deals-file-input');
    const dealsDropZone = container.querySelector<HTMLElement>('#deals-drop-zone');
    const dealsBrowseBtn = container.querySelector<HTMLElement>('#btn-deals-browse-file');
    const btnConfirmImportDeals = container.querySelector<HTMLButtonElement>('#btn-confirm-import-deals');

    dealsBrowseBtn?.addEventListener('click', () =>dealsFileInput?.click());
    dealsDropZone?.addEventListener('click', (e) => {
      if (e.target !== dealsBrowseBtn) dealsFileInput?.click();
    });

    const handleDealsCsvFile = (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (!text) return;
        const rows = parseCsvRows(text);
        if (rows.length <= 1) {
          showToast('CSV is empty or has no data rows.', 'error');
          return;
        }

        const items: AdminDealItem[] = [];
        for (let i = 1; i < rows.length; i++) {
          const cols = rows[i].map((c) =>c.trim());
          if (cols.length >= 2 && cols[0]) {
            const title = cols[0];
            const storeName = cols[1] || 'Amazon India';
            const brandName = cols[2] || 'Sony';
            const category = cols[3] || 'Electronics';
            const dealType = (cols[4] as any) || 'deal';
            const price = Number(cols[5]) || 1499;
            const mrp = Number(cols[6]) || 3999;
            const couponCode = cols[7] || '';
            const trustScore = Number(cols[8]) || 98;
            const image = cols[9] || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
            const outboundUrl = cols[10] || 'https://www.amazon.in';
            const description = cols[11] || 'Verified loot drop with instant checkout.';
            const status = (cols[12] as any) || 'published';
            const featured = cols[13] === 'true' || cols[13] === '1';

            items.push({
              id: 'deal-imported-' + Date.now() + '-' + i,
              title,
              slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + i,
              storeName,
              storeSlug: storeName.toLowerCase().replace(/\s+/g, '-'),
              storeLogo: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80',
              brandName,
              brandSlug: brandName.toLowerCase(),
              category,
              dealType,
              currentPrice: price,
              mrp,
              discountPercentage: mrp >0 ? Math.max(0, Math.round(((mrp - price) / mrp) * 100)) : 0,
              couponCode,
              trustScore,
              image,
              outboundUrl,
              description,
              status,
              featured,
              createdAt: 'Imported',
            });
          }
        }

        dealsParsedImportItems = items;
        const previewWrap = container.querySelector<HTMLElement>('#deals-import-preview-wrap');
        const previewTbody = container.querySelector<HTMLTableSectionElement>('#deals-import-preview-tbody');
        const fileNameEl = container.querySelector<HTMLElement>('#deals-import-file-name');
        const badgeEl = container.querySelector<HTMLElement>('#deals-import-count-badge');

        if (fileNameEl) fileNameEl.textContent = file.name;
        if (badgeEl) badgeEl.textContent = `${items.length} deals parsed`;
        if (previewTbody) {
          previewTbody.innerHTML = items.slice(0, 5).map((d) => `
            <tr>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);font-weight:700;">${d.title}</td>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);">${d.storeName}</td>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);font-weight:800;color:#15803d;">₹${d.currentPrice}</td>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);">${d.dealType}</td>
            </tr>
          `).join('');
        }
        if (previewWrap) previewWrap.style.display = 'block';
        if (btnConfirmImportDeals) {
          btnConfirmImportDeals.disabled = false;
          btnConfirmImportDeals.style.opacity = '1';
          btnConfirmImportDeals.style.cursor = 'pointer';
        }
        showToast(`Parsed ${items.length} deals from CSV file!`, 'info');
      };
      reader.readAsText(file, 'UTF-8');
    };

    dealsFileInput?.addEventListener('change', () => {
      const file = dealsFileInput.files?.[0];
      if (file) handleDealsCsvFile(file);
    });

    btnConfirmImportDeals?.addEventListener('click', () => {
      if (dealsParsedImportItems.length === 0) return;
      const allDeals = getCombinedDeals();
      const merged = [...dealsParsedImportItems, ...allDeals];
      saveCombinedDeals(merged);
      showToast(`Successfully imported ${dealsParsedImportItems.length} deals!`, 'success');
      const modal = container.querySelector<HTMLElement>('#modal-import-deals');
      if (modal) modal.style.display = 'none';
      dealsParsedImportItems = [];
      renderDealsTable();
    });
    container.querySelector('#btn-close-deals-import')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-import-deals');
      if (modal) modal.style.display = 'none';
    });
    container.querySelector('#btn-cancel-deals-import')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-import-deals');
      if (modal) modal.style.display = 'none';
    });

    // Deals Export Modal events
    container.querySelector('#btn-close-deals-export')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-export-deals');
      if (modal) modal.style.display = 'none';
    });
    container.querySelector('#btn-cancel-deals-export')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-export-deals');
      if (modal) modal.style.display = 'none';
    });
    container.querySelector('#btn-deals-export-toggle-all')?.addEventListener('click', () => {
      const cbs = container.querySelectorAll<HTMLInputElement>('.deal-export-cb');
      const allChecked = Array.from(cbs).every((cb) =>cb.checked);
      cbs.forEach((cb) => (cb.checked = !allChecked));
      const countEl = container.querySelector<HTMLElement>('#deals-export-selected-count');
      const selected = container.querySelectorAll('.deal-export-cb:checked').length;
      if (countEl) countEl.textContent = `${selected} deals selected`;
    });
    container.querySelector('#deals-export-search')?.addEventListener('input', (e) => {
      const q = (e.target as HTMLInputElement).value.toLowerCase().trim();
      container.querySelectorAll<HTMLElement>('#deals-export-checklist label').forEach((lbl) => {
        const text = lbl.textContent?.toLowerCase() || '';
        lbl.style.display = text.includes(q) ? 'flex' : 'none';
      });
    });
    container.addEventListener('change', (e) => {
      if ((e.target as HTMLElement)?.classList.contains('deal-export-cb')) {
        const countEl = container.querySelector<HTMLElement>('#deals-export-selected-count');
        const selected = container.querySelectorAll('.deal-export-cb:checked').length;
        if (countEl) countEl.textContent = `${selected} deals selected`;
      }
      if ((e.target as HTMLElement)?.classList.contains('coupon-export-cb')) {
        const countEl = container.querySelector<HTMLElement>('#coupons-export-selected-count');
        const selected = container.querySelectorAll('.coupon-export-cb:checked').length;
        if (countEl) countEl.textContent = `${selected} coupons selected`;
      }
    });

    container.querySelector('#btn-confirm-export-deals')?.addEventListener('click', () => {
      const checkedIds = new Set(Array.from(container.querySelectorAll<HTMLInputElement>('.deal-export-cb:checked')).map((cb) =>cb.value));
      const allDeals = getCombinedDeals().filter((d) =>checkedIds.has(d.id));
      if (allDeals.length === 0) {
        showToast('Please select at least one deal to export.', 'error');
        return;
      }

      let csv = 'Title,Store,Brand,Category,DealType,Price,MRP,Discount,CouponCode,TrustScore,ImageUrl,OutboundUrl,Description,Status,Featured\n';
      allDeals.forEach((d) => {
        csv += `"${d.title.replace(/"/g, '""')}","${d.storeName}","${d.brandName}","${d.category}","${d.dealType}",${d.currentPrice},${d.mrp},${d.discountPercentage},"${d.couponCode || ''}",${d.trustScore},"${d.image}","${d.outboundUrl}","${d.description.replace(/"/g, '""')}","${d.status}",${d.featured}\n`;
      });

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `dealstry_deals_export_${Date.now()}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      showToast(`Exported ${allDeals.length} deals to CSV!`, 'success');
      const modal = container.querySelector<HTMLElement>('#modal-export-deals');
      if (modal) modal.style.display = 'none';
    });

    // Coupons Import file handling
    const couponsFileInput = container.querySelector<HTMLInputElement>('#coupons-file-input');
    const couponsDropZone = container.querySelector<HTMLElement>('#coupons-drop-zone');
    const couponsBrowseBtn = container.querySelector<HTMLElement>('#btn-coupons-browse-file');
    const btnConfirmImportCoupons = container.querySelector<HTMLButtonElement>('#btn-confirm-import-coupons');

    couponsBrowseBtn?.addEventListener('click', () =>couponsFileInput?.click());
    couponsDropZone?.addEventListener('click', (e) => {
      if (e.target !== couponsBrowseBtn) couponsFileInput?.click();
    });

    const handleCouponsCsvFile = (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (!text) return;
        const rows = parseCsvRows(text);
        if (rows.length <= 1) {
          showToast('CSV is empty or has no data rows.', 'error');
          return;
        }

        const items: AdminCouponItem[] = [];
        for (let i = 1; i < rows.length; i++) {
          const cols = rows[i].map((c) =>c.trim());
          if (cols.length >= 2 && cols[0]) {
            const title = cols[0];
            const storeSlug = cols[1] || 'myntra';
            const storeObj = STORES.find((s) =>s.slug === storeSlug);
            const storeName = storeObj?.name || storeSlug.toUpperCase();
            const storeLogo = storeObj?.logo || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80';
            const code = cols[2] || '';
            const discountBadge = cols[3] || 'FLAT ₹500 OFF';
            const offerType = (cols[4] as any) || (code ? 'code' : 'deal');
            const category = cols[5] || 'Fashion';
            const minOrder = Number(cols[6]) || 1999;
            const expiryDate = cols[7] || '30 Nov 2026';
            const outboundUrl = cols[8] || storeObj?.websiteUrl || 'https://www.google.com';
            const terms = cols[9] ? cols[9].split(';').map((t) =>t.trim()) : ['Valid on select items'];
            const status = (cols[10] as any) || 'published';
            const isExclusive = cols[11] === 'true' || cols[11] === '1';

            items.push({
              id: 'cpn-imported-' + Date.now() + '-' + i,
              title,
              code,
              storeName,
              storeSlug,
              storeLogo,
              discountBadge,
              offerType,
              category,
              minOrder,
              expiryDate,
              outboundUrl,
              terms,
              status,
              verified: true,
              usedCount: 95,
              isExclusive,
            });
          }
        }

        couponsParsedImportItems = items;
        const previewWrap = container.querySelector<HTMLElement>('#coupons-import-preview-wrap');
        const previewTbody = container.querySelector<HTMLTableSectionElement>('#coupons-import-preview-tbody');
        const fileNameEl = container.querySelector<HTMLElement>('#coupons-import-file-name');
        const badgeEl = container.querySelector<HTMLElement>('#coupons-import-count-badge');

        if (fileNameEl) fileNameEl.textContent = file.name;
        if (badgeEl) badgeEl.textContent = `${items.length} coupons parsed`;
        if (previewTbody) {
          previewTbody.innerHTML = items.slice(0, 5).map((c) => `
            <tr>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);font-weight:700;">${c.title}</td>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);">${c.storeName}</td>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);"><code style="color:var(--primary);">${c.code || 'None'}</code></td>
              <td style="padding:4px 8px;border-bottom:1px solid var(--n100);font-weight:800;color:#ea580c;">${c.discountBadge}</td>
            </tr>
          `).join('');
        }
        if (previewWrap) previewWrap.style.display = 'block';
        if (btnConfirmImportCoupons) {
          btnConfirmImportCoupons.disabled = false;
          btnConfirmImportCoupons.style.opacity = '1';
          btnConfirmImportCoupons.style.cursor = 'pointer';
        }
        showToast(`Parsed ${items.length} coupons from CSV file!`, 'info');
      };
      reader.readAsText(file, 'UTF-8');
    };

    couponsFileInput?.addEventListener('change', () => {
      const file = couponsFileInput.files?.[0];
      if (file) handleCouponsCsvFile(file);
    });

    btnConfirmImportCoupons?.addEventListener('click', () => {
      if (couponsParsedImportItems.length === 0) return;
      const allCoupons = getCombinedCoupons();
      const merged = [...couponsParsedImportItems, ...allCoupons];
      saveCombinedCoupons(merged);
      showToast(`Successfully imported ${couponsParsedImportItems.length} coupons!`, 'success');
      const modal = container.querySelector<HTMLElement>('#modal-import-coupons');
      if (modal) modal.style.display = 'none';
      couponsParsedImportItems = [];
      renderCouponsTable();
    });
    container.querySelector('#btn-close-coupons-import')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-import-coupons');
      if (modal) modal.style.display = 'none';
    });
    container.querySelector('#btn-cancel-coupons-import')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-import-coupons');
      if (modal) modal.style.display = 'none';
    });

    // Coupons Export Modal events
    container.querySelector('#btn-close-coupons-export')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-export-coupons');
      if (modal) modal.style.display = 'none';
    });
    container.querySelector('#btn-cancel-coupons-export')?.addEventListener('click', () => {
      const modal = container.querySelector<HTMLElement>('#modal-export-coupons');
      if (modal) modal.style.display = 'none';
    });
    container.querySelector('#btn-coupons-export-toggle-all')?.addEventListener('click', () => {
      const cbs = container.querySelectorAll<HTMLInputElement>('.coupon-export-cb');
      const allChecked = Array.from(cbs).every((cb) =>cb.checked);
      cbs.forEach((cb) => (cb.checked = !allChecked));
      const countEl = container.querySelector<HTMLElement>('#coupons-export-selected-count');
      const selected = container.querySelectorAll('.coupon-export-cb:checked').length;
      if (countEl) countEl.textContent = `${selected} coupons selected`;
    });
    container.querySelector('#coupons-export-search')?.addEventListener('input', (e) => {
      const q = (e.target as HTMLInputElement).value.toLowerCase().trim();
      container.querySelectorAll<HTMLElement>('#coupons-export-checklist label').forEach((lbl) => {
        const text = lbl.textContent?.toLowerCase() || '';
        lbl.style.display = text.includes(q) ? 'flex' : 'none';
      });
    });

    container.querySelector('#btn-confirm-export-coupons')?.addEventListener('click', () => {
      const checkedIds = new Set(Array.from(container.querySelectorAll<HTMLInputElement>('.coupon-export-cb:checked')).map((cb) =>cb.value));
      const allCoupons = getCombinedCoupons().filter((c) =>checkedIds.has(c.id));
      if (allCoupons.length === 0) {
        showToast('Please select at least one coupon to export.', 'error');
        return;
      }

      let csv = 'Title,Store,Code,DiscountBadge,OfferType,Category,MinOrder,ExpiryDate,OutboundUrl,Terms,Status,Exclusive\n';
      allCoupons.forEach((c) => {
        const termsStr = (c.terms || []).join(';');
        csv += `"${c.title.replace(/"/g, '""')}","${c.storeSlug}","${c.code || ''}","${c.discountBadge}","${c.offerType}","${c.category}",${c.minOrder || 0},"${c.expiryDate}","${c.outboundUrl}","${termsStr.replace(/"/g, '""')}","${c.status}",${Boolean(c.isExclusive)}\n`;
      });

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `dealstry_coupons_export_${Date.now()}.csv`;
      link.click();
      URL.revokeObjectURL(url);
      showToast(`Exported ${allCoupons.length} coupons to CSV!`, 'success');
      const modal = container.querySelector<HTMLElement>('#modal-export-coupons');
      if (modal) modal.style.display = 'none';
    });



    // ============================================================
    // FOOTER BUILDER ENGINE & LIVE SYNC
    // ============================================================
    
    // ============================================================
    // HEADER BUILDER CONTROLLER & LIVE SYNCHRONIZER
    // ============================================================
    initHeaderBuilder = () => {
      const pageEl = container.querySelector<HTMLElement>('#page-header-builder');
      if (!pageEl) return;

      let currentSettings: HeaderSettings = getStoredHeaderSettings();
      let templates: HeaderSettings[] = getStoredHeaderTemplates();
      let activeDevice: 'desktop' | 'tablet' | 'mobile' = 'desktop';

      const templatesGrid = pageEl.querySelector<HTMLElement>('#hb-templates-grid');
      const previewContainer = pageEl.querySelector<HTMLElement>('#hb-live-preview-container');
      const previewFrame = pageEl.querySelector<HTMLElement>('#hb-preview-frame');
      const activeBadge = pageEl.querySelector<HTMLElement>('#hb-active-template-badge');

      // Modal elements
      const modalCreateCustom = container.querySelector<HTMLElement>('#modal-hb-create-custom') || pageEl.querySelector<HTMLElement>('#modal-hb-create-custom');
      const modalInputName = container.querySelector<HTMLInputElement>('#hb-modal-input-name') || pageEl.querySelector<HTMLInputElement>('#hb-modal-input-name');
      const modalSelectBase = container.querySelector<HTMLSelectElement>('#hb-modal-select-base') || pageEl.querySelector<HTMLSelectElement>('#hb-modal-select-base');
      const modalInputDesc = container.querySelector<HTMLTextAreaElement>('#hb-modal-input-desc') || pageEl.querySelector<HTMLTextAreaElement>('#hb-modal-input-desc');

      // Helper to render templates shelf
      const renderHeaderTemplatesShelf = () => {
        if (!templatesGrid) return;
        templatesGrid.innerHTML = '';

        templates.forEach((tpl) => {
          const isActive = tpl.id === currentSettings.id || Boolean(tpl.templateId && tpl.templateId === currentSettings.templateId);
          const card = document.createElement('div');
          card.className = 'hb-preset-card';
          card.dataset.id = tpl.id;
          card.style.cssText = `
            background: var(--n0);
            border: 2px solid ${isActive ? 'var(--primary)' : 'var(--n200)'};
            border-radius: 12px;
            padding: 16px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-shadow: ${isActive ? '0 4px 14px rgba(255, 95, 46, 0.15)' : 'none'};
            transition: all 0.2s ease;
            cursor: pointer;
          `;

          // Mini layout preview bar
          const topBarPreviewBg = tpl.topBar?.enabled !== false ? (tpl.topBar?.bgColor || '#0f172a') : 'transparent';
          const headerBg = tpl.appearance?.headerBg || '#ffffff';
          const accentColor = tpl.appearance?.accentColor || '#ff5f2e';

          card.innerHTML = `
            <div>
              <div style="border-radius:6px;overflow:hidden;border:1px solid rgba(0,0,0,0.1);margin-bottom:12px;background:#f8fafc;">
                ${tpl.topBar?.enabled !== false ? `<div style="height:8px;background:${topBarPreviewBg};width:100%;"></div>` : ''}
                <div style="height:26px;background:${headerBg};display:flex;align-items:center;justify-content:space-between;padding:0 8px;border-bottom:1px solid rgba(0,0,0,0.06);">
                  <div style="width:24px;height:8px;border-radius:2px;background:${accentColor};"></div>
                  <div style="width:60px;height:7px;border-radius:3px;background:rgba(0,0,0,0.08);"></div>
                  <div style="display:flex;gap:3px;">
                    <div style="width:8px;height:8px;border-radius:50%;background:rgba(0,0,0,0.1);"></div>
                    <div style="width:14px;height:8px;border-radius:2px;background:${accentColor};"></div>
                  </div>
                </div>
                ${tpl.navigation?.enabled !== false ? `<div style="height:10px;background:${tpl.appearance?.navBg || '#ffffff'};display:flex;align-items:center;gap:4px;padding:0 8px;">
                  <div style="width:16px;height:4px;border-radius:1px;background:${accentColor};"></div>
                  <div style="width:14px;height:4px;border-radius:1px;background:rgba(0,0,0,0.1);"></div>
                  <div style="width:14px;height:4px;border-radius:1px;background:rgba(0,0,0,0.1);"></div>
                </div>` : ''}
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                <h4 style="font-size:13px;font-weight:800;color:var(--n900);margin:0;">${tpl.name}</h4>
                <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                  ${tpl.isCustom ? '<span class="badge"style="background:var(--n100);color:var(--n600);font-size:9px;padding:2px 6px;font-weight:700;">CUSTOM</span>' : '<span class="badge"style="background:#e0f2fe;color:#0369a1;font-size:9px;padding:2px 6px;font-weight:700;">PRESET</span>'}
                  ${isActive ? '<span class="badge badge-green"style="font-size:9px;padding:2px 6px;font-weight:800;">ACTIVE ON SITE</span>' : ''}
                </div>
              </div>

              <p style="font-size:11px;color:var(--n500);line-height:1.4;margin:0 0 12px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
                ${tpl.description}
              </p>
            </div>

            <div style="display:flex;align-items:center;gap:6px;margin-top:10px;flex-wrap:wrap;border-top:1px solid var(--n100);padding-top:10px;">
              ${isActive
                ? `<button type="button"class="btn btn-sm btn-primary"style="font-size:11px;padding:4px 10px;background:#10b981;border-color:#10b981;cursor:default;"disabled>✓ Live Active</button>`
                : `<button type="button"class="btn btn-sm btn-outline hb-card-apply-btn"data-id="${tpl.id}"style="font-size:11px;padding:4px 10px;font-weight:700;">Apply to Site</button>`
              }
              <button type="button"class="btn btn-sm btn-ghost hb-card-edit-btn"data-id="${tpl.id}"style="font-size:11px;padding:4px 8px;font-weight:700;">Customize</button>
              <button type="button"class="btn btn-sm btn-ghost hb-card-dup-btn"data-id="${tpl.id}"style="font-size:11px;padding:4px 8px;"title="Duplicate Template">Duplicate</button>
              ${tpl.isCustom ? `<button type="button"class="btn btn-sm btn-ghost hb-card-del-btn"data-id="${tpl.id}"style="font-size:11px;padding:4px 6px;color:#ef4444;"title="Delete Custom Template">✕</button>` : ''}
            </div>
          `;

          card.addEventListener('click', (ev) => {
            if ((ev.target as HTMLElement).closest('button')) return;
            const presetTpl = PRESET_HEADER_TEMPLATES.find((p) => p.id === tpl.id || (tpl.templateId && p.templateId === tpl.templateId));
            const targetTpl = presetTpl ? JSON.parse(JSON.stringify(presetTpl)) : JSON.parse(JSON.stringify(tpl));
            currentSettings = targetTpl;
            saveStoredHeaderSettings(currentSettings);
            populateControls();
            renderHeaderTemplatesShelf();
            showToast(`Header '${targetTpl.name}' selected & active!`, 'success');
          });

          templatesGrid.appendChild(card);
        });

        // Attach card actions
        templatesGrid.querySelectorAll<HTMLButtonElement>('.hb-card-apply-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const presetTpl = PRESET_HEADER_TEMPLATES.find((p) =>p.id === id || p.templateId === id);
            const targetTpl = presetTpl ? JSON.parse(JSON.stringify(presetTpl)) : templates.find((t) =>t.id === id);
            if (targetTpl) {
              currentSettings = JSON.parse(JSON.stringify(targetTpl));
              saveStoredHeaderSettings(currentSettings);
              populateControls();
              renderHeaderTemplatesShelf();
              showToast(`Header '${targetTpl.name}'is now live on the website!`, 'success');
            }
          });
        });

        templatesGrid.querySelectorAll<HTMLButtonElement>('.hb-card-edit-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const presetTpl = PRESET_HEADER_TEMPLATES.find((p) =>p.id === id || p.templateId === id);
            const targetTpl = presetTpl ? JSON.parse(JSON.stringify(presetTpl)) : templates.find((t) =>t.id === id);
            if (targetTpl) {
              currentSettings = JSON.parse(JSON.stringify(targetTpl));
              populateControls();
              showToast(`Loaded '${targetTpl.name}'into editor controls.`, 'info');
            }
          });
        });

        templatesGrid.querySelectorAll<HTMLButtonElement>('.hb-card-dup-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const baseTpl = templates.find((t) =>t.id === id);
            if (baseTpl) {
              const newTpl: HeaderSettings = JSON.parse(JSON.stringify(baseTpl));
              newTpl.id = 'custom-header-' + Date.now();
              newTpl.name = `${baseTpl.name} (Copy)`;
              newTpl.isCustom = true;
              templates.push(newTpl);
              saveStoredHeaderTemplates(templates);
              currentSettings = newTpl;
              saveStoredHeaderSettings(newTpl);
              populateControls();
              renderHeaderTemplatesShelf();
              showToast(`Duplicated into '${newTpl.name}'and activated!`, 'success');
            }
          });
        });

        templatesGrid.querySelectorAll<HTMLButtonElement>('.hb-card-del-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            if (confirm('Delete this custom header template?')) {
              templates = templates.filter((t) =>t.id !== id);
              saveStoredHeaderTemplates(templates);
              if (currentSettings.id === id) {
                currentSettings = JSON.parse(JSON.stringify(DEFAULT_HEADER_SETTINGS));
                saveStoredHeaderSettings(currentSettings);
              }
              populateControls();
              renderHeaderTemplatesShelf();
              showToast('Custom header template deleted.', 'info');
            }
          });
        });
      };

      // Helper to render live preview
      const getNavSvgIcon = (iconName: string, color: string) => {
        switch (iconName) {
          case 'Home':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
          case 'Flame':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
          case 'Tag':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>`;
          case 'Store':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>`;
          case 'BadgeCheck':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>`;
          case 'Layers':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>`;
          case 'Sparkles':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`;
          case 'Gift':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20"height="5"x="2"y="7"/><line x1="12"x2="12"y2="22"y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`;
          case 'Zap':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
          default:
            return `<svg viewBox="0 0 24 24"fill="none"stroke="${color}"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:14px;height:14px;flex-shrink:0;"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
        }
      };

      const getBrandEmblemSvg = (iconType: string) => {
        switch (iconType) {
          case 'flame':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
          case 'tag':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>`;
          case 'sparkles':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`;
          case 'bag':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>`;
          case 'zap':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
          case 'gift':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20"height="5"x="2"y="7"/><line x1="12"x2="12"y2="22"y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`;
          case 'shield':
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`;
          default:
            return `<svg viewBox="0 0 24 24"fill="none"stroke="#ffffff"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"style="width:22px;height:22px;"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
        }
      };

      const syncHeaderLivePreview = () => {
        if (!previewContainer) return;

        const { topBar, brand, search, navigation, actions, appearance } = currentSettings;

        const maxW = appearance.maxWidth === 'full' ? '100%' : (appearance.maxWidth === '1280px' ? '1280px' : '1480px');
        const isSticky = appearance.sticky !== false;
        const isBackdrop = appearance.enableBackdropBlur !== false;

        const itemsHtml = navigation.enabled !== false && (navigation.items || []).filter(i =>i.visible !== false).map((item, idx) => {
          const isFirst = idx === 0;
          const pillBg = isFirst ? (appearance.activePillBg || '#FF5F2E') : 'transparent';
          const pillTextColor = isFirst ? (appearance.activePillText || '#ffffff') : (appearance.textColor || '#334155');
          const iconColor = isFirst ? (appearance.activePillText || '#ffffff') : (appearance.textColor || '#64748b');
          const navIconSvg = getNavSvgIcon(item.icon, iconColor);
          return `
            <div style="
              display:inline-flex;
              align-items:center;
              gap:6px;
              padding:6px 14px;
              border-radius:${appearance.activePillRadius || '9999px'};
              font-size:12px;
              font-weight:${isFirst ? '800' : '700'};
              background:${pillBg};
              color:${pillTextColor};
              cursor:pointer;
              white-space:nowrap;
              box-shadow:${isFirst ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'};
              transition:all 0.15s ease;
            ">
              ${navIconSvg}
              <span>${item.label}</span>
              ${item.badge ? `<span style="font-size:9px;font-weight:900;padding:1px 5px;border-radius:9999px;background:${isFirst ? 'rgba(255,255,255,0.3)' : (appearance.accentColor || '#FF5F2E')};color:#fff;">${item.badge}</span>` : ''}
            </div>
          `;
        }).join('');

        const brandIconSvg = getBrandEmblemSvg(brand.iconType || 'flame');

        const topLinksHtml = (topBar.links || []).map((lnk) => `
          <span style="color:rgba(255,255,255,0.2);">|</span>
          <span style="color:${lnk.highlight ? (appearance.accentColor || '#FF5F2E') : 'rgba(255,255,255,0.6)'};font-weight:${lnk.highlight ? '800' : '600'};cursor:pointer;">
            ${lnk.label}
          </span>
        `).join('');

        previewContainer.innerHTML = `
          <div style="
            background:${appearance.headerBg || '#ffffff'};
            backdrop-filter:${isBackdrop ? 'blur(12px)' : 'none'};
            border-bottom:1px solid ${appearance.borderColor || '#e2e8f0'};
            color:${appearance.textColor || '#0f172a'};
            font-family:var(--font-sans);
            width:100%;
            overflow-x:auto;
            transition:all 0.2s ease;
          ">
            
            <!-- Top Utility Strip -->
            ${topBar.enabled !== false ? `
              <div style="
                background:${topBar.bgColor || '#0f172a'};
                color:${topBar.textColor || '#cbd5e1'};
                font-size:11px;
                padding:6px 20px;
                display:flex;
                justify-content:space-between;
                align-items:center;
                border-bottom:1px solid rgba(255,255,255,0.1);
                min-width:min-content;
              ">
                <div style="display:flex;align-items:center;gap:10px;white-space:nowrap;">
                  ${topBar.badgeText ? `
                    <span style="display:inline-flex;align-items:center;gap:6px;font-weight:800;color:${topBar.badgeDotColor || '#17F989'};"><span style="width:7px;height:7px;border-radius:50%;background:${topBar.badgeDotColor || '#17F989'};display:inline-block;"></span>${topBar.badgeText}</span>
                    <span style="color:rgba(255,255,255,0.2);">|</span>
                  ` : ''}
                  <span>${topBar.message || ''}</span>
                </div>
                <div style="display:flex;align-items:center;gap:12px;white-space:nowrap;">
                  ${topBar.showStreak !== false ? `
                    <span style="color:${appearance.accentColor || '#FDD221'};font-weight:800;display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                       ${topBar.streakText || 'Daily Streak: Day 4 (+50 Karma)'}
                    </span>
                  ` : ''}
                  ${topLinksHtml}
                </div>
              </div>
            ` : ''}

            <!-- Main Navigation Bar -->
            <div style="max-width:${maxW};margin:0 auto;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:min-content;">
              
              <!-- Brand Identity -->
              <div style="display:flex;align-items:center;gap:10px;cursor:pointer;flex-shrink:0;">
                <div style="
                  width:38px;
                  height:38px;
                  border-radius:10px;
                  background:${brand.iconGradient || 'linear-gradient(135deg, #3800FF, #FF5F2E)'};
                  display:flex;
                  align-items:center;
                  justify-content:center;
                  color:#fff;
                  box-shadow:0 4px 10px rgba(0,0,0,0.1);
                  flex-shrink:0;
                ">
                  ${brandIconSvg}
                </div>
                <div>
                  <div style="font-size:20px;font-weight:900;letter-spacing:-0.02em;color:${appearance.textColor || '#0f172a'};display:flex;align-items:center;">
                    ${brand.logoText || 'Dealstry'}
                    <span style="width:7px;height:7px;border-radius:50%;background:${appearance.accentColor || '#FF5F2E'};margin-left:3px;display:inline-block;"></span>
                  </div>
                  <div style="font-size:9px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:var(--n500);margin-top:-2px;">
                    ${brand.subText || 'Loot & Coupon Radar'}
                  </div>
                </div>
              </div>

              <!-- Search Bar -->
              ${search.enabled !== false ? `
                <div style="flex:1;min-width:200px;max-width:540px;position:relative;">
                  <div style="
                    display:flex;
                    align-items:center;
                    background:var(--n100);
                    border:1px solid var(--n200);
                    border-radius:9999px;
                    padding:8px 14px;
                    gap:8px;
                  ">
                    ${search.showCategoryDropdown ? `
                      <span style="font-size:11px;font-weight:800;color:var(--n700);border-right:1px solid var(--n300);padding-right:8px;cursor:pointer;">
                        All Categories ▾
                      </span>
                    ` : ''}
                    <svg style="width:15px;height:15px;color:var(--n400);flex-shrink:0;"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2.5"><circle cx="11"cy="11"r="8"/><line x1="21"y1="21"x2="16.65"y2="16.65"/></svg>
                    <span style="flex:1;font-size:12px;color:var(--n400);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                      ${search.placeholder || 'Search loot deals, coupons, stores...'}
                    </span>
                    ${search.showKbdShortcut !== false ? `
                      <span style="font-size:10px;font-weight:800;padding:2px 6px;border-radius:4px;background:var(--n200);color:var(--n600);border:1px solid var(--n300);font-family:var(--font-mono);">
                        ${search.kbdShortcut || '⌘K'}
                      </span>
                    ` : ''}
                  </div>
                </div>
              ` : ''}

              <!-- Actions -->
              <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
                ${actions.showSignIn !== false ? `
                  <div style="display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:9999px;background:var(--n100);border:1px solid var(--n200);font-size:11px;font-weight:700;color:var(--n800);cursor:pointer;white-space:nowrap;">
                    <span style="width:7px;height:7px;border-radius:50%;background:#10b981;display:inline-block;"></span>
                    <span>Srikanth Curator</span>
                  </div>
                ` : ''}

                ${actions.showKarma !== false ? `
                  <div style="display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:9999px;background:#fef3c7;border:1px solid rgba(245,158,11,0.4);font-size:11px;font-weight:800;color:#92400e;cursor:pointer;white-space:nowrap;">
                    <span>Karma: 420 pts</span>
                  </div>
                ` : ''}

                ${actions.showSubmitDeal !== false ? `
                  <button type="button"style="
                    display:inline-flex;
                    align-items:center;
                    gap:6px;
                    padding:8px 14px;
                    border-radius:8px;
                    background:${actions.submitDealColor || '#FF5F2E'};
                    color:#ffffff;
                    font-size:12px;
                    font-weight:800;
                    border:none;
                    cursor:pointer;
                    box-shadow:0 2px 6px rgba(255,95,46,0.3);
                    white-space:nowrap;
                  ">
                    <svg style="width:14px;height:14px;"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2.5"><circle cx="12"cy="12"r="10"/><line x1="12"y1="8"x2="12"y2="16"/><line x1="8"y1="12"x2="16"y2="12"/></svg>
                    <span>${actions.submitDealText || 'Submit Deal'}</span>
                  </button>
                ` : ''}

                ${actions.showNotifications !== false ? `
                  <div style="position:relative;padding:6px;border-radius:8px;background:var(--n100);cursor:pointer;">
                    <svg style="width:16px;height:16px;color:var(--n700);"viewBox="0 0 24 24"fill="none"stroke="currentColor"stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                    ${actions.hasUnreadNotifications !== false ? `
                      <span style="position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:${appearance.accentColor || '#FF5F2E'};"></span>
                    ` : ''}
                  </div>
                ` : ''}
              </div>

            </div>

            <!-- Navigation Strip -->
            ${navigation.enabled !== false && itemsHtml ? `
              <div style="
                max-width:${maxW};
                margin:0 auto;
                padding:6px 20px;
                border-top:1px solid ${appearance.borderColor || '#f1f5f9'};
                display:flex;
                align-items:center;
                gap:6px;
                overflow-x:auto;
                min-width:min-content;
              ">
                ${itemsHtml}
              </div>
            ` : ''}

          </div>
        `;
      };

      // Helper to render menu items list in Tab 5
      const renderHeaderMenuItemsList = () => {
        const menuList = pageEl.querySelector<HTMLElement>('#hb-menu-items-list');
        if (!menuList) return;
        menuList.innerHTML = '';

        (currentSettings.navigation.items || []).forEach((item, idx) => {
          const row = document.createElement('div');
          row.style.cssText = `
            background: var(--n50);
            border: 1px solid var(--n200);
            border-radius: 8px;
            padding: 10px 12px;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.15s ease;
          `;

          row.innerHTML = `
            <div style="font-size:11px;font-weight:800;color:var(--n400);width:16px;">${idx + 1}</div>
            <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              <input type="text"class="form-input hb-menu-item-label"data-idx="${idx}"value="${item.label}"placeholder="Label"style="font-size:11px;padding:4px 8px;height:28px;" />
              <input type="text"class="form-input hb-menu-item-href"data-idx="${idx}"value="${item.href}"placeholder="URL (/deals)"style="font-size:11px;padding:4px 8px;height:28px;" />
            </div>
            <input type="text"class="form-input hb-menu-item-badge"data-idx="${idx}"value="${item.badge || ''}"placeholder="Badge"style="width:65px;font-size:10px;padding:4px 6px;height:28px;"title="Optional badge e.g. HOT, SALE" />
            <div class="toggle ${item.visible !== false ? 'on' : ''} hb-menu-item-toggle"data-idx="${idx}"style="transform:scale(0.8);"title="Toggle visibility">
              <div class="toggle-thumb"></div>
            </div>
            <button type="button"class="btn btn-ghost btn-sm hb-menu-item-delete"data-idx="${idx}"style="padding:2px 6px;color:#ef4444;font-size:13px;height:28px;"title="Remove link">&times;</button>
          `;

          menuList.appendChild(row);
        });

        // Attach listeners for menu list
        menuList.querySelectorAll<HTMLInputElement>('.hb-menu-item-label').forEach((inp) => {
          inp.addEventListener('input', () => {
            const idx = Number(inp.dataset.idx);
            if (currentSettings.navigation.items[idx]) {
              currentSettings.navigation.items[idx].label = inp.value;
              syncHeaderLivePreview();
            }
          });
        });

        menuList.querySelectorAll<HTMLInputElement>('.hb-menu-item-href').forEach((inp) => {
          inp.addEventListener('input', () => {
            const idx = Number(inp.dataset.idx);
            if (currentSettings.navigation.items[idx]) {
              currentSettings.navigation.items[idx].href = inp.value;
              syncHeaderLivePreview();
            }
          });
        });

        menuList.querySelectorAll<HTMLInputElement>('.hb-menu-item-badge').forEach((inp) => {
          inp.addEventListener('input', () => {
            const idx = Number(inp.dataset.idx);
            if (currentSettings.navigation.items[idx]) {
              currentSettings.navigation.items[idx].badge = inp.value.trim() || undefined;
              syncHeaderLivePreview();
            }
          });
        });

        menuList.querySelectorAll<HTMLElement>('.hb-menu-item-toggle').forEach((tgl) => {
          tgl.addEventListener('click', () => {
            const idx = Number(tgl.dataset.idx);
            tgl.classList.toggle('on');
            if (currentSettings.navigation.items[idx]) {
              currentSettings.navigation.items[idx].visible = tgl.classList.contains('on');
              syncHeaderLivePreview();
            }
          });
        });

        menuList.querySelectorAll<HTMLButtonElement>('.hb-menu-item-delete').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.idx);
            currentSettings.navigation.items.splice(idx, 1);
            renderHeaderMenuItemsList();
            syncHeaderLivePreview();
          });
        });
      };

      // Populate form controls from currentSettings
      const populateControls = () => {
        if (activeBadge) activeBadge.textContent = `Template: ${currentSettings.name}`;

        const setVal = (id: string, val: any) => {
          const el = pageEl.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(id);
          if (el && val !== undefined) el.value = String(val);
        };

        const setToggle = (id: string, on: boolean) => {
          const el = pageEl.querySelector<HTMLElement>(id);
          if (el) el.classList.toggle('on', Boolean(on));
        };

        // Layout
        setVal('#hb-input-template-select', currentSettings.templateId);
        setVal('#hb-input-layout-style', currentSettings.layoutStyle);
        setVal('#hb-input-max-width', currentSettings.appearance.maxWidth);
        setVal('#hb-input-elevation', currentSettings.appearance.elevation);
        setToggle('#hb-toggle-sticky', currentSettings.appearance.sticky !== false);
        setToggle('#hb-toggle-backdrop-blur', currentSettings.appearance.enableBackdropBlur !== false);

        // Topbar
        setToggle('#hb-toggle-topbar-enable', currentSettings.topBar.enabled !== false);
        setVal('#hb-input-topbar-badge', currentSettings.topBar.badgeText);
        setVal('#hb-input-topbar-dot-color', currentSettings.topBar.badgeDotColor);
        setVal('#hb-input-topbar-dot-color-text', currentSettings.topBar.badgeDotColor);
        setVal('#hb-input-topbar-message', currentSettings.topBar.message);
        setToggle('#hb-toggle-topbar-streak', currentSettings.topBar.showStreak !== false);
        setVal('#hb-input-topbar-streak-text', currentSettings.topBar.streakText);
        setVal('#hb-input-topbar-bg', currentSettings.topBar.bgColor);
        setVal('#hb-input-topbar-bg-text', currentSettings.topBar.bgColor);
        setVal('#hb-input-topbar-text-color', currentSettings.topBar.textColor);
        setVal('#hb-input-topbar-text-color-text', currentSettings.topBar.textColor);

        // Brand
        setVal('#hb-input-brand-text', currentSettings.brand.logoText);
        setVal('#hb-input-brand-subtext', currentSettings.brand.subText);
        setVal('#hb-input-brand-icon', currentSettings.brand.iconType);
        setVal('#hb-input-brand-gradient', currentSettings.brand.iconGradient);
        setVal('#hb-input-brand-home-url', currentSettings.brand.homeUrl);

        // Search
        setToggle('#hb-toggle-search-enable', currentSettings.search.enabled !== false);
        setVal('#hb-input-search-placeholder', currentSettings.search.placeholder);
        setToggle('#hb-toggle-search-kbd', currentSettings.search.showKbdShortcut !== false);
        setToggle('#hb-toggle-search-category', Boolean(currentSettings.search.showCategoryDropdown));
        setVal('#hb-input-search-kbd-text', currentSettings.search.kbdShortcut);
        setVal('#hb-input-search-tags', (currentSettings.search.trendingTags || []).join(', '));

        // Navigation
        setToggle('#hb-toggle-nav-enable', currentSettings.navigation.enabled !== false);
        renderHeaderMenuItemsList();

        // Actions
        setToggle('#hb-toggle-action-submit-deal', currentSettings.actions.showSubmitDeal !== false);
        setVal('#hb-input-action-submit-text', currentSettings.actions.submitDealText);
        setVal('#hb-input-action-submit-color', currentSettings.actions.submitDealColor);
        setVal('#hb-input-action-submit-color-text', currentSettings.actions.submitDealColor);
        setVal('#hb-input-action-submit-url', currentSettings.actions.submitDealUrl);
        setToggle('#hb-toggle-action-karma', currentSettings.actions.showKarma !== false);
        setToggle('#hb-toggle-action-signin', currentSettings.actions.showSignIn !== false);
        setToggle('#hb-toggle-action-notif', currentSettings.actions.showNotifications !== false);

        // Appearance
        setVal('#hb-input-app-header-bg', currentSettings.appearance.headerBg);
        setVal('#hb-input-app-header-bg-text', currentSettings.appearance.headerBg);
        setVal('#hb-input-app-text-color', currentSettings.appearance.textColor);
        setVal('#hb-input-app-text-color-text', currentSettings.appearance.textColor);
        setVal('#hb-input-app-accent-color', currentSettings.appearance.accentColor);
        setVal('#hb-input-app-accent-color-text', currentSettings.appearance.accentColor);
        setVal('#hb-input-app-pill-bg', currentSettings.appearance.activePillBg);
        setVal('#hb-input-app-pill-bg-text', currentSettings.appearance.activePillBg);
        setVal('#hb-input-app-pill-text', currentSettings.appearance.activePillText);
        setVal('#hb-input-app-pill-text-color-text', currentSettings.appearance.activePillText);
        setVal('#hb-input-app-pill-radius', currentSettings.appearance.activePillRadius || '9999px');
        setVal('#hb-input-app-border-color', currentSettings.appearance.borderColor);
        setVal('#hb-input-app-border-color-text', currentSettings.appearance.borderColor);

        syncHeaderLivePreview();
      };

      // Read form controls back into currentSettings
      const readControlsIntoSettings = () => {
        const getVal = (id: string) =>pageEl.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(id)?.value || '';
        const getToggle = (id: string) =>Boolean(pageEl.querySelector<HTMLElement>(id)?.classList.contains('on'));

        currentSettings.layoutStyle = (getVal('#hb-input-layout-style') as any) || 'default';
        currentSettings.appearance.maxWidth = (getVal('#hb-input-max-width') as any) || '1480px';
        currentSettings.appearance.elevation = (getVal('#hb-input-elevation') as any) || 'subtle';
        currentSettings.appearance.sticky = getToggle('#hb-toggle-sticky');
        currentSettings.appearance.enableBackdropBlur = getToggle('#hb-toggle-backdrop-blur');

        // Topbar
        currentSettings.topBar.enabled = getToggle('#hb-toggle-topbar-enable');
        currentSettings.topBar.badgeText = getVal('#hb-input-topbar-badge');
        currentSettings.topBar.badgeDotColor = getVal('#hb-input-topbar-dot-color');
        currentSettings.topBar.message = getVal('#hb-input-topbar-message');
        currentSettings.topBar.showStreak = getToggle('#hb-toggle-topbar-streak');
        currentSettings.topBar.streakText = getVal('#hb-input-topbar-streak-text');
        currentSettings.topBar.bgColor = getVal('#hb-input-topbar-bg');
        currentSettings.topBar.textColor = getVal('#hb-input-topbar-text-color');

        // Brand
        currentSettings.brand.logoText = getVal('#hb-input-brand-text');
        currentSettings.brand.subText = getVal('#hb-input-brand-subtext');
        currentSettings.brand.iconType = (getVal('#hb-input-brand-icon') as any) || 'flame';
        currentSettings.brand.iconGradient = getVal('#hb-input-brand-gradient');
        currentSettings.brand.homeUrl = getVal('#hb-input-brand-home-url') || '/';

        // Search
        currentSettings.search.enabled = getToggle('#hb-toggle-search-enable');
        currentSettings.search.placeholder = getVal('#hb-input-search-placeholder');
        currentSettings.search.showKbdShortcut = getToggle('#hb-toggle-search-kbd');
        currentSettings.search.showCategoryDropdown = getToggle('#hb-toggle-search-category');
        currentSettings.search.kbdShortcut = getVal('#hb-input-search-kbd-text');
        const rawTags = getVal('#hb-input-search-tags');
        currentSettings.search.trendingTags = rawTags.split(',').map((t) =>t.trim()).filter(Boolean);

        // Navigation
        currentSettings.navigation.enabled = getToggle('#hb-toggle-nav-enable');

        // Actions
        currentSettings.actions.showSubmitDeal = getToggle('#hb-toggle-action-submit-deal');
        currentSettings.actions.submitDealText = getVal('#hb-input-action-submit-text');
        currentSettings.actions.submitDealColor = getVal('#hb-input-action-submit-color');
        currentSettings.actions.submitDealUrl = getVal('#hb-input-action-submit-url');
        currentSettings.actions.showKarma = getToggle('#hb-toggle-action-karma');
        currentSettings.actions.showSignIn = getToggle('#hb-toggle-action-signin');
        currentSettings.actions.showNotifications = getToggle('#hb-toggle-action-notif');

        // Appearance
        currentSettings.appearance.headerBg = getVal('#hb-input-app-header-bg');
        currentSettings.appearance.textColor = getVal('#hb-input-app-text-color');
        currentSettings.appearance.accentColor = getVal('#hb-input-app-accent-color');
        currentSettings.appearance.activePillBg = getVal('#hb-input-app-pill-bg');
        currentSettings.appearance.activePillText = getVal('#hb-input-app-pill-text');
        currentSettings.appearance.activePillRadius = getVal('#hb-input-app-pill-radius') || '9999px';
        currentSettings.appearance.borderColor = getVal('#hb-input-app-border-color');

        syncHeaderLivePreview();
      };

      // Two-way sync for color inputs and their text fields
      const bindColorPair = (colorId: string, textId: string) => {
        const cInp = pageEl.querySelector<HTMLInputElement>(colorId);
        const tInp = pageEl.querySelector<HTMLInputElement>(textId);
        if (!cInp || !tInp) return;
        cInp.addEventListener('input', () => {
          tInp.value = cInp.value;
          readControlsIntoSettings();
        });
        tInp.addEventListener('input', () => {
          if (/^#[0-9a-fA-F]{6}$/.test(tInp.value)) {
            cInp.value = tInp.value;
          }
          readControlsIntoSettings();
        });
      };

      bindColorPair('#hb-input-topbar-dot-color', '#hb-input-topbar-dot-color-text');
      bindColorPair('#hb-input-topbar-bg', '#hb-input-topbar-bg-text');
      bindColorPair('#hb-input-topbar-text-color', '#hb-input-topbar-text-color-text');
      bindColorPair('#hb-input-action-submit-color', '#hb-input-action-submit-color-text');
      bindColorPair('#hb-input-app-header-bg', '#hb-input-app-header-bg-text');
      bindColorPair('#hb-input-app-text-color', '#hb-input-app-text-color-text');
      bindColorPair('#hb-input-app-accent-color', '#hb-input-app-accent-color-text');
      bindColorPair('#hb-input-app-pill-bg', '#hb-input-app-pill-bg-text');
      bindColorPair('#hb-input-app-pill-text', '#hb-input-app-pill-text-color-text');
      bindColorPair('#hb-input-app-border-color', '#hb-input-app-border-color-text');

      // Bind input events across all regular controls
      pageEl.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
        '#hb-panel-layout select, #hb-panel-topbar input, #hb-panel-topbar textarea, #hb-panel-brand input, #hb-panel-brand select, #hb-panel-search input, #hb-panel-actions input, #hb-panel-appearance input'
      ).forEach((el) => {
        el.addEventListener('input', () =>readControlsIntoSettings());
        el.addEventListener('change', () =>readControlsIntoSettings());
      });

      // Bind toggle clicks
      pageEl.querySelectorAll<HTMLElement>('.toggle').forEach((tgl) => {
        tgl.addEventListener('click', () => {
          tgl.classList.toggle('on');
          readControlsIntoSettings();
        });
      });

      // Template select dropdown in Panel 1
      pageEl.querySelector<HTMLSelectElement>('#hb-input-template-select')?.addEventListener('change', (e) => {
        const val = (e.target as HTMLSelectElement).value;
        const presetTpl = PRESET_HEADER_TEMPLATES.find((p) =>p.templateId === val || p.id === val);
        const targetTpl = presetTpl ? JSON.parse(JSON.stringify(presetTpl)) : templates.find((t) =>t.templateId === val || t.id === val);
        if (targetTpl) {
          currentSettings = JSON.parse(JSON.stringify(targetTpl));
          populateControls();
          renderHeaderTemplatesShelf();
          showToast(`Switched to template '${targetTpl.name}'in customizer.`, 'info');
        }
      });

      // Preset color swatches
      pageEl.querySelectorAll<HTMLButtonElement>('.hb-preset-color-swatch').forEach((swatch) => {
        swatch.addEventListener('click', () => {
          const col = swatch.dataset.color || '#ffffff';
          const headerBgInp = pageEl.querySelector<HTMLInputElement>('#hb-input-app-header-bg');
          const headerBgTxt = pageEl.querySelector<HTMLInputElement>('#hb-input-app-header-bg-text');
          if (headerBgInp) headerBgInp.value = col;
          if (headerBgTxt) headerBgTxt.value = col;
          readControlsIntoSettings();
        });
      });

      // Quick tabs switching
      pageEl.querySelectorAll<HTMLButtonElement>('#hb-tabs-container .fb-tab-pill').forEach((tab) => {
        tab.addEventListener('click', () => {
          pageEl.querySelectorAll<HTMLButtonElement>('#hb-tabs-container .fb-tab-pill').forEach((t) =>t.classList.remove('active'));
          tab.classList.add('active');
          const targetId = tab.dataset.target;
          pageEl.querySelectorAll<HTMLElement>('.hb-tab-panel').forEach((p) => (p.style.display = 'none'));
          const targetPanel = pageEl.querySelector<HTMLElement>(`#${targetId}`);
          if (targetPanel) targetPanel.style.display = 'block';
        });
      });

      // Viewport device buttons
      pageEl.querySelectorAll<HTMLButtonElement>('.builder-device-bar .device-btn').forEach((dBtn) => {
        dBtn.addEventListener('click', () => {
          pageEl.querySelectorAll<HTMLButtonElement>('.builder-device-bar .device-btn').forEach((b) =>b.classList.remove('active'));
          dBtn.classList.add('active');
          const dev = (dBtn.dataset.device || 'desktop') as any;
          activeDevice = dev;
          if (previewFrame) {
            if (dev === 'desktop') previewFrame.style.maxWidth = '100%';
            if (dev === 'tablet') previewFrame.style.maxWidth = '768px';
            if (dev === 'mobile') previewFrame.style.maxWidth = '375px';
          }
        });
      });

      // Add navigation menu item
      pageEl.querySelector<HTMLButtonElement>('#hb-btn-add-menu-item')?.addEventListener('click', () => {
        currentSettings.navigation.items.push({
          id: 'nav-' + Date.now(),
          label: 'Special Deal',
          href: '/deals',
          icon: 'Sparkles',
          badge: 'NEW',
          visible: true
        });
        renderHeaderMenuItemsList();
        syncHeaderLivePreview();
      });

      // Save & Publish Button
      pageEl.querySelector<HTMLButtonElement>('#hb-btn-save-publish')?.addEventListener('click', () => {
        readControlsIntoSettings();
        saveStoredHeaderSettings(currentSettings);

        // If this is a custom template, persist changes to custom templates list
        if (currentSettings.isCustom) {
          const existingIdx = templates.findIndex((t) =>t.id === currentSettings.id);
          if (existingIdx !== -1) {
            templates[existingIdx] = JSON.parse(JSON.stringify(currentSettings));
          } else {
            templates.push(JSON.parse(JSON.stringify(currentSettings)));
          }
          saveStoredHeaderTemplates(templates);
        }

        renderHeaderTemplatesShelf();
        showToast('Header configuration published & synced live to website!', 'success');
      });

      // Reset to Default Button
      pageEl.querySelector<HTMLButtonElement>('#hb-btn-reset-default')?.addEventListener('click', () => {
        if (confirm('Reset header to the Dealstry Default Radar layout?')) {
          resetHeaderSettings();
          currentSettings = JSON.parse(JSON.stringify(DEFAULT_HEADER_SETTINGS));
          templates = getStoredHeaderTemplates();
          populateControls();
          renderHeaderTemplatesShelf();
          showToast('Reset to Dealstry Default Radar header!', 'info');
        }
      });

      // Refresh presets button
      pageEl.querySelector<HTMLButtonElement>('#hb-btn-refresh-templates')?.addEventListener('click', () => {
        templates = getStoredHeaderTemplates();
        renderHeaderTemplatesShelf();
        showToast('Refreshed header templates shelf.', 'info');
      });

      // Create Custom Header Modal logic
      const openCustomModal = () => {
        const modal = container.querySelector<HTMLElement>('#modal-hb-create-custom') || pageEl.querySelector<HTMLElement>('#modal-hb-create-custom');
        const nameInp = container.querySelector<HTMLInputElement>('#hb-modal-input-name') || pageEl.querySelector<HTMLInputElement>('#hb-modal-input-name');
        const descInp = container.querySelector<HTMLTextAreaElement>('#hb-modal-input-desc') || pageEl.querySelector<HTMLTextAreaElement>('#hb-modal-input-desc');
        if (modal) {
          if (nameInp) nameInp.value = `Custom Header ${templates.filter((t) =>t.isCustom).length + 1}`;
          if (descInp) descInp.value = 'Custom tailored header configuration.';
          modal.style.display = 'flex';
        }
      };

      const closeCustomModal = () => {
        const modal = container.querySelector<HTMLElement>('#modal-hb-create-custom') || pageEl.querySelector<HTMLElement>('#modal-hb-create-custom');
        if (modal) modal.style.display = 'none';
      };

      container.querySelector<HTMLButtonElement>('#hb-btn-create-custom')?.addEventListener('click', openCustomModal);
      container.querySelector<HTMLButtonElement>('#hb-btn-create-custom-top')?.addEventListener('click', openCustomModal);
      pageEl.querySelector<HTMLButtonElement>('#hb-btn-create-custom')?.addEventListener('click', openCustomModal);
      pageEl.querySelector<HTMLButtonElement>('#hb-btn-create-custom-top')?.addEventListener('click', openCustomModal);
      container.querySelector<HTMLButtonElement>('#hb-modal-btn-close')?.addEventListener('click', closeCustomModal);
      container.querySelector<HTMLButtonElement>('#hb-modal-btn-cancel')?.addEventListener('click', closeCustomModal);

      const confirmBtn = container.querySelector<HTMLButtonElement>('#hb-modal-btn-confirm') || pageEl.querySelector<HTMLButtonElement>('#hb-modal-btn-confirm');
      confirmBtn?.addEventListener('click', () => {
        const name = modalInputName?.value.trim() || 'My Custom Header';
        const baseVal = modalSelectBase?.value || 'default-dealstry';
        const desc = modalInputDesc?.value.trim() || 'Custom tailored header configuration.';

        const baseTpl = PRESET_HEADER_TEMPLATES.find((p) =>p.templateId === baseVal) || DEFAULT_HEADER_SETTINGS;
        const newCustom: HeaderSettings = JSON.parse(JSON.stringify(baseTpl));
        newCustom.id = 'custom-header-' + Date.now();
        newCustom.name = name;
        newCustom.description = desc;
        newCustom.templateId = 'custom';
        newCustom.isCustom = true;

        templates.push(newCustom);
        saveStoredHeaderTemplates(templates);

        currentSettings = newCustom;
        saveStoredHeaderSettings(newCustom);

        populateControls();
        renderHeaderTemplatesShelf();
        closeCustomModal();
        showToast(`Created & activated custom header '${name}'!`, 'success');
      });

      // Initial populate
      populateControls();
      renderHeaderTemplatesShelf();
    };


    initFooterBuilder = () => {
      const pageEl = container.querySelector<HTMLElement>('#page-footer-builder');
      if (!pageEl) return;

      let currentSettings: FooterSettings = getStoredFooterSettings();

      // Controls elements
      const colSegmented = pageEl.querySelector<HTMLElement>('#fb-col-segmented');
      const selectStyle = pageEl.querySelector<HTMLSelectElement>('#fb-select-style');
      const sliderWidth = pageEl.querySelector<HTMLInputElement>('#fb-slider-width');
      const valWidth = pageEl.querySelector<HTMLElement>('#fb-val-width');

      const toggleBadge = pageEl.querySelector<HTMLElement>('#fb-toggle-badge');
      const toggleSocials = pageEl.querySelector<HTMLElement>('#fb-toggle-socials');
      const toggleNewsletter = pageEl.querySelector<HTMLElement>('#fb-toggle-newsletter');
      const toggleDisclosure = pageEl.querySelector<HTMLElement>('#fb-toggle-disclosure');
      const toggleLegal = pageEl.querySelector<HTMLElement>('#fb-toggle-legal');

      const brandNameInput = pageEl.querySelector<HTMLInputElement>('#fb-brand-name');
      const brandMarkInput = pageEl.querySelector<HTMLInputElement>('#fb-brand-mark');
      const brandDescInput = pageEl.querySelector<HTMLTextAreaElement>('#fb-brand-desc');
      const badgeTextInput = pageEl.querySelector<HTMLInputElement>('#fb-badge-text');

      const socialIgInput = pageEl.querySelector<HTMLInputElement>('#fb-social-ig');
      const socialFbInput = pageEl.querySelector<HTMLInputElement>('#fb-social-fb');
      const socialXInput = pageEl.querySelector<HTMLInputElement>('#fb-social-x');
      const socialYtInput = pageEl.querySelector<HTMLInputElement>('#fb-social-yt');

      const columnsContainer = pageEl.querySelector<HTMLElement>('#fb-columns-container');

      const newsTitleInput = pageEl.querySelector<HTMLInputElement>('#fb-news-title');
      const newsDescInput = pageEl.querySelector<HTMLInputElement>('#fb-news-desc');
      const newsPhInput = pageEl.querySelector<HTMLInputElement>('#fb-news-ph');
      const newsBtnInput = pageEl.querySelector<HTMLInputElement>('#fb-news-btn');

      const affiliateTextInput = pageEl.querySelector<HTMLTextAreaElement>('#fb-affiliate-text');
      const copyrightTextInput = pageEl.querySelector<HTMLInputElement>('#fb-copyright-text');
      const legalLinksContainer = pageEl.querySelector<HTMLElement>('#fb-legal-links-container');

      const colorBgPicker = pageEl.querySelector<HTMLInputElement>('#fb-color-bg-picker');
      const colorBgText = pageEl.querySelector<HTMLInputElement>('#fb-color-bg');
      const colorTextPicker = pageEl.querySelector<HTMLInputElement>('#fb-color-text-picker');
      const colorTextText = pageEl.querySelector<HTMLInputElement>('#fb-color-text');
      const colorAccentPicker = pageEl.querySelector<HTMLInputElement>('#fb-color-accent-picker');
      const colorAccentText = pageEl.querySelector<HTMLInputElement>('#fb-color-accent');
      const colorHeadPicker = pageEl.querySelector<HTMLInputElement>('#fb-color-head-picker');
      const colorHeadText = pageEl.querySelector<HTMLInputElement>('#fb-color-head');

      const previewContainer = pageEl.querySelector<HTMLElement>('#fb-live-preview-container');
      const previewFrame = pageEl.querySelector<HTMLElement>('#fb-preview-frame');

      const btnSave = pageEl.querySelector<HTMLButtonElement>('#fb-btn-save');
      const btnReset = pageEl.querySelector<HTMLButtonElement>('#fb-btn-reset');

      const deviceBtns = pageEl.querySelectorAll<HTMLButtonElement>('.device-btn');

      // Helper to render columns editor
      const renderColumnsEditor = () => {
        if (!columnsContainer) return;
        columnsContainer.innerHTML = '';

        currentSettings.columns.forEach((col, colIdx) => {
          const colCard = document.createElement('div');
          colCard.style.cssText = 'background:var(--n50);border:1px solid var(--n200);border-radius:8px;padding:12px;margin-bottom:12px;';

          colCard.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:800;color:var(--n800);">Column ${colIdx + 1} Header</span>
              <span style="font-size:10px;font-weight:700;color:var(--primary);background:var(--primary-50);padding:2px 6px;border-radius:4px;">${col.links.length} Links</span>
            </div>
            <div class="form-group"style="margin-bottom:10px;">
              <input type="text"class="form-input col-title-input"data-col-idx="${colIdx}"value="${col.title.replace(/"/g, '&quot;')}"style="font-size:12px;font-weight:700;" />
            </div>
            <div style="font-size:11px;font-weight:700;color:var(--n600);margin-bottom:6px;">Links (Label & URL):</div>
            <div class="col-links-list"data-col-idx="${colIdx}">
              ${col.links
                .map(
                  (link, linkIdx) => `
                <div style="display:grid;grid-template-columns:1fr 1fr 28px;gap:6px;align-items:center;margin-bottom:6px;">
                  <input type="text"class="form-input link-label-input"data-col-idx="${colIdx}"data-link-idx="${linkIdx}"value="${link.label.replace(/"/g, '&quot;')}"placeholder="Label"style="font-size:11px;padding:5px 8px;height:28px;" />
                  <input type="text"class="form-input link-url-input"data-col-idx="${colIdx}"data-link-idx="${linkIdx}"value="${link.url.replace(/"/g, '&quot;')}"placeholder="/url"style="font-size:11px;padding:5px 8px;height:28px;" />
                  <button type="button"class="btn-delete-link"data-col-idx="${colIdx}"data-link-idx="${linkIdx}"style="width:28px;height:28px;border-radius:6px;border:1px solid var(--n200);background:#fff;color:var(--error);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;"title="Delete Link">✕</button>
                </div>
              `
                )
                .join('')}
            </div>
            <button type="button"class="btn-add-link"data-col-idx="${colIdx}"style="width:100%;padding:6px;border:1px dashed var(--primary);background:var(--primary-50);color:var(--primary);font-size:11px;font-weight:700;border-radius:6px;cursor:pointer;margin-top:4px;">
              ＋ Add Link to Column ${colIdx + 1}
            </button>
          `;

          columnsContainer.appendChild(colCard);
        });
      };

      // Helper to render legal links editor
      const renderLegalLinksEditor = () => {
        if (!legalLinksContainer) return;
        legalLinksContainer.innerHTML = `
          ${currentSettings.bottomBar.legalLinks
            .map(
              (link, linkIdx) => `
            <div style="display:grid;grid-template-columns:1fr 1fr 28px;gap:6px;align-items:center;margin-bottom:6px;">
              <input type="text"class="form-input legal-label-input"data-link-idx="${linkIdx}"value="${link.label.replace(/"/g, '&quot;')}"placeholder="Label"style="font-size:11px;padding:5px 8px;height:28px;" />
              <input type="text"class="form-input legal-url-input"data-link-idx="${linkIdx}"value="${link.url.replace(/"/g, '&quot;')}"placeholder="/url"style="font-size:11px;padding:5px 8px;height:28px;" />
              <button type="button"class="btn-delete-legal-link"data-link-idx="${linkIdx}"style="width:28px;height:28px;border-radius:6px;border:1px solid var(--n200);background:#fff;color:var(--error);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;"title="Delete Legal Link">✕</button>
            </div>
          `
            )
            .join('')}
          <button type="button"id="btn-add-legal-link"style="width:100%;padding:6px;border:1px dashed var(--primary);background:var(--primary-50);color:var(--primary);font-size:11px;font-weight:700;border-radius:6px;cursor:pointer;margin-top:4px;">
            ＋ Add Legal Link
          </button>
        `;
      };

      // Render live preview based on currentSettings
      const renderLivePreview = () => {
        if (!previewContainer) return;

        const { layout, brand, columns, newsletter, affiliateDisclosure, bottomBar, appearance } = currentSettings;

        const isMinimal = layout.footerStyle === 'minimal';
        const isSolid = layout.footerStyle === 'dark-solid';
        const bgStyle = isSolid
          ? appearance.bgColor
          : `radial-gradient(circle at 88% 5%, rgba(255, 0, 121, 0.15), transparent 24rem), radial-gradient(circle at 5% 90%, rgba(255, 72, 0, 0.12), transparent 26rem), ${appearance.bgColor}`;

        const linkColsCount = Math.max(1, (layout.columnsCount || 4) - 1);
        const visibleCols = (columns || []).slice(0, linkColsCount);

        const gridColsTemplate =
          layout.columnsCount === 2
            ? '1.8fr 1fr'
            : layout.columnsCount === 3
            ? '1.5fr 1fr 1fr'
            : '1.45fr 1fr 1fr 1fr';

        previewContainer.innerHTML = `
          <div class="ds-footer-wrapper">
            <footer class="ds-footer"style="background:${bgStyle};color:${appearance.textColor};">
              <div class="ds-footer-container"style="width:min(${layout.maxWidth || 1480}px, calc(100% - 40px));margin:0 auto;">

                ${
                  !isMinimal
                    ? `
                  <div class="ds-footer-top"style="display:grid;grid-template-columns:${gridColsTemplate};gap:48px;padding:56px 0 40px;">
                    <div class="ds-footer-brand">
                      <a class="ds-footer-logo"href="javascript:void(0)"style="color:${appearance.headingColor};">
                        <span class="ds-footer-logo-mark"style="background:linear-gradient(135deg, #FF5F2E 0%, ${appearance.accentColor} 100%);">${brand.logoMark || '✦'}</span>
                        ${brand.logoText || 'dealstry'}
                      </a>
                      <p style="color:${appearance.textColor};">${brand.description}</p>
                      ${
                        layout.showBadge
                          ? `
                        <div class="ds-footer-badge">
                          <span></span>
                          ${brand.badgeText}
                        </div>
                      `
                          : ''
                      }
                      ${
                        layout.showSocials
                          ? `
                        <div class="ds-footer-socials"aria-label="Social media links">
                          ${brand.socials?.instagram ? `<a href="javascript:void(0)"aria-label="Instagram">ig</a>` : ''}
                          ${brand.socials?.facebook ? `<a href="javascript:void(0)"aria-label="Facebook">f</a>` : ''}
                          ${brand.socials?.twitter ? `<a href="javascript:void(0)"aria-label="X">𝕏</a>` : ''}
                          ${brand.socials?.youtube ? `<a href="javascript:void(0)"aria-label="YouTube">▶</a>` : ''}
                        </div>
                      `
                          : ''
                      }
                    </div>

                    ${visibleCols
                      .map(
                        (col) => `
                      <div class="ds-footer-column">
                        <h3 style="color:${appearance.headingColor};">${col.title}</h3>
                        <nav class="ds-footer-links">
                          ${col.links
                            .map(
                              (link) => `
                            <a href="javascript:void(0)"style="color:${appearance.textColor};">${link.label}</a>
                          `
                            )
                            .join('')}
                        </nav>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                `
                    : ''
                }

                ${
                  layout.showNewsletter
                    ? `
                  <div class="ds-footer-newsletter">
                    <div class="ds-footer-newsletter-copy">
                      <h2 style="color:${appearance.headingColor};">${newsletter.title}</h2>
                      <p style="color:${appearance.textColor};">${newsletter.description}</p>
                    </div>
                    <form class="ds-footer-form"onsubmit="event.preventDefault();">
                      <input type="email"placeholder="${newsletter.placeholder}"aria-label="Email address"required />
                      <button type="submit"style="background:linear-gradient(135deg, #FF5F2E 0%, ${appearance.accentColor} 100%);">${newsletter.buttonText}</button>
                    </form>
                  </div>
                `
                    : ''
                }

                ${
                  layout.showAffiliateDisclosure && affiliateDisclosure
                    ? `
                  <div class="ds-footer-affiliate"style="padding-top:18px;padding-bottom:6px;border-top:1px solid rgba(255,255,255,0.06);color:#657180;font-size:11px;line-height:1.7;">
                    <p><strong style="color:#8998aa;">Affiliate Disclosure:</strong> ${affiliateDisclosure}</p>
                  </div>
                `
                    : ''
                }

                <div class="ds-footer-bottom">
                  <div class="ds-footer-copyright">
                    ${bottomBar.copyrightText}
                  </div>
                  ${
                    layout.showLegalLinks
                      ? `
                    <nav class="ds-footer-legal">
                      ${bottomBar.legalLinks
                        .map(
                          (link) => `
                        <a href="javascript:void(0)"style="color:${appearance.textColor};">${link.label}</a>
                      `
                        )
                        .join('')}
                    </nav>
                  `
                      : ''
                  }
                </div>

              </div>
            </footer>
          </div>
        `;
      };

      // Populate all inputs from currentSettings
      const populateControls = () => {
        if (colSegmented) {
          colSegmented.querySelectorAll('.segmented-btn').forEach((btn) => {
            if (parseInt((btn as HTMLElement).dataset.cols || '4') === currentSettings.layout.columnsCount) {
              btn.classList.add('active');
            } else {
              btn.classList.remove('active');
            }
          });
        }

        if (selectStyle) selectStyle.value = currentSettings.layout.footerStyle;
        if (sliderWidth) sliderWidth.value = String(currentSettings.layout.maxWidth || 1480);
        if (valWidth) valWidth.textContent = `${currentSettings.layout.maxWidth || 1480}px`;

        if (toggleBadge) toggleBadge.classList.toggle('on', currentSettings.layout.showBadge);
        if (toggleSocials) toggleSocials.classList.toggle('on', currentSettings.layout.showSocials);
        if (toggleNewsletter) toggleNewsletter.classList.toggle('on', currentSettings.layout.showNewsletter);
        if (toggleDisclosure) toggleDisclosure.classList.toggle('on', currentSettings.layout.showAffiliateDisclosure);
        if (toggleLegal) toggleLegal.classList.toggle('on', currentSettings.layout.showLegalLinks);

        if (brandNameInput) brandNameInput.value = currentSettings.brand.logoText;
        if (brandMarkInput) brandMarkInput.value = currentSettings.brand.logoMark;
        if (brandDescInput) brandDescInput.value = currentSettings.brand.description;
        if (badgeTextInput) badgeTextInput.value = currentSettings.brand.badgeText;

        if (socialIgInput) socialIgInput.value = currentSettings.brand.socials.instagram;
        if (socialFbInput) socialFbInput.value = currentSettings.brand.socials.facebook;
        if (socialXInput) socialXInput.value = currentSettings.brand.socials.twitter;
        if (socialYtInput) socialYtInput.value = currentSettings.brand.socials.youtube;

        if (newsTitleInput) newsTitleInput.value = currentSettings.newsletter.title;
        if (newsDescInput) newsDescInput.value = currentSettings.newsletter.description;
        if (newsPhInput) newsPhInput.value = currentSettings.newsletter.placeholder;
        if (newsBtnInput) newsBtnInput.value = currentSettings.newsletter.buttonText;

        if (affiliateTextInput) affiliateTextInput.value = currentSettings.affiliateDisclosure;
        if (copyrightTextInput) copyrightTextInput.value = currentSettings.bottomBar.copyrightText;

        if (colorBgPicker) colorBgPicker.value = currentSettings.appearance.bgColor;
        if (colorBgText) colorBgText.value = currentSettings.appearance.bgColor.toUpperCase();

        if (colorTextPicker) colorTextPicker.value = currentSettings.appearance.textColor;
        if (colorTextText) colorTextText.value = currentSettings.appearance.textColor.toUpperCase();

        if (colorAccentPicker) colorAccentPicker.value = currentSettings.appearance.accentColor;
        if (colorAccentText) colorAccentText.value = currentSettings.appearance.accentColor.toUpperCase();

        if (colorHeadPicker) colorHeadPicker.value = currentSettings.appearance.headingColor;
        if (colorHeadText) colorHeadText.value = currentSettings.appearance.headingColor.toUpperCase();

        renderColumnsEditor();
        renderLegalLinksEditor();
        renderLivePreview();
      };

      populateControls();

      // Segmented columns button
      if (colSegmented) {
        colSegmented.querySelectorAll('.segmented-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            colSegmented.querySelectorAll('.segmented-btn').forEach((b) =>b.classList.remove('active'));
            btn.classList.add('active');
            currentSettings.layout.columnsCount = (parseInt((btn as HTMLElement).dataset.cols || '4') as 2 | 3 | 4);
            renderLivePreview();
          });
        });
      }

      // Style select
      selectStyle?.addEventListener('change', () => {
        currentSettings.layout.footerStyle = selectStyle.value as any;
        renderLivePreview();
      });

      // Max width slider
      sliderWidth?.addEventListener('input', () => {
        const val = parseInt(sliderWidth.value);
        currentSettings.layout.maxWidth = val;
        if (valWidth) valWidth.textContent = `${val}px`;
        renderLivePreview();
      });

      // Toggles
      toggleBadge?.addEventListener('click', () => {
        toggleBadge.classList.toggle('on');
        currentSettings.layout.showBadge = toggleBadge.classList.contains('on');
        renderLivePreview();
      });

      toggleSocials?.addEventListener('click', () => {
        toggleSocials.classList.toggle('on');
        currentSettings.layout.showSocials = toggleSocials.classList.contains('on');
        renderLivePreview();
      });

      toggleNewsletter?.addEventListener('click', () => {
        toggleNewsletter.classList.toggle('on');
        currentSettings.layout.showNewsletter = toggleNewsletter.classList.contains('on');
        renderLivePreview();
      });

      toggleDisclosure?.addEventListener('click', () => {
        toggleDisclosure.classList.toggle('on');
        currentSettings.layout.showAffiliateDisclosure = toggleDisclosure.classList.contains('on');
        renderLivePreview();
      });

      toggleLegal?.addEventListener('click', () => {
        toggleLegal.classList.toggle('on');
        currentSettings.layout.showLegalLinks = toggleLegal.classList.contains('on');
        renderLivePreview();
      });

      // Brand inputs
      brandNameInput?.addEventListener('input', () => {
        currentSettings.brand.logoText = brandNameInput.value;
        renderLivePreview();
      });
      brandMarkInput?.addEventListener('input', () => {
        currentSettings.brand.logoMark = brandMarkInput.value;
        renderLivePreview();
      });
      brandDescInput?.addEventListener('input', () => {
        currentSettings.brand.description = brandDescInput.value;
        renderLivePreview();
      });
      badgeTextInput?.addEventListener('input', () => {
        currentSettings.brand.badgeText = badgeTextInput.value;
        renderLivePreview();
      });

      // Socials
      socialIgInput?.addEventListener('input', () => {
        currentSettings.brand.socials.instagram = socialIgInput.value;
        renderLivePreview();
      });
      socialFbInput?.addEventListener('input', () => {
        currentSettings.brand.socials.facebook = socialFbInput.value;
        renderLivePreview();
      });
      socialXInput?.addEventListener('input', () => {
        currentSettings.brand.socials.twitter = socialXInput.value;
        renderLivePreview();
      });
      socialYtInput?.addEventListener('input', () => {
        currentSettings.brand.socials.youtube = socialYtInput.value;
        renderLivePreview();
      });

      // Newsletter
      newsTitleInput?.addEventListener('input', () => {
        currentSettings.newsletter.title = newsTitleInput.value;
        renderLivePreview();
      });
      newsDescInput?.addEventListener('input', () => {
        currentSettings.newsletter.description = newsDescInput.value;
        renderLivePreview();
      });
      newsPhInput?.addEventListener('input', () => {
        currentSettings.newsletter.placeholder = newsPhInput.value;
        renderLivePreview();
      });
      newsBtnInput?.addEventListener('input', () => {
        currentSettings.newsletter.buttonText = newsBtnInput.value;
        renderLivePreview();
      });

      // Disclosure & Copyright
      affiliateTextInput?.addEventListener('input', () => {
        currentSettings.affiliateDisclosure = affiliateTextInput.value;
        renderLivePreview();
      });
      copyrightTextInput?.addEventListener('input', () => {
        currentSettings.bottomBar.copyrightText = copyrightTextInput.value;
        renderLivePreview();
      });

      // Color pickers & text inputs
      colorBgPicker?.addEventListener('input', () => {
        currentSettings.appearance.bgColor = colorBgPicker.value;
        if (colorBgText) colorBgText.value = colorBgPicker.value.toUpperCase();
        renderLivePreview();
      });
      colorBgText?.addEventListener('input', () => {
        if (/^#[0-9A-Fa-f]{6}$/.test(colorBgText.value)) {
          currentSettings.appearance.bgColor = colorBgText.value;
          if (colorBgPicker) colorBgPicker.value = colorBgText.value;
          renderLivePreview();
        }
      });

      colorTextPicker?.addEventListener('input', () => {
        currentSettings.appearance.textColor = colorTextPicker.value;
        if (colorTextText) colorTextText.value = colorTextPicker.value.toUpperCase();
        renderLivePreview();
      });
      colorTextText?.addEventListener('input', () => {
        if (/^#[0-9A-Fa-f]{6}$/.test(colorTextText.value)) {
          currentSettings.appearance.textColor = colorTextText.value;
          if (colorTextPicker) colorTextPicker.value = colorTextText.value;
          renderLivePreview();
        }
      });

      colorAccentPicker?.addEventListener('input', () => {
        currentSettings.appearance.accentColor = colorAccentPicker.value;
        if (colorAccentText) colorAccentText.value = colorAccentPicker.value.toUpperCase();
        renderLivePreview();
      });
      colorAccentText?.addEventListener('input', () => {
        if (/^#[0-9A-Fa-f]{6}$/.test(colorAccentText.value)) {
          currentSettings.appearance.accentColor = colorAccentText.value;
          if (colorAccentPicker) colorAccentPicker.value = colorAccentText.value;
          renderLivePreview();
        }
      });

      colorHeadPicker?.addEventListener('input', () => {
        currentSettings.appearance.headingColor = colorHeadPicker.value;
        if (colorHeadText) colorHeadText.value = colorHeadPicker.value.toUpperCase();
        renderLivePreview();
      });
      colorHeadText?.addEventListener('input', () => {
        if (/^#[0-9A-Fa-f]{6}$/.test(colorHeadText.value)) {
          currentSettings.appearance.headingColor = colorHeadText.value;
          if (colorHeadPicker) colorHeadPicker.value = colorHeadText.value;
          renderLivePreview();
        }
      });

      // Delegated events for dynamic columns editor
      columnsContainer?.addEventListener('input', (e) => {
        const target = e.target as HTMLElement;
        if (target.classList.contains('col-title-input')) {
          const colIdx = parseInt(target.dataset.colIdx || '0');
          if (currentSettings.columns[colIdx]) {
            currentSettings.columns[colIdx].title = (target as HTMLInputElement).value;
            renderLivePreview();
          }
        } else if (target.classList.contains('link-label-input')) {
          const colIdx = parseInt(target.dataset.colIdx || '0');
          const linkIdx = parseInt(target.dataset.linkIdx || '0');
          if (currentSettings.columns[colIdx]?.links[linkIdx]) {
            currentSettings.columns[colIdx].links[linkIdx].label = (target as HTMLInputElement).value;
            renderLivePreview();
          }
        } else if (target.classList.contains('link-url-input')) {
          const colIdx = parseInt(target.dataset.colIdx || '0');
          const linkIdx = parseInt(target.dataset.linkIdx || '0');
          if (currentSettings.columns[colIdx]?.links[linkIdx]) {
            currentSettings.columns[colIdx].links[linkIdx].url = (target as HTMLInputElement).value;
            renderLivePreview();
          }
        }
      });

      columnsContainer?.addEventListener('click', (e) => {
        const target = (e.target as HTMLElement).closest('button');
        if (!target) return;

        if (target.classList.contains('btn-delete-link')) {
          const colIdx = parseInt(target.dataset.colIdx || '0');
          const linkIdx = parseInt(target.dataset.linkIdx || '0');
          if (currentSettings.columns[colIdx]) {
            currentSettings.columns[colIdx].links.splice(linkIdx, 1);
            renderColumnsEditor();
            renderLivePreview();
          }
        } else if (target.classList.contains('btn-add-link')) {
          const colIdx = parseInt(target.dataset.colIdx || '0');
          if (currentSettings.columns[colIdx]) {
            currentSettings.columns[colIdx].links.push({
              id: 'link-' + Date.now(),
              label: 'New Link',
              url: '/deals',
            });
            renderColumnsEditor();
            renderLivePreview();
          }
        }
      });

      // Delegated events for legal links editor
      legalLinksContainer?.addEventListener('input', (e) => {
        const target = e.target as HTMLElement;
        if (target.classList.contains('legal-label-input')) {
          const linkIdx = parseInt(target.dataset.linkIdx || '0');
          if (currentSettings.bottomBar.legalLinks[linkIdx]) {
            currentSettings.bottomBar.legalLinks[linkIdx].label = (target as HTMLInputElement).value;
            renderLivePreview();
          }
        } else if (target.classList.contains('legal-url-input')) {
          const linkIdx = parseInt(target.dataset.linkIdx || '0');
          if (currentSettings.bottomBar.legalLinks[linkIdx]) {
            currentSettings.bottomBar.legalLinks[linkIdx].url = (target as HTMLInputElement).value;
            renderLivePreview();
          }
        }
      });

      legalLinksContainer?.addEventListener('click', (e) => {
        const target = (e.target as HTMLElement).closest('button');
        if (!target) return;

        if (target.classList.contains('btn-delete-legal-link')) {
          const linkIdx = parseInt(target.dataset.linkIdx || '0');
          currentSettings.bottomBar.legalLinks.splice(linkIdx, 1);
          renderLegalLinksEditor();
          renderLivePreview();
        } else if (target.id === 'btn-add-legal-link') {
          currentSettings.bottomBar.legalLinks.push({
            id: 'leg-' + Date.now(),
            label: 'New Legal Policy',
            url: '/privacy-policy',
          });
          renderLegalLinksEditor();
          renderLivePreview();
        }
      });

      // Accordion toggle handlers
      const accordionPanels = pageEl.querySelectorAll<HTMLElement>('.fb-accordion-panel');
      accordionPanels.forEach((p) => {
        const head = p.querySelector<HTMLElement>('.panel-head');
        head?.addEventListener('click', (e) => {
          if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'BUTTON') return;
          p.classList.toggle('is-collapsed');
          const targetId = p.id;
          const tabBtn = pageEl.querySelector<HTMLElement>(`.fb-tab-pill[data-target="${targetId}"]`);
          if (tabBtn && !p.classList.contains('is-collapsed')) {
            pageEl.querySelectorAll('.fb-tab-pill').forEach((b) =>b.classList.remove('active'));
            tabBtn.classList.add('active');
          }
        });
      });

      // Quick tab pills
      const quickTabs = pageEl.querySelectorAll<HTMLButtonElement>('.fb-tab-pill');
      quickTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          quickTabs.forEach((t) =>t.classList.remove('active'));
          tab.classList.add('active');
          const targetId = tab.dataset.target;
          if (!targetId) return;
          const targetPanel = pageEl.querySelector<HTMLElement>('#' + targetId);
          if (targetPanel) {
            targetPanel.classList.remove('is-collapsed');
            targetPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      });

      // Expand All / Collapse All buttons
      const btnExpandAll = pageEl.querySelector<HTMLButtonElement>('#fb-btn-expand-all');
      const btnCollapseAll = pageEl.querySelector<HTMLButtonElement>('#fb-btn-collapse-all');

      btnExpandAll?.addEventListener('click', () => {
        accordionPanels.forEach((p) =>p.classList.remove('is-collapsed'));
      });

      btnCollapseAll?.addEventListener('click', () => {
        accordionPanels.forEach((p) =>p.classList.add('is-collapsed'));
      });

      // Device buttons
      deviceBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          deviceBtns.forEach((b) =>b.classList.remove('active'));
          btn.classList.add('active');
          if (!previewFrame) return;

          previewFrame.classList.remove('preview-mode-desktop', 'preview-mode-tablet', 'preview-mode-mobile');

          if (btn.id === 'fb-device-desktop') {
            previewFrame.classList.add('preview-mode-desktop');
            previewFrame.style.maxWidth = '100%';
          } else if (btn.id === 'fb-device-tablet') {
            previewFrame.classList.add('preview-mode-tablet');
            previewFrame.style.maxWidth = '768px';
          } else if (btn.id === 'fb-device-mobile') {
            previewFrame.classList.add('preview-mode-mobile');
            previewFrame.style.maxWidth = '420px';
          }
        });
      });

      // Save Button
      btnSave?.addEventListener('click', () => {
        saveStoredFooterSettings(currentSettings);
        showToast('Footer settings saved successfully & synced to live website!', 'success');
      });

      // Reset Button
      btnReset?.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset the footer to default design system settings?')) {
          currentSettings = JSON.parse(JSON.stringify(DEFAULT_FOOTER_SETTINGS));
          saveStoredFooterSettings(currentSettings);
          populateControls();
          showToast('Footer reset to default design and synced to live website!', 'info');
        }
      });
    };

    // Auto-initialize on mount if currently on footer-builder page
    
    // =========================================================
    // Phase 22: Ad Slots & Sponsor Campaign Controller
    // =========================================================
    let initAdsPage: () =>void = () => {};

    initAdsPage = () => {
      const pageEl = container.querySelector<HTMLElement>('#page-ads');
      if (!pageEl) return;

      let adSlots: AdSlot[] = getStoredAdSlots();

      // Elements
      const kpiActive = pageEl.querySelector<HTMLElement>('#ads-kpi-active');
      const kpiSponsored = pageEl.querySelector<HTMLElement>('#ads-kpi-sponsored');
      const kpiImpressions = pageEl.querySelector<HTMLElement>('#ads-kpi-impressions');
      const kpiRevenue = pageEl.querySelector<HTMLElement>('#ads-kpi-revenue');
      const slotsCountBadge = pageEl.querySelector<HTMLElement>('#ads-slots-count-badge');
      const slotsGrid = pageEl.querySelector<HTMLElement>('#ads-slots-grid');
      const tableBody = pageEl.querySelector<HTMLElement>('#ads-table-body');
      const tableInfo = pageEl.querySelector<HTMLElement>('#ads-table-info');

      // Filter elements
      const searchInput = pageEl.querySelector<HTMLInputElement>('#ads-search-input');
      const filterZone = pageEl.querySelector<HTMLSelectElement>('#ads-filter-zone');
      const filterType = pageEl.querySelector<HTMLSelectElement>('#ads-filter-type');
      const filterStatus = pageEl.querySelector<HTMLSelectElement>('#ads-filter-status');
      const filterReset = pageEl.querySelector<HTMLButtonElement>('#ads-filter-reset');

      // Modal Form elements
      const modalForm = pageEl.querySelector<HTMLElement>('#modal-ad-form') || container.querySelector<HTMLElement>('#modal-ad-form');
      const modalFormTitle = pageEl.querySelector<HTMLElement>('#modal-ad-form-title');
      const editingIdInp = pageEl.querySelector<HTMLInputElement>('#ad-form-editing-id');
      const inputName = pageEl.querySelector<HTMLInputElement>('#ad-input-name');
      const selectZone = pageEl.querySelector<HTMLSelectElement>('#ad-select-zone');
      const inputPlacement = pageEl.querySelector<HTMLInputElement>('#ad-input-placement');
      const selectDimensions = pageEl.querySelector<HTMLSelectElement>('#ad-select-dimensions');
      const selectType = pageEl.querySelector<HTMLSelectElement>('#ad-select-type');
      const inputSponsor = pageEl.querySelector<HTMLInputElement>('#ad-input-sponsor');
      const inputSponsorColor = pageEl.querySelector<HTMLInputElement>('#ad-input-sponsor-color');
      const inputCampaign = pageEl.querySelector<HTMLInputElement>('#ad-input-campaign');
      const inputTargetUrl = pageEl.querySelector<HTMLInputElement>('#ad-input-target-url');
      const radioImage = pageEl.querySelector<HTMLInputElement>('#ad-radio-image');
      const radioCode = pageEl.querySelector<HTMLInputElement>('#ad-radio-code');
      const fieldImage = pageEl.querySelector<HTMLElement>('#ad-field-image');
      const fieldCode = pageEl.querySelector<HTMLElement>('#ad-field-code');
      const inputImageUrl = pageEl.querySelector<HTMLInputElement>('#ad-input-image-url');
      const inputCode = pageEl.querySelector<HTMLTextAreaElement>('#ad-input-code');
      const selectDevice = pageEl.querySelector<HTMLSelectElement>('#ad-select-device');
      const selectStatus = pageEl.querySelector<HTMLSelectElement>('#ad-select-status');

      // Modal Preview elements
      const modalPreview = pageEl.querySelector<HTMLElement>('#modal-ad-preview') || container.querySelector<HTMLElement>('#modal-ad-preview');
      const previewTitle = pageEl.querySelector<HTMLElement>('#modal-ad-preview-title');
      const previewSub = pageEl.querySelector<HTMLElement>('#modal-ad-preview-sub');
      const previewCreative = pageEl.querySelector<HTMLElement>('#ad-preview-creative-container');
      const previewBadgeStatus = pageEl.querySelector<HTMLElement>('#ad-preview-badge-status');
      const previewBadgeType = pageEl.querySelector<HTMLElement>('#ad-preview-badge-type');
      const previewBadgeSize = pageEl.querySelector<HTMLElement>('#ad-preview-badge-size');
      const previewBadgeDevice = pageEl.querySelector<HTMLElement>('#ad-preview-badge-device');
      const previewClickTest = pageEl.querySelector<HTMLAnchorElement>('#ad-preview-click-test');

      const formatNumber = (num: number) =>num >= 1000 ? (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : num.toString();

      // 1. Update KPIs
      const updateKpis = () => {
        const activeCount = adSlots.filter((s) =>s.status === 'active').length;
        const sponsoredCount = adSlots.filter((s) =>s.type === 'sponsored').length;
        const totalImpressions = adSlots.reduce((sum, s) =>sum + (s.impressions || 0), 0);
        const totalRevenue = adSlots.reduce((sum, s) =>sum + (s.monthlyRevenue || 0), 0);

        if (kpiActive) kpiActive.textContent = activeCount.toString();
        if (kpiSponsored) kpiSponsored.textContent = sponsoredCount.toString();
        if (kpiImpressions) kpiImpressions.textContent = formatNumber(totalImpressions);
        if (kpiRevenue) kpiRevenue.innerHTML = `&#8377;${totalRevenue >= 1000 ? (totalRevenue / 1000).toFixed(1) + 'k' : totalRevenue.toLocaleString('en-IN')}`;
        if (slotsCountBadge) slotsCountBadge.textContent = `${adSlots.length} SLOTS CONFIGURED`;
      };

      // 2. Render Visual Ad Slots Shelf / Grid
      const renderAdSlotsGrid = () => {
        if (!slotsGrid) return;
        slotsGrid.innerHTML = '';

        adSlots.forEach((slot) => {
          const card = document.createElement('div');
          card.className = 'ad-card';
          card.style.cssText = `
            background: var(--n0);
            border: 1px solid var(--n200);
            border-radius: 12px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            box-shadow: var(--shadow-sm);
            transition: all 0.2s ease;
          `;

          const typeBadgeHtml = slot.type === 'sponsored'
            ? '<span class="badge"style="background:#fef3c7;color:#92400e;font-size:10px;font-weight:800;padding:2px 7px;">SPONSORED</span>'
            : slot.type === 'adsense'
            ? '<span class="badge"style="background:#e0f2fe;color:#0369a1;font-size:10px;font-weight:800;padding:2px 7px;">ADSENSE</span>'
            : slot.type === 'affiliate'
            ? '<span class="badge"style="background:#f3e8ff;color:#6b21a8;font-size:10px;font-weight:800;padding:2px 7px;">AFFILIATE</span>'
            : '<span class="badge"style="background:var(--n100);color:var(--n700);font-size:10px;font-weight:800;padding:2px 7px;">HOUSE AD</span>';

          const statusDotColor = slot.status === 'active' ? '#10b981' : slot.status === 'paused' ? '#f59e0b' : '#ef4444';
          const statusText = slot.status.charAt(0).toUpperCase() + slot.status.slice(1);

          card.innerHTML = `
            <!-- Banner Creative / Gradient Preview -->
            <div style="
              height: 110px;
              background: ${slot.imageUrl ? `url('${slot.imageUrl}') center/cover no-repeat` : slot.gradientBg};
              position: relative;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 12px;
              cursor: pointer;
            "class="btn-card-preview"data-id="${slot.id}"title="Click to open Live Preview">
              <div style="position:absolute;inset:0;background:rgba(0,0,0,0.35);backdrop-filter:blur(1px);"></div>
              <div style="position:relative;z-index:1;text-align:center;color:#fff;">
                <div style="font-size:14px;font-weight:900;text-shadow:0 1px 3px rgba(0,0,0,0.6);">${slot.name}</div>
                <div style="display:inline-flex;align-items:center;gap:6px;margin-top:4px;">
                  <span style="font-size:10px;font-weight:800;padding:2px 6px;border-radius:4px;background:rgba(0,0,0,0.5);">${slot.dimensions}</span>
                  <span style="font-size:10px;font-weight:700;opacity:0.9;">${slot.zone.toUpperCase()}</span>
                </div>
              </div>
            </div>

            <!-- Ad Card Body -->
            <div style="padding:16px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
              <div>
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
                  <div>
                    <h4 style="font-size:14px;font-weight:800;color:var(--n900);margin:0;">${slot.name}</h4>
                    <div style="font-size:11px;color:var(--n500);margin-top:2px;">${slot.placementLabel}</div>
                  </div>
                  <!-- Status Toggle Switch -->
                  <div class="toggle ${slot.status === 'active' ? 'on' : ''} btn-toggle-ad-slot"data-id="${slot.id}"title="Click to toggle Active/Paused"style="cursor:pointer;flex-shrink:0;"></div>
                </div>

                <!-- Sponsor & Campaign Row -->
                <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding:8px 10px;border-radius:8px;background:var(--n50);border:1px solid var(--n200);">
                  <div style="width:26px;height:26px;border-radius:6px;background:${slot.sponsorColor || '#FF5F2E'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;flex-shrink:0;">
                    ${slot.sponsorLogoText || slot.sponsorName.charAt(0)}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:12px;font-weight:800;color:var(--n800);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${slot.sponsorName}</div>
                    <div style="font-size:10px;color:var(--n500);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${slot.campaignName}</div>
                  </div>
                </div>

                <!-- Metrics and Status Row -->
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;">
                  <div style="display:flex;gap:6px;align-items:center;">
                    ${typeBadgeHtml}
                    <span class="status"style="font-size:11px;font-weight:700;">
                      <span class="status-dot"style="background:${statusDotColor}"></span>${statusText}
                    </span>
                  </div>
                  <div style="font-size:11px;color:var(--n600);font-weight:700;">
                    ${formatNumber(slot.impressions)} impr · <strong style="color:var(--primary);">${slot.ctr}% CTR</strong>
                  </div>
                </div>
              </div>

              <!-- Card Action Toolbar -->
              <div style="display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid var(--n100);">
                <button type="button"class="btn btn-outline btn-sm btn-preview-ad-slot"data-id="${slot.id}"style="font-size:11px;padding:4px 10px;gap:5px;">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12"cy="12"r="3"/></svg>
                  Preview
                </button>
                <div style="display:flex;gap:6px;">
                  <button type="button"class="row-action-btn edit-action-btn btn-edit-ad-slot"data-id="${slot.id}"title="Edit Ad Configuration">
                    <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </button>
                  <button type="button"class="row-action-btn delete-action-btn btn-delete-ad-slot"data-id="${slot.id}"title="Delete Ad Slot">
                    <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                  </button>
                </div>
              </div>
            </div>
          `;

          slotsGrid.appendChild(card);
        });

        // Wire grid card events
        slotsGrid.querySelectorAll<HTMLElement>('.btn-toggle-ad-slot').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot) {
              targetSlot.status = targetSlot.status === 'active' ? 'paused' : 'active';
              saveStoredAdSlots(adSlots);
              updateKpis();
              renderAdSlotsGrid();
              renderAdsTable();
              showToast(`Ad slot "${targetSlot.name}"is now ${targetSlot.status}!`, 'info');
            }
          });
        });

        slotsGrid.querySelectorAll<HTMLElement>('.btn-card-preview, .btn-preview-ad-slot').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot) openAdPreview(targetSlot);
          });
        });

        slotsGrid.querySelectorAll<HTMLElement>('.btn-edit-ad-slot').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot) openAdForm(targetSlot);
          });
        });

        slotsGrid.querySelectorAll<HTMLElement>('.btn-delete-ad-slot').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot && confirm(`Are you sure you want to delete ad slot "${targetSlot.name}"?`)) {
              adSlots = adSlots.filter((s) =>s.id !== id);
              saveStoredAdSlots(adSlots);
              updateKpis();
              renderAdSlotsGrid();
              renderAdsTable();
              showToast(`Ad slot "${targetSlot.name}"removed successfully.`, 'success');
            }
          });
        });
      };

      // 3. Render Table
      const renderAdsTable = () => {
        if (!tableBody) return;
        tableBody.innerHTML = '';

        const q = (searchInput?.value || '').toLowerCase().trim();
        const zoneVal = filterZone?.value || 'all';
        const typeVal = filterType?.value || 'all';
        const statusVal = filterStatus?.value || 'all';

        const filtered = adSlots.filter((slot) => {
          if (q) {
            const match =
              slot.name.toLowerCase().includes(q) ||
              slot.sponsorName.toLowerCase().includes(q) ||
              slot.campaignName.toLowerCase().includes(q) ||
              slot.placementLabel.toLowerCase().includes(q);
            if (!match) return false;
          }
          if (zoneVal !== 'all' && slot.zone !== zoneVal) return false;
          if (typeVal !== 'all' && slot.type !== typeVal) return false;
          if (statusVal !== 'all' && slot.status !== statusVal) return false;
          return true;
        });

        if (filtered.length === 0) {
          tableBody.innerHTML = `
            <tr>
              <td colspan="11"style="text-align:center;padding:36px;color:var(--n400);font-size:13px;">
                No matching ad slots found for current filters.
              </td>
            </tr>
          `;
          if (tableInfo) tableInfo.textContent = 'Showing 0 ad campaigns';
          return;
        }

        filtered.forEach((slot) => {
          const row = document.createElement('tr');
          const statusDotColor = slot.status === 'active' ? '#10b981' : slot.status === 'paused' ? '#f59e0b' : '#ef4444';
          const statusClass = slot.status === 'active' ? 'status-published' : slot.status === 'paused' ? 'status-draft' : 'status-expired';
          const typeBadge = slot.type === 'sponsored'
            ? '<span class="badge"style="background:#fef3c7;color:#92400e;font-size:10px;font-weight:700;">Sponsored</span>'
            : slot.type === 'adsense'
            ? '<span class="badge"style="background:#e0f2fe;color:#0369a1;font-size:10px;font-weight:700;">AdSense</span>'
            : slot.type === 'affiliate'
            ? '<span class="badge"style="background:#f3e8ff;color:#6b21a8;font-size:10px;font-weight:700;">Affiliate</span>'
            : '<span class="badge"style="background:var(--n100);color:var(--n700);font-size:10px;font-weight:700;">House</span>';

          row.innerHTML = `
            <td>
              <div class="cell-store">
                <div class="store-mini-logo"style="background:${slot.sponsorColor || '#FF5F2E'};color:#fff;font-weight:800;">
                  ${slot.sponsorLogoText || slot.sponsorName.charAt(0)}
                </div>
                <div>
                  <span style="font-weight:700;color:var(--n900);display:block;">${slot.sponsorName}</span>
                </div>
              </div>
            </td>
            <td>
              <div class="cell-title"style="font-weight:600;max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"title="${slot.campaignName}">
                ${slot.campaignName}
              </div>
            </td>
            <td>
              <div>
                <span style="font-size:12px;font-weight:700;color:var(--n800);">${slot.name}</span>
                <span style="font-size:10px;color:var(--n500);display:block;">${slot.placementLabel}</span>
              </div>
            </td>
            <td>
              <span class="badge"style="background:var(--n100);color:var(--n700);font-family:var(--font-mono);font-size:10px;font-weight:700;">${slot.dimensions}</span>
            </td>
            <td>${typeBadge}</td>
            <td><span style="font-weight:700;color:var(--n800);">${slot.impressions.toLocaleString('en-IN')}</span></td>
            <td><span style="font-weight:700;color:var(--n800);">${slot.clicks.toLocaleString('en-IN')}</span></td>
            <td><span class="cell-price"style="font-weight:800;color:var(--primary);">${slot.ctr}%</span></td>
            <td><span style="font-weight:700;color:var(--n800);">&#8377;${slot.monthlyRevenue.toLocaleString('en-IN')}</span></td>
            <td>
              <button type="button"class="btn-table-status-toggle"data-id="${slot.id}"style="background:none;border:none;cursor:pointer;padding:0;">
                <span class="status ${statusClass}"><span class="status-dot"style="background:${statusDotColor}"></span>${slot.status.charAt(0).toUpperCase() + slot.status.slice(1)}</span>
              </button>
            </td>
            <td style="text-align:right;">
              <div class="row-actions">
                <button type="button"class="row-action-btn view-action-btn btn-table-preview-ad"data-id="${slot.id}"title="Preview Ad Creative">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12"cy="12"r="3"/></svg>
                </button>
                <button type="button"class="row-action-btn edit-action-btn btn-table-edit-ad"data-id="${slot.id}"title="Edit Ad">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button type="button"class="row-action-btn delete-action-btn btn-table-delete-ad"data-id="${slot.id}"title="Delete Ad">
                  <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </td>
          `;

          tableBody.appendChild(row);
        });

        if (tableInfo) {
          tableInfo.textContent = `Showing ${filtered.length} of ${adSlots.length} ad campaigns`;
        }

        // Table action listeners
        tableBody.querySelectorAll<HTMLElement>('.btn-table-status-toggle').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot) {
              targetSlot.status = targetSlot.status === 'active' ? 'paused' : 'active';
              saveStoredAdSlots(adSlots);
              updateKpis();
              renderAdSlotsGrid();
              renderAdsTable();
              showToast(`Ad slot "${targetSlot.name}"status updated to ${targetSlot.status}!`, 'info');
            }
          });
        });

        tableBody.querySelectorAll<HTMLElement>('.btn-table-preview-ad').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot) openAdPreview(targetSlot);
          });
        });

        tableBody.querySelectorAll<HTMLElement>('.btn-table-edit-ad').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot) openAdForm(targetSlot);
          });
        });

        tableBody.querySelectorAll<HTMLElement>('.btn-table-delete-ad').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const targetSlot = adSlots.find((s) =>s.id === id);
            if (targetSlot && confirm(`Are you sure you want to delete ad campaign for "${targetSlot.sponsorName}"?`)) {
              adSlots = adSlots.filter((s) =>s.id !== id);
              saveStoredAdSlots(adSlots);
              updateKpis();
              renderAdSlotsGrid();
              renderAdsTable();
              showToast(`Ad campaign removed successfully.`, 'success');
            }
          });
        });
      };

      // 4. Modal Open / Close Logic
      const openAdForm = (slotToEdit?: AdSlot) => {
        if (!modalForm) return;

        if (slotToEdit) {
          if (modalFormTitle) modalFormTitle.textContent = 'Edit Ad Slot';
          if (editingIdInp) editingIdInp.value = slotToEdit.id;
          if (inputName) inputName.value = slotToEdit.name;
          if (selectZone) selectZone.value = slotToEdit.zone;
          if (inputPlacement) inputPlacement.value = slotToEdit.placementLabel;
          if (selectDimensions) selectDimensions.value = slotToEdit.dimensions;
          if (selectType) selectType.value = slotToEdit.type;
          if (inputSponsor) inputSponsor.value = slotToEdit.sponsorName;
          if (inputSponsorColor) inputSponsorColor.value = slotToEdit.sponsorColor || '#FF5F2E';
          if (inputCampaign) inputCampaign.value = slotToEdit.campaignName;
          if (inputTargetUrl) inputTargetUrl.value = slotToEdit.targetUrl;
          if (slotToEdit.creativeType === 'code' && slotToEdit.adCode && !slotToEdit.adCode.includes('Supercharge your team')) {
            if (radioCode) radioCode.checked = true;
            if (radioImage) radioImage.checked = false;
            if (fieldImage) fieldImage.style.display = 'none';
            if (fieldCode) fieldCode.style.display = 'block';
            if (inputCode) inputCode.value = slotToEdit.adCode || '';
          } else {
            if (radioImage) radioImage.checked = true;
            if (radioCode) radioCode.checked = false;
            if (fieldImage) fieldImage.style.display = 'block';
            if (fieldCode) fieldCode.style.display = 'none';
            if (inputImageUrl) inputImageUrl.value = slotToEdit.imageUrl || 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&auto=format&fit=crop&q=80';
          }
          if (selectDevice) selectDevice.value = slotToEdit.deviceTargeting;
          if (selectStatus) selectStatus.value = slotToEdit.status;
        } else {
          if (modalFormTitle) modalFormTitle.textContent = 'Create New Ad Slot';
          if (editingIdInp) editingIdInp.value = '';
          if (inputName) inputName.value = '';
          if (selectZone) selectZone.value = 'homepage';
          if (inputPlacement) inputPlacement.value = '';
          if (selectDimensions) selectDimensions.value = '728x90';
          if (selectType) selectType.value = 'sponsored';
          if (inputSponsor) inputSponsor.value = '';
          if (inputSponsorColor) inputSponsorColor.value = '#FF5F2E';
          if (inputCampaign) inputCampaign.value = '';
          if (inputTargetUrl) inputTargetUrl.value = '';
          if (radioImage) radioImage.checked = true;
          if (radioCode) radioCode.checked = false;
          if (fieldImage) fieldImage.style.display = 'block';
          if (fieldCode) fieldCode.style.display = 'none';
          if (inputImageUrl) inputImageUrl.value = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&auto=format&fit=crop&q=80';
          if (inputCode) inputCode.value = '';
          if (selectDevice) selectDevice.value = 'all';
          if (selectStatus) selectStatus.value = 'active';
        }

        modalForm.style.display = 'flex';
      };

      const closeAdForm = () => {
        if (modalForm) modalForm.style.display = 'none';
      };

      // Creative type radio toggle
      radioImage?.addEventListener('change', () => {
        if (fieldImage) fieldImage.style.display = 'block';
        if (fieldCode) fieldCode.style.display = 'none';
      });
      radioCode?.addEventListener('change', () => {
        if (fieldImage) fieldImage.style.display = 'none';
        if (fieldCode) fieldCode.style.display = 'block';
      });

      // Submit Form (Idempotent single handler)
      const btnAdFormSubmit = pageEl.querySelector<HTMLButtonElement>('#btn-ad-form-submit');
      if (btnAdFormSubmit) {
        btnAdFormSubmit.onclick = () => {
          const name = inputName?.value.trim();
          const sponsor = inputSponsor?.value.trim();
          const campaign = inputCampaign?.value.trim();
          const targetUrl = inputTargetUrl?.value.trim() || 'https://dealstry.com';

          if (!name || !sponsor) {
            alert('Please enter Slot Name and Sponsor Name.');
            return;
          }

          const currentSlots = getStoredAdSlots();
          const editingId = editingIdInp?.value;
          const creativeType = radioCode?.checked ? 'code' : 'image';
          const zone = (selectZone?.value as any) || 'homepage';
          const dimensions = selectDimensions?.value || '728x90';
          const type = (selectType?.value as any) || 'sponsored';
          const sponsorColor = inputSponsorColor?.value || '#FF5F2E';
          const defaultPlacement = zone + '-' + dimensions.toLowerCase();
          const placementLabel = inputPlacement?.value.trim() || `${zone.toUpperCase()} · ${dimensions}`;
          const deviceTargeting = (selectDevice?.value as any) || 'all';
          const status = (selectStatus?.value as any) || 'active';
          const imageUrl = inputImageUrl?.value.trim() || 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&auto=format&fit=crop&q=80';
          const adCode = inputCode?.value.trim() || '';

          if (editingId) {
            // Update existing slot in storage list
            const targetSlot = currentSlots.find((s) =>s.id === editingId);
            if (targetSlot) {
              targetSlot.name = name;
              targetSlot.zone = zone;
              // Crucial: preserve existing placement identifier (e.g. 'homepage-hero', 'deals-feed', 'sitewide-footer')
              targetSlot.placement = targetSlot.placement || defaultPlacement;
              targetSlot.placementLabel = placementLabel;
              targetSlot.dimensions = dimensions;
              targetSlot.type = type;
              targetSlot.sponsorName = sponsor;
              targetSlot.sponsorColor = sponsorColor;
              targetSlot.sponsorLogoText = sponsor.charAt(0).toUpperCase();
              targetSlot.campaignName = campaign || 'Special Promotional Offer';
              targetSlot.targetUrl = targetUrl;
              targetSlot.creativeType = creativeType;
              targetSlot.imageUrl = imageUrl;
              targetSlot.adCode = adCode;
              targetSlot.deviceTargeting = deviceTargeting;
              targetSlot.status = status;
            }
            showToast(`Ad slot "${name}"updated successfully!`, 'success');
          } else {
            // Create new
            const newSlot: AdSlot = {
              id: `ad-slot-${Date.now()}`,
              name,
              placement: defaultPlacement,
              placementLabel,
              zone,
              dimensions,
              type,
              sponsorName: sponsor,
              sponsorLogoText: sponsor.charAt(0).toUpperCase(),
              sponsorColor,
              campaignName: campaign || 'New Partner Campaign',
              targetUrl,
              creativeType,
              imageUrl,
              adCode,
              gradientBg: 'linear-gradient(135deg, #FF5F2E, #e64a19)',
              impressions: 1200,
              clicks: 48,
              ctr: 4.0,
              monthlyRevenue: type === 'sponsored' ? 7500 : 0,
              deviceTargeting,
              status,
              createdAt: new Date().toISOString().slice(0, 10)
            };
            currentSlots.unshift(newSlot);
            showToast(`New ad slot "${name}"created successfully!`, 'success');
          }

          adSlots = currentSlots;
          saveStoredAdSlots(currentSlots);
          updateKpis();
          renderAdSlotsGrid();
          renderAdsTable();
          closeAdForm();
        };
      }

      // Close modal buttons and backdrop clicks
      const btnCancel = pageEl.querySelector<HTMLButtonElement>('#btn-ad-form-cancel');
      if (btnCancel) btnCancel.onclick = closeAdForm;
      const btnClose = pageEl.querySelector<HTMLButtonElement>('#btn-ad-form-close');
      if (btnClose) btnClose.onclick = closeAdForm;

      modalForm?.addEventListener('click', (e) => {
        if (e.target === modalForm) closeAdForm();
      });
      modalPreview?.addEventListener('click', (e) => {
        if (e.target === modalPreview) closeAdPreview();
      });

      // Open new ad slot button
      const btnNewAdSlot = pageEl.querySelector<HTMLButtonElement>('#btn-new-ad-slot');
      if (btnNewAdSlot) btnNewAdSlot.onclick = () =>openAdForm();

      // 5. Open / Close Live Preview Modal
      const openAdPreview = (slot: AdSlot) => {
        if (!modalPreview) return;

        if (previewTitle) previewTitle.textContent = slot.name;
        if (previewSub) previewSub.textContent = `${slot.sponsorName} · ${slot.campaignName}`;
        if (previewBadgeStatus) {
          previewBadgeStatus.textContent = slot.status.toUpperCase();
          previewBadgeStatus.className = slot.status === 'active' ? 'badge badge-green' : slot.status === 'paused' ? 'badge' : 'badge';
          if (slot.status === 'paused') {
            previewBadgeStatus.style.background = '#fef3c7';
            previewBadgeStatus.style.color = '#92400e';
          }
        }
        if (previewBadgeType) previewBadgeType.textContent = slot.type.toUpperCase();
        if (previewBadgeSize) previewBadgeSize.textContent = slot.dimensions;
        if (previewBadgeDevice) previewBadgeDevice.textContent = slot.deviceTargeting.toUpperCase();
        if (previewClickTest) {
          previewClickTest.href = slot.targetUrl;
          previewClickTest.title = `Opens: ${slot.targetUrl}`;
        }

        if (previewCreative) {
          const [wStr, hStr] = slot.dimensions.split('x');
          const w = parseInt(wStr) || 728;
          const h = parseInt(hStr) || 90;
          const aspectRatio = `${w} / ${h}`;

          if (slot.creativeType === 'code' && slot.adCode) {
            previewCreative.innerHTML = `
              <div style="width:100%;max-width:${w}px;background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.15);">
                ${slot.adCode}
              </div>
            `;
          } else {
            previewCreative.innerHTML = `
              <div style="
                width: 100%;
                max-width: ${w}px;
                aspect-ratio: ${aspectRatio};
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 8px 24px rgba(0,0,0,0.3);
                background: ${slot.imageUrl ? `url('${slot.imageUrl}') center/cover no-repeat` : slot.gradientBg};
                position: relative;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 16px 24px;
                color: #fff;
              ">
                <div style="position:absolute;inset:0;background:rgba(0,0,0,0.25);"></div>
                <div style="position:relative;z-index:1;">
                  <div style="font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:var(--cta);">${slot.sponsorName} SPONSORED</div>
                  <div style="font-size:18px;font-weight:900;text-shadow:0 1px 3px rgba(0,0,0,0.7);margin-top:2px;">${slot.campaignName}</div>
                </div>
                <a href="${slot.targetUrl}"target="_blank"style="
                  position:relative;
                  z-index:1;
                  display:inline-flex;
                  align-items:center;
                  gap:6px;
                  background:#ffffff;
                  color:#0f172a;
                  font-size:12px;
                  font-weight:800;
                  padding:8px 16px;
                  border-radius:6px;
                  text-decoration:none;
                  box-shadow:0 2px 8px rgba(0,0,0,0.2);
                  white-space:nowrap;
                ">
                  Claim Deal &rarr;
                </a>
              </div>
            `;
          }
        }

        modalPreview.style.display = 'flex';
      };

      const closeAdPreview = () => {
        if (modalPreview) modalPreview.style.display = 'none';
      };

      pageEl.querySelector<HTMLButtonElement>('#btn-ad-preview-close')?.addEventListener('click', closeAdPreview);
      pageEl.querySelector<HTMLButtonElement>('#btn-ad-preview-done')?.addEventListener('click', closeAdPreview);

      // Filters
      searchInput?.addEventListener('input', () =>renderAdsTable());
      filterZone?.addEventListener('change', () =>renderAdsTable());
      filterType?.addEventListener('change', () =>renderAdsTable());
      filterStatus?.addEventListener('change', () =>renderAdsTable());
      filterReset?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (filterZone) filterZone.value = 'all';
        if (filterType) filterType.value = 'all';
        if (filterStatus) filterStatus.value = 'all';
        renderAdsTable();
      });

      // Reset Defaults
      pageEl.querySelector<HTMLButtonElement>('#btn-ads-reset')?.addEventListener('click', () => {
        if (confirm('Reset all ad slots and sponsor campaigns to default values?')) {
          adSlots = resetStoredAdSlots();
          updateKpis();
          renderAdSlotsGrid();
          renderAdsTable();
          showToast('Ad slots reset to defaults!', 'info');
        }
      });

      // Initial execution
      updateKpis();
      renderAdSlotsGrid();
      renderAdsTable();
    };

    // =========================================================
    // Phase 23: Navigation Menu Builder Controller
    // =========================================================
    initNavigationPage = () => {
      const pageEl = container.querySelector<HTMLElement>('#page-navigation');
      if (!pageEl) return;

      // Load current header & footer configurations
      let headerSettings: HeaderSettings = getStoredHeaderSettings();
      let footerSettings: FooterSettings = getStoredFooterSettings();

      let headerItems: HeaderNavItem[] = [...(headerSettings.navigation?.items || DEFAULT_HEADER_SETTINGS.navigation.items)];
      let footerCols: FooterColumnConfig[] = JSON.parse(JSON.stringify(footerSettings.columns || DEFAULT_FOOTER_SETTINGS.columns));

      // DOM Elements
      const kpiHeaderCount = pageEl.querySelector<HTMLElement>('#nav-kpi-header-count');
      const kpiFooterCount = pageEl.querySelector<HTMLElement>('#nav-kpi-footer-count');
      const headerPreview = pageEl.querySelector<HTMLElement>('#nav-header-live-preview');
      const headerList = pageEl.querySelector<HTMLElement>('#nav-header-items-list');
      const footerContainer = pageEl.querySelector<HTMLElement>('#nav-footer-columns-container');

      // Header Item Modal Elements
      const modalHeaderItem = pageEl.querySelector<HTMLElement>('#modal-nav-header-item') || container.querySelector<HTMLElement>('#modal-nav-header-item');
      const modalHeaderTitle = pageEl.querySelector<HTMLElement>('#modal-nav-header-title');
      const inputHeaderId = pageEl.querySelector<HTMLInputElement>('#nav-header-input-id');
      const inputHeaderLabel = pageEl.querySelector<HTMLInputElement>('#nav-header-input-label');
      const inputHeaderHref = pageEl.querySelector<HTMLInputElement>('#nav-header-input-href');
      const selectHeaderIcon = pageEl.querySelector<HTMLSelectElement>('#nav-header-input-icon');
      const inputHeaderBadge = pageEl.querySelector<HTMLInputElement>('#nav-header-input-badge');
      const selectHeaderVisible = pageEl.querySelector<HTMLSelectElement>('#nav-header-input-visible');

      // Footer Item Modal Elements
      const modalFooterItem = pageEl.querySelector<HTMLElement>('#modal-nav-footer-item') || container.querySelector<HTMLElement>('#modal-nav-footer-item');
      const selectFooterCol = pageEl.querySelector<HTMLSelectElement>('#nav-footer-select-col');
      const inputFooterLabel = pageEl.querySelector<HTMLInputElement>('#nav-footer-input-label');
      const inputFooterUrl = pageEl.querySelector<HTMLInputElement>('#nav-footer-input-url');

      // Helper: icon SVGs for header items
      const getIconSvg = (icon: string) => {
        switch(icon) {
          case 'Home': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>';
          case 'Flame': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></svg>';
          case 'Tag': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7"y1="7"x2="7.01"y2="7"/></svg>';
          case 'Store': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
          case 'BadgeCheck': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
          case 'Layers': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>';
          case 'Sparkles': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.17-6.83l-2.83 2.83m-8 8l-2.83 2.83m0-13.66l2.83 2.83m8 8l2.83 2.83"/></svg>';
          case 'Gift': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2"y="7"width="20"height="5"/><line x1="12"y1="22"x2="12"y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>';
          case 'Zap': return '<svg class="icon icon-sm"viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
          default: return '<svg class="icon icon-sm"viewBox="0 0 24 24"><circle cx="12"cy="12"r="10"/></svg>';
        }
      };

      // Update KPIs
      const updateKpis = () => {
        const activeHeaderCount = headerItems.filter((i) =>i.visible !== false).length;
        if (kpiHeaderCount) kpiHeaderCount.textContent = `${activeHeaderCount} Active (${headerItems.length} Total)`;

        const totalFooterLinks = footerCols.reduce((acc, c) =>acc + (c.links?.length || 0), 0);
        if (kpiFooterCount) kpiFooterCount.textContent = `${totalFooterLinks} Links (${footerCols.length} Groups)`;
      };

      // Render Live Header Preview
      const renderHeaderPreview = () => {
        if (!headerPreview) return;
        headerPreview.innerHTML = `
          <div style="font-size:13px;font-weight:900;color:#fff;letter-spacing:-0.02em;display:flex;align-items:center;gap:6px;padding-right:8px;border-right:1px solid rgba(255,255,255,0.15);">
            <span style="width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#FF5F2E,#FF9900);display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px;font-weight:900;">D</span>
            Dealstry
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:nowrap;overflow-x:auto;">
            ${headerItems.filter((i) =>i.visible !== false).map((item, idx) => `
              <div style="display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap;background:${idx === 0 ? '#FF5F2E' : 'rgba(255,255,255,0.08)'};color:#fff;border:1px solid ${idx === 0 ? '#FF5F2E' : 'rgba(255,255,255,0.1)'};">
                ${getIconSvg(item.icon)}
                <span>${item.label}</span>
                ${item.badge ? `<span style="padding:1px 5px;border-radius:999px;font-size:9px;font-weight:900;background:#ef4444;color:#fff;">${item.badge}</span>` : ''}
              </div>
            `).join('')}
          </div>
        `;
      };

      // Render Header Items List
      const renderHeaderItems = () => {
        if (!headerList) return;
        headerList.innerHTML = '';

        headerItems.forEach((item, index) => {
          const isFirst = index === 0;
          const isLast = index === headerItems.length - 1;
          const isVisible = item.visible !== false;

          const row = document.createElement('div');
          row.className = 'drag-item';
          row.style.display = 'flex';
          row.style.alignItems = 'center';
          row.style.justifyContent = 'space-between';
          row.style.gap = '12px';
          row.style.padding = '10px 14px';
          row.style.background = isVisible ? 'var(--n0)' : 'var(--n50)';
          row.style.border = '1px solid var(--n200)';
          row.style.borderRadius = 'var(--r-sm)';
          row.style.opacity = isVisible ? '1' : '0.65';
          row.style.transition = 'all 0.2s';

          row.innerHTML = `
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <!-- Order Buttons -->
              <div style="display:flex;flex-direction:column;gap:2px;">
                <button type="button"class="btn-nav-move-up"data-idx="${index}" ${isFirst ? 'disabled style="opacity:0.25;cursor:not-allowed;"' : 'style="cursor:pointer;"'} title="Move Up"style="padding:1px 4px;font-size:10px;line-height:1;border:none;background:var(--n100);border-radius:3px;">▲</button>
                <button type="button"class="btn-nav-move-down"data-idx="${index}" ${isLast ? 'disabled style="opacity:0.25;cursor:not-allowed;"' : 'style="cursor:pointer;"'} title="Move Down"style="padding:1px 4px;font-size:10px;line-height:1;border:none;background:var(--n100);border-radius:3px;">▼</button>
              </div>

              <!-- Icon -->
              <div style="width:32px;height:32px;border-radius:6px;background:var(--n100);display:flex;align-items:center;justify-content:center;color:var(--primary);flex-shrink:0;">
                ${getIconSvg(item.icon)}
              </div>

              <!-- Label & Path -->
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:6px;">
                  <strong style="font-size:13px;color:var(--n900);">${item.label}</strong>
                  ${item.badge ? `<span class="badge badge-orange"style="font-size:10px;font-weight:800;padding:1px 6px;">${item.badge}</span>` : ''}
                </div>
                <div style="font-size:11px;color:var(--n500);font-family:var(--font-mono);">${item.href}</div>
              </div>
            </div>

            <!-- Actions -->
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
              <div class="toggle ${isVisible ? 'on' : ''} btn-toggle-nav-item"data-idx="${index}"title="${isVisible ? 'Hide from navbar' : 'Show in navbar'}"style="cursor:pointer;">
                <div class="toggle-thumb"></div>
              </div>
              <button type="button"class="row-action-btn edit-action-btn btn-edit-nav-item"data-idx="${index}"title="Edit Link">
                <svg class="icon icon-sm"viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button type="button"class="row-action-btn delete-action-btn btn-delete-nav-item"data-idx="${index}"title="Delete Link">
                <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
          `;

          headerList.appendChild(row);
        });

        // Wire Header List Item Actions
        headerList.querySelectorAll<HTMLElement>('.btn-nav-move-up').forEach((btn) => {
          btn.onclick = () => {
            const idx = parseInt(btn.dataset.idx || '-1');
            if (idx >0) {
              const temp = headerItems[idx];
              headerItems[idx] = headerItems[idx - 1];
              headerItems[idx - 1] = temp;
              renderHeaderItems();
              renderHeaderPreview();
              updateKpis();
            }
          };
        });

        headerList.querySelectorAll<HTMLElement>('.btn-nav-move-down').forEach((btn) => {
          btn.onclick = () => {
            const idx = parseInt(btn.dataset.idx || '-1');
            if (idx >= 0 && idx < headerItems.length - 1) {
              const temp = headerItems[idx];
              headerItems[idx] = headerItems[idx + 1];
              headerItems[idx + 1] = temp;
              renderHeaderItems();
              renderHeaderPreview();
              updateKpis();
            }
          };
        });

        headerList.querySelectorAll<HTMLElement>('.btn-toggle-nav-item').forEach((btn) => {
          btn.onclick = () => {
            const idx = parseInt(btn.dataset.idx || '-1');
            if (idx >= 0 && idx < headerItems.length) {
              headerItems[idx].visible = headerItems[idx].visible === false ? true : false;
              renderHeaderItems();
              renderHeaderPreview();
              updateKpis();
            }
          };
        });

        headerList.querySelectorAll<HTMLElement>('.btn-edit-nav-item').forEach((btn) => {
          btn.onclick = () => {
            const idx = parseInt(btn.dataset.idx || '-1');
            if (idx >= 0 && idx < headerItems.length) {
              openHeaderModal(headerItems[idx]);
            }
          };
        });

        headerList.querySelectorAll<HTMLElement>('.btn-delete-nav-item').forEach((btn) => {
          btn.onclick = () => {
            const idx = parseInt(btn.dataset.idx || '-1');
            if (idx >= 0 && idx < headerItems.length) {
              if (confirm(`Remove "${headerItems[idx].label}"from header navigation?`)) {
                headerItems.splice(idx, 1);
                renderHeaderItems();
                renderHeaderPreview();
                updateKpis();
              }
            }
          };
        });
      };

      // Render Footer Columns
      const renderFooterColumns = () => {
        if (!footerContainer) return;
        footerContainer.innerHTML = '';

        footerCols.forEach((col, colIdx) => {
          const colBox = document.createElement('div');
          colBox.style.background = 'var(--n0)';
          colBox.style.border = '1px solid var(--n200)';
          colBox.style.borderRadius = 'var(--r-sm)';
          colBox.style.padding = '14px';

          colBox.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid var(--n100);">
              <div style="display:flex;align-items:center;gap:8px;">
                <strong style="font-size:14px;color:var(--n900);">${col.title}</strong>
                <span class="badge"style="font-size:10px;font-weight:700;">${col.links?.length || 0} links</span>
              </div>
              <button type="button"class="btn btn-ghost btn-sm btn-add-col-link"data-col-id="${col.id}"style="font-size:11px;padding:3px 8px;gap:4px;">
                <svg class="icon icon-sm"viewBox="0 0 24 24"><line x1="12"y1="5"x2="12"y2="19"/><line x1="5"y1="12"x2="19"y2="12"/></svg>
                Add Link
              </button>
            </div>
            <div class="col-links-list"style="display:flex;flex-direction:column;gap:8px;">
              ${(col.links || []).map((link: FooterLinkItem, linkIdx: number) => `
                <div class="link-row"style="display:flex;align-items:center;gap:8px;">
                  <svg class="icon icon-sm link-row-icon"viewBox="0 0 24 24"style="color:var(--n400);flex-shrink:0;"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                  <input type="text"class="form-input inp-footer-label"data-col-idx="${colIdx}"data-link-idx="${linkIdx}"value="${link.label}"placeholder="Label"style="flex:2;font-size:12px;padding:6px 10px;" />
                  <input type="text"class="form-input inp-footer-url"data-col-idx="${colIdx}"data-link-idx="${linkIdx}"value="${link.url}"placeholder="URL Path"style="flex:1.5;font-size:12px;padding:6px 10px;font-family:var(--font-mono);" />
                  <button type="button"class="row-action-btn delete-action-btn btn-delete-footer-link"data-col-idx="${colIdx}"data-link-idx="${linkIdx}"title="Delete link"style="flex-shrink:0;">
                    <svg class="icon icon-sm"viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>
                  </button>
                </div>
              `).join('')}
            </div>
          `;

          footerContainer.appendChild(colBox);
        });

        // Wire input listeners for live sync of footer inputs
        footerContainer.querySelectorAll<HTMLInputElement>('.inp-footer-label').forEach((inp) => {
          inp.oninput = () => {
            const colIdx = parseInt(inp.dataset.colIdx || '-1');
            const linkIdx = parseInt(inp.dataset.linkIdx || '-1');
            if (colIdx >= 0 && linkIdx >= 0 && footerCols[colIdx]?.links[linkIdx]) {
              footerCols[colIdx].links[linkIdx].label = inp.value;
            }
          };
        });

        footerContainer.querySelectorAll<HTMLInputElement>('.inp-footer-url').forEach((inp) => {
          inp.oninput = () => {
            const colIdx = parseInt(inp.dataset.colIdx || '-1');
            const linkIdx = parseInt(inp.dataset.linkIdx || '-1');
            if (colIdx >= 0 && linkIdx >= 0 && footerCols[colIdx]?.links[linkIdx]) {
              footerCols[colIdx].links[linkIdx].url = inp.value;
            }
          };
        });

        footerContainer.querySelectorAll<HTMLElement>('.btn-delete-footer-link').forEach((btn) => {
          btn.onclick = () => {
            const colIdx = parseInt(btn.dataset.colIdx || '-1');
            const linkIdx = parseInt(btn.dataset.linkIdx || '-1');
            if (colIdx >= 0 && linkIdx >= 0 && footerCols[colIdx]?.links) {
              footerCols[colIdx].links.splice(linkIdx, 1);
              renderFooterColumns();
              updateKpis();
            }
          };
        });

        footerContainer.querySelectorAll<HTMLElement>('.btn-add-col-link').forEach((btn) => {
          btn.onclick = () => {
            const colId = btn.dataset.colId;
            openFooterModal(colId);
          };
        });
      };

      // Modal: Header Item
      const openHeaderModal = (itemToEdit?: HeaderNavItem) => {
        if (!modalHeaderItem) return;
        if (itemToEdit) {
          if (modalHeaderTitle) modalHeaderTitle.textContent = 'Edit Header Navigation Link';
          if (inputHeaderId) inputHeaderId.value = itemToEdit.id;
          if (inputHeaderLabel) inputHeaderLabel.value = itemToEdit.label;
          if (inputHeaderHref) inputHeaderHref.value = itemToEdit.href;
          if (selectHeaderIcon) selectHeaderIcon.value = itemToEdit.icon || 'Flame';
          if (inputHeaderBadge) inputHeaderBadge.value = itemToEdit.badge || '';
          if (selectHeaderVisible) selectHeaderVisible.value = itemToEdit.visible !== false ? 'true' : 'false';
        } else {
          if (modalHeaderTitle) modalHeaderTitle.textContent = 'Add Header Navigation Link';
          if (inputHeaderId) inputHeaderId.value = '';
          if (inputHeaderLabel) inputHeaderLabel.value = '';
          if (inputHeaderHref) inputHeaderHref.value = '/deals';
          if (selectHeaderIcon) selectHeaderIcon.value = 'Flame';
          if (inputHeaderBadge) inputHeaderBadge.value = '';
          if (selectHeaderVisible) selectHeaderVisible.value = 'true';
        }
        modalHeaderItem.style.display = 'flex';
      };

      const closeHeaderModal = () => {
        if (modalHeaderItem) modalHeaderItem.style.display = 'none';
      };

      const btnAddHeaderLink = pageEl.querySelector<HTMLButtonElement>('#btn-add-header-link');
      if (btnAddHeaderLink) btnAddHeaderLink.onclick = () =>openHeaderModal();
      const btnNavHeaderClose = pageEl.querySelector<HTMLButtonElement>('#btn-nav-header-close');
      if (btnNavHeaderClose) btnNavHeaderClose.onclick = closeHeaderModal;
      const btnNavHeaderCancel = pageEl.querySelector<HTMLButtonElement>('#btn-nav-header-cancel');
      if (btnNavHeaderCancel) btnNavHeaderCancel.onclick = closeHeaderModal;

      const btnNavHeaderSave = pageEl.querySelector<HTMLButtonElement>('#btn-nav-header-save');
      if (btnNavHeaderSave) {
        btnNavHeaderSave.onclick = () => {
          const label = inputHeaderLabel?.value.trim();
          const href = inputHeaderHref?.value.trim();
          if (!label || !href) {
            alert('Please enter Link Label and Destination URL.');
            return;
          }

          const id = inputHeaderId?.value;
          const icon = (selectHeaderIcon?.value as any) || 'Flame';
          const badge = inputHeaderBadge?.value.trim() || undefined;
          const visible = selectHeaderVisible?.value !== 'false';

          if (id) {
            const existing = headerItems.find((i) =>i.id === id);
            if (existing) {
              existing.label = label;
              existing.href = href;
              existing.icon = icon;
              existing.badge = badge;
              existing.visible = visible;
            }
          } else {
            const newItem: HeaderNavItem = {
              id: `nav-${Date.now()}`,
              label,
              href,
              icon,
              badge,
              visible
            };
            headerItems.push(newItem);
          }

          renderHeaderItems();
          renderHeaderPreview();
          updateKpis();
          closeHeaderModal();
        };
      }

      // Modal: Footer Item
      const openFooterModal = (targetColId?: string) => {
        if (!modalFooterItem) return;
        if (selectFooterCol) {
          selectFooterCol.innerHTML = footerCols.map((c) => `
            <option value="${c.id}" ${c.id === targetColId ? 'selected' : ''}>${c.title}</option>
          `).join('');
        }
        if (inputFooterLabel) inputFooterLabel.value = '';
        if (inputFooterUrl) inputFooterUrl.value = '/';
        modalFooterItem.style.display = 'flex';
      };

      const closeFooterModal = () => {
        if (modalFooterItem) modalFooterItem.style.display = 'none';
      };

      const btnAddFooterColumn = pageEl.querySelector<HTMLButtonElement>('#btn-add-footer-column');
      if (btnAddFooterColumn) {
        btnAddFooterColumn.onclick = () => {
          const colTitle = prompt('Enter New Footer Group Name (e.g. Resources, Merchant Network):');
          if (colTitle && colTitle.trim()) {
            const newCol: FooterColumnConfig = {
              id: `col-${Date.now()}`,
              title: colTitle.trim(),
              links: []
            };
            footerCols.push(newCol);
            renderFooterColumns();
            updateKpis();
          }
        };
      }

      const btnNavFooterClose = pageEl.querySelector<HTMLButtonElement>('#btn-nav-footer-close');
      if (btnNavFooterClose) btnNavFooterClose.onclick = closeFooterModal;
      const btnNavFooterCancel = pageEl.querySelector<HTMLButtonElement>('#btn-nav-footer-cancel');
      if (btnNavFooterCancel) btnNavFooterCancel.onclick = closeFooterModal;

      const btnNavFooterSave = pageEl.querySelector<HTMLButtonElement>('#btn-nav-footer-save');
      if (btnNavFooterSave) {
        btnNavFooterSave.onclick = () => {
          const colId = selectFooterCol?.value;
          const label = inputFooterLabel?.value.trim();
          const url = inputFooterUrl?.value.trim();
          if (!label || !url) {
            alert('Please enter Link Label and Target URL.');
            return;
          }

          const targetCol = footerCols.find((c) =>c.id === colId);
          if (targetCol) {
            targetCol.links = targetCol.links || [];
            targetCol.links.push({
              id: `link-${Date.now()}`,
              label,
              url
            });
            renderFooterColumns();
            updateKpis();
            closeFooterModal();
          }
        };
      }

      // Save All Navigation
      const btnSaveAll = pageEl.querySelector<HTMLButtonElement>('#btn-save-navigation');
      if (btnSaveAll) {
        btnSaveAll.onclick = () => {
          // Commit Header Settings
          headerSettings.navigation = headerSettings.navigation || { enabled: true, items: [] };
          headerSettings.navigation.items = headerItems;
          saveStoredHeaderSettings(headerSettings);

          // Commit Footer Settings
          footerSettings.columns = footerCols;
          saveStoredFooterSettings(footerSettings);

          showToast('Navigation menus saved successfully and synced live to frontend!', 'success');
        };
      }

      // Reset Defaults
      const btnReset = pageEl.querySelector<HTMLButtonElement>('#btn-nav-reset');
      if (btnReset) {
        btnReset.onclick = () => {
          if (confirm('Reset all header navigation items and footer links to default factory settings?')) {
            headerItems = JSON.parse(JSON.stringify(DEFAULT_HEADER_SETTINGS.navigation.items));
            headerSettings.navigation.items = headerItems;
            saveStoredHeaderSettings(headerSettings);

            footerCols = JSON.parse(JSON.stringify(DEFAULT_FOOTER_SETTINGS.columns));
            footerSettings.columns = footerCols;
            saveStoredFooterSettings(footerSettings);

            renderHeaderItems();
            renderHeaderPreview();
            renderFooterColumns();
            updateKpis();

            showToast('Navigation menus reset to defaults!', 'info');
          }
        };
      }

      // Initial Render
      renderHeaderItems();
      renderHeaderPreview();
      renderFooterColumns();
      updateKpis();
    };

    const syncOverviewKpis = () => {
      try {
        const allDeals = getCombinedDeals();
        const allCoupons = getCombinedCoupons();
        const allStores = getCombinedStores();

        const dealsTotal = allDeals.filter((d) =>d.status === 'published').length;
        const couponsTotal = allCoupons.filter((c) =>c.status === 'published').length;
        const storesTotal = allStores.length;
        const pendingSubsDom = container.querySelectorAll('#submissions-list-container .submission-item[data-status="pending"]').length;
        const subsPending = pendingSubsDom >0
          ? pendingSubsDom
          : parseInt(container.querySelector<HTMLElement>('#submissions-stat-pending')?.textContent || '4', 10);

        const elDeals = container.querySelector<HTMLElement>('#overview-kpi-deals');
        const elCoupons = container.querySelector<HTMLElement>('#overview-kpi-coupons');
        const elSubs = container.querySelector<HTMLElement>('#overview-kpi-submissions');
        const elStores = container.querySelector<HTMLElement>('#overview-kpi-stores');
        if (elDeals) elDeals.textContent = String(dealsTotal);
        if (elCoupons) elCoupons.textContent = String(couponsTotal);
        if (elSubs) elSubs.textContent = String(subsPending);
        if (elStores) elStores.textContent = String(storesTotal);

        const dealsBadge = container.querySelector<HTMLElement>('.nav-item[data-page="deals"] .nav-badge');
        const couponsBadge = container.querySelector<HTMLElement>('.nav-item[data-page="coupons"] .nav-badge');
        const subsBadge = container.querySelector<HTMLElement>('.nav-item[data-page="submissions"] .nav-badge');
        if (dealsBadge) dealsBadge.textContent = String(dealsTotal);
        if (couponsBadge) couponsBadge.textContent = String(couponsTotal);
        if (subsBadge) subsBadge.textContent = String(subsPending);
      } catch (_) {}
    };

    // Official-Source Icon Library Explorer (Bootstrap Icons, Font Awesome, Lucide, Phosphor)
    type IconLibKey = 'bootstrap' | 'fontawesome' | 'lucide' | 'phosphor';
    let currentIconLib: IconLibKey = 'bootstrap';
    const iconLibCache: Partial<Record<IconLibKey, string[]>> = {};
    const faBrandSet = new Set<string>();
    const ICON_LIBS: Record<IconLibKey, {
      title: string;
      sourceLabel: string;
      docsUrl: string;
      cssUrl: string;
      extraCssUrl?: string;
      regex: RegExp;
      renderClass: (name: string) =>string;
    }> = {
      bootstrap: {
        title: 'Bootstrap Icons',
        sourceLabel: 'OFFICIAL · jsDelivr (twbs/icons v1.11.3)',
        docsUrl: 'https://icons.getbootstrap.com/',
        cssUrl: 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css',
        regex: /\.bi-([a-z0-9-]+)::before/g,
        renderClass: (name) => `bi bi-${name}`,
      },
      fontawesome: {
        title: 'Font Awesome',
        sourceLabel: 'OFFICIAL · cdnjs (Font Awesome v6.7.2)',
        docsUrl: 'https://fontawesome.com/icons',
        cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css',
        regex: /\.fa-([a-z0-9-]+)\{--fa:/g,
        renderClass: (name) => (faBrandSet.has(name) ? `fa-brands fa-${name}` : `fa-solid fa-${name}`),
      },
      lucide: {
        title: 'Lucide Icons',
        sourceLabel: 'OFFICIAL · jsDelivr (lucide-static)',
        docsUrl: 'https://lucide.dev/icons/',
        cssUrl: 'https://cdn.jsdelivr.net/npm/lucide-static@latest/font/lucide.css',
        regex: /\.icon-([a-z0-9-]+)::?:?before/g,
        renderClass: (name) => `icon-${name}`,
      },
      phosphor: {
        title: 'Phosphor Icons',
        sourceLabel: 'OFFICIAL · unpkg (@phosphor-icons/web v2.1.1)',
        docsUrl: 'https://phosphoricons.com/',
        cssUrl: 'https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css',
        regex: /\.ph\.ph-([a-z0-9-]+):before/g,
        renderClass: (name) => `ph ph-${name}`,
      },
    };

    const renderIconGrid = (lib: IconLibKey, query = '') => {
      const grid = container.querySelector<HTMLElement>('#icon-lib-grid');
      const countEl = container.querySelector<HTMLElement>('#icon-lib-count');
      if (!grid) return;
      const list = iconLibCache[lib] || [];
      const q = query.toLowerCase().trim();
      const filtered = q ? list.filter((n) =>n.includes(q)) : list;
      const shown = filtered.slice(0, 240);
      if (countEl) {
        countEl.textContent = q
          ? `${filtered.length.toLocaleString()} matching (showing ${shown.length})`
          : `${list.length.toLocaleString()} icons (showing ${shown.length})`;
      }
      const cfg = ICON_LIBS[lib];
      grid.innerHTML = shown.map((name) => {
        const cls = cfg.renderClass(name);
        const snippet = `<i class="${cls}"></i>`.replace(/"/g, '&quot;');
        return `
          <button type="button"class="ds-icon-card"data-icon-snippet="${snippet}"style="background:#fff;border:1px solid var(--n200);border-radius:10px;padding:14px 8px;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;transition:all 0.15s ease;">
            <i class="${cls}"style="font-size:22px;color:var(--n900);line-height:1;"></i>
            <span style="font-size:11px;color:var(--n600);font-weight:600;font-family:var(--font-sans);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${name}</span>
          </button>
        `;
      }).join('') || '<div style="grid-column:1/-1;padding:32px;text-align:center;color:var(--n500);">No matching icons found</div>';
    };

    const openIconLibrary = async (lib: IconLibKey) => {
      currentIconLib = lib;
      const cfg = ICON_LIBS[lib];

      container.querySelectorAll('.page-section').forEach((s) =>s.classList.remove('active'));
      const pageSec = container.querySelector<HTMLElement>('#page-icon-library');
      if (pageSec) pageSec.classList.add('active');

      container.querySelectorAll('.nav-item').forEach((n) =>n.classList.remove('active'));
      const sideLink = container.querySelector<HTMLElement>(`.ds-icon-link[data-icon-lib="${lib}"]`);
      if (sideLink) sideLink.classList.add('active');

      container.querySelectorAll<HTMLElement>('.ds-icon-tab').forEach((tab) => {
        const isAct = tab.dataset.iconLib === lib;
        tab.style.background = isAct ? 'var(--primary)' : 'var(--n50)';
        tab.style.color = isAct ? '#fff' : 'var(--n700)';
        tab.style.border = isAct ? '1px solid var(--primary)' : '1px solid var(--n200)';
      });

      const titleEl = container.querySelector<HTMLElement>('#page-title');
      const crumbEl = container.querySelector<HTMLElement>('#page-crumb');
      if (titleEl) titleEl.textContent = cfg.title;
      if (crumbEl) crumbEl.textContent = `UI & Forms / Icons / ${cfg.title}`;

      const h1El = container.querySelector<HTMLElement>('#icon-lib-title');
      const srcBadge = container.querySelector<HTMLElement>('#icon-lib-source-badge');
      const docsEl = container.querySelector<HTMLAnchorElement>('#icon-lib-docs');
      if (h1El) h1El.textContent = cfg.title;
      if (srcBadge) srcBadge.textContent = cfg.sourceLabel;
      if (docsEl) docsEl.href = cfg.docsUrl;

      // Ensure official CDN stylesheet(s) are loaded in document head
      if (cfg.extraCssUrl) {
        const extraId = `official-icon-css-${lib}-extra`;
        if (!document.getElementById(extraId)) {
          const extraLink = document.createElement('link');
          extraLink.id = extraId;
          extraLink.rel = 'stylesheet';
          extraLink.href = cfg.extraCssUrl;
          extraLink.crossOrigin = 'anonymous';
          document.head.appendChild(extraLink);
        }
      }
      const linkId = `official-icon-css-${lib}`;
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = cfg.cssUrl;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      }

      const searchEl = container.querySelector<HTMLInputElement>('#icon-lib-search');
      if (searchEl) searchEl.value = '';

      if (!iconLibCache[lib]) {
        const grid = container.querySelector<HTMLElement>('#icon-lib-grid');
        const countEl = container.querySelector<HTMLElement>('#icon-lib-count');
        if (countEl) countEl.textContent = 'Fetching official icons...';
        if (grid) grid.innerHTML = '<div style="grid-column:1/-1;padding:32px;text-align:center;color:var(--n500);">Loading official icon set...</div>';
        try {
          const [res, brandsRes] = await Promise.all([
            fetch(cfg.cssUrl),
            lib === 'fontawesome'
              ? fetch('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/brands.min.css')
              : Promise.resolve(null),
          ]);
          const cssText = await res.text();
          if (brandsRes) {
            const brandsText = await brandsRes.text();
            let bm: RegExpExecArray | null;
            const bre = new RegExp(cfg.regex.source, 'g');
            while ((bm = bre.exec(brandsText)) !== null) {
              if (bm[1]) faBrandSet.add(bm[1]);
            }
          }
          const names = new Set<string>();
          let m: RegExpExecArray | null;
          const re = new RegExp(cfg.regex.source, 'g');
          while ((m = re.exec(cssText)) !== null) {
            if (m[1] && !m[1].startsWith('fa-')) names.add(m[1]);
          }
          iconLibCache[lib] = Array.from(names).sort();
        } catch (_) {
          iconLibCache[lib] = [];
        }
      }

      renderIconGrid(lib, '');
    };

    const applyPhase2ToggleState = () => {
      try {
        const enabled = localStorage.getItem('dealstry_phase2_enabled') !== 'false';
        const wrap = container.querySelector<HTMLElement>('#phase2-ecommerce-items');
        const btn = container.querySelector<HTMLButtonElement>('#btn-phase2-toggle');
        const knob = container.querySelector<HTMLElement>('#phase2-toggle-knob');
        if (wrap && btn) {
          wrap.style.display = enabled ? 'block' : 'none';
          btn.setAttribute('aria-checked', enabled ? 'true' : 'false');
          btn.style.background = enabled ? '#17F989' : '#4b5563';
          if (knob) knob.style.left = enabled ? '16px' : '2px';
        }
      } catch (_) {}
    };

    const initSidebarSectionAccordions = () => {
      const nav = container.querySelector<HTMLElement>('.sidebar-nav');
      if (!nav || nav.dataset.accordionsReady === 'true') return;
      nav.dataset.accordionsReady = 'true';

      // Move "Main"label inside .sidebar-nav if it precedes it
      const prevLbl = nav.previousElementSibling as HTMLElement | null;
      if (prevLbl && prevLbl.classList.contains('sidebar-section-label')) {
        nav.insertBefore(prevLbl, nav.firstChild);
      }

      const labels = Array.from(nav.querySelectorAll<HTMLElement>(':scope > .sidebar-section-label'));
      labels.forEach((lbl) => {
        const siblings: HTMLElement[] = [];
        let cur = lbl.nextElementSibling as HTMLElement | null;
        while (cur && !cur.classList.contains('sidebar-section-label')) {
          siblings.push(cur);
          cur = cur.nextElementSibling as HTMLElement | null;
        }
        const itemCount = siblings.reduce((acc, el) => {
          if (el.classList.contains('nav-item')) return acc + 1;
          if (el.id === 'phase2-ecommerce-items') return acc + el.querySelectorAll(':scope > .nav-item').length;
          return acc;
        }, 0);

        if (itemCount >1) {
          const groupWrap = document.createElement('div');
          groupWrap.className = 'sidebar-section-group';
          nav.insertBefore(groupWrap, siblings[0]);
          siblings.forEach((el) =>groupWrap.appendChild(el));

          lbl.classList.add('is-collapsible');
          const toggleIcon = document.createElement('span');
          toggleIcon.className = 'sidebar-section-toggle-icon';
          toggleIcon.textContent = '+';
          // If Phase 2 header already has #btn-phase2-toggle, keep both aligned on the right
          const phase2Btn = lbl.querySelector<HTMLElement>('#btn-phase2-toggle');
          if (phase2Btn) {
            const rightWrap = document.createElement('span');
            rightWrap.style.display = 'inline-flex';
            rightWrap.style.alignItems = 'center';
            rightWrap.style.gap = '6px';
            lbl.replaceChild(rightWrap, phase2Btn);
            rightWrap.appendChild(phase2Btn);
            rightWrap.appendChild(toggleIcon);
          } else {
            lbl.appendChild(toggleIcon);
          }
        }
      });
    };

    const initNewsletterStudio = () => {
      const pageEl = container.querySelector<HTMLElement>('#page-newsletter');
      if (!pageEl || pageEl.dataset.nlReady === 'true') return;
      pageEl.dataset.nlReady = 'true';

      type NlTemplate = {
        id: string;
        name: string;
        tag: string;
        color: string;
        accent: string;
        subject: string;
        badge: string;
        headline: string;
        body: string;
        code: string;
        ctaText: string;
        ctaUrl: string;
      };
      type NlSubscriber = {
        id: string;
        name: string;
        email: string;
        segment: 'VIP' | 'Electronics' | 'Fashion' | 'General';
        subscribedAt: string;
        status: 'active' | 'unsubscribed';
      };
      type NlCampaign = {
        id: string;
        subject: string;
        templateName: string;
        audienceLabel: string;
        recipients: number;
        status: 'Sent' | 'Scheduled';
        date: string;
        opens: number;
        clicks: number;
        design: Omit<NlTemplate, 'id' | 'name' | 'tag'>;
      };

      const NL_TEMPLATES: NlTemplate[] = [
        {
          id: 'newyear',
          name: 'Happy New Year 2027',
          tag: 'Seasonal',
          color: '#0f172a',
          accent: '#f59e0b',
          subject: 'Happy New Year 2027! Celebrate with Extra ₹1,000 Off Top Deals',
          badge: 'HAPPY NEW YEAR 2027',
          headline: 'Ring in 2027 with Biggest New Year Savings!',
          body: 'Wishing you a joyful and rewarding 2027 from everyone at Dealstry.\n\nTo celebrate the New Year, we unlocked verified price drops across Amazon, Flipkart, Myntra, and Croma—plus an exclusive bonus code below.',
          code: 'NEWYEAR27',
          ctaText: 'Unlock New Year Deals →',
          ctaUrl: '/deals',
        },
        {
          id: 'flash',
          name: 'Flash Sale / Loot Alert',
          tag: 'Urgent',
          color: '#FF5F2E',
          accent: '#ffffff',
          subject: 'Flash Loot Alert: Up to 80% OFF Electronics Today Only!',
          badge: 'LIMITED TIME LOOT',
          headline: 'Price Drops Live for the Next 4 Hours Only',
          body: 'Our moderators just verified steep lightning discounts on Sony WH-1000XM5, Apple AirPods Pro, and 4K Smart TVs.\n\nStock moves fast—grab your favorites before prices reset.',
          code: 'FLASH80',
          ctaText: 'Grab Flash Deals →',
          ctaUrl: '/deals',
        },
        {
          id: 'digest',
          name: 'Weekly Top Deals',
          tag: 'Digest',
          color: '#059669',
          accent: '#ffffff',
          subject: 'This Week’s 10 Highest-Voted Deals & Verified Coupons',
          badge: 'WEEKLY DIGEST',
          headline: 'Handpicked Savings Verified by Dealstry',
          body: 'Here is your weekly roundup of community-verified deals, bank cashback stacks, and active promo codes across India’s top stores.',
          code: 'SAVEWEEK',
          ctaText: 'Browse Weekly Roundup →',
          ctaUrl: '/coupons',
        },
        {
          id: 'festive',
          name: 'Festive Mega Sale',
          tag: 'Festive',
          color: '#3800FF',
          accent: '#ffffff',
          subject: 'Festive Mega Sale: Extra Bank Discounts + Verified Codes',
          badge: 'FESTIVE SPECIAL',
          headline: 'Mega Festive Offers Across Fashion & Tech',
          body: 'Stack instant 10% HDFC/SBI bank offers with Dealstry-exclusive store coupons across Myntra, Ajio, and Flipkart.',
          code: 'FESTIVE20',
          ctaText: 'Shop Festive Offers →',
          ctaUrl: '/stores',
        },
        {
          id: 'blank',
          name: 'Blank / Custom',
          tag: 'Starter',
          color: '#1e293b',
          accent: '#38bdf8',
          subject: 'Special Update from Dealstry',
          badge: 'DEALSTRY UPDATE',
          headline: 'Your Custom Headline Goes Here',
          body: 'Write your custom announcement, curated deal links, or store highlights here.',
          code: '',
          ctaText: 'Explore Dealstry →',
          ctaUrl: '/',
        },
      ];

      const DEFAULT_SUBS: NlSubscriber[] = [
        { id: 's1', name: 'Aarav Sharma', email: 'aarav.sharma@gmail.com', segment: 'VIP', subscribedAt: 'Dec 22, 2026', status: 'active' },
        { id: 's2', name: 'Priya Nair', email: 'priya.nair@yahoo.com', segment: 'Fashion', subscribedAt: 'Dec 21, 2026', status: 'active' },
        { id: 's3', name: 'Rohan Mehta', email: 'rohan.tech@outlook.com', segment: 'Electronics', subscribedAt: 'Dec 20, 2026', status: 'active' },
        { id: 's4', name: 'Ananya Verma', email: 'ananya.deals@gmail.com', segment: 'VIP', subscribedAt: 'Dec 19, 2026', status: 'active' },
        { id: 's5', name: 'Vikram Singh', email: 'vikram.s@gmail.com', segment: 'Electronics', subscribedAt: 'Dec 18, 2026', status: 'active' },
        { id: 's6', name: 'Sneha Patel', email: 'sneha.p@gmail.com', segment: 'Fashion', subscribedAt: 'Dec 17, 2026', status: 'active' },
        { id: 's7', name: 'Karan Kapoor', email: 'karan.k@yahoo.com', segment: 'General', subscribedAt: 'Dec 15, 2026', status: 'unsubscribed' },
        { id: 's8', name: 'Neha Gupta', email: 'neha.saver@gmail.com', segment: 'VIP', subscribedAt: 'Dec 14, 2026', status: 'active' },
        { id: 's9', name: 'Aditya Rao', email: 'aditya.rao@outlook.com', segment: 'Electronics', subscribedAt: 'Dec 12, 2026', status: 'active' },
        { id: 's10', name: 'Divya Iyer', email: 'divya.iyer@gmail.com', segment: 'Fashion', subscribedAt: 'Dec 10, 2026', status: 'active' },
        { id: 's11', name: 'Rahul Joshi', email: 'rahul.j@gmail.com', segment: 'General', subscribedAt: 'Dec 08, 2026', status: 'unsubscribed' },
        { id: 's12', name: 'Meera Krishnan', email: 'meera.k@gmail.com', segment: 'General', subscribedAt: 'Dec 05, 2026', status: 'active' },
      ];

      const DEFAULT_CAMPAIGNS: NlCampaign[] = [
        {
          id: 'c1',
          subject: 'Big Billion & Festive Roundup',
          templateName: 'Festive Mega Sale',
          audienceLabel: 'All Active',
          recipients: 1180,
          status: 'Sent',
          date: 'Dec 18, 2026',
          opens: 512,
          clicks: 148,
          design: {
            color: '#3800FF',
            accent: '#ffffff',
            subject: 'Big Billion & Festive Roundup',
            badge: 'FESTIVE SPECIAL',
            headline: 'Top Festive Deals Handpicked for You',
            body: 'Check out our highest-voted festive drops across Flipkart, Amazon, and Myntra.',
            code: 'FESTIVE20',
            ctaText: 'Shop Festive Offers →',
            ctaUrl: '/deals',
          },
        },
        {
          id: 'c2',
          subject: 'Electronics Flash Sale: ANC Headphones',
          templateName: 'Flash Sale / Loot Alert',
          audienceLabel: 'Segment: Electronics',
          recipients: 340,
          status: 'Sent',
          date: 'Dec 14, 2026',
          opens: 221,
          clicks: 94,
          design: {
            color: '#FF5F2E',
            accent: '#ffffff',
            subject: 'Electronics Flash Sale: ANC Headphones',
            badge: 'FLASH ALERT',
            headline: 'Lowest Price of the Year on Sony & Apple Audio',
            body: 'Grab verified bank-stack deals on headphones and earbuds before stock runs out.',
            code: 'AUDIO35',
            ctaText: 'Grab Audio Deals →',
            ctaUrl: '/categories/electronics',
          },
        },
      ];

      let subscribers: NlSubscriber[] = DEFAULT_SUBS;
      let campaigns: NlCampaign[] = DEFAULT_CAMPAIGNS;
      try {
        const savedSubs = localStorage.getItem('dealstry_nl_subscribers');
        if (savedSubs) subscribers = JSON.parse(savedSubs);
        const savedCamps = localStorage.getItem('dealstry_nl_campaigns');
        if (savedCamps) campaigns = JSON.parse(savedCamps);
      } catch (_) {}

      const persistSubs = () => {
        try { localStorage.setItem('dealstry_nl_subscribers', JSON.stringify(subscribers)); } catch (_) {}
      };
      const persistCamps = () => {
        try { localStorage.setItem('dealstry_nl_campaigns', JSON.stringify(campaigns)); } catch (_) {}
      };

      let activeTemplateId = 'newyear';
      let audienceMode: 'all' | 'segment' | 'selected' = 'all';
      const selectedSubIds = new Set<string>();
      let previewViewport: 'desktop' | 'mobile' = 'desktop';

      const esc = (str: string) =>
        String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

      const switchNlTab = (tabId: string) => {
        pageEl.querySelectorAll<HTMLElement>('#nl-tabs-bar .tab-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.nlTab === tabId);
        });
        pageEl.querySelectorAll<HTMLElement>('.tab-panel').forEach((p) => {
          p.classList.toggle('active', p.id === tabId);
        });
      };

      const inpSubject = pageEl.querySelector<HTMLInputElement>('#nl-input-subject');
      const inpBadge = pageEl.querySelector<HTMLInputElement>('#nl-input-badge');
      const inpColor = pageEl.querySelector<HTMLInputElement>('#nl-input-color');
      const inpThemePreset = pageEl.querySelector<HTMLSelectElement>('#nl-input-theme-preset');
      const inpHeadline = pageEl.querySelector<HTMLInputElement>('#nl-input-headline');
      const inpBody = pageEl.querySelector<HTMLTextAreaElement>('#nl-input-body');
      const inpCode = pageEl.querySelector<HTMLInputElement>('#nl-input-code');
      const inpCtaText = pageEl.querySelector<HTMLInputElement>('#nl-input-cta-text');
      const inpCtaUrl = pageEl.querySelector<HTMLInputElement>('#nl-input-cta-url');
      const segSelect = pageEl.querySelector<HTMLSelectElement>('#nl-segment-select');
      const sendModeEl = pageEl.querySelector<HTMLSelectElement>('#nl-send-mode');
      const scheduleAtEl = pageEl.querySelector<HTMLInputElement>('#nl-schedule-at');
      const inpRawHtml = pageEl.querySelector<HTMLTextAreaElement>('#nl-input-raw-html');
      const rawHtmlWrap = pageEl.querySelector<HTMLElement>('#nl-raw-html-wrap');
      const visualFieldsWrap = pageEl.querySelector<HTMLElement>('#nl-visual-fields-wrap');

      let currentAccent = '#f59e0b';
      let designMode: 'visual' | 'html' = 'visual';

      const getTargetRecipients = (): NlSubscriber[] => {
        const activeSubs = subscribers.filter((s) =>s.status === 'active');
        if (audienceMode === 'all') return activeSubs;
        if (audienceMode === 'segment') {
          const seg = segSelect?.value || 'VIP';
          return activeSubs.filter((s) =>s.segment === seg);
        }
        return subscribers.filter((s) =>selectedSubIds.has(s.id) && s.status === 'active');
      };

      const updateKpisAndAudience = () => {
        const activeCount = subscribers.filter((s) =>s.status === 'active').length;
        const kTotal = pageEl.querySelector<HTMLElement>('#nl-kpi-total');
        const kActive = pageEl.querySelector<HTMLElement>('#nl-kpi-active');
        const kSel = pageEl.querySelector<HTMLElement>('#nl-kpi-selected');
        const tabSubCnt = pageEl.querySelector<HTMLElement>('#nl-tab-sub-count');
        const tabHistCnt = pageEl.querySelector<HTMLElement>('#nl-tab-hist-count');
        const audSelCnt = pageEl.querySelector<HTMLElement>('#nl-aud-sel-count');
        const btnSendSel = pageEl.querySelector<HTMLElement>('#btn-nl-send-to-selected');
        const navBadge = container.querySelector<HTMLElement>('.nav-item[data-page="newsletter"] .nav-badge');

        if (kTotal) kTotal.textContent = String(subscribers.length);
        if (kActive) kActive.textContent = String(activeCount);
        if (kSel) kSel.textContent = String(selectedSubIds.size);
        if (tabSubCnt) tabSubCnt.textContent = String(subscribers.length);
        if (tabHistCnt) tabHistCnt.textContent = String(campaigns.length);
        if (audSelCnt) audSelCnt.textContent = String(selectedSubIds.size);
        if (navBadge) navBadge.textContent = String(subscribers.length);
        if (btnSendSel) {
          btnSendSel.style.display = selectedSubIds.size >0 ? 'inline-flex' : 'none';
          btnSendSel.textContent = `Send to Selected (${selectedSubIds.size}) →`;
        }

        const targets = getTargetRecipients();
        const recSummary = pageEl.querySelector<HTMLElement>('#nl-recipient-summary');
        if (recSummary) {
          if (audienceMode === 'all') recSummary.textContent = `${targets.length} Active Subscribers`;
          else if (audienceMode === 'segment') recSummary.textContent = `${targets.length} in ${segSelect?.value || 'VIP'}`;
          else recSummary.textContent = `${targets.length} Selected Subscribers`;
        }

        const chipsEl = pageEl.querySelector<HTMLElement>('#nl-selected-chips');
        if (chipsEl) {
          if (selectedSubIds.size === 0) {
            chipsEl.innerHTML = '<span style="font-size:11.5px;color:var(--n500);">No subscribers selected yet. Pick subscribers from the Subscribers tab.</span>';
          } else {
            const chosen = subscribers.filter((s) =>selectedSubIds.has(s.id));
            chipsEl.innerHTML = chosen.slice(0, 6).map((s) => `
              <span style="display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;background:#fff;border:1px solid var(--n200);font-size:11px;font-weight:600;color:var(--n800);">
                ${esc(s.email)}
                <button type="button"class="nl-remove-chip"data-sub-id="${s.id}"style="border:none;background:none;color:var(--n500);cursor:pointer;font-weight:800;line-height:1;">×</button>
              </span>
            `).join('') + (chosen.length >6 ? `<span style="font-size:11px;color:var(--n500);padding:3px 6px;">+${chosen.length - 6} more</span>` : '');
          }
        }
      };

      const buildVisualEmailHtml = () => {
        const color = inpColor?.value || '#0f172a';
        const badge = inpBadge?.value || '';
        const headline = inpHeadline?.value || 'Dealstry Exclusive Offers';
        const body = inpBody?.value || '';
        const code = (inpCode?.value || '').trim();
        const ctaText = inpCtaText?.value || 'Shop Deals →';
        const ctaUrl = inpCtaUrl?.value || '#';
        const paragraphs = body
          .split(/\n{2,}/)
          .map((p) => `<p style="margin:0 0 12px 0;font-size:14px;line-height:1.6;color:#334155;">${esc(p).replace(/\n/g, '<br/>')}</p>`)
          .join('');
        return `
          <div style="padding:14px 20px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;background:#ffffff;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="width:26px;height:26px;border-radius:7px;background:#FF5F2E;color:#fff;font-weight:900;font-size:14px;display:inline-flex;align-items:center;justify-content:center;">D</span>
              <span style="font-weight:800;font-size:15px;color:#0f172a;">Dealstry</span>
            </div>
            <span style="font-size:11px;color:#64748b;font-weight:600;">India’s Smartest Deals</span>
          </div>
          <div style="background:${esc(color)};padding:28px 24px;text-align:center;color:#ffffff;">
            ${badge ? `<div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,0.16);color:${esc(currentAccent)};font-size:11px;font-weight:800;letter-spacing:0.06em;margin-bottom:10px;">${esc(badge)}</div>` : ''}
            <h2 style="margin:0;font-size:${previewViewport === 'mobile' ? '20px' : '24px'};font-weight:900;line-height:1.25;color:#ffffff;">${esc(headline)}</h2>
          </div>
          <div style="padding:24px;">
            ${paragraphs}
            ${code ? `
              <div style="margin:18px 0;padding:14px;border:2px dashed ${esc(color)};border-radius:10px;background:#f8fafc;text-align:center;">
                <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748b;margin-bottom:4px;">Exclusive Promo Code</div>
                <div style="font-family:var(--font-mono);font-size:20px;font-weight:900;color:${esc(color)};letter-spacing:0.08em;">${esc(code)}</div>
              </div>
            ` : ''}
            <div style="text-align:center;margin-top:20px;">
              <a href="${esc(ctaUrl)}"target="_blank"rel="noopener"style="display:inline-block;padding:12px 24px;border-radius:10px;background:#FF5F2E;color:#ffffff;font-weight:800;font-size:13.5px;text-decoration:none;">${esc(ctaText)}</a>
            </div>
          </div>
          <div style="padding:14px 20px;background:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:11px;color:#64748b;">
            You received this because you subscribed to Dealstry Alerts · <span style="text-decoration:underline;">Unsubscribe</span>
          </div>
        `;
      };

      const renderPreview = () => {
        const canvas = pageEl.querySelector<HTMLElement>('#nl-preview-canvas');
        const subLine = pageEl.querySelector<HTMLElement>('#nl-preview-subject-line');
        if (!canvas) return;
        const subject = inpSubject?.value || 'Dealstry Newsletter';
        if (subLine) subLine.textContent = `Subject: ${subject}`;
        canvas.style.maxWidth = previewViewport === 'mobile' ? '360px' : '560px';

        if (designMode === 'html') {
          const raw = (inpRawHtml?.value || '').trim();
          if (!raw) {
            canvas.innerHTML = '<div style="padding:40px 24px;text-align:center;color:#64748b;font-size:13px;">Paste your complete HTML email code on the left to preview it here.</div>';
            return;
          }
          canvas.innerHTML = '<iframe id="nl-preview-iframe"style="width:100%;height:560px;border:none;display:block;background:#fff;"></iframe>';
          const iframe = canvas.querySelector<HTMLIFrameElement>('#nl-preview-iframe');
          if (iframe) iframe.srcdoc = raw;
          return;
        }

        canvas.innerHTML = buildVisualEmailHtml();
      };

      const setDesignMode = (mode: 'visual' | 'html') => {
        designMode = mode;
        pageEl.querySelectorAll<HTMLElement>('.nl-mode-btn').forEach((b) => {
          const act = b.dataset.nlMode === mode;
          b.style.background = act ? '#fff' : 'transparent';
          b.style.color = act ? 'var(--n900)' : 'var(--n600)';
          b.style.boxShadow = act ? 'var(--shadow-sm)' : 'none';
        });
        if (rawHtmlWrap) rawHtmlWrap.style.display = mode === 'html' ? 'flex' : 'none';
        if (visualFieldsWrap) visualFieldsWrap.style.display = mode === 'visual' ? 'grid' : 'none';
        renderPreview();
      };

      const renderTemplates = () => {
        const wrap = pageEl.querySelector<HTMLElement>('#nl-template-picker');
        const badgeEl = pageEl.querySelector<HTMLElement>('#nl-active-tpl-badge');
        if (!wrap) return;
        const activeTpl = NL_TEMPLATES.find((t) =>t.id === activeTemplateId) || NL_TEMPLATES[0];
        if (badgeEl) badgeEl.textContent = `Template: ${activeTpl.name}`;

        wrap.innerHTML = NL_TEMPLATES.map((t) => {
          const isAct = t.id === activeTemplateId;
          return `
            <button type="button"class="nl-tpl-card"data-tpl-id="${t.id}"style="text-align:left;background:#fff;border:${isAct ? '2px solid var(--primary)' : '1px solid var(--n200)'};border-radius:12px;padding:12px;cursor:pointer;transition:all 0.15s ease;box-shadow:${isAct ? '0 4px 12px rgba(255,95,46,0.14)' : 'none'};">
              <div style="height:42px;border-radius:8px;background:${t.color};display:flex;align-items:center;justify-content:space-between;padding:0 10px;margin-bottom:8px;">
                <span style="font-size:10px;font-weight:800;color:${t.accent};letter-spacing:0.04em;">${esc(t.tag.toUpperCase())}</span>
                ${isAct ? '<span style="font-size:10px;background:#fff;color:#0f172a;padding:1px 6px;border-radius:999px;font-weight:800;">Active</span>' : ''}
              </div>
              <div style="font-size:12.5px;font-weight:800;color:var(--n900);">${esc(t.name)}</div>
              <div style="font-size:11px;color:var(--n500);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.code ? `Code: ${t.code}` : 'Custom layout')}</div>
            </button>
          `;
        }).join('');
      };

      const applyTemplate = (tplId: string) => {
        const tpl = NL_TEMPLATES.find((t) =>t.id === tplId);
        if (!tpl) return;
        activeTemplateId = tpl.id;
        currentAccent = tpl.accent;
        if (inpSubject) inpSubject.value = tpl.subject;
        if (inpBadge) inpBadge.value = tpl.badge;
        if (inpColor) inpColor.value = tpl.color;
        if (inpHeadline) inpHeadline.value = tpl.headline;
        if (inpBody) inpBody.value = tpl.body;
        if (inpCode) inpCode.value = tpl.code;
        if (inpCtaText) inpCtaText.value = tpl.ctaText;
        if (inpCtaUrl) inpCtaUrl.value = tpl.ctaUrl;
        renderTemplates();
        renderPreview();
      };

      const renderSubscribers = () => {
        const tbody = pageEl.querySelector<HTMLElement>('#nl-subscribers-tbody');
        if (!tbody) return;
        const q = (pageEl.querySelector<HTMLInputElement>('#nl-sub-search')?.value || '').trim().toLowerCase();
        const stFilter = pageEl.querySelector<HTMLSelectElement>('#nl-sub-status-filter')?.value || 'all';
        const segFilter = pageEl.querySelector<HTMLSelectElement>('#nl-sub-seg-filter')?.value || 'all';

        const filtered = subscribers.filter((s) => {
          const okQ = !q || s.email.toLowerCase().includes(q) || s.name.toLowerCase().includes(q);
          const okSt = stFilter === 'all' || s.status === stFilter;
          const okSeg = segFilter === 'all' || s.segment === segFilter;
          return okQ && okSt && okSeg;
        });

        tbody.innerHTML = filtered.map((s) => `
          <tr>
            <td><input type="checkbox"class="nl-sub-check"data-sub-id="${s.id}" ${selectedSubIds.has(s.id) ? 'checked' : ''} /></td>
            <td>
              <div class="cell-title"style="font-size:12.5px;">${esc(s.name)}</div>
              <div class="cell-sub"style="font-family:var(--font-mono);font-size:11px;">${esc(s.email)}</div>
            </td>
            <td><span style="padding:2px 8px;border-radius:999px;background:var(--n100);color:var(--n700);font-size:11px;font-weight:700;">${esc(s.segment)}</span></td>
            <td><div style="font-size:12px;color:var(--n500);">${esc(s.subscribedAt)}</div></td>
            <td>
              <span class="status ${s.status === 'active' ? 'status-published' : 'status-expired'}">
                <span class="status-dot"style="background:${s.status === 'active' ? '#10b981' : '#ef4444'}"></span>
                ${s.status === 'active' ? 'Active' : 'Unsubscribed'}
              </span>
            </td>
            <td style="text-align:right;">
              <button type="button"class="btn btn-ghost btn-sm nl-toggle-sub-status"data-sub-id="${s.id}"style="font-size:11px;">
                ${s.status === 'active' ? 'Unsubscribe' : 'Reactivate'}
              </button>
              <button type="button"class="btn btn-ghost btn-sm nl-delete-sub"data-sub-id="${s.id}"style="font-size:11px;color:#ef4444;">Remove</button>
            </td>
          </tr>
        `).join('') || '<tr><td colspan="6"style="text-align:center;padding:24px;color:var(--n500);">No matching subscribers found.</td></tr>';
      };

      const renderHistory = () => {
        const tbody = pageEl.querySelector<HTMLElement>('#nl-history-tbody');
        if (!tbody) return;
        tbody.innerHTML = campaigns.map((c) => `
          <tr>
            <td>
              <div class="cell-title"style="font-size:12.5px;">${esc(c.subject)}</div>
              <div class="cell-sub">${esc(c.date)}</div>
            </td>
            <td><span style="font-size:12px;font-weight:600;color:var(--n700);">${esc(c.templateName)}</span></td>
            <td><span style="font-size:12px;color:var(--n600);">${esc(c.audienceLabel)} (${c.recipients})</span></td>
            <td><span class="status ${c.status === 'Sent' ? 'status-published' : 'status-draft'}">${esc(c.status)}</span></td>
            <td><span style="font-weight:700;color:var(--n700);">${c.opens}</span>opens / <span style="font-weight:700;color:var(--primary);">${c.clicks}</span>clicks</td>
            <td style="text-align:right;">
              <div style="display:inline-flex;align-items:center;gap:6px;justify-content:flex-end;">
                <button type="button"class="btn btn-outline btn-sm nl-dup-campaign"data-camp-id="${c.id}"style="font-size:11px;">Duplicate into Designer</button>
                <button type="button"class="btn btn-ghost btn-sm nl-delete-campaign"data-camp-id="${c.id}"style="font-size:11px;color:#ef4444;">Delete</button>
              </div>
            </td>
          </tr>
        `).join('') || '<tr><td colspan="6"style="text-align:center;padding:24px;color:var(--n500);">No campaigns yet. Send or schedule one from Campaign Designer.</td></tr>';
      };

      const setAudienceMode = (mode: 'all' | 'segment' | 'selected') => {
        audienceMode = mode;
        pageEl.querySelectorAll<HTMLElement>('.nl-aud-btn').forEach((b) => {
          const isAct = b.dataset.aud === mode;
          b.classList.toggle('btn-primary', isAct);
          b.classList.toggle('btn-outline', !isAct);
        });
        const segWrap = pageEl.querySelector<HTMLElement>('#nl-segment-wrap');
        const selWrap = pageEl.querySelector<HTMLElement>('#nl-selected-wrap');
        if (segWrap) segWrap.style.display = mode === 'segment' ? 'block' : 'none';
        if (selWrap) selWrap.style.display = mode === 'selected' ? 'block' : 'none';
        updateKpisAndAudience();
      };

      pageEl.addEventListener('click', (ev) => {
        const t = ev.target as HTMLElement;
        const tabBtn = t.closest<HTMLElement>('#nl-tabs-bar .tab-btn');
        if (tabBtn?.dataset.nlTab) { switchNlTab(tabBtn.dataset.nlTab); return; }

        const tplCard = t.closest<HTMLElement>('.nl-tpl-card');
        if (tplCard?.dataset.tplId) {
          setDesignMode('visual');
          applyTemplate(tplCard.dataset.tplId);
          return;
        }

        const modeBtn = t.closest<HTMLElement>('.nl-mode-btn');
        if (modeBtn?.dataset.nlMode) {
          setDesignMode(modeBtn.dataset.nlMode as 'visual' | 'html');
          return;
        }

        if (t.closest('#btn-nl-copy-visual-html')) {
          if (inpRawHtml) {
            inpRawHtml.value = `<!DOCTYPE html>\n<html>\n<head><meta charset="utf-8" /></head>\n<body style="margin:0;padding:20px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">\n  <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">\n${buildVisualEmailHtml()}\n  </div>\n</body>\n</html>`;
          }
          renderPreview();
          showToast('Loaded visual template HTML into editor', 'success');
          return;
        }

        const audBtn = t.closest<HTMLElement>('.nl-aud-btn');
        if (audBtn?.dataset.aud) { setAudienceMode(audBtn.dataset.aud as any); return; }

        const vpBtn = t.closest<HTMLElement>('.nl-vp-btn');
        if (vpBtn?.dataset.vp) {
          previewViewport = vpBtn.dataset.vp as 'desktop' | 'mobile';
          pageEl.querySelectorAll<HTMLElement>('.nl-vp-btn').forEach((b) => {
            const act = b.dataset.vp === previewViewport;
            b.style.background = act ? '#fff' : 'transparent';
            b.style.color = act ? 'var(--n900)' : 'var(--n600)';
            b.style.boxShadow = act ? 'var(--shadow-sm)' : 'none';
          });
          renderPreview();
          return;
        }

        if (t.closest('#btn-nl-pick-subs')) { switchNlTab('nl-tab-subscribers'); return; }
        if (t.closest('#btn-nl-new-campaign')) { switchNlTab('nl-tab-designer'); applyTemplate('newyear'); return; }

        if (t.closest('#btn-nl-send-to-selected')) {
          setAudienceMode('selected');
          switchNlTab('nl-tab-designer');
          return;
        }

        const rmChip = t.closest<HTMLElement>('.nl-remove-chip');
        if (rmChip?.dataset.subId) {
          selectedSubIds.delete(rmChip.dataset.subId);
          updateKpisAndAudience();
          renderSubscribers();
          return;
        }

        const toggleSt = t.closest<HTMLElement>('.nl-toggle-sub-status');
        if (toggleSt?.dataset.subId) {
          const sub = subscribers.find((s) =>s.id === toggleSt.dataset.subId);
          if (sub) {
            sub.status = sub.status === 'active' ? 'unsubscribed' : 'active';
            persistSubs();
            renderSubscribers();
            updateKpisAndAudience();
          }
          return;
        }

        const delSub = t.closest<HTMLElement>('.nl-delete-sub');
        if (delSub?.dataset.subId) {
          subscribers = subscribers.filter((s) =>s.id !== delSub.dataset.subId);
          selectedSubIds.delete(delSub.dataset.subId);
          persistSubs();
          renderSubscribers();
          updateKpisAndAudience();
          return;
        }

        if (t.closest('#btn-nl-add-sub')) {
          const emailInp = pageEl.querySelector<HTMLInputElement>('#nl-add-sub-email');
          const segInp = pageEl.querySelector<HTMLSelectElement>('#nl-add-sub-seg');
          const email = (emailInp?.value || '').trim();
          if (!email || !email.includes('@')) { showToast('Enter a valid email address', 'error'); return; }
          const name = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) =>c.toUpperCase());
          subscribers.unshift({
            id: 's' + Date.now(),
            name,
            email,
            segment: (segInp?.value as any) || 'General',
            subscribedAt: 'Dec 24, 2026',
            status: 'active',
          });
          if (emailInp) emailInp.value = '';
          persistSubs();
          renderSubscribers();
          updateKpisAndAudience();
          showToast(`Added ${email}`, 'success');
          return;
        }

        if (t.closest('#btn-nl-export')) {
          const csv = ['Name,Email,Segment,Subscribed,Status', ...subscribers.map((s) => `"${s.name}","${s.email}","${s.segment}","${s.subscribedAt}","${s.status}"`)].join('\n');
          const blob = new Blob([csv], { type: 'text/csv' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'dealstry-subscribers.csv';
          a.click();
          URL.revokeObjectURL(url);
          showToast(`Exported ${subscribers.length} subscribers CSV`, 'success');
          return;
        }

        if (t.closest('#btn-nl-send-test')) {
          showToast(`Test email sent to admin@dealstry.com ("${inpSubject?.value || 'Newsletter'}")`, 'success');
          return;
        }

        if (t.closest('#btn-nl-send-campaign')) {
          const targets = getTargetRecipients();
          if (targets.length === 0) {
            showToast('Select at least 1 active subscriber before sending', 'error');
            return;
          }
          const isSched = sendModeEl?.value === 'schedule';
          const tpl = NL_TEMPLATES.find((x) =>x.id === activeTemplateId);
          const audLbl = audienceMode === 'all' ? 'All Active' : audienceMode === 'segment' ? `Segment: ${segSelect?.value}` : 'Selected Subscribers';
          campaigns.unshift({
            id: 'c' + Date.now(),
            subject: inpSubject?.value || 'Dealstry Newsletter',
            templateName: designMode === 'html' ? 'Custom HTML' : (tpl?.name || 'Custom'),
            audienceLabel: audLbl,
            recipients: targets.length,
            status: isSched ? 'Scheduled' : 'Sent',
            date: isSched && scheduleAtEl?.value ? scheduleAtEl.value.replace('T', ' ') : 'Dec 24, 2026',
            opens: 0,
            clicks: 0,
            design: {
              color: inpColor?.value || '#0f172a',
              accent: currentAccent,
              subject: inpSubject?.value || '',
              badge: inpBadge?.value || '',
              headline: inpHeadline?.value || '',
              body: designMode === 'html' ? (inpRawHtml?.value || '') : (inpBody?.value || ''),
              code: designMode === 'html' ? '__RAW_HTML__' : (inpCode?.value || ''),
              ctaText: inpCtaText?.value || '',
              ctaUrl: inpCtaUrl?.value || '',
            },
          });
          persistCamps();
          renderHistory();
          updateKpisAndAudience();
          showToast(`${isSched ? 'Scheduled' : 'Sent'} newsletter to ${targets.length} subscriber(s)!`, 'success');
          return;
        }

        const delCampBtn = t.closest<HTMLElement>('.nl-delete-campaign');
        if (delCampBtn?.dataset.campId) {
          campaigns = campaigns.filter((c) =>c.id !== delCampBtn.dataset.campId);
          persistCamps();
          renderHistory();
          updateKpisAndAudience();
          showToast('Campaign deleted', 'success');
          return;
        }

        const dupBtn = t.closest<HTMLElement>('.nl-dup-campaign');
        if (dupBtn?.dataset.campId) {
          const camp = campaigns.find((c) =>c.id === dupBtn.dataset.campId);
          if (camp) {
            currentAccent = camp.design.accent;
            if (inpSubject) inpSubject.value = camp.design.subject;
            if (camp.design.code === '__RAW_HTML__') {
              if (inpRawHtml) inpRawHtml.value = camp.design.body;
              setDesignMode('html');
            } else {
              if (inpBadge) inpBadge.value = camp.design.badge;
              if (inpColor) inpColor.value = camp.design.color;
              if (inpHeadline) inpHeadline.value = camp.design.headline;
              if (inpBody) inpBody.value = camp.design.body;
              if (inpCode) inpCode.value = camp.design.code;
              if (inpCtaText) inpCtaText.value = camp.design.ctaText;
              if (inpCtaUrl) inpCtaUrl.value = camp.design.ctaUrl;
              setDesignMode('visual');
            }
            switchNlTab('nl-tab-designer');
            renderPreview();
            showToast('Loaded campaign into Designer', 'success');
          }
        }
      });

      pageEl.addEventListener('input', (ev) => {
        const t = ev.target as HTMLElement;
        if (t.id === 'nl-sub-search') { renderSubscribers(); return; }
        if (t.id?.startsWith('nl-input-')) { renderPreview(); }
      });

      pageEl.addEventListener('change', (ev) => {
        const t = ev.target as HTMLElement;
        if (t.id === 'nl-input-theme-preset' && inpThemePreset) {
          const [bg, acc] = inpThemePreset.value.split('|');
          if (inpColor && bg) inpColor.value = bg;
          if (acc) currentAccent = acc;
          renderPreview();
          return;
        }
        if (t.id === 'nl-segment-select') { updateKpisAndAudience(); return; }
        if (t.id === 'nl-send-mode' && scheduleAtEl && sendModeEl) {
          scheduleAtEl.style.display = sendModeEl.value === 'schedule' ? 'inline-block' : 'none';
          return;
        }
        if (t.id === 'nl-sub-status-filter' || t.id === 'nl-sub-seg-filter') { renderSubscribers(); return; }
        if (t.id === 'nl-sub-select-all') {
          const checked = (t as HTMLInputElement).checked;
          pageEl.querySelectorAll<HTMLInputElement>('.nl-sub-check').forEach((cb) => {
            cb.checked = checked;
            if (cb.dataset.subId) {
              if (checked) selectedSubIds.add(cb.dataset.subId);
              else selectedSubIds.delete(cb.dataset.subId);
            }
          });
          updateKpisAndAudience();
          return;
        }
        if (t.classList.contains('nl-sub-check')) {
          const cb = t as HTMLInputElement;
          if (cb.dataset.subId) {
            if (cb.checked) selectedSubIds.add(cb.dataset.subId);
            else selectedSubIds.delete(cb.dataset.subId);
            updateKpisAndAudience();
          }
        }
      });

      applyTemplate('newyear');
      renderSubscribers();
      renderHistory();
      updateKpisAndAudience();
    };

    setTimeout(() => {
      initSidebarSectionAccordions();
      syncOverviewKpis();
      applyPhase2ToggleState();
      initHeaderBuilder();
      initFooterBuilder();
      initAdsPage();
      initNavigationPage();
      initNewsletterStudio();

      const initExtremeAllBuilders = () => {
        const xbPage = container.querySelector<HTMLElement>('#page-ui-elements');
        if (!xbPage || xbPage.dataset.xbReady === 'true') return;
        xbPage.dataset.xbReady = 'true';

        type ElStyle = {
          visible: boolean;
          text?: string;
          fontFamily: string;
          fontSize: number;
          fontWeight: string;
          letterSpacing: number;
          lineHeight: number;
          textTransform: string;
          color: string;
          bg: string;
          radius: number;
          padding: number;
          borderWidth: number;
          borderColor: string;
          shadow: string;
        };
        type SectionDef = {
          id: string;
          name: string;
          elements: { key: string; label: string; defaults: ElStyle }[];
        };

        const mk = (overrides: Partial<ElStyle> = {}): ElStyle => ({
          visible: true,
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          fontSize: 14,
          fontWeight: '600',
          letterSpacing: 0,
          lineHeight: 1.4,
          textTransform: 'none',
          color: '#111827',
          bg: '#ffffff',
          radius: 12,
          padding: 16,
          borderWidth: 1,
          borderColor: '#e5e7eb',
          shadow: '0 2px 6px rgba(15,23,42,0.06)',
          ...overrides,
        });

        const BASE_SECTIONS: SectionDef[] = [
          {
            id: 'homepage',
            name: 'Homepage Builder',
            elements: [
              { key: 'container', label: 'Section Container', defaults: mk({ bg: '#ffffff', radius: 16, padding: 24, borderWidth: 1, borderColor: '#e5e7eb' }) },
              { key: 'badge', label: 'Section Badge', defaults: mk({ text: 'TRENDING TODAY', fontSize: 11, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', color: '#FF5F2E', bg: '#fff4f0', radius: 999, padding: 6, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Section Heading', defaults: mk({ text: 'Trending Deals & Verified Drops', fontSize: 24, fontWeight: '900', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Subtitle Text', defaults: mk({ text: 'Curated real-time price drops from Amazon, Flipkart, Myntra & Croma', fontSize: 14, fontWeight: '500', color: '#4b5563', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Primary Action Button', defaults: mk({ text: 'Explore All Deals →', fontSize: 13, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 10, padding: 12, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'header-builder',
            name: 'Header Builder',
            elements: [
              { key: 'container', label: 'Navbar Shell', defaults: mk({ bg: '#ffffff', radius: 12, padding: 16, borderWidth: 1, borderColor: '#e5e7eb' }) },
              { key: 'badge', label: 'Top Promo Pill', defaults: mk({ text: 'PRIME LOOT CLUB', fontSize: 11, fontWeight: '800', textTransform: 'uppercase', color: '#111827', bg: '#FDD221', radius: 999, padding: 6, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Brand Title', defaults: mk({ text: 'Dealstry', fontSize: 20, fontWeight: '900', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Search Placeholder', defaults: mk({ text: 'Search 50,000+ live deals & coupons...', fontSize: 13, fontWeight: '500', color: '#6b7280', bg: '#f3f4f6', radius: 999, padding: 10, borderWidth: 1, borderColor: '#e5e7eb', shadow: 'none' }) },
              { key: 'cta', label: 'Header CTA Button', defaults: mk({ text: 'Submit Deal (Earn ₹50)', fontSize: 12, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 999, padding: 10, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'footer-builder',
            name: 'Footer Builder',
            elements: [
              { key: 'container', label: 'Footer Wrapper', defaults: mk({ bg: '#0b091c', radius: 16, padding: 28, borderWidth: 0, color: '#ffffff' }) },
              { key: 'badge', label: 'Trust Badge', defaults: mk({ text: '100% VERIFIED DEALS', fontSize: 11, fontWeight: '800', color: '#17F989', bg: '#181430', radius: 999, padding: 6, borderWidth: 1, borderColor: '#2d2654', shadow: 'none' }) },
              { key: 'heading', label: 'Footer Heading', defaults: mk({ text: 'Get the best deals in your inbox.', fontSize: 20, fontWeight: '800', color: '#ffffff', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Brand Bio / Disclosure', defaults: mk({ text: 'Handpicked verified promo codes and price drops across India.', fontSize: 13, fontWeight: '500', color: '#9ca3af', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Subscribe Button', defaults: mk({ text: 'Subscribe Now', fontSize: 13, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 10, padding: 11, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'deal-card-builder',
            name: 'Deal Card Builder',
            elements: [
              { key: 'container', label: 'Card Frame', defaults: mk({ bg: '#ffffff', radius: 16, padding: 20, borderWidth: 1, borderColor: '#e5e7eb' }) },
              { key: 'badge', label: 'Discount Badge', defaults: mk({ text: '36% OFF · LOOT DROP', fontSize: 11, fontWeight: '900', textTransform: 'uppercase', color: '#3800FF', bg: '#f4f0ff', radius: 6, padding: 6, borderWidth: 1, borderColor: '#ccbcff', shadow: 'none' }) },
              { key: 'heading', label: 'Deal Title', defaults: mk({ text: 'Sony WH-1000XM5 Wireless Headphones', fontSize: 17, fontWeight: '800', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Price & Savings', defaults: mk({ text: '₹22,490  (Save ₹12,500)', fontSize: 18, fontWeight: '900', color: '#047857', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Grab Deal Button', defaults: mk({ text: 'Grab Deal →', fontSize: 13, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 10, padding: 12, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'notif-bar-builder',
            name: 'Notification Bar Builder',
            elements: [
              { key: 'container', label: 'Announcement Strip', defaults: mk({ bg: '#0f172a', radius: 10, padding: 12, borderWidth: 0, shadow: 'none' }) },
              { key: 'badge', label: 'Alert Pill', defaults: mk({ text: 'TODAY ONLY', fontSize: 10, fontWeight: '900', textTransform: 'uppercase', color: '#0f172a', bg: '#FDD221', radius: 999, padding: 5, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Announcement Text', defaults: mk({ text: 'FLASH SALE: Extra 20% off Fashion stores with code DEAL20', fontSize: 13, fontWeight: '700', color: '#ffffff', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Sub-note', defaults: mk({ text: 'Valid on orders above ₹1,499', fontSize: 12, fontWeight: '500', color: '#cbd5e1', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Bar Link CTA', defaults: mk({ text: 'Shop Fashion →', fontSize: 12, fontWeight: '800', color: '#FF5F2E', bg: 'transparent', padding: 4, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'side-elements',
            name: 'Side Elements Builder',
            elements: [
              { key: 'container', label: 'Sidebar Widget Card', defaults: mk({ bg: '#ffffff', radius: 14, padding: 18, borderWidth: 1, borderColor: '#e5e7eb' }) },
              { key: 'badge', label: 'Widget Tag', defaults: mk({ text: 'TOP RATED', fontSize: 10, fontWeight: '800', textTransform: 'uppercase', color: '#047857', bg: '#e8fdf3', radius: 6, padding: 5, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Widget Title', defaults: mk({ text: 'Deal of the Day', fontSize: 16, fontWeight: '800', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Widget Description', defaults: mk({ text: 'Highest upvoted offer verified in the last 60 minutes.', fontSize: 12, fontWeight: '500', color: '#6b7280', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Widget Button', defaults: mk({ text: 'Claim Offer', fontSize: 12, fontWeight: '800', color: '#ffffff', bg: '#3800FF', radius: 8, padding: 10, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'hero-builder',
            name: 'Hero Section Builder',
            elements: [
              { key: 'container', label: 'Hero Banner', defaults: mk({ bg: '#0f172a', radius: 22, padding: 32, borderWidth: 0, shadow: '0 16px 36px rgba(15,23,42,0.16)' }) },
              { key: 'badge', label: 'Hero Eyebrow', defaults: mk({ text: 'DEALSTRY EXCLUSIVE SPOTLIGHT', fontSize: 11, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', color: '#ffa58b', bg: '#261714', radius: 999, padding: 6, borderWidth: 1, borderColor: '#FF5F2E', shadow: 'none' }) },
              { key: 'heading', label: 'Hero Headline', defaults: mk({ text: 'Flat ₹750 Off + Extra 20% Cashback', fontSize: 28, fontWeight: '900', lineHeight: 1.2, color: '#ffffff', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Hero Subcopy', defaults: mk({ text: 'Valid across top Fashion & Electronics brands with instant code verification.', fontSize: 14, fontWeight: '500', color: '#cbd5e1', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Hero CTA Button', defaults: mk({ text: 'Show Coupon Code →', fontSize: 14, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 12, padding: 14, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'deal-detail-builder',
            name: 'Deal Detail Page Builder',
            elements: [
              { key: 'container', label: 'Detail Card Shell', defaults: mk({ bg: '#ffffff', radius: 18, padding: 24, borderWidth: 1, borderColor: '#e5e7eb' }) },
              { key: 'badge', label: 'Store Verified Tag', defaults: mk({ text: '98% VERIFIED STORE', fontSize: 11, fontWeight: '800', color: '#047857', bg: '#e8fdf3', radius: 999, padding: 6, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Product Headline', defaults: mk({ text: 'Apple AirPods Pro (2nd Gen, USB-C)', fontSize: 22, fontWeight: '900', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Savings Breakdown', defaults: mk({ text: '₹18,490  ·  You save ₹6,410 (26% OFF)', fontSize: 14, fontWeight: '700', color: '#047857', bg: '#f9fafb', radius: 10, padding: 10, borderWidth: 1, borderColor: '#e5e7eb', shadow: 'none' }) },
              { key: 'cta', label: 'Merchant Redirect CTA', defaults: mk({ text: 'Grab Deal on Amazon →', fontSize: 14, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 12, padding: 14, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'newsletter-popup',
            name: 'Newsletter Popup Builder',
            elements: [
              { key: 'container', label: 'Popup Modal Card', defaults: mk({ bg: '#ffffff', radius: 20, padding: 28, borderWidth: 1, borderColor: '#e5e7eb', shadow: '0 16px 36px rgba(15,23,42,0.16)' }) },
              { key: 'badge', label: 'VIP Club Tag', defaults: mk({ text: 'DEALSTRY VIP ALERTS', fontSize: 11, fontWeight: '800', textTransform: 'uppercase', color: '#3800FF', bg: '#f4f0ff', radius: 999, padding: 6, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Popup Headline', defaults: mk({ text: 'Never Miss a Flash Loot Drop Again', fontSize: 22, fontWeight: '900', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Popup Subtext', defaults: mk({ text: 'Join 50,000+ smart shoppers getting verified price alerts.', fontSize: 13, fontWeight: '500', color: '#6b7280', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Join Button', defaults: mk({ text: 'Send Me Deals →', fontSize: 13, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 10, padding: 12, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'breadcrumbs-builder',
            name: 'Breadcrumbs Builder',
            elements: [
              { key: 'container', label: 'Breadcrumb Bar', defaults: mk({ bg: '#ffffff', radius: 10, padding: 12, borderWidth: 1, borderColor: '#e5e7eb', shadow: 'none' }) },
              { key: 'badge', label: 'Root Item', defaults: mk({ text: 'Home', fontSize: 12, fontWeight: '700', color: '#FF5F2E', bg: '#fff4f0', radius: 6, padding: 5, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Category Segment', defaults: mk({ text: 'Electronics / Audio', fontSize: 12, fontWeight: '600', color: '#6b7280', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Current Page Label', defaults: mk({ text: 'Sony WH-1000XM5', fontSize: 12, fontWeight: '800', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Back Action', defaults: mk({ text: '← All Deals', fontSize: 12, fontWeight: '700', color: '#3800FF', bg: '#f4f0ff', radius: 6, padding: 6, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'countdown-builder',
            name: 'Countdown Timer Builder',
            elements: [
              { key: 'container', label: 'Timer Strip', defaults: mk({ bg: '#111827', radius: 14, padding: 18, borderWidth: 1, borderColor: '#374151' }) },
              { key: 'badge', label: 'Urgency Tag', defaults: mk({ text: 'ENDS IN', fontSize: 10, fontWeight: '900', textTransform: 'uppercase', color: '#111827', bg: '#FDD221', radius: 999, padding: 5, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Timer Digits', defaults: mk({ text: '02h : 44m : 19s', fontFamily: 'JetBrains Mono, monospace', fontSize: 22, fontWeight: '900', color: '#ffffff', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Timer Caption', defaults: mk({ text: 'Flash pricing expires automatically when timer hits zero', fontSize: 12, fontWeight: '500', color: '#9ca3af', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Timer CTA', defaults: mk({ text: 'Lock Price →', fontSize: 12, fontWeight: '800', color: '#ffffff', bg: '#FF5F2E', radius: 8, padding: 10, borderWidth: 0, shadow: 'none' }) },
            ],
          },
          {
            id: 'grid-list-builder',
            name: 'Deal Grid / List Builder',
            elements: [
              { key: 'container', label: 'Grid Wrapper', defaults: mk({ bg: '#f9fafb', radius: 16, padding: 20, borderWidth: 1, borderColor: '#e5e7eb', shadow: 'none' }) },
              { key: 'badge', label: 'View Mode Badge', defaults: mk({ text: 'GRID · 3 COLUMNS', fontSize: 10, fontWeight: '800', textTransform: 'uppercase', color: '#3800FF', bg: '#e4dcff', radius: 6, padding: 5, borderWidth: 0, shadow: 'none' }) },
              { key: 'heading', label: 'Feed Header', defaults: mk({ text: 'All Verified Deals (24)', fontSize: 18, fontWeight: '800', color: '#111827', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'subtitle', label: 'Sort & Filter Info', defaults: mk({ text: 'Sorted by Community Upvotes & Highest Discount', fontSize: 12, fontWeight: '500', color: '#6b7280', bg: 'transparent', padding: 0, borderWidth: 0, shadow: 'none' }) },
              { key: 'cta', label: 'Load More Button', defaults: mk({ text: 'Load More Deals', fontSize: 13, fontWeight: '800', color: '#111827', bg: '#ffffff', radius: 10, padding: 11, borderWidth: 1, borderColor: '#d1d5db', shadow: 'none' }) },
            ],
          },
        ];

        const cloneDefaults = (): Record<string, Record<string, ElStyle>> => {
          const out: Record<string, Record<string, ElStyle>> = {};
          BASE_SECTIONS.forEach((sec) => {
            out[sec.id] = {};
            sec.elements.forEach((el) => { out[sec.id][el.key] = { ...el.defaults }; });
          });
          return out;
        };

        let state = cloneDefaults();
        try {
          const raw = localStorage.getItem('dealstry_extreme_builder_styles');
          if (raw) {
            const parsed = JSON.parse(raw);
            Object.keys(state).forEach((secId) => {
              if (parsed[secId]) {
                Object.keys(state[secId]).forEach((elKey) => {
                  if (parsed[secId][elKey]) state[secId][elKey] = { ...state[secId][elKey], ...parsed[secId][elKey] };
                });
              }
            });
          }
        } catch (_) {}

        let activeSecId = 'homepage';
        let activeElKey = 'heading';
        let vpMode: 'desktop' | 'tablet' | 'mobile' = 'desktop';

        const escX = (v: string) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
        const cssFor = (st: ElStyle, inlineBlock = false) =>
          `display:${!st.visible ? 'none' : inlineBlock ? 'inline-block' : 'block'};font-family:${st.fontFamily};font-size:${st.fontSize}px;font-weight:${st.fontWeight};letter-spacing:${st.letterSpacing}px;line-height:${st.lineHeight};text-transform:${st.textTransform};color:${st.color};background:${st.bg};border-radius:${st.radius}px;padding:${st.padding}px;border:${st.borderWidth}px solid ${st.borderColor};box-shadow:${st.shadow};cursor:pointer;transition:outline 0.12s ease;`;

        const syncSwatches = () => {
          const sw = xbPage.querySelector<HTMLElement>('#xb-brand-swatches');
          if (!sw) return;
          const colors = ['#FF5F2E', '#3800FF', '#047857', '#111827', '#4B5563', '#FFFFFF'];
          sw.innerHTML = colors.map((c) => `<button type="button" class="xb-swatch" data-swatch="${c}" title="Apply ${c} to Text Color" style="width:18px;height:18px;border-radius:999px;background:${c};border:1px solid #cbd5e1;cursor:pointer;"></button>`).join('');
        };

        const renderSectionPills = () => {
          const wrap = xbPage.querySelector<HTMLElement>('#xb-section-pills');
          if (!wrap) return;
          wrap.innerHTML = BASE_SECTIONS.map((s) => {
            const act = s.id === activeSecId;
            return `<button type="button" class="btn btn-sm xb-sec-pill ${act ? 'btn-primary' : 'btn-outline'}" data-xb-sec="${s.id}" style="font-size:12px;">${escX(s.name)}</button>`;
          }).join('');
        };

        const renderElementChips = () => {
          const sec = BASE_SECTIONS.find((s) => s.id === activeSecId) || BASE_SECTIONS[0];
          const titleEl = xbPage.querySelector<HTMLElement>('#xb-inspector-section-title');
          if (titleEl) titleEl.textContent = sec.name;
          const chips = xbPage.querySelector<HTMLElement>('#xb-element-chips');
          if (!chips) return;
          chips.innerHTML = sec.elements.map((e) => {
            const act = e.key === activeElKey;
            return `<button type="button" class="btn btn-sm xb-el-chip ${act ? 'btn-primary' : 'btn-outline'}" data-xb-el="${e.key}" style="font-size:11.5px;padding:5px 10px;">${escX(e.label)}</button>`;
          }).join('');
        };

        const loadInspector = () => {
          const st = state[activeSecId][activeElKey];
          if (!st) return;
          const setVal = (id: string, val: string) => { const el = xbPage.querySelector<HTMLInputElement | HTMLSelectElement>(id); if (el) el.value = val; };
          const setTxt = (id: string, val: string) => { const el = xbPage.querySelector<HTMLElement>(id); if (el) el.textContent = val; };
          const visCb = xbPage.querySelector<HTMLInputElement>('#xb-el-visible');
          if (visCb) visCb.checked = st.visible !== false;
          const textGroup = xbPage.querySelector<HTMLElement>('#xb-text-group');
          if (textGroup) textGroup.style.display = activeElKey === 'container' ? 'none' : 'block';
          setVal('#xb-el-text', st.text || '');
          setVal('#xb-font-family', st.fontFamily);
          setVal('#xb-font-weight', st.fontWeight);
          setVal('#xb-font-size', String(st.fontSize));
          setTxt('#xb-val-font-size', `${st.fontSize}px`);
          setVal('#xb-letter-spacing', String(st.letterSpacing));
          setTxt('#xb-val-letter-spacing', `${st.letterSpacing}px`);
          setVal('#xb-line-height', String(st.lineHeight));
          setTxt('#xb-val-line-height', String(st.lineHeight));
          setVal('#xb-text-transform', st.textTransform);
          const safeColor = st.color.startsWith('#') ? st.color : '#111827';
          const safeBg = st.bg.startsWith('#') ? st.bg : '#ffffff';
          const safeBorder = st.borderColor.startsWith('#') ? st.borderColor : '#e5e7eb';
          setVal('#xb-color', safeColor);
          setVal('#xb-color-hex', st.color);
          setVal('#xb-bg', safeBg);
          setVal('#xb-bg-hex', st.bg);
          setVal('#xb-radius', String(st.radius));
          setTxt('#xb-val-radius', `${st.radius}px`);
          setVal('#xb-padding', String(st.padding));
          setTxt('#xb-val-padding', `${st.padding}px`);
          setVal('#xb-border-width', String(st.borderWidth));
          setVal('#xb-border-color', safeBorder);
          setVal('#xb-shadow', st.shadow);
        };

        const renderPreview = () => {
          const stage = xbPage.querySelector<HTMLElement>('#xb-preview-stage');
          if (!stage) return;
          stage.style.maxWidth = vpMode === 'mobile' ? '360px' : vpMode === 'tablet' ? '560px' : '100%';
          const s = state[activeSecId];
          const hl = (key: string) => activeElKey === key ? 'outline:2px dashed #FF5F2E;outline-offset:3px;' : '';
          stage.innerHTML = `
            <div data-xb-pick="container" style="${cssFor(s.container)}${hl('container')}">
              <div style="margin-bottom:12px;">
                <span data-xb-pick="badge" style="${cssFor(s.badge, true)}${hl('badge')}">${escX(s.badge.text || '')}</span>
              </div>
              <div data-xb-pick="heading" style="${cssFor(s.heading)}${hl('heading')}margin-bottom:8px;">${escX(s.heading.text || '')}</div>
              <div data-xb-pick="subtitle" style="${cssFor(s.subtitle)}${hl('subtitle')}margin-bottom:16px;">${escX(s.subtitle.text || '')}</div>
              <div>
                <span data-xb-pick="cta" style="${cssFor(s.cta, true)}${hl('cta')}">${escX(s.cta.text || '')}</span>
              </div>
            </div>
          `;
        };

        const bindControl = (id: string, evt: 'input' | 'change', fn: (val: string) => void) => {
          const el = xbPage.querySelector<HTMLInputElement | HTMLSelectElement>(id);
          el?.addEventListener(evt, () => { fn(el.value); renderPreview(); });
        };

        bindControl('#xb-el-text', 'input', (v) => { state[activeSecId][activeElKey].text = v; });
        bindControl('#xb-font-family', 'change', (v) => { state[activeSecId][activeElKey].fontFamily = v; });
        bindControl('#xb-font-weight', 'change', (v) => { state[activeSecId][activeElKey].fontWeight = v; });
        bindControl('#xb-font-size', 'input', (v) => {
          state[activeSecId][activeElKey].fontSize = Number(v);
          const lbl = xbPage.querySelector('#xb-val-font-size'); if (lbl) lbl.textContent = `${v}px`;
        });
        bindControl('#xb-letter-spacing', 'input', (v) => {
          state[activeSecId][activeElKey].letterSpacing = Number(v);
          const lbl = xbPage.querySelector('#xb-val-letter-spacing'); if (lbl) lbl.textContent = `${v}px`;
        });
        bindControl('#xb-line-height', 'input', (v) => {
          state[activeSecId][activeElKey].lineHeight = Number(v);
          const lbl = xbPage.querySelector('#xb-val-line-height'); if (lbl) lbl.textContent = v;
        });
        bindControl('#xb-text-transform', 'change', (v) => { state[activeSecId][activeElKey].textTransform = v; });
        bindControl('#xb-color', 'input', (v) => {
          state[activeSecId][activeElKey].color = v;
          const h = xbPage.querySelector<HTMLInputElement>('#xb-color-hex'); if (h) h.value = v;
        });
        bindControl('#xb-color-hex', 'input', (v) => {
          state[activeSecId][activeElKey].color = v;
          if (/^#[0-9a-fA-F]{6}$/.test(v)) { const c = xbPage.querySelector<HTMLInputElement>('#xb-color'); if (c) c.value = v; }
        });
        bindControl('#xb-bg', 'input', (v) => {
          state[activeSecId][activeElKey].bg = v;
          const h = xbPage.querySelector<HTMLInputElement>('#xb-bg-hex'); if (h) h.value = v;
        });
        bindControl('#xb-bg-hex', 'input', (v) => {
          state[activeSecId][activeElKey].bg = v;
          if (/^#[0-9a-fA-F]{6}$/.test(v)) { const c = xbPage.querySelector<HTMLInputElement>('#xb-bg'); if (c) c.value = v; }
        });
        bindControl('#xb-radius', 'input', (v) => {
          state[activeSecId][activeElKey].radius = Number(v);
          const lbl = xbPage.querySelector('#xb-val-radius'); if (lbl) lbl.textContent = `${v}px`;
        });
        bindControl('#xb-padding', 'input', (v) => {
          state[activeSecId][activeElKey].padding = Number(v);
          const lbl = xbPage.querySelector('#xb-val-padding'); if (lbl) lbl.textContent = `${v}px`;
        });
        bindControl('#xb-border-width', 'change', (v) => { state[activeSecId][activeElKey].borderWidth = Number(v); });
        bindControl('#xb-border-color', 'input', (v) => { state[activeSecId][activeElKey].borderColor = v; });
        bindControl('#xb-shadow', 'change', (v) => { state[activeSecId][activeElKey].shadow = v; });

        xbPage.querySelector<HTMLInputElement>('#xb-el-visible')?.addEventListener('change', (ev) => {
          state[activeSecId][activeElKey].visible = (ev.target as HTMLInputElement).checked;
          renderPreview();
        });

        xbPage.addEventListener('click', (ev) => {
          const t = ev.target as HTMLElement;
          const secBtn = t.closest<HTMLElement>('.xb-sec-pill');
          if (secBtn?.dataset.xbSec) {
            activeSecId = secBtn.dataset.xbSec;
            activeElKey = 'heading';
            renderSectionPills();
            renderElementChips();
            loadInspector();
            renderPreview();
            return;
          }
          const elBtn = t.closest<HTMLElement>('.xb-el-chip');
          if (elBtn?.dataset.xbEl) {
            activeElKey = elBtn.dataset.xbEl;
            renderElementChips();
            loadInspector();
            renderPreview();
            return;
          }
          const pick = t.closest<HTMLElement>('[data-xb-pick]');
          if (pick?.dataset.xbPick) {
            ev.stopPropagation();
            activeElKey = pick.dataset.xbPick;
            renderElementChips();
            loadInspector();
            renderPreview();
            return;
          }
          const sw = t.closest<HTMLElement>('.xb-swatch');
          if (sw?.dataset.swatch) {
            const c = sw.dataset.swatch;
            state[activeSecId][activeElKey].color = c;
            loadInspector();
            renderPreview();
            return;
          }
          const vp = t.closest<HTMLElement>('.xb-vp-btn');
          if (vp?.dataset.vp) {
            vpMode = vp.dataset.vp as any;
            xbPage.querySelectorAll<HTMLElement>('.xb-vp-btn').forEach((b) => {
              const act = b.dataset.vp === vpMode;
              b.style.background = act ? '#fff' : 'transparent';
              b.style.color = act ? 'var(--n900)' : 'var(--n600)';
              b.style.boxShadow = act ? 'var(--shadow-sm)' : 'none';
            });
            renderPreview();
            return;
          }
          if (t.closest('#btn-xb-open-dedicated')) {
            navigateTo(activeSecId);
            return;
          }
          if (t.closest('#btn-xb-save')) {
            try { localStorage.setItem('dealstry_extreme_builder_styles', JSON.stringify(state)); } catch (_) {}
            showToast(`Saved ${BASE_SECTIONS.find((s) => s.id === activeSecId)?.name || 'section'} styles`, 'success');
            return;
          }
          if (t.closest('#btn-xb-reset')) {
            const fresh = cloneDefaults();
            state[activeSecId] = fresh[activeSecId];
            try { localStorage.setItem('dealstry_extreme_builder_styles', JSON.stringify(state)); } catch (_) {}
            loadInspector();
            renderPreview();
            showToast('Section reset to Dealstry defaults', 'success');
            return;
          }
          if (t.closest('#btn-xb-copy-css')) {
            const s = state[activeSecId];
            const cssOut = Object.entries(s).map(([k, v]) => `.ds-${activeSecId}-${k} {\n  font-family: ${v.fontFamily};\n  font-size: ${v.fontSize}px;\n  font-weight: ${v.fontWeight};\n  letter-spacing: ${v.letterSpacing}px;\n  line-height: ${v.lineHeight};\n  text-transform: ${v.textTransform};\n  color: ${v.color};\n  background: ${v.bg};\n  border-radius: ${v.radius}px;\n  padding: ${v.padding}px;\n  border: ${v.borderWidth}px solid ${v.borderColor};\n  box-shadow: ${v.shadow};\n}`).join('\n\n');
            navigator.clipboard?.writeText(cssOut).catch(() => {});
            showToast('Copied generated CSS for section!', 'success');
          }
        });

        syncSwatches();
        renderSectionPills();
        renderElementChips();
        loadInspector();
        renderPreview();
      };
      initExtremeAllBuilders();

      const initHomepageBuilder = () => {
        const hpPage = container.querySelector<HTMLElement>('#page-homepage');
        if (!hpPage || hpPage.dataset.hpReady === 'true') return;
        hpPage.dataset.hpReady = 'true';

        // 1. Live Hero Banner preview sync
        const heroInputs = hpPage.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('.panel:first-child input, .panel:first-child textarea, .panel:first-child select');
        const heroPreviewBox = hpPage.querySelector<HTMLElement>('.panel:first-child [style*="linear-gradient"]');
        const syncHeroPreview = () => {
          if (!heroPreviewBox) return;
          const headline = (heroInputs[0] as HTMLInputElement)?.value || 'Discover Amazing Deals Every Day';
          const sub = (heroInputs[1] as HTMLTextAreaElement)?.value || '';
          const cta = (heroInputs[2] as HTMLInputElement)?.value || 'Browse Deals';
          const kids = heroPreviewBox.children;
          if (kids[0]) kids[0].textContent = headline;
          if (kids[1]) kids[1].textContent = sub;
          if (kids[2] && kids[2].firstChild) kids[2].firstChild.textContent = cta + ' ';
        };
        heroInputs.forEach((inp) => inp.addEventListener('input', syncHeroPreview));

        // 2. Section Editor Panel for all 6 .drag-item rows
        type HpSecCfg = { title: string; sub: string; limit: number; layout: string; bg: string; accent: string };
        const DEFAULT_SECS: Record<string, HpSecCfg> = {
          'Hero Banner': { title: 'Hero Banner', sub: 'Main headline and CTA button', limit: 1, layout: 'Full Hero Banner', bg: '#0f172a', accent: '#FF5F2E' },
          'Trending Deals': { title: 'Trending Deals', sub: 'Shows 8 most-viewed deals in a grid', limit: 8, layout: '4-Column Grid', bg: '#ffffff', accent: '#FF5F2E' },
          'Hot Coupons': { title: 'Hot Coupons', sub: 'Featured coupons with copy-to-clipboard', limit: 6, layout: '3-Column Grid', bg: '#ffffff', accent: '#3800FF' },
          'Top Stores': { title: 'Top Stores', sub: 'Showcase 6 featured stores with logos', limit: 6, layout: 'Logo Strip', bg: '#ffffff', accent: '#047857' },
          "Editor's Picks": { title: "Editor's Picks", sub: 'Hand-curated deals chosen by editors', limit: 4, layout: 'Featured Row', bg: '#fff4f0', accent: '#FF5F2E' },
          'Newsletter Signup': { title: 'Newsletter Signup', sub: 'Email capture form for deal alerts', limit: 1, layout: 'Banner Card', bg: '#111827', accent: '#FDD221' },
        };
        let secConfigs: Record<string, HpSecCfg> = { ...DEFAULT_SECS };
        try {
          const saved = localStorage.getItem('dealstry_homepage_sections');
          if (saved) secConfigs = { ...DEFAULT_SECS, ...JSON.parse(saved) };
        } catch (_) {}

        const dragList = hpPage.querySelector<HTMLElement>('.drag-list');
        const sectionsPanel = dragList?.closest<HTMLElement>('.panel');
        let editorPanel = hpPage.querySelector<HTMLElement>('#hp-section-editor-panel');
        if (!editorPanel && sectionsPanel) {
          editorPanel = document.createElement('div');
          editorPanel.id = 'hp-section-editor-panel';
          editorPanel.className = 'panel';
          editorPanel.style.display = 'none';
          editorPanel.style.marginTop = '20px';
          editorPanel.style.border = '2px solid var(--primary)';
          editorPanel.innerHTML = `
            <div class="panel-head">
              <div>
                <h3 id="hp-ed-heading">Edit Section</h3>
                <p>Customize section title, subtitle, item limit, layout, and colors</p>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="hp-ed-close">Close ×</button>
            </div>
            <div class="panel-body">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">Section Title</label>
                  <input type="text" class="form-input" id="hp-ed-title" />
                </div>
                <div class="form-group">
                  <label class="form-label">Items / Limit</label>
                  <input type="number" class="form-input" id="hp-ed-limit" min="1" max="24" />
                </div>
                <div class="form-group form-grid-full">
                  <label class="form-label">Subtitle / Description</label>
                  <input type="text" class="form-input" id="hp-ed-sub" />
                </div>
                <div class="form-group">
                  <label class="form-label">Layout Style</label>
                  <select class="form-select" id="hp-ed-layout">
                    <option value="Full Hero Banner">Full Hero Banner</option>
                    <option value="4-Column Grid">4-Column Grid</option>
                    <option value="3-Column Grid">3-Column Grid</option>
                    <option value="Logo Strip">Logo Strip</option>
                    <option value="Featured Row">Featured Row</option>
                    <option value="Banner Card">Banner Card</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Section Accent &amp; Background</label>
                  <div style="display:flex;gap:8px;align-items:center;">
                    <input type="color" id="hp-ed-accent" value="#FF5F2E" title="Accent Color" style="width:38px;height:36px;border:1px solid var(--n200);border-radius:8px;padding:2px;background:#fff;cursor:pointer;" />
                    <input type="color" id="hp-ed-bg" value="#ffffff" title="Background Color" style="width:38px;height:36px;border:1px solid var(--n200);border-radius:8px;padding:2px;background:#fff;cursor:pointer;" />
                  </div>
                </div>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
                <button type="button" class="btn btn-primary btn-sm" id="hp-ed-save">Save Section Changes</button>
              </div>
            </div>
          `;
          sectionsPanel.insertAdjacentElement('afterend', editorPanel);
        }

        let activeDragRow: HTMLElement | null = null;
        let activeSecKey = '';

        hpPage.addEventListener('click', (ev) => {
          const t = ev.target as HTMLElement;
          const editBtn = t.closest<HTMLElement>('.drag-item .row-action-btn.edit');
          if (editBtn) {
            ev.preventDefault();
            const row = editBtn.closest<HTMLElement>('.drag-item');
            if (!row || !editorPanel) return;
            activeDragRow = row;
            const rawTitle = row.querySelector('.drag-item-title')?.textContent?.trim() || 'Section';
            activeSecKey = (row.dataset.secKey || rawTitle);
            row.dataset.secKey = activeSecKey;
            const cfg = secConfigs[activeSecKey] || {
              title: rawTitle,
              sub: row.querySelector('.drag-item-sub')?.textContent?.trim() || '',
              limit: 8,
              layout: '4-Column Grid',
              bg: '#ffffff',
              accent: '#FF5F2E',
            };
            const setV = (id: string, v: string) => { const el = editorPanel!.querySelector<HTMLInputElement | HTMLSelectElement>(id); if (el) el.value = v; };
            const hdr = editorPanel.querySelector<HTMLElement>('#hp-ed-heading');
            if (hdr) hdr.textContent = `Editing: ${cfg.title}`;
            setV('#hp-ed-title', cfg.title);
            setV('#hp-ed-sub', cfg.sub);
            setV('#hp-ed-limit', String(cfg.limit));
            setV('#hp-ed-layout', cfg.layout);
            setV('#hp-ed-accent', cfg.accent);
            setV('#hp-ed-bg', cfg.bg);
            editorPanel.style.display = 'block';
            editorPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            return;
          }

          if (t.closest('#hp-ed-close') && editorPanel) {
            editorPanel.style.display = 'none';
            return;
          }

          if (t.closest('#hp-ed-save') && editorPanel && activeDragRow) {
            const getV = (id: string) => editorPanel!.querySelector<HTMLInputElement | HTMLSelectElement>(id)?.value || '';
            const updated: HpSecCfg = {
              title: getV('#hp-ed-title').trim() || activeSecKey,
              sub: getV('#hp-ed-sub').trim(),
              limit: Math.max(1, parseInt(getV('#hp-ed-limit') || '8', 10)),
              layout: getV('#hp-ed-layout'),
              accent: getV('#hp-ed-accent') || '#FF5F2E',
              bg: getV('#hp-ed-bg') || '#ffffff',
            };
            secConfigs[activeSecKey] = updated;
            try { localStorage.setItem('dealstry_homepage_sections', JSON.stringify(secConfigs)); } catch (_) {}
            const tEl = activeDragRow.querySelector('.drag-item-title');
            const sEl = activeDragRow.querySelector('.drag-item-sub');
            if (tEl) tEl.textContent = updated.title;
            if (sEl) sEl.textContent = updated.sub;
            const hdr = editorPanel.querySelector<HTMLElement>('#hp-ed-heading');
            if (hdr) hdr.textContent = `Editing: ${updated.title}`;
            showToast(`Updated "${updated.title}" section`, 'success');
            return;
          }

          if (t.closest('.page-head-actions .btn-primary')) {
            try { localStorage.setItem('dealstry_homepage_sections', JSON.stringify(secConfigs)); } catch (_) {}
            showToast('Homepage layout saved!', 'success');
            return;
          }

          if (t.closest('.page-head-actions .btn-outline')) {
            secConfigs = { ...DEFAULT_SECS };
            try { localStorage.removeItem('dealstry_homepage_sections'); } catch (_) {}
            hpPage.querySelectorAll<HTMLElement>('.drag-item').forEach((row) => {
              const key = row.dataset.secKey || row.querySelector('.drag-item-title')?.textContent?.trim() || '';
              if (DEFAULT_SECS[key]) {
                const tEl = row.querySelector('.drag-item-title');
                const sEl = row.querySelector('.drag-item-sub');
                if (tEl) tEl.textContent = DEFAULT_SECS[key].title;
                if (sEl) sEl.textContent = DEFAULT_SECS[key].sub;
              }
            });
            if (editorPanel) editorPanel.style.display = 'none';
            showToast('Homepage sections reset to default', 'success');
          }
        });
      };
      initHomepageBuilder();

      const syncCommunitySubmissions = () => {
        const listContainer = container.querySelector<HTMLElement>('#submissions-list-container');
        if (!listContainer) return;
        try {
          const subs = JSON.parse(localStorage.getItem('dealstry_community_submissions') || '[]');
          if (Array.isArray(subs) && subs.length > 0) {
            [...subs].reverse().forEach((sub: any) => {
              const subId = String(sub.id || '');
              if (!subId || listContainer.querySelector(`[data-sub-id="${subId}"]`)) return;
              const status = sub.status === 'approved' ? 'approved' : sub.status === 'rejected' ? 'rejected' : 'pending';
              const newItem = document.createElement('div');
              newItem.className = 'submission-item';
              newItem.dataset.status = status;
              newItem.dataset.subId = subId;
              const priceDisplay = sub.type === 'coupon'
                ? `<span>Code: <strong style="color:var(--primary-600);font-family:var(--font-mono)">${sub.couponCode || 'SAVE'}</strong></span><span>Offer: <strong style="color:var(--n700)">${sub.couponHeadline || 'Promo'}</strong></span>`
                : `<span>Price: <strong style="color:var(--n900)">₹${sub.salePrice || '0'}</strong></span>${sub.mrp ? `<span>MRP: <s style="color:var(--n400)">₹${sub.mrp}</s></span>` : ''}<span>Type: <strong style="color:var(--n700)">Deal</strong></span>`;
              const actionButtons = status === 'approved'
                ? `<span class="badge badge-green" style="font-size:12px;padding:6px 12px;font-weight:700;">Approved &amp; Published</span>`
                : status === 'rejected'
                ? `<span class="badge badge-red" style="font-size:12px;padding:6px 12px;font-weight:700;background:#fee2e2;color:#dc2626;">Rejected &amp; Archived</span>`
                : `<button type="button" class="btn btn-primary btn-sm btn-sub-approve" data-sub-id="${subId}">Approve &amp; Publish</button>
                   <button type="button" class="btn btn-danger btn-sm btn-sub-reject" data-sub-id="${subId}">Reject</button>
                   ${sub.url ? `<a href="${sub.url}" target="_blank" class="btn btn-ghost btn-sm">View Link</a>` : ''}`;
              newItem.innerHTML = `
                <div class="submission-head">
                  <div>
                    <div class="submission-title">${sub.title || 'Community Submission'}</div>
                    <div class="submission-meta">
                      <span>@${sub.username || 'community'}</span>
                      <span>${sub.store || 'Store'}</span>
                      <span>Community Submission</span>
                    </div>
                  </div>
                  <span class="status ${status === 'approved' ? 'status-active' : status === 'rejected' ? 'status-draft' : 'status-pending'}">
                    <span class="status-dot" style="background:${status === 'approved' ? '#10b981' : status === 'rejected' ? '#ef4444' : '#3b82f6'}"></span>
                    ${status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </div>
                <div class="submission-body">${sub.desc || `Submitted by @${sub.username || 'community'} for ${sub.store || 'Dealstry'}.`}</div>
                <div style="display:flex;gap:20px;font-size:12px;color:var(--n500);margin-bottom:12px;">${priceDisplay}</div>
                <div class="submission-actions">${actionButtons}</div>
              `;
              listContainer.prepend(newItem);
            });
          }
          const realPending = listContainer.querySelectorAll('.submission-item[data-status="pending"]').length;
          const pendingStat = container.querySelector<HTMLElement>('#submissions-stat-pending');
          const pendingFilterCount = container.querySelector<HTMLElement>('#submissions-filter-pending-count');
          const navBadge = container.querySelector<HTMLElement>('.nav-item[data-page="submissions"] .nav-badge');
          const panelSubtitle = container.querySelector<HTMLElement>('#submissions-panel-subtitle');
          if (pendingStat) pendingStat.textContent = String(realPending);
          if (pendingFilterCount) pendingFilterCount.textContent = String(realPending);
          if (navBadge) navBadge.textContent = String(realPending);
          if (panelSubtitle) panelSubtitle.textContent = `${realPending} submissions awaiting review`;
        } catch (_) {}
      };
      syncCommunitySubmissions();

      const rewardsPage = container.querySelector<HTMLElement>('#page-rewards');
      if (rewardsPage && rewardsPage.dataset.rewReady !== 'true') {
        rewardsPage.dataset.rewReady = 'true';
        const getPaidRows = (): number[] => {
          try {
            const raw = JSON.parse(localStorage.getItem('dealstry_rewards_paid_rows') || '[]');
            return Array.isArray(raw) ? raw : [];
          } catch (_) {
            return [];
          }
        };
        const applyRewardsState = () => {
          const paidRows = getPaidRows();
          const rows = rewardsPage.querySelectorAll<HTMLTableRowElement>('tbody tr');
          rows.forEach((row, idx) => {
            if (paidRows.includes(idx)) {
              const btn = row.querySelector<HTMLButtonElement>('.rew-approve-btn');
              const badge = row.querySelector<HTMLElement>('.rew-status-badge');
              if (badge) {
                badge.className = 'status status-published rew-status-badge';
                badge.textContent = 'Paid';
              }
              if (btn) {
                btn.disabled = true;
                btn.textContent = 'Paid';
                btn.className = 'btn btn-outline btn-sm';
              }
            }
          });
          const pendingCount = rewardsPage.querySelectorAll('.rew-approve-btn').length;
          const paidTotal = 4250 + paidRows.length * 50;
          const kPend = rewardsPage.querySelector<HTMLElement>('#rew-kpi-pending');
          const kPaid = rewardsPage.querySelector<HTMLElement>('#rew-kpi-paid');
          const navBadge = container.querySelector<HTMLElement>('.nav-item[data-page="rewards"] .nav-badge');
          if (kPend) kPend.textContent = String(pendingCount);
          if (kPaid) kPaid.textContent = `₹${paidTotal.toLocaleString('en-IN')}`;
          if (navBadge) navBadge.textContent = String(pendingCount);
        };
        applyRewardsState();

        rewardsPage.addEventListener('click', (ev) => {
          const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('.rew-approve-btn');
          if (!btn) return;
          const row = btn.closest('tr');
          const rows = Array.from(rewardsPage.querySelectorAll<HTMLTableRowElement>('tbody tr'));
          const rowIdx = row ? rows.indexOf(row) : -1;
          const badge = row?.querySelector<HTMLElement>('.rew-status-badge');
          if (badge) {
            badge.className = 'status status-published rew-status-badge';
            badge.textContent = 'Paid';
          }
          btn.disabled = true;
          btn.textContent = 'Paid';
          btn.className = 'btn btn-outline btn-sm';
          if (rowIdx >= 0) {
            const paidRows = getPaidRows();
            if (!paidRows.includes(rowIdx)) {
              paidRows.push(rowIdx);
              try {
                localStorage.setItem('dealstry_rewards_paid_rows', JSON.stringify(paidRows));
              } catch (_) {}
            }
          }
          applyRewardsState();
          showToast('₹50 payout marked as Paid', 'success');
        });
      }

      // Deep link navigation check after all sub-page controllers are initialized
      const searchParams = new URLSearchParams(window.location.search);
      const initialPage = searchParams.get('page') || searchParams.get('view');
      if (initialPage && titles[initialPage]) {
        navigateTo(initialPage);
      }
    }, 50);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      container.removeEventListener('click', handleClick);
      container.removeEventListener('input', handleInput);
      container.removeEventListener('change', handleChange);
      container.removeEventListener('keydown', handleKeyDown);
      container.removeEventListener('dragover', handleDragOver);
      container.removeEventListener('dragleave', handleDragLeave);
      container.removeEventListener('drop', handleDrop);
    };
  }, []);

  return (
    <div className="admin-wrapper relative min-h-screen bg-[#f1f5f9]">
      
      {/* Load typography fonts */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap"
      />

      {/* Inject exact CSS from admin-dashboard.html */}
      <style dangerouslySetInnerHTML={{ __html: ADMIN_DASHBOARD_CSS }} />

      {/* Persistent Quick Action Bar (Bottom-Right) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 bg-dealstry-neutral-950/90 backdrop-blur-md p-2 rounded-deal-md shadow-deal-lg border border-white/10 text-xs">
        <button
          onClick={() => (window as any).showPage?.('create-store')}
          className="px-3.5 py-2 rounded-deal-sm bg-dealstry-cta hover:bg-dealstry-cta-400 text-black font-black flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          title="Add New Store (Sidebar Remains Visible)"
        >
          <Store className="w-4 h-4" />
          <span>Add Store</span>
        </button>

        <button
          onClick={() => (window as any).showPage?.('create-deal')}
          className="px-3.5 py-2 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          title="Create New Deal (Sidebar Remains Visible)"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Deal Creator</span>
        </button>

        <button
          onClick={() =>setIsSmartImporterOpen(true)}
          className="px-3.5 py-2 rounded-deal-sm bg-dealstry-secondary hover:bg-dealstry-secondary-600 text-white font-extrabold flex items-center gap-1.5 shadow-sm transition-all"
        >
          <DownloadCloud className="w-4 h-4" />
          <span>Smart Importer</span>
        </button>

        <Link
          href="/"
          target="_blank"
          className="px-3 py-2 rounded-deal-sm bg-white/10 hover:bg-white/20 text-white font-bold flex items-center gap-1.5 transition-colors"
          title="Open Consumer Discovery Site"
        >
          <span>View Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-dealstry-cta" />
        </Link>
      </div>

      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 animate-in fade-in slide-in-from-top duration-300">
          <div
            className={`px-4 py-3 rounded-deal-md shadow-deal-lg border flex items-center gap-3 text-xs font-bold ${
              toastMessage.type === 'success'
                ? 'bg-dealstry-neutral-950 text-white border-emerald-500/40'
                : toastMessage.type === 'error'
                ? 'bg-red-950 text-white border-red-500/40'
                : 'bg-dealstry-neutral-900 text-white border-dealstry-secondary/40'
            }`}
          >
            {toastMessage.type === 'success' ? (
              <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-dealstry-secondary flex-shrink-0" />
            )}
            <span>{toastMessage.text}</span>
            <button
              onClick={() =>setToastMessage(null)}
              className="ml-2 text-white/50 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Immediate Global Navigation Script (ensures instant zero-latency page transitions even before hydration) */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.showPage = function(pageId) {
              if (window.__adminNavigateTo) {
                window.__adminNavigateTo(pageId);
                return;
              }
              document.querySelectorAll('.page-section').forEach(function(s) { s.classList.remove('active'); });
              var target = document.getElementById('page-' + pageId);
              if (target) target.classList.add('active');

              var navHighlight = pageId === 'create-store' ? 'stores' : pageId === 'create-deal' ? 'deals' : pageId;
              document.querySelectorAll('.nav-item').forEach(function(n) { n.classList.remove('active'); });
              var navItem = document.querySelector('[data-page=\"' + navHighlight + '\"]');
              if (navItem) navItem.classList.add('active');

              var titles = {
                overview: 'Overview',
                deals: 'Deals Management',
                coupons: 'Coupons Management',
                stores: 'Stores Management',
                brands: 'Brands Management',
                categories: 'Categories Management',
                submissions: 'Submissions Review',
                users: 'User Management',
                homepage: 'Homepage Builder',
                pages: 'Pages Manager',
                analytics: 'Analytics',
                newsletter: 'Newsletter',
                navigation: 'Navigation Menu',
                ads: 'Ad Slots',
                'header-builder': 'Header Builder',
                'footer-builder': 'Footer Builder',
                'deal-card-builder': 'Deal Card Builder',
                'notif-bar-builder': 'Notification Bar Builder',
                'side-elements': 'Side Elements Builder',
                'hero-builder': 'Hero Section Builder',
                'deal-detail-builder': 'Deal Detail Page Builder',
                'newsletter-popup': 'Newsletter Popup Builder',
                'breadcrumbs-builder': 'Breadcrumbs Builder',
                'countdown-builder': 'Countdown Timer Builder',
                'grid-list-builder': 'Deal Grid / List Builder',
                reviews: 'Reviews & Comments',
                calendar: 'Deal Calendar',
                'email-templates': 'Email Templates',
                affiliates: 'Affiliate Links',
                'import-export': 'Import / Export',
                roles: 'Roles & Permissions',
                'audit-log': 'Audit Log',
                settings: 'Site Settings',
                'create-store': 'Add New Merchant Store',
                'create-deal': 'Create New Deal'
              };
              var titleEl = document.getElementById('page-title');
              var crumbEl = document.getElementById('page-crumb');
              if (titleEl) titleEl.textContent = titles[pageId] || 'Dashboard';
              if (crumbEl) {
                if (pageId === 'create-store') {
                  crumbEl.innerHTML = '<span style=\"cursor:pointer;\"onclick=\"showPage(\\'stores\\')\">Stores</span> / Add Store';
                } else if (pageId === 'create-deal') {
                  crumbEl.innerHTML = '<span style=\"cursor:pointer;\"onclick=\"showPage(\\'deals\\')\">Deals</span> / Create Deal';
                } else {
                  crumbEl.textContent = titles[pageId] || 'Overview';
                }
              }
              try {
                var url = new URL(window.location.href);
                if (url.searchParams.get('page') !== pageId) {
                  url.searchParams.set('page', pageId);
                  window.history.pushState({ page: pageId }, '', url.toString());
                }
              } catch(e) {}
              window.scrollTo({ top: 0, behavior: 'smooth' });
            };
          `,
        }}
      />

      {/* Full Admin Dashboard HTML Shell (Sidebar on Left, Split Content on Right) */}
      <StaticDashboardContainer ref={containerRef} />

      {/* Slide-over Modal: Phase 18 Smart Deal Importer Engine */}
      {isSmartImporterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-deal-lg shadow-deal-xl border border-dealstry-neutral-200 p-6 my-auto">
            <button
              onClick={() =>setIsSmartImporterOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-dealstry-neutral-100 text-dealstry-neutral-500 hover:text-dealstry-neutral-900 transition-colors z-10"
              title="Close Smart Importer"
            >
              <X className="w-5 h-5" />
            </button>

            <SmartDealImporter
              onImportToForm={() => {
                setIsSmartImporterOpen(false);
                (window as any).showPage?.('create-deal');
              }}
            />
          </div>
        </div>
      )}

    </div>
  );
}
