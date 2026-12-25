# Dealstry Enterprise Design System

The official Design System documentation and implementation reference for **Dealstry**, derived directly from the production specification in `Design System.html`.

---

## 1. Brand & Core Philosophy

**Dealstry** is engineered as a high-frequency, trust-first discovery engine for Indian online shopping deals, loot drops, coupons, and discounts. The visual language conveys:
- **Urgency without visual clutter**: High-contrast flash badges and countdown indicators balanced by generous white space and clean elevation.
- **Uncompromised Trust & Transparency**: Clear MRP strikes, verified badges with tooltips, actual savings calculations, and merchant identity logos.
- **High-Affordance CTAs**: High-visibility Primary `#FF5F2E` (Deal Coral) and Secondary `#3800FF` (Electric Indigo) ensuring effortless conversion paths.

---

## 2. Token Architecture

### 2.1 Color Palette

| Token Group | Primary Variable | Hex Code | Use Case |
| :--- | :--- | :--- | :--- |
| **Primary (Brand)** | `--color-primary` | `#FF5F2E` | Primary action buttons, active tabs, accent borders, deal badges |
| Primary Tones | `--color-primary-50` to `900` | `#fff4f0` to `#8c2605` | Light tints for hover/active fills, dark shades for pressed states |
| **Secondary** | `--color-secondary` | `#3800FF` | Navigation highlights, links, store badges, campaign banners |
| Secondary Tones | `--color-secondary-50` to `900` | `#f4f0ff` to `#10004a` | Subtle badge backgrounds, gradient blends |
| **Success / Trust** | `--color-success` | `#17F989` | Verified merchant ticks, 100% working coupons, loot alerts |
| **Error / Alert** | `--color-error` | `#ef4444` | Expired deals, stock runout warnings, form error states |
| **Warning / Attention** | `--color-warning` | `#C83201` | "Hurry! Expiring in 2 hours", limited quantity warnings |
| **CTA Gold** | `--color-cta` | `#FDD221` | "Copy Code & Go", special festive highlights |
| **Neutrals** | `--color-neutral-0` to `950` | `#ffffff` to `#030712` | High-fidelity 18-step neutral ramp for crisp typography & surfaces |

### 2.2 Typography Scale

- **Font Family (Base)**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- **Font Family (Mono)**: `'Monaco', 'Courier New', monospace` (used for coupon promo codes and raw IDs)
- **Modular Scale**:
  - `xs`: `0.75rem` (12px) - Badges, timestamps, fine print
  - `sm`: `0.875rem` (14px) - Meta info, button small, secondary text
  - `base`: `1rem` (16px) - Body copy, standard inputs, standard buttons
  - `lg`: `1.125rem` (18px) - Card subheadings, prominent prices
  - `xl`: `1.25rem` (20px) - Section subtitles, modal titles
  - `2xl`: `1.5rem` (24px) - Card titles, modal headers
  - `3xl`: `1.875rem` (30px) - Page titles, category headers
  - `4xl`: `2.25rem` (36px) - Feature heroes, promotional banners
  - `5xl`: `3.0rem` (48px) - Display landing banners

### 2.3 Spacing & Border Radii

- **Spacing scale**: 4px base (`--space-1`: 0.25rem ... `--space-10`: 2.5rem).
- **Border Radii**:
  - `--radius-xs`: `0.25rem` (4px) - Tooltips, micro tags
  - `--radius-sm`: `0.375rem` (6px) - Badges, small inputs
  - `--radius-md`: `0.5rem` (8px) - Standard buttons, inputs, pills
  - `--radius-lg`: `0.75rem` (12px) - Deal cards, store cards, popovers
  - `--radius-xl`: `1rem` (16px) - Modals, hero containers, floating drawers
  - `--radius-2xl`: `1.5rem` (24px) - Sheet containers, pill badges
  - `--radius-full`: `9999px` - Avatars, circular counters, pill tags

### 2.4 Shadows & Elevations

- `--shadow-xs`: Micro card elevation on light backgrounds
- `--shadow-sm`: Standard resting deal card
- `--shadow-md`: Hover state for clickable cards, dropdown menus
- `--shadow-lg`: Sticky navigation, active modals, floating alerts
- `--shadow-xl`: Side drawers, mega-search overlays

---

## 3. The 42 Core Components Matrix

The design system implements 42 categorized components:

1. **Buttons System**: Primary (`.btn--primary`), Secondary (`.btn--secondary`), Outline (`.btn--outline`), Neutral (`.btn--neutral`), Danger (`.btn--danger`), Ghost (`.btn--ghost`), Sizes (xs, sm, md, lg, xl), Block width, Icon-only.
2. **Inputs Registry**: Floating label inputs, Search bar with embedded icon, Password with toggle, Clearable inputs, Error/Success state borders, Segmented OTP input boxes.
3. **Textareas Matrix**: Auto-growing textareas, character counter footer, error states.
4. **Selects & Comboboxes**: Native styled selects, search-filterable dropdowns, multi-select tag chips.
5. **Checkboxes**: Custom brand-checked square checkboxes, indeterminate states, disabled states.
6. **Radio Selection**: Custom circular radio buttons with primary focus rings, radio card groups.
7. **Switches & Toggles**: Compact switch, standard toggle, with icon indicators (Light/Dark mode, Deal Alerts).
8. **Sliders & Ranges**: Price range slider (Min ₹ - Max ₹), dual thumb range selector with bubble values.
9. **Badges & Dots**: Pill badges (`.badge--primary`, `.badge--success`), Discount pill (`-75% OFF`), Loot drop badge, Verified tick badge, Live pulsating dot indicator.
10. **Chips & Tags**: Removable filter chips, category chips, hashtag pills, interactive toggle chips.
11. **Avatars**: Circular profile avatars, store logo avatars, stacked avatar groups (`+42 others saved`).
12. **Dividers & Spacers**: Horizontal line with centered text (`OR`), vertical bar separators, dashed voucher cut-lines.
13. **Functional Cards**: Basic card, elevated card, horizontal card, bordered card, interactive hover card.
14. **Coupon Vouchers**: Scissor dashed cutouts, masked code box ("GET***"), Click-to-copy button, terms expandable modal.
15. **Deal Flash Sales Cards**: Vertical grid deal card, countdown timer header, image thumbnail, store badge, verified check, current price (₹ bold), MRP strike, calculated % savings, CTA ("Grab Deal").
16. **Store Grid Cards**: Store logo badge, active cashback % banner, total deals count, follow button.
17. **Product Overlays**: Hover zoom, quick save heart icon, quick preview trigger, price drop alert bell.
18. **Review Star Grids**: 5-star rating visualizer, score breakdown bars, verified buyer check.
19. **Menu Bar Frameworks**: Top navigation bar with store categories, search shortcut (`Cmd+K`), notification bell, user profile menu.
20. **Breadcrumb Tracks**: Home > Electronics > Audio > Headphones with chevron separators.
21. **Tabs & Segmented**: Underline active tab (`border-b-2 border-primary`), pill segmented control (`All Deals`, `Coupons`, `Price Drops`).
22. **Accordions Group**: Frequently asked questions, store terms, single or multi-expand modes with smooth chevron animation.
23. **Tables & Data Grids**: Admin tables with sorting headers, checkbox row selection, sticky header, action menu dots, pagination bar.
24. **Modals & Dialogs**: Centered modal overlay, confirmation dialog, blurred backdrop, escape key listener.
25. **Drawers Side Sheets**: Slide-over drawer for Mobile filters, Cart, Quick Deal Preview, Admin job inspect.
26. **Tooltip Alignments**: Top, bottom, left, right tooltip bubbles with arrow indicators.
27. **Popovers Context Menu**: Click-triggered contextual menu (Share, Report, Duplicate, Expired).
28. **Alerts Global Banner**: Top banner notification (`Loot alert! 90% off glitch live`), dismissible button.
29. **Toast Slide-ins**: Floating toast notifications (Success: "Coupon code copied to clipboard!").
30. **Pagination Infinite**: Page numbers, Previous/Next buttons, Load More trigger button, Infinite scroll spinner.
31. **Steppers Linear Track**: Import workflow stepper (`Validate URL` > `Extract` > `Normalize` > `Review` > `Publish`).
32. **Search Instant Panels**: Autocomplete drop panel with Recent Searches, Trending Stores, Suggested Deals.
33. **Filter Cloud Arrays**: Left sidebar sticky filters (Stores, Categories, Discount %, Price range, Bank offers).
34. **Grid Forms Framework**: 2-column, 3-column admin form grids with aligned labels and helper messages.
35. **File Drag Drop Zones**: Media asset drag & drop uploader with file type validator and progress bar.
36. **Empty States**: Friendly illustration, "No deals found", reset filters CTA.
37. **Skeleton Shimmering**: Loading cards with animated gradient shimmer (`deal-card-skeleton`).
38. **Progress Bars & Rings**: Deal claimed % progress bar (`78% claimed`), circular trust score ring.
39. **KPI Comparative Stat**: Metric stat card (Total Outbound Clicks, Gross Sales, Active Deals) with up/down delta badges.
40. **Hero Section Split**: Landing hero with search input, trending store logo carousel, promotional graphics.
41. **Footer Sitemap Legal**: Multi-column footer with Categories, Stores, About, Disclaimer, Affiliate Disclosure, Copyright.
42. **Sidebar Icon Rails**: Admin / desktop collapsed icon navigation with tooltips and expandable submenus.

---

## 4. Integration with Dealstry Frontend

### Linking the Stylesheet in Next.js

```tsx
// app/layout.tsx
import '@/design-system/dealstry-tokens.css';
import '@/design-system/dealstry-components.css';
```

### Using with Tailwind CSS

All tokens are mapped to Tailwind utilities in `design-system/tailwind.config.ts`.
Example:
```tsx
<div className="bg-white rounded-deal-lg shadow-deal-sm p-4 border border-dealstry-neutral-200 hover:shadow-deal-md transition-shadow">
  <span className="bg-dealstry-primary-50 text-dealstry-primary-600 font-bold text-xs px-2 py-1 rounded-full">
    75% OFF
  </span>
  <h3 className="font-semibold text-dealstry-neutral-900 mt-2 line-clamp-2">
    Sony WH-1000XM5 Wireless Headphones
  </h3>
  <div className="flex items-baseline gap-2 mt-2">
    <span className="text-xl font-bold text-dealstry-neutral-900">₹24,990</span>
    <span className="text-sm line-through text-dealstry-neutral-400">₹34,990</span>
  </div>
  <button className="mt-4 w-full bg-dealstry-primary hover:bg-dealstry-primary-600 text-white font-semibold py-2 px-4 rounded-deal-md shadow-deal-xs transition-colors">
    Grab Deal
  </button>
</div>
```

---

## 5. Accessibility & Performance Checklist

- **Color Contrast**: All primary text against white meets WCAG AAA (contrast ratio > 7:1).
- **Focus Rings**: All interactive controls feature explicit `--focus-ring-color: #FF5F2E` with 2px offset.
- **Semantic Tags**: Semantic `<article>`, `<header>`, `<main>`, `<nav>`, and `<aside>` used throughout.
- **Touch Targets**: Minimum 44x44px hit targets for all mobile buttons, tabs, and interactive chips.
