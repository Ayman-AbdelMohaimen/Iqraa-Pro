import type { CatalogFilterSectionId } from './catalogFilters';

export type InternalHeroSection =
  | 'default'
  | 'devices'
  | 'readers'
  | 'color-ink'
  | 'cases'
  | 'stylus'
  | 'controllers'
  | 'focus'
  | 'bundles'
  | 'openbox'
  | 'business';

export type InternalHeroBgStyle = 'lavender' | 'white' | 'purple-deep' | 'custom';

export const DEFAULT_INTERNAL_HERO_IMAGE = '/banners/internal-default.png';
export const DEFAULT_BUSINESS_HERO_IMAGE = '/banners/internal-business.png';

export const SECTION_DEFAULT_HERO_IMAGES: Record<InternalHeroSection, string> = {
  default: '/banners/internal-default.png',
  devices: '/banners/internal-devices.png',
  readers: '/banners/internal-readers.png',
  'color-ink': '/banners/internal-color-ink.png',
  cases: '/banners/internal-cases.png',
  stylus: '/banners/internal-stylus.png',
  controllers: '/banners/internal-controllers.png',
  focus: '/banners/internal-focus.png',
  bundles: '/banners/internal-bundles.png',
  openbox: '/banners/internal-openbox.png',
  business: '/banners/internal-business.png',
};

const SECTION_IMAGE_SETTING_KEYS: Record<InternalHeroSection, string> = {
  default: 'internal_hero_default_image',
  devices: 'internal_hero_devices_image',
  readers: 'internal_hero_readers_image',
  'color-ink': 'internal_hero_color_ink_image',
  cases: 'internal_hero_cases_image',
  stylus: 'internal_hero_stylus_image',
  controllers: 'internal_hero_controllers_image',
  focus: 'internal_hero_focus_image',
  bundles: 'internal_hero_bundles_image',
  openbox: 'internal_hero_openbox_image',
  business: 'internal_hero_business_image',
};

const CATALOG_ROTATION_ORDER: InternalHeroSection[] = [
  'default',
  'devices',
  'color-ink',
  'readers',
  'cases',
  'stylus',
  'controllers',
  'focus',
  'bundles',
  'openbox',
];

function normalizeText(value?: string | null): string {
  return (value || '').trim().toLowerCase();
}

/** Detect transparent PNG cutout assets by URL extension. */
export function isPngCutoutUrl(url?: string | null): boolean {
  return Boolean(url && /\.png(\?|#|$)/i.test(url));
}

/** Extract string value from Salla dropdown settings (`'val'`, `{ value }`, or `[{ value }]`). */
export function readThemeOption(raw: unknown): string | undefined {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    return trimmed || undefined;
  }
  if (Array.isArray(raw) && raw.length > 0) {
    return readThemeOption(raw[0]);
  }
  if (raw && typeof raw === 'object') {
    const obj = raw as { value?: unknown; url?: unknown };
    if (typeof obj.value === 'string' && obj.value.trim()) return obj.value.trim();
    if (typeof obj.url === 'string' && obj.url.trim()) return obj.url.trim();
  }
  return undefined;
}

/** Extract non-empty image URL from Salla image settings. */
export function readThemeImageUrl(raw: unknown): string | undefined {
  const url = readThemeOption(raw);
  if (!url || url === 'null' || url === 'undefined') return undefined;
  return url;
}

/** Detect which internal hero bucket matches the current listing route/title. */
export function resolveInternalHeroSection(options: {
  filterSection?: CatalogFilterSectionId;
  sourceType?: string;
  title?: string;
  pathname?: string;
}): InternalHeroSection {
  const haystack = `${normalizeText(options.title)} ${normalizeText(options.pathname)}`;

  if (/open[\s-]?box|مفتوح(ة)?\s*الصندوق|فحص\s*المصنع/.test(haystack)) {
    return 'openbox';
  }

  if (
    options.sourceType === 'offers' ||
    /باقات|الباقات|عروض|العروض|bundles?|offers?/.test(haystack)
  ) {
    return 'bundles';
  }

  if (/تحكم|التحكم|ريموت|تقليب|controllers?|remotes?|turners?|c547979611/.test(haystack)) {
    return 'controllers';
  }

  if (/تركيز|التركيز|موقت|مؤقت|مخططات|تنظيم|إنتاجية|focus|timers?|planners?|organizers?|productivity/.test(haystack)) {
    return 'focus';
  }

  if (/ملونة|ملون|كاليدو|color|kaleido|c1609926589/.test(haystack)) {
    return 'color-ink';
  }

  if (
    options.filterSection === 'cases' ||
    /حافظ|أغطي|غلاف|cases?|covers?|c783571317/.test(haystack)
  ) {
    return 'cases';
  }

  if (
    options.filterSection === 'stylus' ||
    /أقلام|قلم|رؤوس|stylus|nibs?|pens?|c723067992|c82199385/.test(haystack)
  ) {
    return 'stylus';
  }

  if (/قارئ|القراءة\s*والتنقل|صغيرة|palma|go\s*[67]|mono|أبيض\s*وأسود|readers?|compact/.test(haystack)) {
    return 'readers';
  }

  if (options.filterSection === 'devices') {
    return 'devices';
  }

  return 'default';
}

export interface ResolvedInternalHeroMedia {
  showImage: boolean;
  primaryImage: string;
  rotationPool: string[];
  autoRotate: boolean;
  isCustomUploaded: boolean;
}

/** Resolve active hero image, rotation candidates, and visibility from theme settings. */
export function resolveInternalHeroMedia(options: {
  settings?: Record<string, unknown>;
  section: InternalHeroSection;
  categoryImage?: string;
  fallbackImage?: string;
}): ResolvedInternalHeroMedia {
  const settings = options.settings ?? {};
  const showImage = settings.internal_hero_show_image !== false;
  const autoRotate = settings.internal_hero_auto_rotate === true;
  const categoryImg = readThemeImageUrl(options.categoryImage);
  const builtInDefault = options.fallbackImage || SECTION_DEFAULT_HERO_IMAGES[options.section] || DEFAULT_INTERNAL_HERO_IMAGE;

  if (categoryImg) {
    return {
      showImage,
      primaryImage: categoryImg,
      rotationPool: [categoryImg],
      autoRotate: false,
      isCustomUploaded: true,
    };
  }

  const sectionImage = readThemeImageUrl(settings[SECTION_IMAGE_SETTING_KEYS[options.section]]);
  const defaultOverride =
    options.section === 'default'
      ? readThemeImageUrl(settings.internal_hero_default_image)
      : undefined;
  const preferred = sectionImage || defaultOverride || builtInDefault;

  if (!autoRotate) {
    return {
      showImage,
      primaryImage: preferred,
      rotationPool: [preferred],
      autoRotate: false,
      isCustomUploaded: Boolean(sectionImage || defaultOverride),
    };
  }

  const rotationPool: string[] = [preferred];
  const seen = new Set<string>([preferred]);

  for (const key of CATALOG_ROTATION_ORDER) {
    const candidate =
      readThemeImageUrl(settings[SECTION_IMAGE_SETTING_KEYS[key]]) ||
      SECTION_DEFAULT_HERO_IMAGES[key];
    if (candidate && !seen.has(candidate)) {
      seen.add(candidate);
      rotationPool.push(candidate);
    }
  }

  return {
    showImage,
    primaryImage: rotationPool[0],
    rotationPool,
    autoRotate: rotationPool.length > 1,
    isCustomUploaded: Boolean(sectionImage || defaultOverride),
  };
}

function isDarkHexColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean.slice(0, 6);
  if (!/^[0-9a-f]{6}$/i.test(full)) return false;

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.45;
}

export interface ResolvedInternalHeroBg {
  style: InternalHeroBgStyle;
  customColor?: string;
  isDark: boolean;
}

/** Resolve banner background preset + optional custom hex color from theme settings. */
export function resolveInternalHeroBg(settings?: Record<string, unknown>): ResolvedInternalHeroBg {
  const rawStyle = readThemeOption(settings?.internal_hero_bg_style);
  const style: InternalHeroBgStyle =
    rawStyle === 'white' || rawStyle === 'purple-deep' || rawStyle === 'custom'
      ? rawStyle
      : 'lavender';

  const rawColor = readThemeOption(settings?.internal_hero_bg_color);
  const validHex =
    rawColor && /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(rawColor)
      ? rawColor
      : undefined;

  if (style === 'purple-deep') {
    return { style, isDark: true };
  }

  if (style === 'custom' && validHex) {
    return { style, customColor: validHex, isDark: isDarkHexColor(validHex) };
  }

  return { style: style === 'white' ? 'white' : 'lavender', isDark: false };
}
