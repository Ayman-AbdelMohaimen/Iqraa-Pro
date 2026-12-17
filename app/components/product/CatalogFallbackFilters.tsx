import { useState, type FormEvent } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import type { CatalogFilterSpec, PriceRange } from '../../lib/catalogFilters';

interface CatalogFallbackFiltersProps {
  id?: string;
  className?: string;
  spec: CatalogFilterSpec;
  priceRange: PriceRange;
  onPriceChange: (next: PriceRange) => void;
  onNavigate?: () => void;
}

/**
 * Curated fallback sidebar filter widget matching `الفلاتر الجانبية.xlsx`.
 * Shown when Salla's backend `<SallaFilters>` has no filters configured yet.
 */
export function CatalogFallbackFilters({
  id = 'filters-menu',
  className = '',
  spec,
  priceRange,
  onPriceChange,
  onNavigate,
}: CatalogFallbackFiltersProps) {
  const { t } = useTranslation();
  const [minInput, setMinInput] = useState(priceRange.min != null ? String(priceRange.min) : '');
  const [maxInput, setMaxInput] = useState(priceRange.max != null ? String(priceRange.max) : '');

  const handlePriceSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const minParsed = minInput.trim() === '' ? undefined : Number(minInput);
    const maxParsed = maxInput.trim() === '' ? undefined : Number(maxInput);
    onPriceChange({
      min: minParsed != null && Number.isFinite(minParsed) && minParsed >= 0 ? minParsed : undefined,
      max: maxParsed != null && Number.isFinite(maxParsed) && maxParsed >= 0 ? maxParsed : undefined,
    });
    onNavigate?.();
  };

  const handleReset = () => {
    setMinInput('');
    setMaxInput('');
    onPriceChange({});
  };

  const hasPriceFilter = priceRange.min != null || priceRange.max != null;

  return (
    <aside
      id={id}
      className={`iqraa-fallback-filters ${className}`.trim()}
      aria-label={t('pages.categories.filters', 'التصفية')}
    >
      {spec.categories.length > 0 && (
        <section className="iqraa-fallback-filters__group">
          <h2 className="iqraa-fallback-filters__heading">
            {t('blocks.catalog.filter_categories', 'فئات المنتجات')}
          </h2>
          <ul className="iqraa-fallback-filters__list">
            {spec.categories.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.url}
                  className="iqraa-fallback-filters__link"
                  onClick={onNavigate}
                >
                  <span>{item.label}</span>
                  <i className="sicon-keyboard_arrow_left ltr:rotate-180" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {spec.brands.length > 0 && (
        <section className="iqraa-fallback-filters__group">
          <h2 className="iqraa-fallback-filters__heading">
            {t('blocks.catalog.filter_brand', 'العلامة التجارية')}
          </h2>
          <ul className="iqraa-fallback-filters__list">
            {spec.brands.map((brand) => (
              <li key={brand.id}>
                <Link
                  to={brand.url}
                  className="iqraa-fallback-filters__link iqraa-fallback-filters__link--brand"
                  onClick={onNavigate}
                >
                  <span>{brand.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="iqraa-fallback-filters__group">
        <div className="iqraa-fallback-filters__heading-row">
          <h2 className="iqraa-fallback-filters__heading">
            {t('blocks.catalog.filter_price', 'السعر')}
          </h2>
          {hasPriceFilter && (
            <button
              type="button"
              className="iqraa-fallback-filters__reset"
              onClick={handleReset}
            >
              {t('blocks.catalog.filter_reset', 'إعادة ضبط')}
            </button>
          )}
        </div>
        <form className="iqraa-fallback-filters__price-form" onSubmit={handlePriceSubmit}>
          <div className="iqraa-fallback-filters__price-inputs">
            <label className="iqraa-fallback-filters__price-field">
              <span className="sr-only">{t('blocks.catalog.price_min', 'من')}</span>
              <input
                type="number"
                min={0}
                inputMode="numeric"
                value={minInput}
                onChange={(e) => setMinInput(e.target.value)}
                placeholder={t('blocks.catalog.price_min', 'من')}
              />
            </label>
            <span className="iqraa-fallback-filters__price-sep" aria-hidden="true">
              -
            </span>
            <label className="iqraa-fallback-filters__price-field">
              <span className="sr-only">{t('blocks.catalog.price_max', 'إلى')}</span>
              <input
                type="number"
                min={0}
                inputMode="numeric"
                value={maxInput}
                onChange={(e) => setMaxInput(e.target.value)}
                placeholder={t('blocks.catalog.price_max', 'إلى')}
              />
            </label>
          </div>
          <button type="submit" className="iqraa-fallback-filters__price-apply">
            {t('blocks.catalog.filter_apply', 'تطبيق')}
          </button>
        </form>
      </section>
    </aside>
  );
}
