import type { Product } from '@salla.sa/twilight-theme-engine/types';
import type { ProductListLoaderData } from '@salla.sa/twilight-theme-engine/routes/product-listing';
import { isEnglishLocale } from './i18nHelpers';

export interface CatalogFilterLink {
  id: string;
  label: string;
  url: string;
}

export type CatalogFilterSectionId = 'devices' | 'cases' | 'stylus' | 'default';

export interface CatalogFilterSpec {
  section: CatalogFilterSectionId;
  categories: CatalogFilterLink[];
  brands: CatalogFilterLink[];
}

export interface PriceRange {
  min?: number;
  max?: number;
}

const search = (term: string) => `/search?q=${encodeURIComponent(term)}`;

const CASES_CATEGORY_IDS = new Set([
  '783571317',
  '744620036',
  '2011139072',
  '1835985155',
  '2084032779',
]);

const STYLUS_CATEGORY_IDS = new Set(['723067992', '82199385']);

const DEVICES_CATEGORY_IDS = new Set(['1609926589', '520732342', '50469739']);

const FILTER_TREES: Record<CatalogFilterSectionId, CatalogFilterSpec> = {
  devices: {
    section: 'devices',
    categories: [
      { id: 'palma', label: 'سلسلة أجهزة Palma', url: search('BOOX Palma') },
      { id: 'go', label: 'سلسلة أجهزة GO', url: search('BOOX Go') },
      { id: 'note', label: 'سلسلة أجهزة Note', url: search('BOOX Note') },
      { id: 'tab', label: 'سلسلة أجهزة Tab', url: search('BOOX Tab') },
      { id: 'screen-small', label: 'أجهزة بشاشة صغيرة', url: search('شاشة صغيرة BOOX') },
      { id: 'screen-medium', label: 'أجهزة بشاشة متوسطة', url: '/أجهزة-القراءة-بشاشة-متوسطة/c50469739' },
      { id: 'screen-large', label: 'أجهزة بشاشة كبيرة', url: '/أجهزة-القراءة-والكتابة-بشاشة-كبيرة/c520732342' },
      { id: 'screen-color', label: 'أجهزة بشاشة ملونة', url: '/أجهزة-القراءة-والكتابة-بشاشة-ملونة/c1609926589' },
      { id: 'screen-mono', label: 'أجهزة بشاشة أبيض وأسود', url: search('شاشة أبيض وأسود BOOX') },
    ],
    brands: [{ id: 'boox', label: 'Boox', url: '/latest-products' }],
  },
  cases: {
    section: 'cases',
    categories: [
      { id: 'cases-palma', label: 'حافظات سلسلة أجهزة Palma', url: '/حافظات-سلسلة-أجهزة-palma/c2084032779' },
      { id: 'cases-go', label: 'حافظات سلسلة أجهزة GO', url: '/حافظات-سلسلة-أجهزة-go/c1835985155' },
      { id: 'cases-note', label: 'حافظات سلسلة أجهزة Note', url: '/حافظات-سلسلة-أجهزة-note/c744620036' },
      { id: 'cases-tab', label: 'حافظات سلسلة أجهزة Tab', url: '/حافظات-سلسلة-أجهزة-tab/c2011139072' },
    ],
    brands: [{ id: 'boox', label: 'Boox', url: '/الحافظات/c783571317' }],
  },
  stylus: {
    section: 'stylus',
    categories: [
      { id: 'stylus-palma', label: 'أقلام سلسلة أجهزة Palma', url: search('قلم Palma BOOX') },
      { id: 'stylus-go', label: 'أقلام سلسلة أجهزة GO', url: search('قلم GO BOOX') },
      { id: 'stylus-note', label: 'أقلام سلسلة أجهزة Note', url: search('قلم Note BOOX') },
      { id: 'stylus-tab', label: 'أقلام سلسلة أجهزة Tab', url: search('قلم Tab BOOX') },
      { id: 'stylus-tips', label: 'رؤوس الأقلام', url: '/رؤوس-الأقلام/c82199385' },
    ],
    brands: [{ id: 'boox', label: 'Boox', url: '/الأقلام/c723067992' }],
  },
  default: {
    section: 'default',
    categories: [],
    brands: [{ id: 'boox', label: 'Boox', url: '/latest-products' }],
  },
};

const EN_FILTER_TREES: Record<CatalogFilterSectionId, CatalogFilterSpec> = {
  devices: {
    section: 'devices',
    categories: [
      { id: 'palma', label: 'Palma Series', url: search('BOOX Palma') },
      { id: 'go', label: 'GO Series', url: search('BOOX Go') },
      { id: 'note', label: 'Note Series', url: search('BOOX Note') },
      { id: 'tab', label: 'Tab Series', url: search('BOOX Tab') },
      { id: 'screen-small', label: 'Compact Screen Devices', url: search('شاشة صغيرة BOOX') },
      { id: 'screen-medium', label: 'Medium Screen Devices', url: '/أجهزة-القراءة-بشاشة-متوسطة/c50469739' },
      { id: 'screen-large', label: 'Large Screen Devices', url: '/أجهزة-القراءة-والكتابة-بشاشة-كبيرة/c520732342' },
      { id: 'screen-color', label: 'Color Display Devices', url: '/أجهزة-القراءة-والكتابة-بشاشة-ملونة/c1609926589' },
      { id: 'screen-mono', label: 'Monochrome Display Devices', url: search('شاشة أبيض وأسود BOOX') },
    ],
    brands: [{ id: 'boox', label: 'Boox', url: '/latest-products' }],
  },
  cases: {
    section: 'cases',
    categories: [
      { id: 'cases-palma', label: 'Palma Series Cases', url: '/حافظات-سلسلة-أجهزة-palma/c2084032779' },
      { id: 'cases-go', label: 'GO Series Cases', url: '/حافظات-سلسلة-أجهزة-go/c1835985155' },
      { id: 'cases-note', label: 'Note Series Cases', url: '/حافظات-سلسلة-أجهزة-note/c744620036' },
      { id: 'cases-tab', label: 'Tab Series Cases', url: '/حافظات-سلسلة-أجهزة-tab/c2011139072' },
    ],
    brands: [{ id: 'boox', label: 'Boox', url: '/الحافظات/c783571317' }],
  },
  stylus: {
    section: 'stylus',
    categories: [
      { id: 'stylus-palma', label: 'Palma Series Stylus', url: search('قلم Palma BOOX') },
      { id: 'stylus-go', label: 'GO Series Stylus', url: search('قلم GO BOOX') },
      { id: 'stylus-note', label: 'Note Series Stylus', url: search('قلم Note BOOX') },
      { id: 'stylus-tab', label: 'Tab Series Stylus', url: search('قلم Tab BOOX') },
      { id: 'stylus-tips', label: 'Stylus Nibs & Tips', url: '/رؤوس-الأقلام/c82199385' },
    ],
    brands: [{ id: 'boox', label: 'Boox', url: '/الأقلام/c723067992' }],
  },
  default: {
    section: 'default',
    categories: [],
    brands: [{ id: 'boox', label: 'Boox', url: '/latest-products' }],
  },
};

/**
 * Returns true when Salla's backend filters API returned actual filter groups.
 * When false, `ProductListPage` renders the theme's curated fallback sidebar.
 */
export function hasPopulatedNativeFilters(filters: ProductListLoaderData['filters']): boolean {
  return Array.isArray(filters) && filters.length > 0;
}

/**
 * Picks which curated sidebar filter set (`devices`, `cases`, `stylus`, or `default`)
 * matches the active category / search listing (`الفلاتر الجانبية.xlsx`).
 */
export function resolveCatalogFilterSpec(
  source: ProductListLoaderData['source'],
  pageTitle?: string,
  pathname?: string,
  locale?: string
): CatalogFilterSpec {
  const categoryId = source.type === 'categories' && source.value ? String(source.value) : '';
  const text = `${pageTitle ?? ''} ${pathname ?? ''}`.toLowerCase();
  const trees = isEnglishLocale(locale) ? EN_FILTER_TREES : FILTER_TREES;

  if (
    CASES_CATEGORY_IDS.has(categoryId) ||
    /حافظات|جرابات|covers|cases/.test(text)
  ) {
    return trees.cases;
  }

  if (
    STYLUS_CATEGORY_IDS.has(categoryId) ||
    /أقلام|اقلام|رؤوس|ستايلس|stylus|pen|tips/.test(text)
  ) {
    return trees.stylus;
  }

  if (
    DEVICES_CATEGORY_IDS.has(categoryId) ||
    source.type === 'latest' ||
    /أجهزة|اجهزة|قراءة|شاشة|boox|note|tab|palma/.test(text)
  ) {
    return trees.devices;
  }

  return trees.default;
}

function productNumericPrice(product: Product): number | null {
  const candidates = [product.sale_price, product.price, product.regular_price];
  for (const candidate of candidates) {
    if (typeof candidate === 'number' && Number.isFinite(candidate)) return candidate;
    if (candidate && typeof candidate === 'object' && 'amount' in candidate) {
      const amount = Number((candidate as { amount?: unknown }).amount);
      if (Number.isFinite(amount)) return amount;
    }
  }
  return null;
}

/** Client-side fallback price filter when Salla's native filters aren't populated yet. */
export function filterProductsByPrice(products: Product[], range: PriceRange): Product[] {
  const { min, max } = range;
  if (min == null && max == null) return products;
  return products.filter((item) => {
    const price = productNumericPrice(item);
    if (price == null) return true;
    if (min != null && price < min) return false;
    if (max != null && price > max) return false;
    return true;
  });
}
