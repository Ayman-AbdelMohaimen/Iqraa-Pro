import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { isEnglishLocale, pickLocalized } from '../../lib/i18nHelpers';

export interface BundleItem {
  id?: string;
  name: string;
  enName?: string;
  description: string;
  enDescription?: string;
  image: string;
  price: string;
  enPrice?: string;
  badge?: string;
  enBadge?: string;
  url?: string;
  productId?: string | number;
}

export interface BundlesProps {
  data?: {
    title?: string;
    display_all_url?: string;
    bundles?: BundleItem[];
    [key: string]: unknown;
  };
}

const DEFAULT_BUNDLES: BundleItem[] = [
  {
    id: 'bundle-daily-reading',
    name: 'باقة القراءة اليومية',
    enName: 'Daily Reading Bundle',
    description: 'جهاز خفيف مع ملحقات أساسية لتحسين تجربة القراءة',
    enDescription: 'Lightweight reader with essential accessories for daily reading',
    image: 'https://cdn.salla.sa/WZNRy/bfe83fb2-ca01-4664-b692-0fa9bbea5153-1000x1000-0ZELVvaOhc8ThQKPdUlq2XrO7y5R4LJq2qCn4Hv6.jpg',
    price: '2,999 ر.س',
    enPrice: '2,999 SAR',
    badge: 'مختارة للقراءة',
    enBadge: 'Reader Pick',
    url: '/latest-products',
  },
  {
    id: 'bundle-study-learning',
    name: 'باقة الدراسة والتعلّم',
    enName: 'Study & Learning Bundle',
    description: 'جهاز مع قلم وملحقات للملاحظات والمحاضرات',
    enDescription: 'Tablet with stylus and accessories for notes and lectures',
    image: 'https://cdn.files.salla.network/other/1935517889/720a8394-d7f2-4fc4-a396-5aeb3690b256-original.webp',
    price: '3,999 ر.س',
    enPrice: '3,999 SAR',
    url: '/latest-products',
  },
  {
    id: 'bundle-work-productivity',
    name: 'باقة العمل والإنتاجية',
    enName: 'Work & Productivity Bundle',
    description: 'جهاز مع لوحة مفاتيح وملحقات لإنجاز العمل',
    enDescription: 'Tablet with keyboard and accessories for getting work done',
    image: 'https://cdn.salla.sa/WZNRy/bnT0UNz6FoIsg1CBUuIE3KCq8AS5B8DWjGTcSi9U.jpg',
    price: '4,499 ر.س',
    enPrice: '4,499 SAR',
    url: '/latest-products',
  },
  {
    id: 'bundle-travel-mobile',
    name: 'باقة التنقل',
    enName: 'Travel & Commute Bundle',
    description: 'جهاز مدمج مع الحافظة وإكسسوارات السفر',
    enDescription: 'Compact reader with protective cover and travel accessories',
    image: 'https://cdn.salla.sa/WZNRy/41aefe65-2eb9-4a3b-a241-d448cdb97f92-1000x1000-jNAHmJD9Ki1X7cKOMPIyVA3N1gpd0Ifl2TiqeVog.jpg',
    price: '1,999 ر.س',
    enPrice: '1,999 SAR',
    url: '/latest-products',
  },
];

/**
 * Bundles component (الباقات)
 * Matches exact reference design from media_1794428329572_a3eb8a73.jpg
 */
export const Bundles = memo(function Bundles({ data }: BundlesProps) {
  const { t, locale } = useTranslation();
  const isEn = isEnglishLocale(locale);
  const rawData = (data ?? {}) as Record<string, unknown>;
  const title =
    pickLocalized(rawData, 'title', locale) || t('blocks.home.bundles_title', 'الباقات');
  const displayAllUrl = data?.display_all_url || '/latest-products';
  const bundles = data?.bundles && data.bundles.length > 0 ? data.bundles : DEFAULT_BUNDLES;

  return (
    <div className="iqraa-bundles-block">
      <div className="iqraa-bundles-block__head">
        <div className="iqraa-bundles-block__badge">
          <span>{title}</span>
        </div>
        <Link to={displayAllUrl} className="iqraa-bundles-block__all">
          <span>{t('blocks.home.bundles_view_all', 'عرض جميع الباقات')}</span>
          <i className="sicon-arrow-left rtl:inline-block ltr:rotate-180" aria-hidden="true" />
        </Link>
      </div>

      <div className="iqraa-bundles-grid">
        {bundles.map((bundle) => {
          const rawBundle = bundle as unknown as Record<string, unknown>;
          const bundleName =
            pickLocalized(rawBundle, 'name', locale) || (isEn && bundle.enName) || bundle.name;
          const bundleDesc =
            pickLocalized(rawBundle, 'description', locale) ||
            (isEn && bundle.enDescription) ||
            bundle.description;
          const bundlePrice =
            pickLocalized(rawBundle, 'price', locale) || (isEn && bundle.enPrice) || bundle.price;
          const bundleBadge =
            pickLocalized(rawBundle, 'badge', locale) || (isEn && bundle.enBadge) || bundle.badge;

          return (
            <article className="bundle-card" key={bundle.id || bundle.name}>
              <div className="bundle-card__media">
                {bundleBadge && <span className="bundle-card__badge">{bundleBadge}</span>}
                <Link to={bundle.url || '/latest-products'} aria-label={bundleName} className="bundle-card__img-link">
                  <img
                    src={bundle.image}
                    alt={bundleName}
                    loading="lazy"
                    className="bundle-card__img"
                  />
                </Link>
              </div>

              <div className="bundle-card__body">
                <h3 className="bundle-card__title">
                  <Link to={bundle.url || '/latest-products'}>{bundleName}</Link>
                </h3>
                <p className="bundle-card__desc">{bundleDesc}</p>
                <div className="bundle-card__price">{bundlePrice}</div>
                <Link
                  to={bundle.url || '/latest-products'}
                  className="bundle-card__cta"
                >
                  {t('pages.products.add_to_cart', 'أضف إلى السلة')}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
});
