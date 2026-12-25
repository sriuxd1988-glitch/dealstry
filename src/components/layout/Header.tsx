'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Flame,
  Tag,
  Store as StoreIcon,
  Sparkles,
  Bell,
  PlusCircle,
  User,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
  Home as HomeIcon,
  BadgeCheck,
  Layers,
  LogOut,
  Gift,
  Zap
} from 'lucide-react';
import { DEALS, STORES } from '@/data/mock-data';
import { formatINR } from '@/lib/utils';
import { getAuthUser, logoutAuthUser, DealstryUser } from '@/lib/auth';
import { LoginModal } from '@/components/layout/LoginModal';
import {
  HeaderSettings,
  DEFAULT_HEADER_SETTINGS,
  HEADER_UPDATED_EVENT,
  getStoredHeaderSettings,
} from '@/data/header-settings';

interface HeaderProps {
  onOpenKarmaModal?: () => void;
  onOpenSubmitModal?: () => void;
}

export function Header({ onOpenKarmaModal, onOpenSubmitModal }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname() || '';
  const [settings, setSettings] = useState<HeaderSettings>(DEFAULT_HEADER_SETTINGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<DealstryUser | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Sync settings and auth
  useEffect(() => {
    setSettings(getStoredHeaderSettings());
    const handleHeaderUpdate = (e: any) => {
      setSettings(e.detail !== undefined ? e.detail : getStoredHeaderSettings());
    };
    window.addEventListener(HEADER_UPDATED_EVENT, handleHeaderUpdate);
    window.addEventListener('storage', handleHeaderUpdate);

    setCurrentUser(getAuthUser());
    const handleAuth = (e: any) => {
      setCurrentUser(e.detail !== undefined ? e.detail : getAuthUser());
    };
    window.addEventListener('dealstry_auth_change', handleAuth);
    window.addEventListener('storage', handleAuth);

    return () => {
      window.removeEventListener(HEADER_UPDATED_EVENT, handleHeaderUpdate);
      window.removeEventListener('storage', handleHeaderUpdate);
      window.removeEventListener('dealstry_auth_change', handleAuth);
      window.removeEventListener('storage', handleAuth);
    };
  }, []);

  const handleSubmitDealClick = () => {
    const user = getAuthUser();
    if (user && user.isLoggedIn) {
      router.push(settings.actions.submitDealUrl || '/submit-deal');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const ICON_MAP: Record<string, React.ElementType> = {
    Home: HomeIcon,
    Flame,
    Tag,
    Store: StoreIcon,
    BadgeCheck,
    Layers,
    Sparkles,
    Gift,
    Zap,
  };

  const navItems = settings.navigation.enabled !== false
    ? (settings.navigation.items || []).filter(item => item.visible !== false).map((item, idx) => ({
        id: item.id || `nav-${item.href}-${idx}`,
        label: item.label,
        href: item.href,
        icon: ICON_MAP[item.icon] || Flame,
        badge: item.badge,
        isActive: pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
      }))
    : [];

  // Close search suggestions on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredDeals = searchQuery.trim() === ''
    ? DEALS.slice(0, 3)
    : DEALS.filter(d => d.title.toLowerCase().includes(searchQuery.toLowerCase()) || d.store.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4);

  const filteredStores = searchQuery.trim() === ''
    ? STORES.slice(0, 4)
    : STORES.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4);

  const isSticky = settings.appearance?.sticky !== false;
  const isBackdrop = settings.appearance?.enableBackdropBlur !== false;

  return (
    <header
      className={`${isSticky ? 'sticky top-0' : 'relative'} z-50 border-b shadow-deal-sm transition-all`}
      style={{
        backgroundColor: settings.appearance?.headerBg || 'rgba(255, 255, 255, 0.95)',
        backdropFilter: isBackdrop ? 'blur(12px)' : 'none',
        borderColor: settings.appearance?.borderColor || '#e2e8f0',
        color: settings.appearance?.textColor || '#0f172a'
      }}
    >
      
      {/* Top Utility Strip */}
      {settings.topBar?.enabled !== false && (
        <div
          className="hidden md:flex text-xs py-1.5 px-6 justify-between items-center border-b"
          style={{
            backgroundColor: settings.topBar?.bgColor || '#0f172a',
            color: settings.topBar?.textColor || '#cbd5e1',
            borderColor: 'rgba(255, 255, 255, 0.1)'
          }}
        >
          <div className="flex items-center gap-3">
            {settings.topBar?.badgeText && (
              <span
                className="inline-flex items-center gap-1.5 font-bold"
                style={{ color: settings.topBar?.badgeDotColor || '#17F989' }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse-glow"
                  style={{ backgroundColor: settings.topBar?.badgeDotColor || '#17F989' }}
                ></span>
                {settings.topBar.badgeText}
              </span>
            )}
            {settings.topBar?.message && (
              <>
                <span className="text-neutral-500">|</span>
                <span>{settings.topBar.message}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-4">
            {settings.topBar?.showStreak !== false && (
              <button
                onClick={onOpenKarmaModal}
                className="inline-flex items-center gap-1.5 hover:text-white font-bold transition-colors"
                style={{ color: settings.appearance?.accentColor || '#FDD221' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{(settings.topBar?.streakText || 'Daily Streak: Day 4 (+50 Karma)').replace(/[\u{1F1E0}-\u{1FAFF}\uFE0F]/gu, '').trim()}</span>
              </button>
            )}
            {(settings.topBar?.links || []).map((lnk, idx) => (
              <React.Fragment key={idx}>
                <span className="text-neutral-500">|</span>
                <Link
                  href={lnk.url}
                  className={`font-semibold transition-colors hover:text-white ${
                    lnk.highlight ? 'text-dealstry-primary-400 font-bold' : 'text-neutral-400'
                  }`}
                >
                  {lnk.label}
                </Link>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Main Navigation Bar */}
      <div
        className="mx-auto px-4 sm:px-6 lg:px-8"
        style={{
          maxWidth: settings.appearance?.maxWidth === 'full' ? '100%' : settings.appearance?.maxWidth === '1280px' ? '1280px' : '1480px'
        }}
      >
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Identity */}
          <Link href={settings.brand?.homeUrl || '/'} className="flex flex-col items-start flex-shrink-0 group">
            <img
              src="/dealstry-logo.png"
              alt={settings.brand?.logoText || 'Dealstry'}
              className="h-9 sm:h-10 w-auto object-contain group-hover:scale-[1.02] transition-transform"
            />
            {settings.brand?.subText && (
              <span className="block text-[9.5px] font-extrabold tracking-widest uppercase text-dealstry-neutral-500 mt-0.5 pl-12">
                {settings.brand.subText}
              </span>
            )}
          </Link>

          {/* Interactive Live Search Input with Suggestions Popover */}
          {settings.search?.enabled !== false && (
            <div ref={searchRef} className="flex-1 max-w-xl relative hidden md:block">
              <div className={`relative flex items-center bg-dealstry-neutral-100 rounded-deal-full border transition-all ${
                isSearchFocused ? 'border-dealstry-primary ring-2 ring-dealstry-primary/20 bg-white shadow-deal-md' : 'border-dealstry-neutral-200'
              }`}>
                {settings.search?.showCategoryDropdown && (
                  <button
                    type="button"
                    className="flex items-center gap-1 pl-3 pr-2 py-1 text-xs font-bold text-dealstry-neutral-600 border-r border-dealstry-neutral-300 hover:text-dealstry-neutral-900"
                  >
                    <span>All</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                )}
                <Search className="w-4 h-4 text-dealstry-neutral-400 ml-4 flex-shrink-0" />
                <input
                  type="text"
                  placeholder={settings.search?.placeholder || "Search loot deals, coupons, stores (e.g. Sony, Myntra, Shoes)..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      e.preventDefault();
                      setIsSearchFocused(false);
                      router.push(`/deals?search=${encodeURIComponent(searchQuery.trim())}`);
                    }
                  }}
                  className="w-full py-2.5 px-3 bg-transparent text-sm text-dealstry-neutral-900 placeholder-dealstry-neutral-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="p-1 mr-2 text-dealstry-neutral-400 hover:text-dealstry-neutral-600 rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                {settings.search?.showKbdShortcut !== false && (
                  <div className="hidden lg:flex items-center pr-3">
                    <kbd className="px-2 py-0.5 text-[10px] font-mono font-bold text-dealstry-neutral-500 bg-dealstry-neutral-200 rounded border border-dealstry-neutral-300">
                      {settings.search?.kbdShortcut || '⌘K'}
                    </kbd>
                  </div>
                )}
              </div>

              {/* Live Autocomplete Popover */}
              {isSearchFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-deal-md border border-dealstry-neutral-200 shadow-deal-lg p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="mb-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-dealstry-neutral-400">
                      {searchQuery ? 'Matching Stores' : 'Trending Stores'}
                    </span>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      {filteredStores.map(store => (
                        <Link
                          key={store.id}
                          href={`/deals?store=${store.slug}`}
                          onClick={() => setIsSearchFocused(false)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-deal-full bg-dealstry-neutral-100 hover:bg-dealstry-primary-50 text-xs font-bold text-dealstry-neutral-700 hover:text-dealstry-primary transition-colors"
                        >
                          <span>{store.name}</span>
                          <span className="text-[10px] text-dealstry-neutral-400">({store.dealCount})</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-dealstry-neutral-400">
                      {searchQuery ? 'Top Deal Results' : 'Trending Loot Drops Today'}
                    </span>
                    <div className="space-y-2 mt-2">
                      {filteredDeals.map(deal => (
                        <Link
                          key={deal.id}
                          href={`/deals/${deal.slug}`}
                          onClick={() => setIsSearchFocused(false)}
                          className="flex items-center justify-between p-2 rounded-deal-sm hover:bg-dealstry-neutral-50 transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={deal.image}
                              alt={deal.title}
                              className="w-10 h-10 rounded-deal-sm object-cover border border-dealstry-neutral-200"
                            />
                            <div>
                              <h4 className="text-xs font-bold text-dealstry-neutral-900 group-hover:text-dealstry-primary line-clamp-1">
                                {deal.title}
                              </h4>
                              <div className="flex items-center gap-2 text-[11px] text-dealstry-neutral-500">
                                <span className="font-semibold text-dealstry-neutral-700">{deal.store.name}</span>
                                <span>•</span>
                                <span className="text-dealstry-primary-600 font-extrabold">{deal.discountPercentage}% OFF</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-extrabold text-dealstry-neutral-900 block">
                              {formatINR(deal.currentPrice)}
                            </span>
                            <span className="text-[10px] line-through text-dealstry-neutral-400">
                              {formatINR(deal.mrp)}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-dealstry-neutral-100 flex justify-between items-center text-xs">
                    <span className="text-dealstry-neutral-400">Press <strong>Enter</strong> to view all results</span>
                    <Link
                      href={`/deals?search=${encodeURIComponent(searchQuery)}`}
                      onClick={() => setIsSearchFocused(false)}
                      className="font-bold text-dealstry-primary hover:underline"
                    >
                      View All Deals &rarr;
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            
            {/* User Profile / Sign In Pill */}
            {settings.actions?.showSignIn !== false && (
              currentUser ? (
                <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-deal-full bg-dealstry-neutral-100 border border-dealstry-neutral-200 text-xs font-bold text-dealstry-neutral-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{currentUser.name}</span>
                  <button
                    type="button"
                    onClick={() => logoutAuthUser()}
                    title="Sign Out"
                    className="text-dealstry-neutral-400 hover:text-red-500 text-[10px] ml-1 transition-colors"
                  >
                    (Sign Out)
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  id="btn-header-sign-in"
                  onClick={() => setIsLoginModalOpen(true)}
                  className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-deal-full bg-dealstry-neutral-100 hover:bg-dealstry-neutral-200 text-dealstry-neutral-700 text-xs font-bold transition-all"
                >
                  <User className="w-3.5 h-3.5 text-dealstry-neutral-500" />
                  <span>Sign In</span>
                </button>
              )
            )}

            {/* Karma Streak Pill */}
            {settings.actions?.showKarma !== false && (
              <button
                onClick={onOpenKarmaModal}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-deal-full bg-dealstry-cta-100 hover:bg-dealstry-cta/40 text-dealstry-neutral-900 border border-dealstry-cta/50 text-xs font-extrabold transition-all transform hover:scale-105"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Karma: {currentUser ? currentUser.karma : 420} pts</span>
              </button>
            )}

            {/* Submit Deal CTA */}
            {settings.actions?.showSubmitDeal !== false && (
              <button
                id="btn-header-submit-deal"
                onClick={handleSubmitDealClick}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-deal-md text-white font-bold text-xs shadow-deal-sm transition-all transform hover:translate-y-[-1px]"
                style={{
                  backgroundColor: settings.actions?.submitDealColor || '#FF5F2E'
                }}
              >
                <PlusCircle className="w-4 h-4" />
                <span>{settings.actions?.submitDealText || 'Submit Deal'}</span>
              </button>
            )}

            {/* Notifications Bell */}
            {settings.actions?.showNotifications !== false && (
              <Link
                href="/deals"
                className="p-2 text-dealstry-neutral-600 hover:text-dealstry-neutral-900 rounded-deal-md hover:bg-dealstry-neutral-100 relative transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {settings.actions?.hasUnreadNotifications !== false && (
                  <span
                    className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                    style={{ backgroundColor: settings.appearance?.accentColor || '#FF5F2E' }}
                  ></span>
                )}
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-dealstry-neutral-700 hover:bg-dealstry-neutral-100 rounded-deal-md"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Categories / Navigation Pill Links */}
        {settings.navigation?.enabled !== false && navItems.length > 0 && (
          <nav
            className="hidden md:flex items-center gap-1.5 py-2.5 border-t text-xs font-bold overflow-x-auto scrollbar-none"
            style={{
              borderColor: settings.appearance?.borderColor || '#f1f5f9'
            }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`px-3.5 py-1.5 transition-all flex items-center gap-1.5 ${
                    item.isActive
                      ? 'shadow-xs font-extrabold'
                      : 'hover:opacity-85'
                  }`}
                  style={{
                    borderRadius: settings.appearance?.activePillRadius || '9999px',
                    backgroundColor: item.isActive
                      ? (settings.appearance?.activePillBg || '#FF5F2E')
                      : 'transparent',
                    color: item.isActive
                      ? (settings.appearance?.activePillText || '#ffffff')
                      : (settings.appearance?.textColor || '#334155')
                  }}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.isActive ? 'text-inherit' : 'opacity-70'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className="ml-1 px-1.5 py-0.2 rounded-full text-[9px] font-black uppercase tracking-wider"
                      style={{
                        backgroundColor: item.isActive ? 'rgba(255,255,255,0.3)' : (settings.appearance?.accentColor || '#FF5F2E'),
                        color: item.isActive ? '#ffffff' : '#ffffff'
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-dealstry-neutral-200 px-4 pt-3 pb-6 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-dealstry-neutral-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder={settings.search?.placeholder || "Search deals, stores, codes..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-dealstry-neutral-100 rounded-deal-md text-sm border border-dealstry-neutral-200"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={`mobile-${item.id}`}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`p-2.5 rounded-deal-md flex items-center gap-2 transition-all ${
                    item.isActive
                      ? 'text-white font-extrabold shadow-xs'
                      : 'bg-dealstry-neutral-100 text-dealstry-neutral-800 hover:bg-dealstry-neutral-200'
                  }`}
                  style={{
                    backgroundColor: item.isActive ? (settings.appearance?.activePillBg || '#FF5F2E') : undefined,
                    color: item.isActive ? (settings.appearance?.activePillText || '#ffffff') : undefined
                  }}
                >
                  <Icon className={`w-4 h-4 ${item.isActive ? 'text-inherit' : 'text-dealstry-primary'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto px-1.5 py-0.5 rounded text-[9px] bg-red-500 text-white font-black">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
          <div className="pt-2 border-t border-dealstry-neutral-100 flex gap-2">
            <button
              id="btn-mobile-submit-deal"
              onClick={() => { setMobileMenuOpen(false); handleSubmitDealClick(); }}
              className="flex-1 py-2.5 rounded-deal-md text-white font-bold text-xs flex items-center justify-center gap-2"
              style={{
                backgroundColor: settings.actions?.submitDealColor || '#FF5F2E'
              }}
            >
              <PlusCircle className="w-4 h-4" /> {settings.actions?.submitDealText || 'Submit Deal'}
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenKarmaModal?.(); }}
              className="py-2.5 px-4 rounded-deal-md bg-dealstry-cta text-black font-extrabold text-xs"
            >
              Karma: {currentUser ? currentUser.karma : 420}
            </button>
          </div>
        </div>
      )}

      {/* Global Auth / Login Modal for Submit Deal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        redirectTo={settings.actions?.submitDealUrl || '/submit-deal'}
      />
    </header>
  );
}
