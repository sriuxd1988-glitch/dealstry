'use client';

import React, { useState, useEffect } from 'react';
import { Bookmark, Heart, Share2 } from 'lucide-react';

export interface CardActionIconsProps {
  id: string;
  type?: 'coupon' | 'deal';
  onShare: () => void;
  className?: string;
}

export function CardActionIcons({
  id,
  type = 'coupon',
  onShare,
  className = '',
}: CardActionIconsProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const bookmarkKey = type === 'coupon' ? 'dealstry_bookmarked_coupons' : 'dealstry_bookmarked_deals';
  const likeKey = type === 'coupon' ? 'dealstry_liked_coupons' : 'dealstry_liked_deals';

  useEffect(() => {
    try {
      const savedB = localStorage.getItem(bookmarkKey);
      if (savedB) {
        const list: string[] = JSON.parse(savedB);
        setIsBookmarked(list.includes(id));
      }
    } catch (_) {}

    try {
      const savedL = localStorage.getItem(likeKey);
      if (savedL) {
        const list: string[] = JSON.parse(savedL);
        setIsLiked(list.includes(id));
      }
    } catch (_) {}
  }, [id, bookmarkKey, likeKey]);

  const handleToggleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !isBookmarked;
    setIsBookmarked(next);
    try {
      const saved = localStorage.getItem(bookmarkKey);
      let list: string[] = saved ? JSON.parse(saved) : [];
      if (next) {
        if (!list.includes(id)) list.push(id);
      } else {
        list = list.filter((item) => item !== id);
      }
      localStorage.setItem(bookmarkKey, JSON.stringify(list));
    } catch (_) {}
  };

  const handleToggleHeart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = !isLiked;
    setIsLiked(next);
    try {
      const saved = localStorage.getItem(likeKey);
      let list: string[] = saved ? JSON.parse(saved) : [];
      if (next) {
        if (!list.includes(id)) list.push(id);
      } else {
        list = list.filter((item) => item !== id);
      }
      localStorage.setItem(likeKey, JSON.stringify(list));
    } catch (_) {}
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onShare();
  };

  return (
    <div className={`flex items-center justify-center gap-3.5 pt-1 ${className}`}>
      {/* Bookmark */}
      <button
        type="button"
        onClick={handleToggleBookmark}
        className={`p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer ${
          isBookmarked ? 'text-dealstry-primary' : 'text-slate-400 hover:text-slate-700'
        }`}
        title={isBookmarked ? 'Saved to Bookmarks' : 'Bookmark'}
        aria-label="Bookmark"
      >
        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-dealstry-primary' : ''}`} />
      </button>

      {/* Heart */}
      <button
        type="button"
        onClick={handleToggleHeart}
        className={`p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer ${
          isLiked ? 'text-rose-500' : 'text-slate-400 hover:text-slate-700'
        }`}
        title={isLiked ? 'Liked' : 'Like'}
        aria-label="Heart"
      >
        <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500' : ''}`} />
      </button>

      {/* Share */}
      <button
        type="button"
        onClick={handleShareClick}
        className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        title="Share this Deal"
        aria-label="Share"
      >
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  );
}
