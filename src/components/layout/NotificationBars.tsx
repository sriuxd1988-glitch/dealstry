'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { NOTIFICATION_BAR_STYLES } from '@/data/mock-data';
import { X, ArrowRight, Sparkles, Flame, Tag, AlertTriangle, Users, Award, ShieldAlert } from 'lucide-react';

interface NotificationBarProps {
  initialStyleId?: string;
  allowSwitching?: boolean;
}

export function NotificationBars({ initialStyleId = 'notif-1', allowSwitching = false }: NotificationBarProps) {
  const [activeStyleId, setActiveStyleId] = useState(initialStyleId);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const currentStyle = NOTIFICATION_BAR_STYLES.find(s => s.id === activeStyleId) || NOTIFICATION_BAR_STYLES[0];

  const getIcon = (id: string) => {
    switch (id) {
      case 'notif-1': return <Sparkles className="w-4 h-4 text-dealstry-cta" />;
      case 'notif-2': return <Flame className="w-4 h-4 text-dealstry-primary" />;
      case 'notif-3': return <Tag className="w-4 h-4 text-dealstry-secondary" />;
      case 'notif-4': return <Sparkles className="w-4 h-4 text-dealstry-success" />;
      case 'notif-5': return <Tag className="w-4 h-4 text-dealstry-cta" />;
      case 'notif-6': return <Users className="w-4 h-4 text-dealstry-info" />;
      case 'notif-7': return <Award className="w-4 h-4 text-dealstry-cta" />;
      case 'notif-8': return <AlertTriangle className="w-4 h-4 text-dealstry-error" />;
      default: return <Sparkles className="w-4 h-4 text-dealstry-cta" />;
    }
  };

  const getBgStyle = (id: string) => {
    switch (id) {
      case 'notif-1': return 'bg-gradient-to-r from-dealstry-neutral-900 via-dealstry-neutral-800 to-dealstry-neutral-900 text-white border-b border-dealstry-primary/30';
      case 'notif-2': return 'bg-gradient-to-r from-dealstry-primary-600 via-dealstry-primary to-dealstry-warning text-white';
      case 'notif-3': return 'bg-gradient-to-r from-dealstry-secondary-900 via-dealstry-secondary to-dealstry-secondary-800 text-white';
      case 'notif-4': return 'bg-gradient-to-r from-dealstry-neutral-950 via-dealstry-neutral-900 to-dealstry-neutral-950 text-white border-b border-dealstry-success/40';
      case 'notif-5': return 'bg-dealstry-cta-100 text-dealstry-neutral-900 border-b border-dealstry-cta/40';
      case 'notif-6': return 'bg-dealstry-neutral-900 text-dealstry-neutral-100 border-b border-white/10';
      case 'notif-7': return 'bg-gradient-to-r from-dealstry-neutral-900 to-dealstry-secondary-900 text-white border-b border-dealstry-cta/30';
      case 'notif-8': return 'bg-dealstry-error-50 text-dealstry-error-700 border-b border-dealstry-error/30';
      default: return 'bg-dealstry-neutral-900 text-white';
    }
  };

  return (
    <div className={`relative px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-colors overflow-hidden ${getBgStyle(currentStyle.id)}`}>
      <div className="max-w-[1480px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Style switcher if enabled in playground */}
        {allowSwitching && (
          <div className="hidden lg:flex items-center gap-1 bg-black/30 backdrop-blur-sm p-1 rounded-full text-xs">
            <span className="text-white/60 px-2 font-mono text-[10px]">STYLE:</span>
            {NOTIFICATION_BAR_STYLES.map((st, i) => (
              <button
                key={st.id}
                onClick={() => setActiveStyleId(st.id)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold transition-all ${
                  activeStyleId === st.id ? 'bg-white text-black shadow-sm' : 'text-white/70 hover:text-white'
                }`}
              >
                #{i + 1}
              </button>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2.5 text-center min-w-0">
          <span className="hidden sm:inline-flex flex-shrink-0">{getIcon(currentStyle.id)}</span>
          
          <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[10px] sm:text-xs font-extrabold uppercase tracking-wider flex-shrink-0">
            {currentStyle.badge}
          </span>

          <span className="truncate max-w-[170px] xs:max-w-xs sm:max-w-md md:max-w-2xl font-semibold">
            {currentStyle.text}
          </span>

          {currentStyle.linkText && (
            <Link
              href={currentStyle.linkUrl}
              className="hidden sm:inline-flex items-center gap-1 font-bold underline hover:opacity-80 transition-opacity ml-1 flex-shrink-0"
            >
              <span>{currentStyle.linkText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Dismiss Button */}
        <button
          onClick={() => setDismissed(true)}
          className="p-1 rounded-full hover:bg-black/20 text-current transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
