'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Info, X } from 'lucide-react';

const DISMISS_KEY = 'dealstry_demo_notice_dismissed';

export function DemoNoticeBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isAdminHost = typeof window !== 'undefined' && window.location.hostname.startsWith('admin.');
    if (pathname?.startsWith('/admin') || isAdminHost) {
      setVisible(false);
      return;
    }
    try {
      const dismissed = sessionStorage.getItem(DISMISS_KEY);
      if (!dismissed) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, [pathname]);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {}
  };

  if (!visible || pathname?.startsWith('/admin')) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-md z-50 bg-dealstry-neutral-900/95 text-white border border-white/15 rounded-deal-md shadow-deal-lg backdrop-blur-md p-4 flex items-start gap-3"
    >
      <div className="w-8 h-8 rounded-deal-sm bg-dealstry-primary text-white flex items-center justify-center shrink-0 mt-0.5">
        <Info className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-extrabold uppercase tracking-wider text-dealstry-primary-300 mb-0.5">
          Demo &amp; Testing Notice
        </p>
        <p className="text-xs text-dealstry-neutral-200 leading-relaxed">
          This website is currently live for demo and testing purposes. All deals, coupons, prices, and store details shown right now are sample content and not real offers.
        </p>
      </div>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss demo notice"
        className="p-1 rounded-deal-sm text-dealstry-neutral-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
