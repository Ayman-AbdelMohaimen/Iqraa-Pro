import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { pickLocalized } from '../../lib/i18nHelpers';

/** One benefit in the business-solutions section; authored by the merchant. */
export interface BusinessFeature {
  icon?: string;
  title?: string;
  text?: string;
  __hidden?: string;
}

export interface BusinessSolutionsProps {
  data: {
    eyebrow?: string;
    title?: string;
    description?: string;
    image?: string;
    features?: BusinessFeature[];
    cta_title?: string;
    cta_note?: string;
    cta_label?: string;
    cta_url?: string | null;
    position?: number;
    [key: string]: unknown;
  };
}

/**
 * `business-solutions` home block (`s-block--business-solutions`).
 *
 * Compact full-width primary call-to-action bar placed above the footer on
 * the storefront home page, routing institutional buyers to `/business`.
 *
 * Styling: `04-components/business-solutions.scss`.
 */
export const BusinessSolutions = memo(function BusinessSolutions({
  data,
}: BusinessSolutionsProps) {
  const { t, locale } = useTranslation();
  const rawData = data as Record<string, unknown>;

  const ctaTitle =
    pickLocalized(rawData, 'cta_title', locale)?.trim() ||
    pickLocalized(rawData, 'title', locale)?.trim() ||
    t('blocks.business_solutions.cta_title', 'حلول الأعمال من اقرأ');
  const ctaNote =
    pickLocalized(rawData, 'cta_note', locale)?.trim() ||
    pickLocalized(rawData, 'description', locale)?.trim() ||
    t(
      'blocks.business_solutions.cta_note',
      'توريد للأفراد والشركات والجامعات بأسعار خاصة وفاتورة ضريبية معتمدة'
    );
  const ctaLabel =
    pickLocalized(rawData, 'cta_label', locale)?.trim() ||
    t('blocks.business_solutions.cta', 'اطلب عرض سعر');
  const ctaUrl = data.cta_url?.trim() || '/business';

  const hasContent =
    data.cta_title || data.cta_note || data.cta_url || data.title || data.description;
  if (!hasContent) return null;

  return (
    <div className="business-solutions business-solutions--compact">
      <div className="business-solutions__cta">
        <div className="business-solutions__cta-main">
          <span className="business-solutions__cta-icon" aria-hidden="true">
            <i className="sicon-briefcase" />
          </span>
          <div className="business-solutions__cta-text">
            <strong className="business-solutions__cta-label">{ctaTitle}</strong>
            {ctaNote && <span className="business-solutions__cta-note">{ctaNote}</span>}
          </div>
        </div>

        <Link to={ctaUrl} className="business-solutions__cta-button">
          <span>{ctaLabel}</span>
          <i className="sicon-arrow-left ltr:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
});
