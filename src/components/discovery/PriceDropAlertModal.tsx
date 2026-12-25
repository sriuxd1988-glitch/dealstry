'use client';

import React, { useState } from 'react';
import { Deal } from '@/types';
import { formatINR } from '@/lib/utils';
import { Bell, X, Check, ArrowRight, ShieldCheck } from 'lucide-react';

interface PriceDropAlertModalProps {
  deal: Deal | null;
  onClose: () => void;
}

export function PriceDropAlertModal({ deal, onClose }: PriceDropAlertModalProps) {
  const [targetPrice, setTargetPrice] = useState(deal ? Math.round(deal.currentPrice * 0.9) : 0);
  const [channel, setChannel] = useState<'whatsapp' | 'telegram' | 'email'>('whatsapp');
  const [contactInfo, setContactInfo] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!deal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInfo) return;
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white rounded-deal-lg overflow-hidden border border-dealstry-neutral-200 shadow-2xl p-6 space-y-5 animate-in zoom-in-95 duration-150">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-dealstry-neutral-100 text-dealstry-neutral-400 hover:text-dealstry-neutral-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-deal-sm bg-dealstry-primary-50 text-dealstry-primary flex items-center justify-center flex-shrink-0">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-dealstry-neutral-900 tracking-tight">
              Create Instant Price Drop Alert
            </h3>
            <span className="text-xs text-dealstry-neutral-500">
              Get notified immediately when the price drops below your target.
            </span>
          </div>
        </div>

        {/* Product Summary */}
        <div className="flex items-center gap-3 p-3 rounded-deal-md bg-dealstry-neutral-50 border border-dealstry-neutral-200">
          <img src={deal.image} alt={deal.title} className="w-12 h-12 rounded-deal-sm object-cover border border-dealstry-neutral-200" />
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-dealstry-neutral-900 truncate">{deal.title}</h4>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-xs font-black text-dealstry-neutral-900">Current: {formatINR(deal.currentPrice)}</span>
              <span className="text-[10px] text-dealstry-primary font-bold">MRP {formatINR(deal.mrp)}</span>
            </div>
          </div>
        </div>

        {isSuccess ? (
          <div className="p-4 rounded-deal-md bg-dealstry-success-50 border border-dealstry-success text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-dealstry-success text-black mx-auto flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-black text-dealstry-neutral-900">Price Alert Activated!</h4>
            <p className="text-xs text-dealstry-neutral-600">
              We will alert you via {channel.toUpperCase()} as soon as the price falls to {formatINR(targetPrice)} or lower.
            </p>
            <button
              onClick={onClose}
              className="mt-3 w-full py-2 rounded-deal-sm bg-dealstry-neutral-900 text-white font-bold text-xs"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Target Price Input */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-600 mb-1">
                Notify me when price drops below:
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-sm font-black text-dealstry-neutral-500">₹</span>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(Number(e.target.value))}
                  required
                  className="w-full pl-8 pr-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 text-sm font-black text-dealstry-neutral-900 focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
                />
              </div>
            </div>

            {/* Notification Channel */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-dealstry-neutral-600 mb-1.5">
                Send Notification via:
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                {(['whatsapp', 'telegram', 'email'] as const).map(ch => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    className={`py-2 px-3 rounded-deal-sm border text-center transition-colors capitalize ${
                      channel === ch
                        ? 'border-dealstry-primary bg-dealstry-primary-50 text-dealstry-primary font-black'
                        : 'border-dealstry-neutral-200 text-dealstry-neutral-600 hover:bg-dealstry-neutral-50'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Input */}
            <div>
              <input
                type={channel === 'email' ? 'email' : 'text'}
                placeholder={
                  channel === 'whatsapp' ? 'Enter 10-digit WhatsApp Number' :
                  channel === 'telegram' ? 'Enter Telegram Username (@yourhandle)' :
                  'Enter Email Address'
                }
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-deal-sm border border-dealstry-neutral-300 text-xs text-dealstry-neutral-900 focus:outline-none focus:ring-2 focus:ring-dealstry-primary"
              />
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-deal-md bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-deal-sm transition-all"
            >
              <span>Activate Price Alert</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
