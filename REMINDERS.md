# 📌 Dealstry Project Reminders & Action Items

> **Note for Agent:** Whenever the user says **"remind later"** or asks to save an item for future review, record the full context, technical details, and actionable next steps in this file under the appropriate section.

---

## 📋 Active Reminders & Pending Review Items

### 1. Affiliate Link Engine & Cashback Monetization (Store Card 4)
* **Date Added:** 11 November 2026
* **Status:** `[PENDING REVIEW / FUTURE INTEGRATION]`
* **Location in Code:**
  - Admin Add/Edit Store: Card 4 in [`admin-dashboard.html`](file:///Users/srikanth/Desktop/Dealstry/admin-dashboard.html#L7706) & [`src/app/admin/page.tsx`](file:///Users/srikanth/Desktop/Dealstry/src/app/admin/page.tsx)
  - Data Structure: `StoreLandingDetails` in [`src/data/store-landing-data.ts`](file:///Users/srikanth/Desktop/Dealstry/src/data/store-landing-data.ts)
  - Frontend Redirect Engine: [`src/components/discovery/SpotlightCodeModal.tsx`](file:///Users/srikanth/Desktop/Dealstry/src/components/discovery/SpotlightCodeModal.tsx) & [`src/app/stores/[slug]/page.tsx`](file:///Users/srikanth/Desktop/Dealstry/src/app/stores/%5Bslug%5D/page.tsx)

#### 📝 Context & Architecture Overview:
This is Dealstry's core revenue engine. When shoppers click "Show Coupon Code", "Grab Deal", or "Activate Cashback", raw store/deal URLs are converted into trackable affiliate redirect links.

* **Tracking Networks Supported:**
  - Cuelinks Express (automated deep linking for Indian e-commerce)
  - EarnKaro Link Engine (social commerce & fast tracking)
  - Amazon Associates Direct (PA-API / custom tag attribution)
  - Impact Radius Direct (enterprise brand direct partnerships)
  - Admitad Global (international & cross-border merchants)
  - Direct Brand Agreements (custom affiliate campaigns)
  - Custom Postback Webhooks (server-to-server conversion callbacks)

* **Key Configuration Fields in Card 4:**
  1. `input-cs-network`: Tracking network selector
  2. `input-cs-subid`: Affiliate campaign SubID tag (e.g. `dealstry_{userId}_{storeSlug}`)
  3. `input-cs-cashback`: Customer-facing headline (e.g. `Up to 8.5% Real Cashback via Dealstry`)
  4. `input-cs-tracking-time`: Tracking SLA (e.g. `Tracks in 24 Hours`)
  5. `input-cs-redirect-tpl`: Base URL redirect template (`https://linksredirect.com/?cid=1234&subid={subid}&url={url}`)
  6. `panel-section-toggle (data-panel-key="affiliate")`: ON/OFF switch to show or hide cashback callouts if a merchant has no affiliate contract

#### 🚀 Future Action Items to Revisit:
- [ ] Connect production affiliate network API keys / CIDs (Cuelinks, EarnKaro, etc.).
- [ ] Implement backend server redirect endpoint (`/api/out/[dealId]`) that dynamically injects registered user ID into the SubID for accurate click-to-purchase matching.
- [ ] Build automated postback webhook receiver (`/api/webhooks/affiliate-postback`) to receive conversion reports from affiliate networks.

---

### 2. Real Cashback via Dealstry (User Incentive & Wallet Engine)
* **Date Added:** 11 November 2026
* **Status:** `[PENDING REVIEW / MONETIZATION IMPLEMENTATION]`
* **Location in Code:**
  - Store Page Hero Banner: [`src/app/stores/[slug]/page.tsx`](file:///Users/srikanth/Desktop/Dealstry/src/app/stores/%5Bslug%5D/page.tsx#L488)
  - Directory Store Cards: [`src/app/stores/page.tsx`](file:///Users/srikanth/Desktop/Dealstry/src/app/stores/page.tsx)
  - Cashback & Karma Modal: [`src/components/karma/UserKarmaModal.tsx`](file:///Users/srikanth/Desktop/Dealstry/src/components/karma/UserKarmaModal.tsx)

#### 📝 Context & Architecture Overview:
The "⚡ Dealstry Cashback Active" hero pill gives shoppers a tangible financial reason to use Dealstry over competitors like GrabOn or CouponDunia.

* **Frontend Visual Display:**
  - Displayed in the top store header next to the "Visit Store" button:
    - Top line: `⚡ DEALSTRY CASHBACK ACTIVE`
    - Bottom line: `Up to 8.5% Real Cashback via Dealstry` (configurable per store in Admin Card 4)
  - Shows tracking speed expectation: *"Tracks in 24 Hours & credited to Dealstry wallet"*.

* **End-to-End Cashback Lifecycle:**
  1. **Click & Cookie Attribution:** User clicks a coupon/deal -> Dealstry logs click session and redirects user to merchant with tracking SubID.
  2. **Order Placement:** User checks out on merchant site (Myntra, Ajio, Amazon, etc.).
  3. **Pending Status (Within 24-48 Hours):** Merchant reports transaction -> Dealstry credits user's wallet with **"Pending Cashback"**.
  4. **Confirmation & Return Window (45-60 Days):** Once return/cancellation period clears, status switches to **"Confirmed / Withdrawable"**.
  5. **Payout Redemption:** User requests payout directly to their UPI ID or Bank Account via NEFT/IMPS.

#### 🚀 Future Action Items to Revisit:
- [ ] Finalize the platform cashback sharing split (e.g. Dealstry keeps 30% of affiliate commission, returns 70% to user as real cashback).
- [ ] Build User Wallet Dashboard page (`/wallet` or `/account/cashback`) showing:
  - Total Cashback Earned
  - Pending Cashback (Under validation)
  - Available for Withdrawal
  - "Withdraw via UPI" button with instant payout gateway integration (RazorpayX / Cashfree).
- [ ] Connect Dealstry Karma points with cashback multipliers (e.g. Tier 1 users get 1x cashback, Tier 3 "Super Deal Hunter" gets 1.25x booster).

---

## 📂 Reminder Log & History

| # | Item Title | Category | Date Logged | Trigger Phrase |
|---|---|---|---|---|
| 1 | Affiliate Link Engine & Cashback Monetization | Admin / Monetization | 11 Nov 2026 | User requested save for later |
| 2 | Real Cashback via Dealstry | Monetization / User Wallet | 11 Nov 2026 | User requested save for later |
