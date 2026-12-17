import { isEnglishLocale } from './i18nHelpers';

export type WizardNeed = 'reading' | 'study' | 'work' | 'travel';
export type WizardSize = 'small' | 'medium' | 'large' | 'any';
export type WizardDisplay = 'color' | 'mono' | 'any';

export interface BooxDeviceSpec {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  url: string;
  productId?: number;
  specs: {
    screenSize: string;
    screenType: string;
    resolution: string;
    ram: string;
    storage: string;
    os: string;
    battery: string;
    stylusSupport: boolean;
    speakers: boolean;
    bestFor: string;
  };
  wizard: {
    needs: WizardNeed[];
    size: Exclude<WizardSize, 'any'>;
    display: Exclude<WizardDisplay, 'any'>;
    tagline: string;
    reasons: string[];
  };
}

interface BooxEnOverride {
  subtitle: string;
  specs: Pick<BooxDeviceSpec['specs'], 'screenSize' | 'screenType' | 'bestFor'>;
  wizard: Pick<BooxDeviceSpec['wizard'], 'tagline' | 'reasons'>;
}

export const BOOX_DEVICES: BooxDeviceSpec[] = [
  {
    id: 'boox-go-10-3-gen-2',
    name: 'BOOX Go 10.3 Gen II',
    subtitle: 'للقراءة والكتابة اليومية',
    price: 2099,
    image:
      'https://cdn.salla.sa/WZNRy/e4d7bb4e-afb7-4c8d-aa5d-d060362ea240-500x500-a6mvtpuxbJ0CRsSxPMNbFdXl45sCasJsJpRKo6SY.jpg',
    url: '/search?q=BOOX+Go+10.3',
    specs: {
      screenSize: '10.3 بوصة',
      screenType: 'E Ink Carta 1300 (أحادية)',
      resolution: '2480 × 1860 (300 ppi)',
      ram: '4 GB',
      storage: '64 GB',
      os: 'Android 14',
      battery: '3,700 mAh',
      stylusSupport: true,
      speakers: false,
      bestFor: 'القراءة اليومية، الكتابة، وإدارة المهام',
    },
    wizard: {
      needs: ['reading', 'study'],
      size: 'medium',
      display: 'mono',
      tagline: 'مثالي للقراءة اليومية وتدوين الملاحظات بشاشة عالية التباين.',
      reasons: [
        'شاشة أحادية حادة جداً لقراءة الكتب والمقالات لساعات طويلة.',
        'تصميم نحيف وخفيف سهل الحمل في الدراسة والعمل.',
        'يدعم القلم لتدوين الملاحظات وتلخيص الملفات.',
      ],
    },
  },
  {
    id: 'boox-note-air-6-c',
    name: 'BOOX Note Air 6 C',
    subtitle: 'لتدوين الملاحظات والدراسة',
    price: 2899,
    image:
      'https://cdn.files.salla.network/other/1935517889/720a8394-d7f2-4fc4-a396-5aeb3690b256-original.webp',
    url: '/boox-note-air-5c-color/p918199446',
    productId: 918199446,
    specs: {
      screenSize: '10.3 بوصة',
      screenType: 'E Ink Kaleido 3 (ملونة)',
      resolution: '2480 × 1860 (300 ppi)',
      ram: '6 GB',
      storage: '64 GB',
      os: 'Android 15',
      battery: '3,700 mAh',
      stylusSupport: true,
      speakers: true,
      bestFor: 'تدوين الملاحظات، الدراسة، وإدارة المعرفة',
    },
    wizard: {
      needs: ['reading', 'study', 'work'],
      size: 'medium',
      display: 'color',
      tagline: 'مثالي للقراءة اليومية وتدوين الملاحظات والعمل.',
      reasons: [
        'مناسب للقراءة والكتابة باحترافية.',
        'حجم مريح وسهل الحمل.',
        'شاشة مريحة للعين لفترات طويلة.',
      ],
    },
  },
  {
    id: 'boox-tab-x-c',
    name: 'BOOX Tab X C',
    subtitle: 'للعمل الاحترافي والشاشة الكبيرة',
    price: 3999,
    image:
      'https://cdn.salla.sa/WZNRy/85177837-6e56-4811-a280-22fcc0625bac-500x492.29922992299-YvjOHVGAzCuNSguKqpIXvosUfa3Md984efyrw3hG.jpg',
    url: '/boox-tab-x-c/p1605540558',
    productId: 1605540558,
    specs: {
      screenSize: '13.3 بوصة',
      screenType: 'E Ink Kaleido 3 (ملونة)',
      resolution: '3200 × 2400 (300 ppi)',
      ram: '6 GB',
      storage: '128 GB',
      os: 'Android 15',
      battery: '6,300 mAh',
      stylusSupport: true,
      speakers: true,
      bestFor: 'العمل الاحترافي، القراءة المكثفة، مراجعة الملفات',
    },
    wizard: {
      needs: ['work', 'study'],
      size: 'large',
      display: 'color',
      tagline: 'شاشة مكتبية ملونة بحجم 13.3 بوصة لإدارة المشاريع والملفات المعقدة.',
      reasons: [
        'مساحة عرض ضخمة ومريحة لمراجعة المستندات والملفات الهندسية.',
        'بطارية 6,300 mAh وسعة 128 GB للعمل المتواصل.',
        'ألوان هادئة مريحة للعين مع دعم القلم ومكبرات الصوت.',
      ],
    },
  },
  {
    id: 'boox-go-7',
    name: 'BOOX Go 7',
    subtitle: 'لقراءة الكتب والروايات في كل مكان',
    price: 955,
    image:
      'https://cdn.salla.sa/WZNRy/bfe83fb2-ca01-4664-b692-0fa9bbea5153-1000x1000-0ZELVvaOhc8ThQKPdUlq2XrO7y5R4LJq2qCn4Hv6.jpg',
    url: '/boox-go-7-black/p1649236426',
    productId: 1649236426,
    specs: {
      screenSize: '7 بوصة',
      screenType: 'E Ink Carta 1300 (أحادية)',
      resolution: '1680 × 1264 (300 ppi)',
      ram: '4 GB',
      storage: '64 GB',
      os: 'Android 13',
      battery: '2,300 mAh',
      stylusSupport: false,
      speakers: true,
      bestFor: 'القراءة اليومية، الروايات، والتنقل الخفيف',
    },
    wizard: {
      needs: ['reading', 'travel'],
      size: 'small',
      display: 'mono',
      tagline: 'جهاز خفيف بحجم 7 بوصة للاستمتاع بقراءة الكتب في كل مكان.',
      reasons: [
        'حجم مدمج وخفيف يسهل مسكه بيد واحدة لفترات طويلة.',
        'شاشة أبيض وأسود فائقة الوضوح بدون إجهاد للعين.',
        'أزرار فعلية لتقليب الصفحات بسلاسة.',
      ],
    },
  },
  {
    id: 'boox-palma-3',
    name: 'BOOX Palma 3',
    subtitle: 'قارئ بحجم الجيب للتنقل والسفر',
    price: 1477,
    image:
      'https://cdn.salla.sa/WZNRy/41aefe65-2eb9-4a3b-a241-d448cdb97f92-1000x1000-jNAHmJD9Ki1X7cKOMPIyVA3N1gpd0Ifl2TiqeVog.jpg',
    url: '/boox-palma-2-pro/p484563874',
    productId: 484563874,
    specs: {
      screenSize: '6.13 بوصة',
      screenType: 'E Ink Kaleido 3 (ملونة)',
      resolution: '1648 × 824 (300 ppi)',
      ram: '8 GB',
      storage: '128 GB',
      os: 'Android 15',
      battery: '3,950 mAh',
      stylusSupport: false,
      speakers: true,
      bestFor: 'التنقل اليومي، السفر، والقراءة بحجم الجيب',
    },
    wizard: {
      needs: ['travel', 'reading'],
      size: 'small',
      display: 'color',
      tagline: 'قارئ بحجم الهاتف الذكي لتأخذ مكتبتك معك في أي رحلة.',
      reasons: [
        'تصميم جيب عملي بوزن فائق الخفة للتنقل اليومي.',
        'ذاكرة عشوائية 8 GB وتخزين 128 GB لأداء سريع.',
        'يدعم تطبيقات القراءة العربية والعالمية بحرية تامة.',
      ],
    },
  },
  {
    id: 'boox-note-max',
    name: 'BOOX Note Max',
    subtitle: 'شاشة 13.3 بوصة لقراءة ملفات PDF والأبحاث',
    price: 2433,
    image:
      'https://cdn.salla.sa/WZNRy/f424eb4c-632a-453c-bd23-deb14d2198c7-1000x1000-Z4pLbMoUXT0e0kYT5qNK6ggc6GyxOWgcTd6EtJEK.jpg',
    url: '/boox-note-max-13-3/p542829753',
    productId: 542829753,
    specs: {
      screenSize: '13.3 بوصة',
      screenType: 'E Ink Carta 1300 (أحادية)',
      resolution: '3200 × 2400 (300 ppi)',
      ram: '6 GB',
      storage: '128 GB',
      os: 'Android 13',
      battery: '3,700 mAh',
      stylusSupport: true,
      speakers: true,
      bestFor: 'الدراسة الأكاديمية، ملفات PDF الكبيرة، والبحث',
    },
    wizard: {
      needs: ['study', 'work'],
      size: 'large',
      display: 'mono',
      tagline: 'أكبر شاشة حبر إلكتروني أبيض وأسود بحجم A4 للباحثين والمهندسين.',
      reasons: [
        'عرض ملفات PDF والكتب الأكاديمية بالحجم الكامل بدون تكبير.',
        'تباين نصي فائق الوضوح ودقة 300 ppi.',
        'كتابة سلسة بالقلم مع استجابة فورية.',
      ],
    },
  },
];

const BOOX_EN_OVERRIDES: Record<string, BooxEnOverride> = {
  'boox-go-10-3-gen-2': {
    subtitle: 'For everyday reading & writing',
    specs: {
      screenSize: '10.3"',
      screenType: 'E Ink Carta 1300 (Monochrome)',
      bestFor: 'Daily reading, writing, and task planning',
    },
    wizard: {
      tagline: 'Ideal for daily reading and note-taking with a crisp high-contrast display.',
      reasons: [
        'Razor-sharp monochrome screen built for long hours of reading.',
        'Ultra-slim lightweight body easy to carry for study and work.',
        'Stylus support for notes, annotations, and summaries.',
      ],
    },
  },
  'boox-note-air-6-c': {
    subtitle: 'For note-taking & studying',
    specs: {
      screenSize: '10.3"',
      screenType: 'E Ink Kaleido 3 (Color)',
      bestFor: 'Note-taking, studying, and knowledge management',
    },
    wizard: {
      tagline: 'Ideal for daily reading, color note-taking, and focused work.',
      reasons: [
        'Designed for smooth reading and professional writing.',
        'Comfortable 10.3" size that stays easy to carry.',
        'Eye-friendly E Ink color screen for long sessions.',
      ],
    },
  },
  'boox-tab-x-c': {
    subtitle: 'For pro workflows & big screens',
    specs: {
      screenSize: '13.3"',
      screenType: 'E Ink Kaleido 3 (Color)',
      bestFor: 'Professional work, heavy PDFs, and document review',
    },
    wizard: {
      tagline: 'A 13.3" desktop-class color E Ink tablet built for complex projects.',
      reasons: [
        'Expansive workspace for A4 documents and technical files.',
        '6,300 mAh battery and 128 GB storage for non-stop productivity.',
        'Gentle color display with stylus support and dual speakers.',
      ],
    },
  },
  'boox-go-7': {
    subtitle: 'For reading books anywhere',
    specs: {
      screenSize: '7"',
      screenType: 'E Ink Carta 1300 (Monochrome)',
      bestFor: 'Daily reading, novels, and light commuting',
    },
    wizard: {
      tagline: 'Featherlight 7" e-reader made for comfortable reading anywhere.',
      reasons: [
        'Compact ergonomic grip comfortable in one hand for hours.',
        'Crisp black-and-white text without eye strain.',
        'Physical page-turn buttons for effortless reading.',
      ],
    },
  },
  'boox-palma-3': {
    subtitle: 'Pocket e-reader for travel & commute',
    specs: {
      screenSize: '6.13"',
      screenType: 'E Ink Kaleido 3 (Color)',
      bestFor: 'Daily commuting, travel, and pocket reading',
    },
    wizard: {
      tagline: 'Smartphone-sized E Ink reader so your library fits in any pocket.',
      reasons: [
        'Ultra-light pocketable form factor built for daily travel.',
        '8 GB RAM and 128 GB storage for snappy performance.',
        'Runs Arabic and international reading apps freely on Android.',
      ],
    },
  },
  'boox-note-max': {
    subtitle: '13.3" A4 display for PDFs & research',
    specs: {
      screenSize: '13.3"',
      screenType: 'E Ink Carta 1300 (Monochrome)',
      bestFor: 'Academic study, large PDFs, and deep research',
    },
    wizard: {
      tagline: 'A4 monochrome E Ink canvas crafted for researchers and engineers.',
      reasons: [
        'View full-size academic papers and PDFs without zooming.',
        'High-contrast 300 ppi crispness for effortless reading.',
        'Low-latency stylus writing for margins and diagrams.',
      ],
    },
  },
};

export function localizeBooxDevice(device: BooxDeviceSpec, locale?: string): BooxDeviceSpec {
  if (!isEnglishLocale(locale)) return device;
  const ov = BOOX_EN_OVERRIDES[device.id];
  if (!ov) return device;
  return {
    ...device,
    subtitle: ov.subtitle,
    specs: {
      ...device.specs,
      ...ov.specs,
    },
    wizard: {
      ...device.wizard,
      ...ov.wizard,
    },
  };
}

export function getBooxDevices(locale?: string): BooxDeviceSpec[] {
  return isEnglishLocale(locale)
    ? BOOX_DEVICES.map((device) => localizeBooxDevice(device, locale))
    : BOOX_DEVICES;
}

export const DEFAULT_COMPARE_IDS = [
  'boox-go-10-3-gen-2',
  'boox-note-air-6-c',
  'boox-tab-x-c',
] as const;

export const MAX_COMPARE_DEVICES = 3;

export function findBooxDevice(id: string, locale?: string): BooxDeviceSpec | undefined {
  const found = BOOX_DEVICES.find((item) => item.id === id);
  return found ? localizeBooxDevice(found, locale) : undefined;
}

/** Scores devices by need, screen size, and display type; guarantees a strong pick. */
export function recommendBooxDevice(
  answers: {
    need: WizardNeed;
    size: WizardSize;
    display: WizardDisplay;
  },
  locale?: string
): BooxDeviceSpec {
  let best = BOOX_DEVICES[1]; // BOOX Note Air 6 C default balanced pick
  let bestScore = -1;

  for (const device of BOOX_DEVICES) {
    let score = 0;
    if (device.wizard.needs.includes(answers.need)) score += 3;
    if (device.wizard.needs[0] === answers.need) score += 1;
    if (answers.size === 'any') {
      score += device.wizard.size === 'medium' ? 2 : 1;
    } else if (device.wizard.size === answers.size) {
      score += 4;
    }
    if (answers.display === 'any') {
      score += device.wizard.display === 'color' ? 1.5 : 1;
    } else if (device.wizard.display === answers.display) {
      score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      best = device;
    }
  }

  return localizeBooxDevice(best, locale);
}

export interface ProductLike {
  id?: number | string;
  name?: string;
  category?: { name?: string | null } | null;
  tags?: Array<{ name?: string | null } | null> | null;
}

const ACCESSORY_PATTERN =
  /(حافظة|حافظات|غلاف|أغطية|غطاء|قلم|أقلام|رؤوس|نيب|واقي|حماية|لوحة مفاتيح|كيبورد|تحكم|ريموت|شاحن|كابل|كيبل|حامل|ملحق|إكسسوار|اكسسوار|\bcase\b|\bcases\b|\bcover\b|\bcovers\b|\bsleeve\b|\bstylus\b|\bpen\b|\bnib\b|\bnibs\b|\btips\b|\bprotector\b|\bkeyboard\b|\bremote\b|\bcontroller\b|\bcable\b|\bcharger\b|\bstand\b|\baccessor)/i;

const OPEN_BOX_PATTERN =
  /(مفتوح(?:ة)?\s*الصندوق|فحص\s*المصنع|شبه\s*جديد(?:ة)?|open[\s-]?box|refurbished)/i;

function productHaystack(product?: ProductLike | null): string {
  if (!product) return '';
  return [
    product.category?.name,
    product.name,
    ...(product.tags?.map((tag) => tag?.name) ?? []),
  ]
    .filter(Boolean)
    .join(' ');
}

/** True when a product is an accessory (cover, stylus, nib, cable, keyboard) rather than a tablet/e-reader. */
export function isAccessoryProduct(product?: ProductLike | null): boolean {
  return ACCESSORY_PATTERN.test(productHaystack(product));
}

/** True when a product is a store-inspected Open-Box / Refurbished unit. */
export function isOpenBoxProduct(product?: ProductLike | null): boolean {
  return OPEN_BOX_PATTERN.test(productHaystack(product));
}

export type BooxSeriesKey = 'palma' | 'go7' | 'go10' | 'note' | 'tab' | 'generic';

export interface ProductCompatibility {
  isAccessory: boolean;
  isOpenBox: boolean;
  series: BooxSeriesKey;
  supportsStylus: boolean;
  isColor: boolean;
  isCompact: boolean;
}

/**
 * Resolves device series, stylus compatibility, display type, and open-box state
 * so bundles and usage-limit cards never recommend incompatible accessories.
 */
export function resolveProductCompatibility(product?: ProductLike | null): ProductCompatibility {
  const haystack = productHaystack(product);
  const name = product?.name ?? '';
  const isAccessory = isAccessoryProduct(product);
  const isOpenBox = isOpenBoxProduct(product);

  let series: BooxSeriesKey = 'generic';
  if (/palma/i.test(name)) series = 'palma';
  else if (/\bgo\s*7\b|\bgo\s*6\b|\bpage\b|\bpoke/i.test(name)) series = 'go7';
  else if (/\bgo\s*10\.3\b/i.test(name)) series = 'go10';
  else if (/\bnote\b/i.test(name)) series = 'note';
  else if (/\btab\b/i.test(name)) series = 'tab';

  const supportsStylus =
    !isAccessory && series !== 'palma' && series !== 'go7';
  const isColor = /color|kaleido|\bc\b|ملون/i.test(haystack);
  const isCompact = series === 'palma' || series === 'go7';

  return {
    isAccessory,
    isOpenBox,
    series,
    supportsStylus,
    isColor,
    isCompact,
  };
}

