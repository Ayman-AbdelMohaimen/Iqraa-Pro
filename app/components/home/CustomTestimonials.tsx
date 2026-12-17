import { memo } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { TestimonialsCarousel, type TestimonialItem } from '../common';
import { pickLocalized } from '../../lib/i18nHelpers';

export interface CustomTestimonialsProps {
  data: {
    items: TestimonialItem[];
    title?: string;
    description?: string;
    position?: number;
    [key: string]: unknown;
  };
}

/**
 * `custom-testimonials` home block — merchant-authored reviews in the shared
 * {@link TestimonialsCarousel} (gray band via `.s-block--custom-testimonials`,
 * three cards per view, prev/next beside the title when they don't all fit).
 */
export const CustomTestimonials = memo(function CustomTestimonials({
  data,
}: CustomTestimonialsProps) {
  const { t, locale } = useTranslation();
  const { items } = data;
  const rawData = data as Record<string, unknown>;
  const title = pickLocalized(rawData, 'title', locale);
  const description = pickLocalized(rawData, 'description', locale);

  if (!items?.length) return null;

  const localizedItems = items.map((item) => {
    const rawItem = item as unknown as Record<string, unknown>;
    return {
      ...item,
      text: pickLocalized(rawItem, 'text', locale) || item.text,
      name: pickLocalized(rawItem, 'name', locale) || item.name,
    };
  });

  return (
    <TestimonialsCarousel
      items={localizedItems}
      title={title || t('blocks.home.testimonials', 'Customer reviews')}
      description={description}
    />
  );
});
