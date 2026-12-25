'use client';

export interface DealstryUser {
  id: string;
  name: string;
  email: string;
  username: string;
  avatar?: string;
  karma: number;
  isLoggedIn: boolean;
}

export const DEFAULT_CURATOR_USER: DealstryUser = {
  id: 'user_curator_1',
  name: 'Srikanth Curator',
  username: 'srikanth_deals',
  email: 'srikanth@dealstry.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  karma: 420,
  isLoggedIn: true,
};

const AUTH_STORAGE_KEY = 'dealstry_user';

export function getAuthUser(): DealstryUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.isLoggedIn ? parsed : null;
  } catch (_) {
    return null;
  }
}

export function setAuthUser(user: DealstryUser): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    window.dispatchEvent(new CustomEvent('dealstry_auth_change', { detail: user }));
  } catch (_) {}
}

export function logoutAuthUser(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('dealstry_auth_change', { detail: null }));
  } catch (_) {}
}
