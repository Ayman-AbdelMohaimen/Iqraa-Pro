import { memo, useMemo, useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useMoney } from '@salla.sa/twilight-theme-engine/hooks/useMoney';
import type { Product } from '@salla.sa/twilight-theme-engine/types';
import { resolveProductCompatibility, type BooxSeriesKey } from '../../lib/booxCatalog';
import { isEnglishLocale } from '../../lib/i18nHelpers';

interface BundleAccessoryVariant {
  id: string;
  productId: number;
  label: string;
  enLabel: string;
  price: number;
  image: string;
}

const CASE_VARIANTS: BundleAccessoryVariant[] = [
  {
    id: 'cover-beige',
    productId: 799663912,
    label: 'بيج',
    enLabel: 'Beige',
    price: 138,
    image:
      'https://cdn.salla.sa/WZNRy/a9bf09d8-3d8c-45bb-83bc-2d570f4e4883-500x500-QjBQU5zkazTl2yENHef6fk8uk2VstZ8wbGqOSeHB.jpg',
  },
  {
    id: 'cover-black',
    productId: 19658034,
    label: 'أسود',
    enLabel: 'Black',
    price: 86,
    image:
      'https://cdn.salla.sa/WZNRy/65c9c76e-2844-441d-8bcf-0b1ae8ae5a2d-500x500-QCUgjeQQEYYp3ogmSiTdK6DE37yHPODObeBZEQKU.jpg',
  },
];

const STYLUS_VARIANTS: BundleAccessoryVariant[] = [
  {
    id: 'stylus-pen2-pro',
    productId: 910579495,
    label: 'Pen2 Pro',
    enLabel: 'Pen2 Pro',
    price: 233,
    image:
      'https://cdn.salla.sa/WZNRy/5145a0dd-3312-4fdc-a520-fd55292f552c-500x500-6SAGaDETpq9VjW2eNTw3ttfW0U0AcKu1IT9LFHqL.jpg',
  },
  {
    id: 'stylus-inksense',
    productId: 1622660139,
    label: 'InkSense Plus',
    enLabel: 'InkSense Plus',
    price: 219,
    image:
      'https://cdn.salla.sa/WZNRy/5145a0dd-3312-4fdc-a520-fd55292f552c-500x500-6SAGaDETpq9VjW2eNTw3ttfW0U0AcKu1IT9LFHqL.jpg',
  },
];

const BUNDLE_DISCOUNT_RATE = 0.07;

function resolveProductNumericPrice(product: Product): number {
  const candidates = [product.sale_price, product.price, product.regular_price];
  for (const val of candidates) {
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (val && typeof val === 'object' && 'amount' in val) {
      const amount = Number((val as { amount?: unknown }).amount);
      if (Number.isFinite(amount)) return amount;
    }
  }
  return 0;
}

const SERIES_COVER_LABEL: Record<BooxSeriesKey, { ar: string; en: string }> = {
  palma: { ar: 'غلاف متوافق مع Palma', en: 'Palma Cover' },
  go7: { ar: 'غلاف متوافق مع Go 7', en: 'Go 7 Cover' },
  go10: { ar: 'غلاف متوافق مع Go 10.3', en: 'Go 10.3 Cover' },
  note: { ar: 'غلاف متوافق مع Note', en: 'Note Cover' },
  tab: { ar: 'غلاف متوافق مع Tab', en: 'Tab Cover' },
  generic: { ar: 'الغلاف', en: 'Cover' },
};

/**
 * Interactive "اشترِ معاً ووفر أكثر" bundle builder matching `Product page.png`.
 * Lets the shopper bundle the current device with compatible accessories at a 7% discount.
 * Hidden automatically on accessory pages, and omits stylus options for e-readers without pen support.
 */
export const ProductBuyTogether = memo(function ProductBuyTogether({
  product,
}: {
  product: Product;
}) {
  const { t, locale } = useTranslation();
  const isEn = isEnglishLocale(locale);
  const currencyLabel = t('common.currency.sar', isEn ? 'SAR' : 'ر.س');
  const money = useMoney();
  const compat = useMemo(() => resolveProductCompatibility(product), [product]);

  const [caseIncluded, setCaseIncluded] = useState(true);
  const [stylusIncluded, setStylusIncluded] = useState(true);
  const [selectedCaseId, setSelectedCaseId] = useState(CASE_VARIANTS[0].id);
  const [selectedStylusId, setSelectedStylusId] = useState(STYLUS_VARIANTS[0].id);
  const [adding, setAdding] = useState(false);
  const [addedDone, setAddedDone] = useState(false);

  const selectedCase = useMemo(
    () => CASE_VARIANTS.find((v) => v.id === selectedCaseId) ?? CASE_VARIANTS[0],
    [selectedCaseId]
  );
  const selectedStylus = useMemo(
    () => STYLUS_VARIANTS.find((v) => v.id === selectedStylusId) ?? STYLUS_VARIANTS[0],
    [selectedStylusId]
  );

  if (compat.isAccessory) return null;

  const effectiveStylusIncluded = compat.supportsStylus && stylusIncluded;
  const coverTitle =
    compat.series === 'generic'
      ? t('pages.product.buy_together.cover', 'الغلاف')
      : isEn
        ? SERIES_COVER_LABEL[compat.series].en
        : SERIES_COVER_LABEL[compat.series].ar;

  const basePrice = resolveProductNumericPrice(product);
  const accessoriesCount = (caseIncluded ? 1 : 0) + (effectiveStylusIncluded ? 1 : 0);
  const originalTotal =
    basePrice +
    (caseIncluded ? selectedCase.price : 0) +
    (effectiveStylusIncluded ? selectedStylus.price : 0);
  const discountedTotal =
    accessoriesCount > 0 ? Math.round(originalTotal * (1 - BUNDLE_DISCOUNT_RATE)) : originalTotal;

  const productImage =
    product.image?.url ||
    product.images?.[0]?.url ||
    'https://cdn.salla.sa/WZNRy/e4d7bb4e-afb7-4c8d-aa5d-d060362ea240-500x500-a6mvtpuxbJ0CRsSxPMNbFdXl45sCasJsJpRKo6SY.jpg';

  const handleAddBundle = async () => {
    const cartApi = window.salla?.cart as
      | { addItem?: (payload: { id: number | string; quantity: number }) => Promise<unknown> }
      | undefined;

    if (!cartApi?.addItem) return;

    const itemsToAdd: number[] = [product.id];
    if (caseIncluded) itemsToAdd.push(selectedCase.productId);
    if (effectiveStylusIncluded) itemsToAdd.push(selectedStylus.productId);

    setAdding(true);
    setAddedDone(false);
    try {
      for (const id of itemsToAdd) {
        await cartApi.addItem({ id, quantity: 1 });
      }
      setAddedDone(true);
      window.setTimeout(() => setAddedDone(false), 2500);
    } catch {
      // Fallback: at least try adding main product
      await cartApi.addItem({ id: product.id, quantity: 1 }).catch(() => undefined);
    } finally {
      setAdding(false);
    }
  };

  return (
    <section className="pdp-buy-together" aria-label={t('pages.product.buy_together.title', 'اشترِ معاً ووفر أكثر')}>
      <div className="pdp-buy-together__head">
        <h2 className="pdp-buy-together__title">
          {t('pages.product.buy_together.title', 'اشترِ معاً ووفر أكثر')}
        </h2>
        <p className="pdp-buy-together__subtitle">
          {t(
            'pages.product.buy_together.subtitle',
            'اختر الملحقات المناسبة لجهازك واحصل على خصم خاص'
          )}
        </p>
      </div>

      <div className={`pdp-buy-together__grid${compat.supportsStylus ? '' : ' pdp-buy-together__grid--two'}`}>
        {/* Main Device Card (locked included) */}
        <div className="pdp-buy-together__card is-selected is-locked">
          <span
            className="pdp-buy-together__check is-checked"
            aria-label={t('pages.product.buy_together.included', 'ضمن الباقة')}
          >
            ✓
          </span>
          <div className="pdp-buy-together__media">
            <img src={productImage} alt={product.name} loading="lazy" />
          </div>
          <strong className="pdp-buy-together__name" dir="auto">
            {product.name}
          </strong>
          <span className="pdp-buy-together__role">
            {t('pages.product.buy_together.main_item', 'الجهاز')}
          </span>
        </div>

        <span className="pdp-buy-together__plus" aria-hidden="true">
          +
        </span>

        {/* Cover Accessory Card */}
        <div className={`pdp-buy-together__card${caseIncluded ? ' is-selected' : ''}`}>
          <label className="pdp-buy-together__check-label">
            <input
              type="checkbox"
              checked={caseIncluded}
              onChange={(e) => setCaseIncluded(e.target.checked)}
              aria-label={t('pages.product.buy_together.cover', 'الغلاف')}
            />
            <span className={`pdp-buy-together__check${caseIncluded ? ' is-checked' : ''}`} aria-hidden="true">
              {caseIncluded ? '✓' : ''}
            </span>
          </label>
          <div className="pdp-buy-together__media">
            <img
              src={selectedCase.image}
              alt={isEn ? selectedCase.enLabel : selectedCase.label}
              loading="lazy"
            />
          </div>
          <strong className="pdp-buy-together__name">
            {coverTitle}
          </strong>
          <select
            className="pdp-buy-together__select"
            value={selectedCaseId}
            onChange={(e) => {
              setSelectedCaseId(e.target.value);
              if (!caseIncluded) setCaseIncluded(true);
            }}
            aria-label={t('pages.product.buy_together.choose_color', 'اختر اللون')}
          >
            {CASE_VARIANTS.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {isEn ? variant.enLabel : variant.label} ({variant.price} {currencyLabel})
              </option>
            ))}
          </select>
        </div>

        {compat.supportsStylus && (
          <>
            <span className="pdp-buy-together__plus" aria-hidden="true">
              +
            </span>

            {/* Stylus Accessory Card */}
            <div className={`pdp-buy-together__card${stylusIncluded ? ' is-selected' : ''}`}>
              <label className="pdp-buy-together__check-label">
                <input
                  type="checkbox"
                  checked={stylusIncluded}
                  onChange={(e) => setStylusIncluded(e.target.checked)}
                  aria-label={t('pages.product.buy_together.stylus', 'القلم')}
                />
                <span className={`pdp-buy-together__check${stylusIncluded ? ' is-checked' : ''}`} aria-hidden="true">
                  {stylusIncluded ? '✓' : ''}
                </span>
              </label>
              <div className="pdp-buy-together__media">
                <img src={selectedStylus.image} alt={selectedStylus.label} loading="lazy" />
              </div>
              <strong className="pdp-buy-together__name">
                {t('pages.product.buy_together.stylus', 'القلم')}
              </strong>
              <select
                className="pdp-buy-together__select"
                value={selectedStylusId}
                onChange={(e) => {
                  setSelectedStylusId(e.target.value);
                  if (!stylusIncluded) setStylusIncluded(true);
                }}
                aria-label={t('pages.product.buy_together.choose_type', 'اختر النوع')}
              >
                {STYLUS_VARIANTS.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {isEn ? variant.enLabel : variant.label} ({variant.price} {currencyLabel})
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {/* Summary & Bundle CTA */}
        <div className="pdp-buy-together__summary">
          {accessoriesCount > 0 && originalTotal > discountedTotal && (
            <div className="pdp-buy-together__savings">
              <span className="pdp-buy-together__save-badge">
                {t('pages.product.buy_together.save_pct', 'وفر 7%')}
              </span>
              <s className="pdp-buy-together__was">
                {money.format(originalTotal, { type: 'product' })}
              </s>
            </div>
          )}

          <div className="pdp-buy-together__total">
            {money.format(discountedTotal, { type: 'product' })}
          </div>

          <button
            type="button"
            className="pdp-buy-together__cta"
            disabled={adding}
            onClick={handleAddBundle}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>
              {adding
                ? t('common.elements.loading', 'جاري الإضافة...')
                : addedDone
                  ? t('pages.cart.added_to_cart', 'تمت الإضافة إلى سلة التسوق')
                  : t('pages.product.buy_together.add_bundle', 'إضافة الباقة إلى السلة')}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
});
