'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FooterSettings,
  DEFAULT_FOOTER_SETTINGS,
  FOOTER_SETTINGS_STORAGE_KEY,
  FOOTER_UPDATED_EVENT,
  getStoredFooterSettings,
} from '@/data/footer-settings';

export function Footer() {
  const [settings, setSettings] = useState<FooterSettings>(DEFAULT_FOOTER_SETTINGS);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    // Initial load from localStorage
    setSettings(getStoredFooterSettings());

    // Listen for real-time in-app updates (same tab or from admin panel)
    const handleFooterUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<FooterSettings>;
      if (customEvent.detail) {
        setSettings(customEvent.detail);
      } else {
        setSettings(getStoredFooterSettings());
      }
    };

    // Listen for cross-tab updates via storage events
    const handleStorage = (e: StorageEvent) => {
      if (e.key === FOOTER_SETTINGS_STORAGE_KEY) {
        setSettings(getStoredFooterSettings());
      }
    };

    window.addEventListener(FOOTER_UPDATED_EVENT, handleFooterUpdate);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(FOOTER_UPDATED_EVENT, handleFooterUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !clean.includes('@')) return;
    try {
      const existing = JSON.parse(localStorage.getItem('dealstry_nl_subscribers') || '[]');
      if (Array.isArray(existing) && !existing.some((s: any) => s.email?.toLowerCase() === clean.toLowerCase())) {
        const name = clean.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        existing.unshift({ id: 's' + Date.now(), name, email: clean, segment: 'General', subscribedAt: 'Dec 25, 2026', status: 'active' });
        localStorage.setItem('dealstry_nl_subscribers', JSON.stringify(existing));
      }
    } catch (_) {}
    fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: clean, source: 'footer' }),
    }).catch(() => {});
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const { layout, brand, columns, newsletter, affiliateDisclosure, bottomBar, appearance } = settings;

  // Determine number of visible link columns based on columnsCount setting
  // columnsCount: 4 means 1 brand col + 3 link cols; 3 means 1 brand + 2 link cols; 2 means 1 brand + 1 link col
  const linkColsCount = Math.max(1, (layout.columnsCount || 4) - 1);
  const visibleColumns = (columns || []).slice(0, linkColsCount);

  // Background styling
  const isMinimal = layout.footerStyle === 'minimal';
  const isSolid = layout.footerStyle === 'dark-solid';
  const footerBgStyle = isSolid
    ? appearance.bgColor
    : `radial-gradient(circle at 88% 5%, rgba(255, 0, 121, 0.15), transparent 24rem), radial-gradient(circle at 5% 90%, rgba(255, 72, 0, 0.12), transparent 26rem), ${appearance.bgColor}`;

  return (
    <>
      <style>{`
        .ds-footer {
          width: 100%;
          overflow: hidden;
          background: ${footerBgStyle};
          color: ${appearance.textColor};
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-family: inherit;
        }
        .ds-footer-container {
          width: min(${layout.maxWidth || 1480}px, calc(100% - 48px));
          margin: 0 auto;
        }
        .ds-footer-top {
          display: grid;
          grid-template-columns: ${
            layout.columnsCount === 2
              ? '1.8fr 1fr'
              : layout.columnsCount === 3
              ? '1.5fr 1fr 1fr'
              : '1.45fr 1fr 1fr 1fr'
          };
          gap: 48px;
          padding: 66px 0 48px;
        }
        .ds-footer-brand {
          max-width: 360px;
        }
        .ds-footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 18px;
          font-size: 27px;
          font-weight: 900;
          letter-spacing: -0.055em;
          color: ${appearance.headingColor};
          text-decoration: none;
        }
        .ds-footer-logo-mark {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: linear-gradient(135deg, #FF5F2E 0%, #e64a19 100%);
          color: #fff;
          font-size: 20px;
          box-shadow: 0 8px 24px rgba(255, 72, 0, 0.25);
          line-height: 1;
        }
        .ds-footer-brand p {
          margin: 0;
          color: ${appearance.textColor};
          font-size: 14px;
          line-height: 1.8;
        }
        .ds-footer-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          padding: 8px 12px;
          border: 1px solid rgba(244, 199, 68, 0.3);
          border-radius: 999px;
          background: rgba(244, 199, 68, 0.08);
          color: #f4c744;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: 0.01em;
        }
        .ds-footer-badge span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #f4c744;
          box-shadow: 0 0 0 4px rgba(244, 199, 68, 0.15);
          display: inline-block;
          animation: dsPulse 2s infinite ease-in-out;
        }
        @keyframes dsPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.7; }
        }
        .ds-footer-column h3 {
          margin: 5px 0 18px;
          color: ${appearance.headingColor};
          font-size: 14px;
          font-weight: 800;
          letter-spacing: -0.01em;
        }
        .ds-footer-links {
          display: grid;
          gap: 11px;
        }
        .ds-footer-links a {
          width: fit-content;
          color: ${appearance.textColor};
          font-size: 13px;
          line-height: 1.5;
          text-decoration: none;
          transition: color 180ms ease, transform 180ms ease;
          display: inline-flex;
          align-items: center;
        }
        .ds-footer-links a:hover {
          color: #ffffff;
          transform: translateX(3px);
        }
        .ds-footer-links a::before {
          content: "↗";
          display: inline-block;
          width: 0;
          overflow: hidden;
          color: ${appearance.accentColor};
          transition: width 180ms ease;
          font-size: 11px;
        }
        .ds-footer-links a:hover::before {
          width: 16px;
        }
        .ds-footer-newsletter {
          padding: 28px 0 32px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
        }
        .ds-footer-newsletter-copy {
          max-width: 480px;
        }
        .ds-footer-newsletter h2 {
          margin: 0 0 8px;
          font-size: 21px;
          line-height: 1.25;
          letter-spacing: -0.035em;
          color: ${appearance.headingColor};
          font-weight: 800;
        }
        .ds-footer-newsletter p {
          margin: 0;
          color: ${appearance.textColor};
          font-size: 13px;
          line-height: 1.6;
        }
        .ds-footer-form {
          display: flex;
          width: min(100%, 460px);
          padding: 5px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.06);
          position: relative;
        }
        .ds-footer-form input {
          width: 100%;
          min-width: 0;
          padding: 11px 14px;
          border: 0;
          outline: none;
          background: transparent;
          color: #ffffff;
          font: inherit;
          font-size: 13px;
        }
        .ds-footer-form input::placeholder {
          color: #8998aa;
        }
        .ds-footer-form button {
          flex: 0 0 auto;
          padding: 0 20px;
          border: 0;
          border-radius: 10px;
          background: linear-gradient(135deg, #FF5F2E 0%, ${appearance.accentColor} 100%);
          color: #ffffff;
          cursor: pointer;
          font: inherit;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.02em;
          transition: transform 180ms ease, box-shadow 180ms ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 38px;
        }
        .ds-footer-form button:hover {
          transform: translateY(-1px);
          box-shadow: 0 7px 20px rgba(255, 72, 0, 0.35);
        }
        .ds-footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 24px 0 28px;
        }
        .ds-footer-copyright {
          color: #8998aa;
          font-size: 12px;
        }
        .ds-footer-legal {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
        }
        .ds-footer-legal a {
          color: ${appearance.textColor};
          font-size: 12px;
          text-decoration: none;
          transition: color 180ms ease;
        }
        .ds-footer-legal a:hover {
          color: #ffffff;
        }
        .ds-footer-socials {
          display: flex;
          gap: 8px;
          margin-top: 23px;
        }
        .ds-footer-socials a {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          color: #dbe3ec;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          transition: background 180ms ease, border-color 180ms ease, transform 180ms ease, color 180ms ease;
        }
        .ds-footer-socials a:hover {
          border-color: transparent;
          background: linear-gradient(135deg, #FF5F2E 0%, ${appearance.accentColor} 100%);
          transform: translateY(-2px);
          color: #ffffff;
        }
        .ds-footer-affiliate {
          padding-top: 20px;
          padding-bottom: 8px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          color: #657180;
          font-size: 11px;
          line-height: 1.7;
        }
        .ds-footer-affiliate strong {
          color: #8998aa;
        }

        @media (max-width: 900px) {
          .ds-footer-top {
            grid-template-columns: 1.3fr 1fr 1fr;
            gap: 32px;
          }
          .ds-footer-brand {
            grid-column: 1 / -1;
            max-width: 550px;
          }
          .ds-footer-newsletter {
            align-items: flex-start;
            flex-direction: column;
          }
          .ds-footer-form {
            width: 100%;
            max-width: 520px;
          }
        }
        @media (max-width: 600px) {
          .ds-footer-container {
            width: min(100% - 32px, 520px);
          }
          .ds-footer-top {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 34px 24px;
            padding: 42px 0 34px;
          }
          .ds-footer-brand {
            grid-column: 1 / -1;
          }
          .ds-footer-column h3 {
            font-size: 13px;
          }
          .ds-footer-links a {
            font-size: 12px;
          }
          .ds-footer-newsletter {
            padding: 23px 0;
          }
          .ds-footer-newsletter h2 {
            font-size: 19px;
          }
          .ds-footer-form {
            flex-direction: column;
            gap: 8px;
            padding: 8px;
          }
          .ds-footer-form button {
            min-height: 40px;
            width: 100%;
          }
          .ds-footer-bottom {
            align-items: flex-start;
            flex-direction: column;
            gap: 16px;
          }
          .ds-footer-legal {
            gap: 12px 18px;
          }
        }
      `}</style>

      <footer className="ds-footer">
        <div className="ds-footer-container">

          {/* Top Columns Section (Unless Minimal Style is chosen) */}
          {!isMinimal && (
            <div className="ds-footer-top">
              
              {/* Column 1: Brand & Socials */}
              <div className="ds-footer-brand">
                <Link className="ds-footer-logo" href="/" style={{ display: 'inline-flex', background: '#ffffff', padding: '7px 14px', borderRadius: '12px' }}>
                  <img src="/dealstry-logo.png" alt={brand.logoText || 'Dealstry'} style={{ height: '30px', width: 'auto', display: 'block', objectFit: 'contain' }} />
                </Link>

                <p>{brand.description}</p>

                {layout.showBadge && (
                  <div className="ds-footer-badge">
                    <span></span>
                    {brand.badgeText}
                  </div>
                )}

                {layout.showSocials && (
                  <div className="ds-footer-socials" aria-label="Social media links">
                    {brand.socials?.instagram && (
                      <a href={brand.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        ig
                      </a>
                    )}
                    {brand.socials?.facebook && (
                      <a href={brand.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        f
                      </a>
                    )}
                    {brand.socials?.twitter && (
                      <a href={brand.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="X">
                        𝕏
                      </a>
                    )}
                    {brand.socials?.youtube && (
                      <a href={brand.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                        ▶
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Dynamic Link Columns */}
              {visibleColumns.map((col) => (
                <div key={col.id} className="ds-footer-column">
                  <h3>{col.title}</h3>
                  <nav className="ds-footer-links" aria-label={`${col.title} links`}>
                    {(col.links || []).map((link) => (
                      <Link key={link.id} href={link.url}>
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </div>
              ))}

            </div>
          )}

          {/* Newsletter Section */}
          {layout.showNewsletter && (
            <div className="ds-footer-newsletter">
              <div className="ds-footer-newsletter-copy">
                <h2>{newsletter.title}</h2>
                <p>{newsletter.description}</p>
              </div>

              <form className="ds-footer-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder={subscribed ? "✓ You're subscribed!" : newsletter.placeholder}
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" disabled={subscribed}>
                  {subscribed ? 'Joined' : newsletter.buttonText}
                </button>
              </form>
            </div>
          )}

          {/* Affiliate Disclosure */}
          {layout.showAffiliateDisclosure && affiliateDisclosure && (
            <div className="ds-footer-affiliate">
              <p>
                <strong>Affiliate Disclosure:</strong> {affiliateDisclosure}
              </p>
            </div>
          )}

          {/* Bottom Bar: Copyright & Legal */}
          <div className="ds-footer-bottom">
            <div className="ds-footer-copyright">
              {bottomBar.copyrightText}
            </div>

            {layout.showLegalLinks && (
              <nav className="ds-footer-legal" aria-label="Legal links">
                {(bottomBar.legalLinks || []).map((link) => (
                  <Link key={link.id} href={link.url}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>

        </div>
      </footer>
    </>
  );
}
