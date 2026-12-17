import { useMemo, useRef, useState } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useMoney } from '@salla.sa/twilight-theme-engine/hooks/useMoney';
import { useLocation } from '@salla.sa/twilight-theme-engine/providers';
import {
  BOOX_DEVICES,
  DEFAULT_COMPARE_IDS,
  MAX_COMPARE_DEVICES,
  getBooxDevices,
  type BooxDeviceSpec,
} from '../../lib/booxCatalog';

interface SpecRowDef {
  key: string;
  labelKey: string;
  label: string;
  icon: 'screen' | 'layers' | 'grid' | 'cpu' | 'storage' | 'settings' | 'battery' | 'pen' | 'speaker' | 'target';
  render: (device: BooxDeviceSpec, labels: { available: string; unavailable: string }) => React.ReactNode;
}

function SpecIcon({ name }: { name: SpecRowDef['icon'] }) {
  const props = {
    width: 17,
    height: 17,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };
  switch (name) {
    case 'screen':
      return <svg {...props}><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="10" y1="18" x2="14" y2="18" /></svg>;
    case 'layers':
      return <svg {...props}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 12 12 17 22 12" /><polyline points="2 17 12 22 22 17" /></svg>;
    case 'grid':
      return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" /></svg>;
    case 'cpu':
      return <svg {...props}><rect x="6" y="6" width="12" height="12" rx="1" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" /></svg>;
    case 'storage':
      return <svg {...props}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" /><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" /></svg>;
    case 'settings':
      return <svg {...props}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" /></svg>;
    case 'battery':
      return <svg {...props}><rect x="2" y="7" width="16" height="10" rx="2" /><line x1="22" y1="11" x2="22" y2="13" /></svg>;
    case 'pen':
      return <svg {...props}><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" /></svg>;
    case 'speaker':
      return <svg {...props}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>;
    case 'target':
      return <svg {...props}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg>;
  }
}

function BoolBadge({
  supported,
  labels,
}: {
  supported: boolean;
  labels: { available: string; unavailable: string };
}) {
  if (!supported) {
    return (
      <span className="iqraa-compare__dash" aria-label={labels.unavailable}>
        —
      </span>
    );
  }
  return (
    <span className="iqraa-compare__check" aria-label={labels.available}>
      ✓
    </span>
  );
}

const SPEC_ROWS: SpecRowDef[] = [
  { key: 'screenSize', labelKey: 'pages.compare.specs.screen_size', label: 'حجم الشاشة', icon: 'screen', render: (d) => d.specs.screenSize },
  {
    key: 'screenType',
    labelKey: 'pages.compare.specs.screen_type',
    label: 'نوع الشاشة',
    icon: 'layers',
    render: (d) => <span dir="auto">{d.specs.screenType}</span>,
  },
  {
    key: 'resolution',
    labelKey: 'pages.compare.specs.resolution',
    label: 'دقة العرض',
    icon: 'grid',
    render: (d) => <span dir="ltr">{d.specs.resolution}</span>,
  },
  {
    key: 'ram',
    labelKey: 'pages.compare.specs.ram',
    label: 'الذاكرة (RAM)',
    icon: 'cpu',
    render: (d) => <span dir="ltr">{d.specs.ram}</span>,
  },
  {
    key: 'storage',
    labelKey: 'pages.compare.specs.storage',
    label: 'التخزين (ROM)',
    icon: 'storage',
    render: (d) => <span dir="ltr">{d.specs.storage}</span>,
  },
  {
    key: 'os',
    labelKey: 'pages.compare.specs.os',
    label: 'نظام التشغيل',
    icon: 'settings',
    render: (d) => <span dir="ltr">{d.specs.os}</span>,
  },
  {
    key: 'battery',
    labelKey: 'pages.compare.specs.battery',
    label: 'البطارية',
    icon: 'battery',
    render: (d) => <span dir="ltr">{d.specs.battery}</span>,
  },
  {
    key: 'stylusSupport',
    labelKey: 'pages.compare.specs.stylus',
    label: 'دعم القلم',
    icon: 'pen',
    render: (d, labels) => <BoolBadge supported={d.specs.stylusSupport} labels={labels} />,
  },
  {
    key: 'speakers',
    labelKey: 'pages.compare.specs.speakers',
    label: 'مكبرات الصوت',
    icon: 'speaker',
    render: (d, labels) => <BoolBadge supported={d.specs.speakers} labels={labels} />,
  },
  {
    key: 'bestFor',
    labelKey: 'pages.compare.specs.best_for',
    label: 'الاستخدام الأنسب',
    icon: 'target',
    render: (d) => <span className="iqraa-compare__best-for">{d.specs.bestFor}</span>,
  },
];

function parseInitialIds(searchStr: string): string[] {
  const params = new URLSearchParams(searchStr);
  const raw = params.get('devices');
  if (!raw) return [...DEFAULT_COMPARE_IDS];
  const validIds = raw
    .split(',')
    .map((s) => s.trim())
    .filter((id) => BOOX_DEVICES.some((d) => d.id === id))
    .slice(0, MAX_COMPARE_DEVICES);
  return validIds.length ? validIds : [...DEFAULT_COMPARE_IDS];
}

function CompareAddToCartButton({ device }: { device: BooxDeviceSpec }) {
  const { t } = useTranslation();
  const [adding, setAdding] = useState(false);

  const handleClick = async () => {
    const cartApi = window.salla?.cart as
      | { addItem?: (payload: { id: number; quantity: number }) => Promise<unknown> }
      | undefined;
    if (!device.productId || !cartApi?.addItem) {
      window.location.assign(device.url);
      return;
    }
    setAdding(true);
    try {
      await cartApi.addItem({ id: device.productId, quantity: 1 });
    } catch {
      window.location.assign(device.url);
    } finally {
      setAdding(false);
    }
  };

  return (
    <button
      type="button"
      className="iqraa-compare__add-btn"
      disabled={adding}
      onClick={handleClick}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <span>
        {adding
          ? t('common.elements.loading', 'جاري الإضافة...')
          : t('pages.products.add_to_cart', 'إضافة إلى السلة')}
      </span>
    </button>
  );
}

/**
 * Interactive BOOX device comparison page (`/compare`, `comparing page.png`).
 * Features a 3-device max selector sidebar with live search, CSV export, link share,
 * reset controls, and a 10-row side-by-side specification matrix.
 */
export function CompareDevicesPage() {
  const { t, locale } = useTranslation();
  const location = useLocation();
  const money = useMoney();
  const matrixRef = useRef<HTMLDivElement>(null);

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    parseInitialIds(location.searchStr)
  );
  const [query, setQuery] = useState('');
  const [shareFeedback, setShareFeedback] = useState(false);

  const catalog = useMemo(() => getBooxDevices(locale), [locale]);
  const boolLabels = useMemo(
    () => ({
      available: t('pages.compare.available', 'متوفر'),
      unavailable: t('pages.compare.unavailable', 'غير متوفر'),
    }),
    [t]
  );

  const filteredDevices = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q) ||
        d.specs.screenSize.toLowerCase().includes(q)
    );
  }, [catalog, query]);

  const selectedDevices = useMemo(
    () =>
      selectedIds
        .map((id) => catalog.find((d) => d.id === id))
        .filter((d): d is BooxDeviceSpec => Boolean(d)),
    [catalog, selectedIds]
  );

  const toggleDevice = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE_DEVICES) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleClear = () => setSelectedIds([]);
  const handleRestoreDefaults = () => setSelectedIds([...DEFAULT_COMPARE_IDS]);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/compare?devices=${encodeURIComponent(selectedIds.join(','))}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: t('pages.compare.share_title', 'مقارنة أجهزة BOOX — منصة اقرأ'),
          url: shareUrl,
        });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setShareFeedback(true);
      window.setTimeout(() => setShareFeedback(false), 2500);
    } catch {
      // User dismissed share sheet
    }
  };

  const handleDownloadCsv = () => {
    if (!selectedDevices.length) return;
    const headers = [t('pages.compare.csv_spec', 'المواصفة'), ...selectedDevices.map((d) => d.name)];
    const rows = [
      [t('pages.compare.csv_price', 'السعر (ر.س)'), ...selectedDevices.map((d) => String(d.price))],
      [t('pages.compare.specs.screen_size', 'حجم الشاشة'), ...selectedDevices.map((d) => d.specs.screenSize)],
      [t('pages.compare.specs.screen_type', 'نوع الشاشة'), ...selectedDevices.map((d) => d.specs.screenType)],
      [t('pages.compare.specs.resolution', 'دقة العرض'), ...selectedDevices.map((d) => d.specs.resolution)],
      [t('pages.compare.specs.ram', 'الذاكرة (RAM)'), ...selectedDevices.map((d) => d.specs.ram)],
      [t('pages.compare.specs.storage', 'التخزين (ROM)'), ...selectedDevices.map((d) => d.specs.storage)],
      [t('pages.compare.specs.os', 'نظام التشغيل'), ...selectedDevices.map((d) => d.specs.os)],
      [t('pages.compare.specs.battery', 'البطارية'), ...selectedDevices.map((d) => d.specs.battery)],
      [
        t('pages.compare.specs.stylus', 'دعم القلم'),
        ...selectedDevices.map((d) => (d.specs.stylusSupport ? boolLabels.available : boolLabels.unavailable)),
      ],
      [
        t('pages.compare.specs.speakers', 'مكبرات الصوت'),
        ...selectedDevices.map((d) => (d.specs.speakers ? boolLabels.available : boolLabels.unavailable)),
      ],
      [t('pages.compare.specs.best_for', 'الاستخدام الأنسب'), ...selectedDevices.map((d) => d.specs.bestFor)],
    ];
    const escape = (cell: string) => `"${cell.replace(/"/g, '""')}"`;
    const csv = '\uFEFF' + [headers, ...rows].map((row) => row.map(escape).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'iqraa-boox-comparison.csv';
    link.click();
    URL.revokeObjectURL(blobUrl);
  };

  const scrollToMatrix = () => {
    matrixRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="iqraa-compare-page">
      <div className="container">
        <h1 className="sr-only">{t('pages.compare.page_title', 'المقارنة بين أجهزة الحبر الإلكتروني BOOX')}</h1>

        <div className="iqraa-compare-layout">
          <aside className="iqraa-compare-sidebar" aria-label={t('pages.compare.sidebar_title', 'اختر الأجهزة للمقارنة')}>
            <h2 className="iqraa-compare-sidebar__title">
              {t('pages.compare.sidebar_title', 'اختر الأجهزة للمقارنة')}
            </h2>

            <div className="iqraa-compare-sidebar__search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('pages.compare.search_placeholder', 'ابحث عن جهاز ...')}
                aria-label={t('pages.compare.search_aria', 'ابحث عن جهاز')}
              />
            </div>

            <ul className="iqraa-compare-sidebar__list">
              {filteredDevices.map((device) => {
                const checked = selectedIds.includes(device.id);
                const disabled = !checked && selectedIds.length >= MAX_COMPARE_DEVICES;
                return (
                  <li key={device.id}>
                    <label
                      className={`iqraa-compare-sidebar__item${checked ? ' is-checked' : ''}${disabled ? ' is-disabled' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={disabled}
                        onChange={() => toggleDevice(device.id)}
                      />
                      <span className="iqraa-compare-sidebar__box" aria-hidden="true">
                        {checked && '✓'}
                      </span>
                      <span className="iqraa-compare-sidebar__name" dir="ltr">
                        {device.name}
                      </span>
                      <img
                        src={device.image}
                        alt=""
                        className="iqraa-compare-sidebar__thumb"
                        loading="lazy"
                      />
                    </label>
                  </li>
                );
              })}
            </ul>

            <p className="iqraa-compare-sidebar__count">
              {t(
                'pages.compare.selected_count',
                `عدد الأجهزة المحددة: ${selectedDevices.length} من ${MAX_COMPARE_DEVICES}`,
                {
                  count: selectedDevices.length,
                  max: MAX_COMPARE_DEVICES,
                }
              )}
            </p>

            <button
              type="button"
              className="iqraa-compare-sidebar__submit"
              disabled={!selectedDevices.length}
              onClick={scrollToMatrix}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                <path d="M7 21h10" />
                <path d="M12 3v18" />
                <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
              </svg>
              <span>{t('pages.compare.compare_now', 'مقارنة الآن')}</span>
            </button>
          </aside>

          <div className="iqraa-compare-main" ref={matrixRef}>
            <div className="iqraa-compare-toolbar">
              <button
                type="button"
                className="iqraa-compare-toolbar__btn"
                onClick={handleClear}
                disabled={!selectedDevices.length}
              >
                <i className="sicon-trash" aria-hidden="true" />
                <span>{t('pages.compare.clear', 'مسح المقارنة')}</span>
              </button>

              <button
                type="button"
                className="iqraa-compare-toolbar__btn"
                onClick={handleDownloadCsv}
                disabled={!selectedDevices.length}
              >
                <i className="sicon-download" aria-hidden="true" />
                <span>{t('pages.compare.download', 'تحميل المقارنة')}</span>
              </button>

              <button
                type="button"
                className="iqraa-compare-toolbar__btn"
                onClick={handleShare}
                disabled={!selectedDevices.length}
              >
                <i className="sicon-share-alt" aria-hidden="true" />
                <span>
                  {shareFeedback
                    ? t('pages.compare.copied', 'تم نسخ الرابط')
                    : t('pages.compare.share', 'مشاركة')}
                </span>
              </button>
            </div>

            {selectedDevices.length === 0 ? (
              <div className="iqraa-compare-empty">
                <p>
                  {t(
                    'pages.compare.empty',
                    'اختر جهازاً واحداً على الأقل من القائمة الجانبية لعرض جدول المقارنة.'
                  )}
                </p>
                <button
                  type="button"
                  className="iqraa-compare__add-btn"
                  onClick={handleRestoreDefaults}
                >
                  {t('pages.compare.restore_defaults', 'استعادة المقارنة الافتراضية')}
                </button>
              </div>
            ) : (
              <div className="iqraa-compare-table-scroll">
                <div
                  className="iqraa-compare-matrix"
                  style={{ '--compare-cols': selectedDevices.length } as React.CSSProperties}
                >
                  <div className="iqraa-compare-matrix__corner">
                    <div className="iqraa-compare-matrix__spec-title">
                      {t('pages.compare.specs_heading', 'المواصفات')}
                    </div>
                  </div>

                  {selectedDevices.map((device) => (
                    <div key={device.id} className="iqraa-compare__device-card">
                      <button
                        type="button"
                        className="iqraa-compare__remove"
                        aria-label={t('pages.compare.remove_device', 'إزالة {{name}} من المقارنة', {
                          name: device.name,
                        })}
                        onClick={() => toggleDevice(device.id)}
                      >
                        ×
                      </button>

                      <Link to={device.url} className="iqraa-compare__device-media">
                        <img src={device.image} alt={device.name} loading="eager" />
                      </Link>

                      <h3 className="iqraa-compare__device-name" dir="ltr">
                        <Link to={device.url}>{device.name}</Link>
                      </h3>
                      <p className="iqraa-compare__device-sub">{device.subtitle}</p>
                      <div className="iqraa-compare__device-price">
                        {money.format(device.price, { type: 'product' })}
                      </div>
                      <CompareAddToCartButton device={device} />
                    </div>
                  ))}

                  {SPEC_ROWS.map((row, rowIndex) => (
                    <div
                      key={row.key}
                      className={`iqraa-compare-matrix__row${rowIndex % 2 === 1 ? ' is-alt' : ''}`}
                    >
                      <div className="iqraa-compare-matrix__label">
                        <span className="iqraa-compare-matrix__icon">
                          <SpecIcon name={row.icon} />
                        </span>
                        <span>{t(row.labelKey, row.label)}</span>
                      </div>

                      {selectedDevices.map((device) => (
                        <div key={`${row.key}-${device.id}`} className="iqraa-compare-matrix__cell">
                          {row.render(device, boolLabels)}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
