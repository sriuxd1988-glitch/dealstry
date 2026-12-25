import type { Metadata } from 'next';
import './globals.css';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';

export const metadata: Metadata = {
  title: 'Dealstry — The Trendiest Indian Deals & Coupon Discovery Platform',
  description: 'Explore verified loot drops, price glitch alerts, 90-day price history graphs, and exclusive coupons for Myntra, Amazon, Flipkart, Croma, and Ajio.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-dealstry-neutral-50 text-dealstry-neutral-900 font-sans antialiased overflow-x-hidden">
        {children}
        <DemoNoticeBanner />
      </body>
    </html>
  );
}
