# Iqraa Theme — Comprehensive Production Readiness & Launch Audit (`readboox.com`)

**Date:** 2026-12-07  
**Workspace Root:** `F:\Projects\Salla\Iqraa` (branch `master`)  
**Theme Package:** `F:\Projects\Salla\Iqraa\theme` (`iqraa-by-100milliondev` v1.0.0 on `@salla.sa/twilight-theme-engine` ^1.0.149, branch `main`)  
**Target Production Store:** `https://readboox.com/ar` (currently live on legacy Twig theme `1.381.0`)  
**Visual References:** `insights/Ui-Ux/Home.jpeg`, `insights/Ui-Ux/Catogries.jpeg`, `insights/Ui-Ux/Product Page.jpeg`

---

## 1. Executive Summary

The Iqraa Salla Twilight React theme has completed engineering hardening for production launch on `readboox.com`. All build, typecheck, strict manifest validation, and automated unit/style tests pass after the final code edit:

- **Manifest Validation (`twilight-check-manifest --strict`):** `0 error(s), 0 warning(s)`
- **Production Build (`vite build`):** Client + SSR (`dist/server/index.js`) built cleanly (`exit 0`)
- **TypeScript (`tsc --noEmit`):** Passed (`exit 0`)
- **Automated Test Suite (`vitest run --testTimeout=20000`):** **72/72 test files passed, 626/626 tests passed (`exit 0`)**

**Release status:** **Code-ready for Salla Staging / Live Store Preview (`salla theme dev`) and Release Submission.** Final go-live activation on `readboox.com` depends on:
1. Live visual QA (`/ar` & `/en`, mobile 375px & desktop 1280px+) using `salla theme dev`
2. Merchant catalog/dashboard configuration on Salla (filters, product metadata, bought-together bundles, footer links, home block placement)
3. Pushing commits and submitting the release via Salla CLI (`salla theme publish`) or Salla Partners Portal

---

## 2. Architecture & Scope Implemented

### A. Home Page & Hero Banners (`Home.jpeg`)
- **Hero Slider (`app/components/home/EnhancedSlider.tsx`, `app/styles/04-components/home-blocks.scss`):**
  - Integrated the new `1920×800` hero banner assets into `theme/public/banners/` (`hero-02.jpg`, `hero-04.jpg`, `hero-1.jpg`, `hero-4.jpg`, plus `hero-01.jpg` as fallback background).
  - Removed the legacy `.swiper-slide > div:first-child { display: none !important; }` override so merchant-uploaded and preview slide banners render full-bleed (`1920×800`), with a subtle directional start-side scrim (`overlay-bg::after`) in both RTL and LTR for text contrast.
  - Dual Hero CTAs (`ساعدني في اختيار جهازي` -> `#shop-by-need`, and primary shop CTA -> `slide.url || slide.link || '/latest-products'`).
  - Static fallback device image (`iqraa-hero-device-wrapper`) is automatically hidden whenever `slide.image` is present, and shown with `hero-01.jpg` background when a slide omits an image.
- **Shop by Need (`app/components/home/MainLinks.tsx`):** 4-card static responsive pastel grid with custom inline SVG icons and arrow indicators.
- **Device Showcase (`app/components/home/DeviceShowcase.tsx`) & Bundles (`app/components/home/Bundles.tsx`):** Both registered in `app/router.tsx` and declared in `twilight.json` (`home.device-showcase`, `home.bundles` with `is_default: true`).
- **Business Solutions Block (`app/components/home/BusinessSolutions.tsx`):** Registered in `app/router.tsx` and declared in `twilight.json` (`home.business-solutions`).
- **Discover More (`app/components/home/EnhancedSquareBanners.tsx`):** 5-item compact discovery icon tiles.
- **Newsletter Banner (`app/components/home/Newsletter.tsx`):** Branded dark-violet banner registered in `app/router.tsx`, declared in `twilight.json` (`home.newsletter`, `is_default: true`), and covered by `Newsletter.test.tsx`. *(Note: Salla Twilight does not expose a native storefront newsletter API endpoint; the form currently validates email and triggers `window.salla.notify.success` + confirmation state — wire an external webhook/app endpoint if server-side list capture is required).*

### B. Navigation & Header (`Header.tsx`, `HeaderMainMenu.tsx`, `brandMenu.ts`)
- Two-row Iqraa header: dark topbar + white main bar with wide search pill, wishlist link (`/wishlist`), user menu trigger, and cart summary.
- `IQRA_MENU` streamlined to the 4 approved root categories (`أجهزة الحبر الإلكتروني`, `ملحقات الحبر الإلكتروني`, `أدوات التركيز والإنتاجية`, `الباقات والعروض`) matching `Home.jpeg` and `Product Page.jpeg`, with `IQRA_MEGA_PANELS` and mobile drawer `HeaderNav`.

### C. Category / Product Listing Page (`ProductListPage.tsx`, `product-list.scss`)
- Category hero with dual CTAs (`ساعدني على اختيار الجهاز` -> `/#shop-by-need` and `المقارنة بين الأجهزة` -> `url.compare`), 4 E-Ink benefits strip, loaded-count toolbar, and Salla `<SallaFilters />` sidebar.

### D. Product Details Page (`ProductPage.tsx`, `ProductDetails.tsx`, `ProductEnhancedSections.tsx`, `AddToCartForm.tsx`)
- **Buy Box (`ProductDetails.tsx`):** Brand pill, live price & stock badge (`is_out_of_stock || is_available === false || status === 'out'`), SKU/barcode, branch availability trigger, `<SallaInstallment />` (Tabby/Tamara widget), and `<SallaPayments />` strip (`وسائل الدفع المتاحة`) directly below installment info.
- **Post-Form & Bottom CTAs (`ProductPage.tsx`):** Both CTAs link to `/#shop-by-need` and `url.compare` (no broken `/devices` route).
- **Bought Together (`ProductPage.tsx`):** `<SallaBoughtTogether />` (`<salla-bought-together>`) wired for dashboard-configured complementary accessories/bundles.
- **4-Tab Product Details (`ProductEnhancedSections.tsx`):**
  - `overview`: Dynamic merchant description, "مناسب لمن؟" 4-item audience block (automatically adapts to accessory-neutral copy for covers, pens, nibs, screen protectors, keyboards, and remotes), and dynamic product photo (`product.images?.[1]?.url || product.image?.url || product.images?.[0]?.url`).
  - `specs`: Renders Salla's `<ProductMetadata />` (`<salla-metadata>`) when `product.has_metadata` is true, or a clean empty-state message when unset (no hardcoded/wrong device specs on accessories).
  - `reviews`: Rating summary linked to `<SallaComments />`.
  - `faq`: Automatically switches between E-Ink device FAQs and accessory compatibility/quality FAQs.

### E. Dedicated Business Solutions Route (`/business`)
- Registered explicitly in `app/routes.ts` (`route('/business', 'business.tsx')`) with localized Arabic/English `<title>` and `<meta name="description">`.
- `BusinessPage.tsx` uses store WhatsApp contact (`store?.contacts?.whatsapp` with fallback `966506558151`), `/banners/hero-02.jpg` hero visual, sector tabs, and a quote form whose confirmation generates a full pre-filled WhatsApp quote summary link.

### F. Footer & Localization (`Footer.tsx`, `footer.scss`, `locales/ar.json`, `locales/en.json`)
- Copyright unified to `منصة اقرأ` / `Iqraa Platform` (`blocks.footer.copyright`).
- Official logo rendered with tagline via `<IqraaLogo width={140} height={48} withTagline />`.
- Added `FooterPlatformLinks` column (`أحدث الأجهزة`, `الباقات والعروض`, `حلول المؤسسات` -> `/business`, `المدونة` -> `/blog`) so `/business` and `/blog` stay reachable even when Salla's `menu.footer()` is empty, while preserving `FooterLinksMenu` behavior for merchant-configured links.
- Synced all custom translation keys across both `locales/ar.json` and `locales/en.json`.

---

## 3. Audit Report Reconciliation (`bd41923` vs Current State)

An external review conducted against historical commit `bd41923` flagged several issues. Below is their exact verified status in the current codebase:

| Item | Original Finding (`bd41923`) | Current Verified Status |
| :--- | :--- | :--- |
| **R15 · Specs tab** | Hardcoded Kaleido 3 / Wacom table on all products | **Fixed** — Uses `<ProductMetadata />` when `product.has_metadata`, otherwise empty-state message (`ProductEnhancedSections.tsx`). |
| **R29 · `/business` route** | Not in `routes.ts`, relied on layout hack | **Fixed** — Registered in `app/routes.ts` and `app/routes/business.tsx` with localized head metadata. |
| **R2 · Dual hero CTAs** | Only 1 button in slider | **Fixed** — Two CTAs rendered in `EnhancedSlider.tsx`. |
| **R1 · Brand & tagline** | Footer said `شركة اقـرأ`, hero said `اقرأ` | **Fixed** — Hero uses `منصة اقرأ` / `حيث تبدأ المعرفة`; Footer copyright now uses `منصة اقرأ` (localized); Footer logo renders `iqraa-logo-ar-with-tagline.svg`. |
| **R25 & R31 · Footer links** | No `/blog` or `/business` links if Salla footer menu is empty | **Fixed** — `FooterPlatformLinks` always renders `/latest-products`, `/offers`, `/business`, and `/blog`. |
| **R19 · PDP payment icons** | No payment icons in PDP buy box | **Fixed** — `<SallaPayments />` strip added below `<SallaInstallment />` in `ProductDetails.tsx`. |
| **R17 · "Who is it for?"** | Missing in PDP | **Implemented** — `مناسب لمن؟` block in `overview` tab of `ProductEnhancedSections.tsx` (general audience points; per-product customization can be added via product description/metadata). |
| **R28 · Bundles default** | `home.bundles` `is_default: false` in `twilight.json` | **Fixed** — `is_default: true` in `twilight.json`; plus `device-showcase`, `business-solutions`, and `newsletter` now declared in `twilight.json`. |
| **R8, R9, R10 · Nav & Mega Menu** | 6 roots vs 4 roots / column layout | **Intentional UI Decision** — Simplified to 4 approved roots in `brandMenu.ts` matching `Home.jpeg`; 2–3 link columns + featured products per panel. |
| **R12, R13, R14, R20, R21, R22, R26** | Filters, product naming, compatibility, colors, blog articles | **Salla Merchant Catalog / Content** — Theme components are wired (`SallaFilters`, `ProductMetadata`, `SallaBoughtTogether`); data must be configured in Salla Dashboard. |
| **R23 & R24 · Mobile & Desktop QA** | Needed live device verification | **Pending Live QA** — Run `salla theme dev` and verify 375px mobile & 1280px+ desktop on `/ar` and `/en`. |

---

## 4. Verification Evidence (After Final Edit)

All commands executed inside `F:\Projects\Salla\Iqraa\theme`:

| Check | Command | Result |
| :--- | :--- | :--- |
| Manifest (strict) | `corepack pnpm --dir theme check:manifest -- --strict` | `✓ twilight.json: 0 error(s), 0 warning(s)` |
| Production build | `corepack pnpm --dir theme build` | `✓ built` Client (`44.37s`) + SSR (`dist/server/index.js`) |
| TypeScript | `corepack pnpm --dir theme typecheck` | `exit 0` |
| Full test suite | `corepack pnpm --dir theme test -- --testTimeout=20000` | `72 passed (72)` files · `626 passed (626)` tests |

---

## 5. Step-by-Step Runbook to Go Live on `readboox.com`

### Step 1: Workspace Hygiene & Git Push (`theme/`)
- Verify `theme/.env` is NOT staged (`git -C theme check-ignore -v .env` confirms `.gitignore:5:.env`).
- Note on root `F:\Projects\Salla\Iqraa\`: `package.json` and `pnpm-lock.yaml` at root are empty stubs (no dependencies); keep them untracked or remove them if not needed, and manage the theme strictly from `theme/`.
- Stage, commit, and push `theme/` (`main`):
  ```powershell
  cd F:\Projects\Salla\Iqraa\theme
  git status
  git add app/ locales/ public/banners/ tests/ twilight.json twilight.preview.json
  git commit -m "feat: finalize Iqraa theme banners, twilight manifest, footer, PDP payments, and B2B flow"
  git push origin main
  ```

### Step 2: Live Preview & Visual QA Against Store Data
*(Salla CLI is not currently on `PATH`; install it globally once if needed.)*
```powershell
npm install -g @salla.sa/cli
cd F:\Projects\Salla\Iqraa\theme
salla login
salla theme dev --store 1510890315
```
Open the exact URL printed by `salla theme dev` (with the `/<dev-store>/ar` and `/<dev-store>/en` prefix) and verify:
1. Hero slider banners (`hero-02.jpg`, `hero-04.jpg`, `hero-1.jpg`, `hero-4.jpg`) on mobile (`375px`) and desktop (`1280px+`).
2. `<salla-bought-together>` on a product configured with complementary items in Salla Dashboard.
3. `<salla-payments>` and `<salla-installment>` badges in PDP buy box.
4. `<ProductMetadata />` inside the Specs tab on a product with metadata vs an accessory without metadata.
5. `/business` page & WhatsApp quote submission, `/blog`, and Footer links in both `/ar` and `/en`.
6. Cart drawer -> Checkout handoff smoke test.

### Step 3: Salla Partners Portal & Merchant Dashboard Setup (`readboox.com`)
Before activating the new theme for shoppers:
1. **Update `twilight.json` Partner Metadata (required before Marketplace/Private publish):**
   - Replace starter `author_email` (`support@salla.sa`) and `support_url` (`https://salla.com/`) with your real support email and support URL.
   - Confirm theme `name` (`ar`/`en`) satisfies Salla Partners naming limits (e.g., `اقرأ` / `Iqraa` — single word under 14 chars if required by Partners Portal during submission).
   - Prepare **4+ updated screenshots** in Salla Partners Portal (and ensure company/services verification + private theme minimum pricing >= 1,000 SAR are complete on Salla Partners). Note that while a release is under Salla review, theme editing/publishing is locked until review completes.
2. **Duplicate & Backup Current Live Theme:** In Salla Dashboard -> `ثيماتي` -> duplicate active Twig `1.381.0` theme as `Backup-Readboox-Twig-[Date]`.
2. **Upload / Configure Home Blocks in Theme Customizer:**
   - Upload the 4 `1920×800` hero slides (`hero-02.jpg`, `hero-04.jpg`, `hero-1.jpg`, `hero-4.jpg` from `theme/public/banners/`) into `enhanced-slider` in Salla Theme Customizer (note: in production, Salla reads block data from `twilight.json` / merchant store settings, not `twilight.preview.json`).
   - Add/arrange `device-showcase`, `bundles`, `business-solutions`, `newsletter`, `enhanced-square-banners`, `main-links`, `store-features`, `blog`, and `custom-testimonials`.
3. **Catalog Data:** Populate product metadata attributes (`has_metadata`), filter attributes (brand, screen size, color, usage), and "Bought Together" links on devices.
4. **Footer Menu:** Optionally populate Salla's Footer Important Links menu with legal/policy pages (Privacy, Warranty, Return Policy) — `/latest-products`, `/offers`, `/business`, and `/blog` are already guaranteed by `FooterPlatformLinks`.

### Step 4: Publish & Activate
```powershell
cd F:\Projects\Salla\Iqraa\theme
salla theme list
salla theme publish
```
*(Or connect `Ayman-AbdelMohaimen/Iqraa-By-100MillionDev` in Salla Partners Portal and submit release.)*  
Once Salla finishes building from `main`, preview the draft on `readboox.com`, verify checkout, then click **Activate**. If anything unexpected occurs, revert in under 10 seconds by re-activating `Backup-Readboox-Twig-[Date]` in `ثيماتي`.
