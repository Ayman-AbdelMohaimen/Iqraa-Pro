import { findBooxDevice, type BooxDeviceSpec } from './booxCatalog';
import { buildCartDeepLink } from './cartDeepLink';
import { isEnglishLocale } from './i18nHelpers';

export const DEFAULT_IQRAA_WHATSAPP = '966506558151';

export function normalizeWhatsappNumber(raw?: string | null): string {
  const digits = raw?.replace(/[^\d]/g, '') ?? '';
  if (!digits) return DEFAULT_IQRAA_WHATSAPP;
  if (digits.startsWith('05')) return `966${digits.slice(1)}`;
  return digits;
}

export function buildWhatsappHref(rawPhone: string | null | undefined, message: string): string {
  return `https://wa.me/${normalizeWhatsappNumber(rawPhone)}?text=${encodeURIComponent(message)}`;
}

export interface ConciergeTrack {
  id: 'study' | 'reading' | 'work';
  deviceId: string;
  bundleProductIds: number[];
  coupon?: string;
  ar: {
    label: string;
    badge: string;
    summary: string;
  };
  en: {
    label: string;
    badge: string;
    summary: string;
  };
}

/**
 * Interactive WhatsApp quick-reply tracks defined in `ملف التحسينات المقترحة`:
 * guides hesitant buyers straight to a curated device + 1-click bundle cart link.
 */
export const WHATSAPP_CONCIERGE_TRACKS: ConciergeTrack[] = [
  {
    id: 'study',
    deviceId: 'boox-note-air-6-c',
    bundleProductIds: [918199446, 799663912, 910579495],
    ar: {
      label: 'قراءة وتدوين ملاحظات (طلاب وباحثين)',
      badge: 'الأكثر اختياراً للدارسين',
      summary: 'BOOX Note Air 6 C بشاشة 10.3" ملونة وقلم لتدوين الملاحظات والمراجع.',
    },
    en: {
      label: 'Reading & Note-Taking (Students & Researchers)',
      badge: 'Top Study Pick',
      summary: 'BOOX Note Air 6 C with a 10.3" color E Ink display and stylus for notes.',
    },
  },
  {
    id: 'reading',
    deviceId: 'boox-go-7',
    bundleProductIds: [1649236426, 19658034],
    ar: {
      label: 'قراءة روايات وكتب فقط وتنقل خفيف',
      badge: 'خفيف ومريح للعين',
      summary: 'BOOX Go 7 بشاشة 7" فائقة الوضوح ووزن مثالي للقراءة اليومية في كل مكان.',
    },
    en: {
      label: 'Books, Novels & Light Travel',
      badge: 'Pocket & Eye-Friendly',
      summary: 'BOOX Go 7 with a crisp 7" display built for effortless daily reading.',
    },
  },
  {
    id: 'work',
    deviceId: 'boox-tab-x-c',
    bundleProductIds: [1605540558, 910579495],
    ar: {
      label: 'رسم، إنتاجية، وتطبيقات متقدمة',
      badge: 'شاشة مكتبية 13.3"',
      summary: 'BOOX Tab X C بحجم A4 وبطارية 6,300 mAh لإدارة الملفات والمشاريع.',
    },
    en: {
      label: 'Sketching, Productivity & Heavy PDFs',
      badge: '13.3" A4 Workspace',
      summary: 'BOOX Tab X C with a 13.3" color canvas and 6,300 mAh battery.',
    },
  },
];

export interface ResolvedConciergePick {
  track: ConciergeTrack;
  device: BooxDeviceSpec;
  label: string;
  badge: string;
  summary: string;
  cartPath: string;
  whatsappHref: string;
}

export function resolveConciergePick(
  track: ConciergeTrack,
  options?: { locale?: string; origin?: string; rawPhone?: string | null }
): ResolvedConciergePick | null {
  const isEn = isEnglishLocale(options?.locale);
  const device = findBooxDevice(track.deviceId, options?.locale);
  if (!device) return null;

  const copy = isEn ? track.en : track.ar;
  const cartPath = buildCartDeepLink(track.bundleProductIds, {
    locale: options?.locale,
    coupon: track.coupon,
  });
  const absoluteCartUrl = buildCartDeepLink(track.bundleProductIds, {
    locale: options?.locale,
    coupon: track.coupon,
    origin: options?.origin,
  });

  const waMessage = isEn
    ? [
        `Hello Iqraa Team, I selected: "${copy.label}".`,
        `Recommended device: ${device.name}`,
        `Direct bundle cart link: ${absoluteCartUrl}`,
      ].join('\n')
    : [
        `مرحباً منصة اقرأ، اخترت مسار: "${copy.label}".`,
        `الجهاز المرشح: ${device.name}`,
        `رابط إضافة الباقة المباشر للسلة: ${absoluteCartUrl}`,
      ].join('\n');

  return {
    track,
    device,
    label: copy.label,
    badge: copy.badge,
    summary: copy.summary,
    cartPath,
    whatsappHref: buildWhatsappHref(options?.rawPhone, waMessage),
  };
}
