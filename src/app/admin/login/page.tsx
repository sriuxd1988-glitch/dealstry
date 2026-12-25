'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Invalid credentials');
        setLoading(false);
        return;
      }
      if (data?.user?.role !== 'admin') {
        setError('This account does not have admin permissions.');
        setLoading(false);
        return;
      }
      const target = typeof window !== 'undefined' && window.location.hostname.startsWith('admin.') ? '/' : '/admin';
      router.push(target);
      router.refresh();
    } catch {
      setError('Unable to reach server. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dealstry-neutral-50 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-dealstry-neutral-200 rounded-deal-lg shadow-deal-md p-8">
        <div className="flex items-center justify-between mb-6">
          <img src="/dealstry-logo.png" alt="Dealstry" className="h-8 w-auto object-contain" />
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-deal-full bg-dealstry-primary-50 text-dealstry-primary-700">
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin Access
          </span>
        </div>

        <h1 className="text-2xl font-black text-dealstry-neutral-900 mb-1">Sign in to Dealstry Admin</h1>
        <p className="text-sm text-dealstry-neutral-500 mb-6">
          Protected workspace for managing deals, coupons, stores, submissions, and site builders.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-deal-sm bg-red-50 border border-red-200 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dealstry-neutral-600 mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@dealstry.com"
              className="w-full px-3.5 py-2.5 text-sm border border-dealstry-neutral-300 rounded-deal-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-dealstry-neutral-600 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 text-sm border border-dealstry-neutral-300 rounded-deal-sm focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-deal-sm bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            <Lock className="w-4 h-4" />
            {loading ? 'Signing in...' : 'Sign In to Admin'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-dealstry-neutral-100 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-dealstry-neutral-500 hover:text-dealstry-primary"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dealstry Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
