'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { STORIES } from '@/data/mock-data';
import { DealStory } from '@/types';
import { Sparkles, Flame, X, ArrowUpRight, Volume2, VolumeX, ShieldCheck } from 'lucide-react';
import { formatINR } from '@/lib/utils';

export function DealStoriesRow() {
  const [selectedStory, setSelectedStory] = useState<DealStory | null>(null);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  // Auto-advance progress when story modal is open
  useEffect(() => {
    if (!selectedStory) {
      setProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Advance to next story or close
          const currentIndex = STORIES.findIndex(s => s.id === selectedStory.id);
          if (currentIndex < STORIES.length - 1) {
            setSelectedStory(STORIES[currentIndex + 1]);
            return 0;
          } else {
            setSelectedStory(null);
            return 0;
          }
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [selectedStory]);

  return (
    <section className="py-4">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-dealstry-primary animate-pulse"></span>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-dealstry-neutral-900 flex items-center gap-1.5">
            <span>Daily Loot Stories</span>
            <span className="px-1.5 py-0.5 rounded bg-dealstry-primary-50 text-dealstry-primary text-[10px] font-bold">15s Drops</span>
          </h3>
        </div>
        <span className="text-xs text-dealstry-neutral-500 font-medium">Tap to watch live deals</span>
      </div>

      {/* Horizontal Story Bubble Rail */}
      <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-none">
        {STORIES.map((story) => (
          <button
            key={story.id}
            onClick={() => { setSelectedStory(story); setProgress(0); }}
            className="flex flex-col items-center flex-shrink-0 group focus:outline-none"
          >
            <div className="w-[72px] h-[72px] rounded-full p-[2.5px] bg-gradient-to-tr from-dealstry-primary via-dealstry-cta to-dealstry-secondary group-hover:scale-105 transition-transform shadow-deal-sm">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-white relative bg-dealstry-neutral-900">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-1 right-1 w-4 h-4 rounded-full overflow-hidden border border-white">
                  <img src={story.storeLogo} alt={story.storeName} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            <span className="text-[11px] font-bold text-dealstry-neutral-800 mt-1.5 max-w-[76px] truncate text-center">
              {story.title}
            </span>
            <span className="text-[10px] font-extrabold text-dealstry-primary-600 -mt-0.5">
              {story.discount}
            </span>
          </button>
        ))}
      </div>

      {/* Story Video / Card Modal */}
      {selectedStory && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm bg-dealstry-neutral-900 rounded-deal-lg overflow-hidden shadow-2xl border border-white/20 aspect-[9/16] max-h-[85vh] flex flex-col justify-between text-white animate-in zoom-in-95 duration-200">
            
            {/* Top Story Header & Progress Bar */}
            <div className="p-4 z-10 bg-gradient-to-b from-black/80 to-transparent">
              <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden mb-3">
                <div
                  className="h-full bg-dealstry-primary transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={selectedStory.storeLogo}
                    alt={selectedStory.storeName}
                    className="w-8 h-8 rounded-full border border-white/40 object-cover"
                  />
                  <div>
                    <h4 className="text-xs font-bold leading-tight">{selectedStory.storeName} Verified</h4>
                    <span className="text-[10px] text-white/70">Verified Loot Drop</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-dealstry-cta" />}
                  </button>
                  <button
                    onClick={() => setSelectedStory(null)}
                    className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Background Image / Visual */}
            <div className="absolute inset-0 z-0">
              <img
                src={selectedStory.image}
                alt={selectedStory.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dealstry-neutral-950 via-transparent to-black/60"></div>
            </div>

            {/* Bottom Story Footer with Details & CTA */}
            <div className="p-5 z-10 space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-dealstry-primary text-white font-black text-xs uppercase tracking-wider shadow-lg">
                {selectedStory.badge}
              </span>
              <h2 className="text-xl font-black leading-tight drop-shadow-md">
                {selectedStory.title}
              </h2>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white">
                  {formatINR(selectedStory.price)}
                </span>
                <span className="text-xs text-dealstry-success font-bold uppercase tracking-wider">
                  ★ All-Time Low Verified
                </span>
              </div>

              <Link
                href={`/deals/${selectedStory.dealSlug}`}
                onClick={() => setSelectedStory(null)}
                className="w-full py-3.5 rounded-deal-md bg-gradient-to-r from-dealstry-primary to-dealstry-warning hover:brightness-110 text-white font-black text-sm flex items-center justify-center gap-2 shadow-deal-glow transition-all transform active:scale-95"
              >
                <span>Grab Loot Deal Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
