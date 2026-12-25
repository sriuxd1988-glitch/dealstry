'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Sparkles, LogIn, Lock, Mail, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { setAuthUser, DEFAULT_CURATOR_USER, DealstryUser } from '@/lib/auth';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (user: DealstryUser) => void;
  redirectTo?: string;
  title?: string;
  description?: string;
}

export function LoginModal({
  isOpen,
  onClose,
  onSuccess,
  redirectTo = '/submit-deal',
  title = 'Sign In to Dealstry',
  description = 'Sign in to submit verified loot drops, earn Karma points, and track deals with the community.',
}: LoginModalProps) {
  const router = useRouter();
  const [email, setEmail] = useState('srikanth@dealstry.com');
  const [password, setPassword] = useState('dealstry2026');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleCompleteLogin = (user: DealstryUser) => {
    setAuthUser(user);
    setSuccessMsg(`Welcome, ${user.name}! Redirecting...`);
    setIsSubmitting(true);

    setTimeout(() => {
      onSuccess?.(user);
      onClose();
      if (redirectTo) {
        router.push(redirectTo);
      }
    }, 600);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const namePart = email.split('@')[0] || 'Curator';
    const capitalizedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

    const user: DealstryUser = {
      id: 'user_' + Date.now(),
      name: capitalizedName,
      username: namePart.toLowerCase().replace(/[^a-z0-9_]/g, '_'),
      email: email.trim(),
      karma: 420,
      isLoggedIn: true,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    };

    handleCompleteLogin(user);
  };

  const handleOneClickCurator = () => {
    handleCompleteLogin(DEFAULT_CURATOR_USER);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-md bg-white rounded-2xl overflow-hidden border border-dealstry-neutral-200 shadow-2xl p-6 text-dealstry-neutral-900 space-y-6 animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-dealstry-neutral-100 text-dealstry-neutral-500 hover:text-dealstry-neutral-900 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-dealstry-primary via-dealstry-cta to-orange-500 mx-auto flex items-center justify-center shadow-md shadow-orange-500/20 text-white">
            <Sparkles className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-black tracking-tight text-dealstry-neutral-900">
            {title}
          </h3>
          <p className="text-xs text-dealstry-neutral-600 max-w-xs mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Success Alert */}
        {successMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-xs font-bold text-emerald-800 animate-in fade-in duration-150">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* 1-Click Fast Login Button */}
        <div className="space-y-2">
          <button
            type="button"
            id="btn-quick-login-curator"
            onClick={handleOneClickCurator}
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-orange-50 hover:bg-orange-100 text-dealstry-primary font-black text-xs border border-dealstry-primary/30 transition-all transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <Sparkles className="w-4 h-4 text-dealstry-primary flex-shrink-0" />
            <span>1-Click Sign In as Community Curator (Srikanth)</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-dealstry-neutral-200 w-full" />
          <span className="bg-white px-3 text-[11px] font-extrabold uppercase tracking-wider text-dealstry-neutral-400 absolute">
            Or Sign In With Email
          </span>
        </div>

        {/* Email & Password Form */}
        <form onSubmit={handleFormSubmit} className="space-y-3.5">
          <div className="space-y-1">
            <label className="text-xs font-bold text-dealstry-neutral-700 block">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-dealstry-neutral-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                id="input-login-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@dealstry.com"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 focus:border-dealstry-primary transition-all bg-dealstry-neutral-50/50"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-dealstry-neutral-700 block">
                Password <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] text-dealstry-neutral-400">Any test password</span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-dealstry-neutral-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                id="input-login-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-dealstry-neutral-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-dealstry-primary/30 focus:border-dealstry-primary transition-all bg-dealstry-neutral-50/50"
              />
            </div>
          </div>

          <button
            type="submit"
            id="btn-login-submit"
            disabled={isSubmitting}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold text-xs shadow-md shadow-dealstry-primary/20 flex items-center justify-center gap-2 transition-all transform hover:translate-y-[-1px] active:translate-y-0 disabled:opacity-50"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In &amp; Continue to Submit Deal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Footer Security Badge */}
        <div className="pt-2 border-t border-dealstry-neutral-100 flex items-center justify-center gap-1.5 text-[11px] font-bold text-dealstry-neutral-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Verified Community Discovery Platform</span>
        </div>
      </div>
    </div>
  );
}
