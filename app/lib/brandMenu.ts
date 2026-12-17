import type { MenuItem } from '@salla.sa/twilight-theme-engine/types';
import { isEnglishLocale } from './i18nHelpers';

/**
 * Iqraa final navigation structure (approved 2026-11).
 *
 * This theme is built for one merchant, so this tree is the source of truth for
 * both the desktop mega menu and the mobile drawer. Store menu items are not
 * read here: the approved IA must not be replaced by an older merchant menu
 * that still classifies devices by screen size.
 *
 * Series (GO / Note / Tab / Palma) and screen technology (colour / mono) are
 * smart filters, not duplicate categories — a device appears under exactly one
 * category and is reachable from any matching filter.
 */

/** Salla's search route keeps a link useful before a new category is created. */
const search = (term: string) => `/search?q=${encodeURIComponent(term)}`;

export const url = {
  // E-readers
  devices: '/latest-products',
  readers: search('قارئ إلكتروني BOOX'),
  readWrite: search('قراءة وكتابة BOOX'),
  compare: '/compare',

  // Official series — smart filters, not categories
  seriesGo: search('BOOX Go'),
  seriesNote: search('BOOX Note'),
  seriesTab: search('BOOX Tab'),
  seriesPalma: search('BOOX Palma'),
  colourFilter: search('شاشة ملونة BOOX'),
  monoFilter: search('شاشة أبيض وأسود BOOX'),

  // E-ink accessories
  casesCovers: '/الحافظات/c783571317',
  pensNibs: '/الأقلام/c723067992',
  controllers: '/أجهزة-التحكم/c547979611',

  // Focus and productivity tools
  focusTimers: search('موقتات التركيز'),
  taskPlanners: search('مخططات المهام'),
  organizers: search('دفاتر تنظيم'),

  // Bundles and offers
  bundles: '/offers',
  discounts: '/offers',
  openBox: search('مفتوحة الصندوق BOOX'),
  newArrivals: '/latest-products',

  // Site pages
  business: '/business',
  blog: '/blog',
};

export interface MegaColumnItem {
  title: string;
  subtitle?: string;
  url: string;
  iconType: string;
}

export interface MegaColumn {
  title: string;
  englishTitle?: string;
  url: string;
  links: MegaColumnItem[];
  chips?: { name: string; url: string }[];
  chipsLabel?: string;
}

export interface MegaPanel {
  columns: MegaColumn[];
  /**
   * Optional image-led columns pinned to the end of the panel. Each panel brings
   * its own verified imagery; panels without a verified photo simply omit it
   * rather than showing a broken thumbnail.
   */
  featured?: {
    heading: string;
    moreUrl: string;
    items: FeaturedPreview[];
  };
}

const seriesChips = [
  { name: 'Note', url: url.seriesNote },
  { name: 'Tab', url: url.seriesTab },
  { name: 'Go', url: url.seriesGo },
  { name: 'Palma', url: url.seriesPalma },
];

export interface FeaturedPreview {
  name: string;
  spec: string;
  price: string;
  image: string;
  url: string;
  badge?: string;
}

function buildFeaturedDevices(isEn: boolean): FeaturedPreview[] {
  return [
    {
      name: 'BOOX Note Air6 C',
      spec: isEn ? '10.3" Color Screen (Kaleido 3)' : 'شاشة 10.3" ملونة (Kaleido 3)',
      price: isEn ? '2,599 SAR' : '2,599 ر.س',
      image:
        'https://cdn.files.salla.network/other/1935517889/720a8394-d7f2-4fc4-a396-5aeb3690b256-original.webp',
      url: url.devices,
      badge: isEn ? 'New' : 'جديد',
    },
    {
      name: 'BOOX Go 7',
      spec: isEn ? '7" Light & Comfortable' : 'شاشة 7" خفيفة ومريحة',
      price: isEn ? '999 SAR' : '999 ر.س',
      image:
        'https://cdn.salla.sa/WZNRy/bfe83fb2-ca01-4664-b692-0fa9bbea5153-1000x1000-0ZELVvaOhc8ThQKPdUlq2XrO7y5R4LJq2qCn4Hv6.jpg',
      url: url.devices,
      badge: isEn ? 'Reader Pick' : 'مختارة للقراءة',
    },
  ];
}

function buildFeaturedAccessories(isEn: boolean): FeaturedPreview[] {
  return [
    {
      name: isEn ? 'Smart Magnetic Cover' : 'حافظة ذكية مغناطيسية',
      spec: isEn ? 'Official BOOX Case & Cover' : 'حافظة وأغطية بووكس',
      price: isEn ? '189 SAR' : '189 ر.س',
      image:
        'https://cdn.salla.sa/WZNRy/41aefe65-2eb9-4a3b-a241-d448cdb97f92-1000x1000-jNAHmJD9Ki1X7cKOMPIyVA3N1gpd0Ifl2TiqeVog.jpg',
      url: url.casesCovers,
      badge: isEn ? 'Popular' : 'الأكثر طلباً',
    },
    {
      name: isEn ? 'Bluetooth Keyboard' : 'لوحة مفاتيح بلوتوث',
      spec: isEn ? 'Slim Keyboard with Touchpad' : 'كيبورد خفيف مع تاتش باد',
      price: isEn ? '249 SAR' : '249 ر.س',
      image: 'https://cdn.salla.sa/WZNRy/bnT0UNz6FoIsg1CBUuIE3KCq8AS5B8DWjGTcSi9U.jpg',
      url: url.controllers,
    },
  ];
}

function buildFeaturedOffers(isEn: boolean): FeaturedPreview[] {
  return [
    {
      name: 'BOOX Note Air6 C',
      spec: isEn ? '10.3" Color Screen (Kaleido 3)' : 'شاشة 10.3" ملونة (Kaleido 3)',
      price: isEn ? '2,599 SAR' : '2,599 ر.س',
      image:
        'https://cdn.files.salla.network/other/1935517889/720a8394-d7f2-4fc4-a396-5aeb3690b256-original.webp',
      url: url.bundles,
    },
    {
      name: 'BOOX Go 7',
      spec: isEn ? '7" Light & Comfortable' : 'شاشة 7" خفيفة ومريحة',
      price: isEn ? '999 SAR' : '999 ر.س',
      image:
        'https://cdn.salla.sa/WZNRy/bfe83fb2-ca01-4664-b692-0fa9bbea5153-1000x1000-0ZELVvaOhc8ThQKPdUlq2XrO7y5R4LJq2qCn4Hv6.jpg',
      url: url.bundles,
    },
  ];
}

function buildMegaPanels(isEn: boolean): Record<string, MegaPanel> {
  return {
    'iqraa-devices': {
      featured: {
        heading: isEn ? 'Featured BOOX Devices' : 'أجهزة BOOX المميزة',
        moreUrl: url.devices,
        items: buildFeaturedDevices(isEn),
      },
      columns: [
        {
          title: isEn ? 'E-Ink Devices' : 'أجهزة الحبر الإلكتروني',
          englishTitle: isEn ? undefined : 'BOOX Devices',
          url: url.devices,
          links: [
            {
              title: isEn ? 'E-Readers' : 'أجهزة القراءة',
              subtitle: isEn ? 'For light daily reading' : 'للقراءة اليومية الخفيفة',
              url: url.readers,
              iconType: 'reader',
            },
            {
              title: isEn ? 'Read & Write Tablets' : 'أجهزة القراءة والكتابة',
              subtitle: isEn ? 'For notes & studying' : 'للملاحظات والدراسة',
              url: url.readWrite,
              iconType: 'pencil-note',
            },
            {
              title: isEn ? 'Compare Devices' : 'المقارنة بين الأجهزة',
              subtitle: isEn ? 'Pick what fits your needs' : 'اختر حسب احتياجك',
              url: url.compare,
              iconType: 'compare',
            },
          ],
        },
        {
          title: isEn ? 'Official Series' : 'السلاسل الرسمية',
          englishTitle: isEn ? undefined : 'BOOX Series',
          url: url.devices,
          links: [
            {
              title: isEn ? 'BOOX Go Series' : 'سلسلة BOOX Go',
              subtitle: isEn ? 'Light & portable reading' : 'قراءة خفيفة ومتنقلة',
              url: url.seriesGo,
              iconType: 'book',
            },
            {
              title: isEn ? 'BOOX Note Series' : 'سلسلة BOOX Note',
              subtitle: isEn ? 'Writing & note-taking' : 'كتابة وملاحظات',
              url: url.seriesNote,
              iconType: 'pencil-note',
            },
            {
              title: isEn ? 'BOOX Tab Series' : 'سلسلة BOOX Tab',
              subtitle: isEn ? 'Productivity & BSR GPU' : 'إنتاجية ومعالجات BSR',
              url: url.seriesTab,
              iconType: 'focus',
            },
            {
              title: isEn ? 'BOOX Palma Series' : 'سلسلة BOOX Palma',
              subtitle: isEn ? 'Pocket-sized' : 'بحجم الجيب',
              url: url.seriesPalma,
              iconType: 'mobile',
            },
          ],
        },
        {
          title: isEn ? 'Smart Filters' : 'فلاتر ذكية',
          englishTitle: isEn ? undefined : 'Smart Filters',
          url: url.devices,
          links: [
            {
              title: isEn ? 'Color Displays' : 'الشاشات الملونة',
              subtitle: isEn ? 'Filter by display tech' : 'وسم ذكي — لا يكرر الأقسام',
              url: url.colourFilter,
              iconType: 'palette',
            },
            {
              title: isEn ? 'Monochrome Displays' : 'الشاشات الأبيض والأسود',
              subtitle: isEn ? 'Filter by display tech' : 'وسم ذكي — لا يكرر الأقسام',
              url: url.monoFilter,
              iconType: 'reader',
            },
          ],
        },
      ],
    },

    'iqraa-accessories': {
      featured: {
        heading: isEn ? 'Curated Accessories' : 'ملحقات مختارة لجهازك',
        moreUrl: url.casesCovers,
        items: buildFeaturedAccessories(isEn),
      },
      columns: [
        {
          title: isEn ? 'E-Ink Accessories' : 'ملحقات الحبر الإلكتروني',
          englishTitle: isEn ? undefined : 'E-Ink Accessories',
          url: url.casesCovers,
          links: [
            {
              title: isEn ? 'Cases & Covers' : 'الحافظات والأغطية',
              subtitle: isEn ? 'Protective sleeves & folios' : 'Cases & Covers',
              url: url.casesCovers,
              iconType: 'case',
            },
            {
              title: isEn ? 'Stylus & Nibs' : 'الأقلام ورؤوس الاستبدال',
              subtitle: isEn ? 'Pens & replacement tips' : 'Stylus & Nibs',
              url: url.pensNibs,
              iconType: 'pen-nib',
            },
            {
              title: isEn ? 'Remotes & Controllers' : 'أجهزة التحكم',
              subtitle: isEn ? 'Page turners & keyboards' : 'Remotes & Controllers',
              url: url.controllers,
              iconType: 'controls',
            },
          ],
          chips: seriesChips,
          chipsLabel: isEn ? 'Browse accessories by series' : 'تصفح الملحقات حسب سلسلة الجهاز',
        },
        {
          title: isEn ? 'Compatibility Guide' : 'دليل التوافق',
          englishTitle: isEn ? undefined : 'Compatibility Guide',
          url: url.blog,
          links: [
            {
              title: isEn ? 'How to pick the right cover' : 'كيف تختار الحافظة المناسبة',
              subtitle: isEn ? 'Quick guide by series' : 'دليل سريع حسب السلسلة',
              url: url.blog,
              iconType: 'book',
            },
            {
              title: isEn ? 'Stylus & nib types explained' : 'أنواع الأقلام ورؤوس النيب',
              subtitle: isEn ? 'Match your device' : 'ما يناسب جهازك',
              url: url.blog,
              iconType: 'pen-nib',
            },
          ],
        },
      ],
    },

    'iqraa-focus': {
      columns: [
        {
          title: isEn ? 'Focus & Productivity' : 'أدوات التركيز والإنتاجية',
          englishTitle: isEn ? undefined : 'Focus & Productivity',
          url: url.focusTimers,
          links: [
            {
              title: isEn ? 'Focus Timers' : 'موقتات التركيز',
              subtitle: isEn ? 'For deep work sessions' : 'لجلسات عمل متواصلة',
              url: url.focusTimers,
              iconType: 'timer',
            },
            {
              title: isEn ? 'Task Planners' : 'مخططات المهام',
              subtitle: isEn ? 'Plan your week & study' : 'لتخطيط الأسبوع والدراسة',
              url: url.taskPlanners,
              iconType: 'task',
            },
            {
              title: isEn ? 'Organizer Notebooks' : 'دفاتر تنظيم',
              subtitle: isEn ? 'Structure notes & ideas' : 'لترتيب الأفكار والملاحظات',
              url: url.organizers,
              iconType: 'notebook',
            },
          ],
        },
        {
          title: isEn ? 'Getting Started' : 'ابدأ بخطوة بسيطة',
          englishTitle: isEn ? undefined : 'Getting Started',
          url: url.blog,
          links: [
            {
              title: isEn ? 'Build a daily focus routine' : 'بناء روتين تركيز يومي',
              subtitle: isEn ? 'From Iqraa blog' : 'مقالة من مدونة اقرأ',
              url: url.blog,
              iconType: 'book',
            },
            {
              title: isEn ? 'Organize tasks with BOOX' : 'تنظيم المهام مع BOOX',
              subtitle: isEn ? 'From Iqraa blog' : 'مقالة من مدونة اقرأ',
              url: url.blog,
              iconType: 'pencil-note',
            },
          ],
        },
      ],
    },

    'iqraa-bundles': {
      featured: {
        heading: isEn ? 'Featured Offers' : 'من المنتجات المعروضة',
        moreUrl: url.bundles,
        items: buildFeaturedOffers(isEn),
      },
      columns: [
        {
          title: isEn ? 'Bundles & Offers' : 'الباقات والعروض',
          englishTitle: isEn ? undefined : 'Bundles & Offers',
          url: url.bundles,
          links: [
            {
              title: isEn ? 'Bundles' : 'الباقات',
              subtitle: isEn ? 'Device + accessories' : 'جهاز مع ملحقاته',
              url: url.bundles,
              iconType: 'bundle',
            },
            {
              title: isEn ? 'Discounts' : 'التخفيضات',
              subtitle: isEn ? 'Limited-time deals' : 'عروض محدودة',
              url: url.discounts,
              iconType: 'discount',
            },
            {
              title: isEn ? 'Open-Box Products' : 'منتجات مفتوحة الصندوق',
              subtitle: isEn ? 'Store-inspected' : 'فحصها المتجر',
              url: url.openBox,
              iconType: 'box',
            },
          ],
        },
        {
          title: isEn ? 'More to Explore' : 'عروض ذات صلة',
          englishTitle: isEn ? undefined : 'More to Explore',
          url: url.newArrivals,
          links: [
            {
              title: isEn ? 'New Arrivals' : 'وصل حديثاً',
              subtitle: isEn ? 'Latest store additions' : 'آخر الإضافات للمتجر',
              url: url.newArrivals,
              iconType: 'book',
            },
            {
              title: isEn ? 'All Devices' : 'جميع الأجهزة',
              subtitle: isEn ? 'Browse all BOOX series' : 'تصفح كل سلاسل BOOX',
              url: url.devices,
              iconType: 'reader',
            },
          ],
        },
      ],
    },
  };
}

function buildMenu(isEn: boolean): MenuItem[] {
  return [
    {
      id: 'iqraa-devices',
      title: isEn ? 'E-Ink Devices' : 'أجهزة الحبر الإلكتروني',
      url: url.devices,
      children: [
        {
          id: 'reading-devices',
          title: isEn ? 'E-Readers' : 'أجهزة القراءة',
          url: url.readers,
        },
        {
          id: 'reading-writing-devices',
          title: isEn ? 'Read & Write Tablets' : 'أجهزة القراءة والكتابة',
          url: url.readWrite,
        },
        {
          id: 'compare-devices',
          title: isEn ? 'Compare Devices' : 'المقارنة بين الأجهزة',
          url: url.compare,
        },
      ],
    },
    {
      id: 'iqraa-accessories',
      title: isEn ? 'E-Ink Accessories' : 'ملحقات الحبر الإلكتروني',
      url: url.casesCovers,
      children: [
        {
          id: 'cases-covers',
          title: isEn ? 'Cases & Covers' : 'الحافظات والأغطية',
          url: url.casesCovers,
        },
        {
          id: 'stylus-nibs',
          title: isEn ? 'Stylus & Nibs' : 'الأقلام ورؤوس الاستبدال',
          url: url.pensNibs,
        },
        {
          id: 'controllers',
          title: isEn ? 'Remotes & Controllers' : 'أجهزة التحكم',
          url: url.controllers,
        },
      ],
    },
    {
      id: 'iqraa-focus',
      title: isEn ? 'Focus & Productivity' : 'أدوات التركيز والإنتاجية',
      url: url.focusTimers,
      children: [
        {
          id: 'focus-timers',
          title: isEn ? 'Focus Timers' : 'موقتات التركيز',
          url: url.focusTimers,
        },
        {
          id: 'task-planners',
          title: isEn ? 'Task Planners' : 'مخططات المهام',
          url: url.taskPlanners,
        },
        {
          id: 'organizers',
          title: isEn ? 'Organizers' : 'دفاتر تنظيم',
          url: url.organizers,
        },
      ],
    },
    {
      id: 'iqraa-bundles',
      title: isEn ? 'Bundles & Offers' : 'الباقات والعروض',
      url: url.bundles,
      children: [
        { id: 'bundles', title: isEn ? 'Bundles' : 'الباقات', url: url.bundles },
        { id: 'discounts', title: isEn ? 'Discounts' : 'التخفيضات', url: url.discounts },
        {
          id: 'open-box',
          title: isEn ? 'Open-Box Products' : 'منتجات مفتوحة الصندوق',
          url: url.openBox,
        },
      ],
    },
    {
      id: 'iqraa-discover',
      title: isEn ? 'Discover More' : 'اكتشف المزيد',
      url: url.blog,
      children: [
        { id: 'discover-blog', title: isEn ? 'Blog' : 'المدونة', url: url.blog },
        {
          id: 'discover-business',
          title: isEn ? 'Business Orders' : 'طلبات الأعمال',
          url: url.business,
        },
      ],
    },
  ];
}

/** Arabic defaults preserved for static imports and existing test suites. */
export const FEATURED_DEVICES: FeaturedPreview[] = buildFeaturedDevices(false);
export const IQRA_MEGA_PANELS: Record<string, MegaPanel> = buildMegaPanels(false);
export const IQRA_MENU: MenuItem[] = buildMenu(false);

const EN_MEGA_PANELS: Record<string, MegaPanel> = buildMegaPanels(true);
const EN_MENU: MenuItem[] = buildMenu(true);

export function getIqraaMenu(locale?: string): MenuItem[] {
  return isEnglishLocale(locale) ? EN_MENU : IQRA_MENU;
}

export function getIqraaMegaPanels(locale?: string): Record<string, MegaPanel> {
  return isEnglishLocale(locale) ? EN_MEGA_PANELS : IQRA_MEGA_PANELS;
}
