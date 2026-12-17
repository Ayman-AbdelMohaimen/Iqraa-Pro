import { memo, useState } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useMoney } from '@salla.sa/twilight-theme-engine/hooks/useMoney';
import { pickLocalized } from '../../lib/i18nHelpers';

/** One card in the showcase; every value is authored by the merchant. */
export interface DeviceShowcaseItem {
  product_id?: number | string;
  name?: string;
  image?: string;
  spec?: string;
  price?: number | string | null;
  old_price?: number | string | null;
  rating?: number | string | null;
  reviews?: number | string | null;
  badge?: string;
  url?: string;
  __hidden?: string;
}

export interface DeviceShowcaseProps {
  data: {
    title?: string;
    description?: string;
    display_all_url?: string | null;
    cta_label?: string;
    devices: DeviceShowcaseItem[];
    position?: number;
    [key: string]: unknown;
  };
}

function extractProductId(device: DeviceShowcaseItem): string | null {
  if (device.product_id != null && String(device.product_id).trim()) {
    return String(device.product_id).trim();
  }
  const match = device.url?.match(/\/p(\d+)(?:[/?#]|$)/);
  return match ? match[1] : null;
}

function DeviceShowcaseCta({
  device,
  label,
}: {
  device: DeviceShowcaseItem;
  label: string;
}) {
  const { t } = useTranslation();
  const [adding, setAdding] = useState(false);
  const productId = extractProductId(device);

  if (productId) {
    const handleAdd = async () => {
      const cartApi = window.salla?.cart as
        | { addItem?: (payload: { id: number | string; quantity: number }) => Promise<unknown> }
        | undefined;
      if (!cartApi?.addItem) {
        if (device.url) window.location.assign(device.url);
        return;
      }
      setAdding(true);
      try {
        await cartApi.addItem({ id: Number(productId) || productId, quantity: 1 });
      } catch {
        if (device.url) window.location.assign(device.url);
      } finally {
        setAdding(false);
      }
    };

    return (
      <button
        type="button"
        className="device-card__cta"
        disabled={adding}
        onClick={handleAdd}
      >
        {adding ? t('common.elements.loading', 'جاري الإضافة...') : label}
      </button>
    );
  }

  if (!device.url) return null;
  return (
    <Link to={device.url} className="device-card__cta">
      {label}
    </Link>
  );
}

/**
 * `device-showcase` home block (`s-block--device-showcase`).
 *
 * The five-device row from the approved design: clean white product stage, the
 * device name, its screen size, the price, the store rating and add-to-cart CTA.
 * Content is authored in the block, not read from the catalog, so the row shows
 * the same curated devices in the preview store (whose catalog holds demo
 * products) and in the live store.
 *
 * Styling: `04-components/device-showcase.scss`.
 */
export const DeviceShowcase = memo(function DeviceShowcase({ data }: DeviceShowcaseProps) {
  const { t, locale } = useTranslation();
  const money = useMoney();

  const devices = (data.devices ?? []).filter((item) => !item.__hidden && item.name);
  if (!devices.length) return null;

  const rawData = data as unknown as Record<string, unknown>;
  const blockTitle = pickLocalized(rawData, 'title', locale);
  const blockDesc = pickLocalized(rawData, 'description', locale);
  const blockCta = pickLocalized(rawData, 'cta_label', locale);
  const ctaLabel = blockCta || t('blocks.device_showcase.cta', 'إضافة إلى السلة');

  return (
    <div className="device-showcase">
      {(blockTitle || blockDesc || data.display_all_url) && (
        <div className="device-showcase__head">
          <div className="device-showcase__intro">
            {blockTitle && <h2 className="device-showcase__title">{blockTitle}</h2>}
            {blockDesc && <p className="device-showcase__desc">{blockDesc}</p>}
          </div>
          {data.display_all_url && (
            <Link to={data.display_all_url} className="device-showcase__all">
              {t('blocks.home.display_all', 'عرض الكل')}
              <i className="sicon-arrow-left ltr:rotate-180" aria-hidden="true"></i>
            </Link>
          )}
        </div>
      )}

      <div className="device-showcase__grid">
        {devices.map((device, index) => {
          const rawDevice = device as unknown as Record<string, unknown>;
          const deviceName = pickLocalized(rawDevice, 'name', locale) || device.name;
          const deviceSpec = pickLocalized(rawDevice, 'spec', locale) || device.spec;
          const deviceBadge = pickLocalized(rawDevice, 'badge', locale) || device.badge;
          const price = device.price === '' || device.price == null ? null : device.price;
          const oldPrice =
            device.old_price === '' || device.old_price == null ? null : device.old_price;

          return (
            <article className="device-card" key={`${device.name}-${index}`}>
              <div className="device-card__media">
                {device.url ? (
                  <Link to={device.url} aria-label={deviceName}>
                    {device.image && <img src={device.image} alt="" loading="lazy" />}
                  </Link>
                ) : (
                  device.image && <img src={device.image} alt="" loading="lazy" />
                )}
                {deviceBadge && <span className="device-card__badge">{deviceBadge}</span>}
              </div>

              <div className="device-card__body">
                <h3 className="device-card__name">
                  {device.url ? <Link to={device.url}>{deviceName}</Link> : deviceName}
                </h3>

                {deviceSpec && <p className="device-card__spec">{deviceSpec}</p>}

                <div className="device-card__meta">
                  {price !== null && (
                    <span className="device-card__price">{money.format(price, { type: 'product' })}</span>
                  )}
                  {oldPrice !== null && (
                    <s className="device-card__old-price">{money.format(oldPrice, { type: 'product' })}</s>
                  )}
                  {device.rating != null && device.rating !== '' && (
                    <span
                      className="device-card__rating"
                      title={t('blocks.device_showcase.rating', 'تقييم العملاء')}
                    >
                      <i className="sicon-star2" aria-hidden="true"></i>
                      <span className="device-card__rating-value">{device.rating}</span>
                      {device.reviews != null && device.reviews !== '' && (
                        <span className="device-card__reviews">({device.reviews})</span>
                      )}
                    </span>
                  )}
                </div>

                <DeviceShowcaseCta device={device} label={ctaLabel} />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
});
