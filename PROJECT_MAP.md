# PROJECT_MAP.md — Iqraa Storefront Theme

**Theme Name:** `Iqraa` (`اقرأ`) — Repository target: `Iqraa Pro`
**Attribution:** Designed By 100MillionDev (`README.md`)
**Runtime:** TanStack Start + Vite 8 + React 19 on `@salla.sa/twilight-theme-engine`

---

## Core Architecture & Files

| Area | Path | Purpose |
| --- | --- | --- |
| App Entry / Router | `app/router.tsx` | Registers home blocks, layout overrides (`product:card`, `product:list-page`, etc.), and theme hooks. |
| Routes Manifest | `app/routes.ts` | Custom/override routes (`/business` -> `business.tsx`, `/compare` -> `compare.tsx`). |
| BOOX Device Catalog | `app/lib/booxCatalog.ts` | Shared 6-device BOOX catalog specs, pricing, and scoring helper powering both `/compare` and Help-Me-Choose Wizard. |
| Navigation Data | `app/lib/brandMenu.ts` | Authoritative 5-section desktop/mobile navigation (`أجهزة الحبر الإلكتروني`, `ملحقات الحبر الإلكتروني`, `أدوات التركيز والإنتاجية`, `الباقات والعروض`, `اكتشف المزيد`) with relative Salla category/search/compare paths. |
| Blog Helpers | `app/lib/blogArticle.ts` | Excerpt, author, category badge, and estimated reading-time helpers for `Blog.tsx`. |
| Sidebar Filters | `app/lib/catalogFilters.ts` | Category-aware curated sidebar filter trees (`devices`, `cases`, `stylus`, `default`) + client price range filter helper for fallback when Salla `<SallaFilters>` is empty. |
| Header Layout | `app/components/layout/Header.tsx`, `HeaderTopnav.tsx`, `HeaderMainMenu.tsx`, `HeaderNav.tsx` | Top utility bar (with `من نحن` beside FAQ), single-row main bar (Logo · Main Menu · Actions including hover/click Search Icon), and mobile drawer. |
| Home Blocks | `app/components/home/*` | `EnhancedSlider`, `StoreFeatures`, `MainLinks`, `DeviceShowcase`, `Bundles`, `Blog`, `BusinessSolutions` (compact footer-adjacent purple bar), `Newsletter`, `CustomTestimonials`. |
| Product Listing | `app/components/product/ProductListPage.tsx`, `CatalogFallbackFilters.tsx` | Catalog grid/list, native `<SallaFilters>`, and automatic `CatalogFallbackFilters` sidebar & drawer fallback. |
| Manifest & Preview | `twilight.json`, `twilight.preview.json` | Salla theme manifest settings/blocks and preview storefront layout preset. |
| Locales | `locales/ar.json`, `locales/en.json` | Arabic (RTL primary) and English UI translations. |
| Screenshots Archive | `docs/screenshots/` | Reference captures moved out of `public/` (`public/Shoots/` removed); update with 4 final screenshots before Salla submission. |
| Task Tracker | `جديد ديسمبر/تعديلات-ديسمبر.md` | Tracked Phase 1 & Phase 2 December production changes. |

---

## Status Summary
- **Phase 1 (Complete pending Phase 2):** Branding unification (`iqraa`), `vitest.config.ts` timeout fix, `Shoots` cleanup, single-row Header + hover/click Search Icon + `من نحن` + `اكتشف المزيد` dropdown, Hero eyebrow & vertical-words removal, spacing tightening, shadow removal across product cards/showcases/bundles, `DeviceShowcase` `"إضافة إلى السلة"` CTA, compact `BusinessSolutions` purple CTA bar above footer, redesigned `Blog` home cards, disabled `enhanced-square-banners` default, `twilight.preview.json` link fixes, and `CatalogFallbackFilters`.
- **Phase 2 (Next):** `/business` B2B rebuild, `/compare` interactive page, Help-Me-Choose Modal, PDP tweaks, AI widget integration, 4 final screenshots, Git repo push (`Iqraa Pro`), and Salla publish.
