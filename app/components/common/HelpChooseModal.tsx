import { useEffect, useId, useState, type ReactNode } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useMoney } from '@salla.sa/twilight-theme-engine/hooks/useMoney';
import { useScrollLock } from '../../hooks/useScrollLock';
import { buildCartDeepLink } from '../../lib/cartDeepLink';
import { buildWhatsappHref } from '../../lib/whatsappConcierge';
import { isEnglishLocale } from '../../lib/i18nHelpers';
import {
  BOOX_DEVICES,
  recommendBooxDevice,
  type WizardDisplay,
  type WizardNeed,
  type WizardSize,
} from '../../lib/booxCatalog';
import { HELP_CHOOSE_OPEN_EVENT } from '../../lib/helpChooseModal';
import { IqraaLogo } from '../layout/IqraaLogo';

type StepNumber = 1 | 2 | 3 | 4;

interface OptionCard<T extends string> {
  value: T;
  labelKey: string;
  label: string;
  subtitleKey?: string;
  subtitle?: string;
  icon: ReactNode;
}

const NEED_OPTIONS: OptionCard<WizardNeed>[] = [
  {
    value: 'reading',
    labelKey: 'pages.help_choose.needs.reading',
    label: 'القراءة اليومية',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    value: 'study',
    labelKey: 'pages.help_choose.needs.study',
    label: 'الدراسة والبحث',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
        <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
      </svg>
    ),
  },
  {
    value: 'work',
    labelKey: 'pages.help_choose.needs.work',
    label: 'العمل والإنتاجية',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M2 20h20" />
      </svg>
    ),
  },
  {
    value: 'travel',
    labelKey: 'pages.help_choose.needs.travel',
    label: 'التنقل والسفر',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
];

const SIZE_OPTIONS: OptionCard<WizardSize>[] = [
  {
    value: 'small',
    labelKey: 'pages.help_choose.sizes.small',
    label: 'صغيرة',
    subtitleKey: 'pages.help_choose.sizes.small_sub',
    subtitle: '(أقل من 8")',
    icon: (
      <svg width="22" height="26" viewBox="0 0 24 28" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="6" y="4" width="12" height="20" rx="2" />
        <line x1="10" y1="21" x2="14" y2="21" />
      </svg>
    ),
  },
  {
    value: 'medium',
    labelKey: 'pages.help_choose.sizes.medium',
    label: 'متوسطة',
    subtitleKey: 'pages.help_choose.sizes.medium_sub',
    subtitle: '(من 8" إلى 11")',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="10" y1="19" x2="14" y2="19" />
      </svg>
    ),
  },
  {
    value: 'large',
    labelKey: 'pages.help_choose.sizes.large',
    label: 'كبيرة',
    subtitleKey: 'pages.help_choose.sizes.large_sub',
    subtitle: '(أكبر من 11")',
    icon: (
      <svg width="30" height="26" viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="2" y="2" width="24" height="20" rx="2.5" />
        <line x1="11" y1="19" x2="17" y2="19" />
      </svg>
    ),
  },
  {
    value: 'any',
    labelKey: 'pages.help_choose.no_preference',
    label: 'ما عندي تفضيل',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <line x1="4" y1="7" x2="20" y2="7" />
        <circle cx="9" cy="7" r="2" fill="#fff" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <circle cx="15" cy="12" r="2" fill="#fff" />
        <line x1="4" y1="17" x2="20" y2="17" />
        <circle cx="11" cy="17" r="2" fill="#fff" />
      </svg>
    ),
  },
];

const DISPLAY_OPTIONS: OptionCard<WizardDisplay>[] = [
  {
    value: 'color',
    labelKey: 'pages.help_choose.display.color',
    label: 'ملون',
    icon: (
      <svg width="34" height="28" viewBox="0 0 36 28" aria-hidden="true">
        <circle cx="18" cy="10" r="7" fill="#38bdf8" fillOpacity="0.85" />
        <circle cx="13" cy="18" r="7" fill="#ec4899" fillOpacity="0.82" />
        <circle cx="23" cy="18" r="7" fill="#f59e0b" fillOpacity="0.82" />
      </svg>
    ),
  },
  {
    value: 'mono',
    labelKey: 'pages.help_choose.display.mono',
    label: 'غير ملون',
    subtitleKey: 'pages.help_choose.display.mono_sub',
    subtitle: '(أبيض وأسود)',
    icon: (
      <svg width="34" height="28" viewBox="0 0 36 28" aria-hidden="true">
        <circle cx="14" cy="14" r="8" fill="#d1d5db" />
        <circle cx="22" cy="14" r="8" fill="#6b7280" fillOpacity="0.88" />
      </svg>
    ),
  },
  {
    value: 'any',
    labelKey: 'pages.help_choose.no_preference',
    label: 'ما عندي تفضيل',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <line x1="4" y1="7" x2="20" y2="7" />
        <circle cx="9" cy="7" r="2" fill="#fff" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <circle cx="15" cy="12" r="2" fill="#fff" />
        <line x1="4" y1="17" x2="20" y2="17" />
        <circle cx="11" cy="17" r="2" fill="#fff" />
      </svg>
    ),
  },
];

const STEPS_META = [
  { step: 1 as const, labelKey: 'pages.help_choose.steps.need', label: 'الاحتياج' },
  { step: 2 as const, labelKey: 'pages.help_choose.steps.size', label: 'حجم الشاشة' },
  { step: 3 as const, labelKey: 'pages.help_choose.steps.display', label: 'نوع العرض' },
];

/**
 * Global 4-step "ساعدني في اختيار الجهاز" Wizard Modal (`help me page.png`).
 * Step 1: Primary need -> Step 2: Screen size -> Step 3: Color/Mono -> Step 4: Recommended BOOX device.
 */
export function HelpChooseModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(HELP_CHOOSE_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(HELP_CHOOSE_OPEN_EVENT, onOpen);
  }, []);

  if (!open) return null;
  return <HelpChooseDialog onClose={() => setOpen(false)} />;
}

function HelpChooseDialog({ onClose }: { onClose: () => void }) {
  const { t, locale } = useTranslation();
  const money = useMoney();
  const titleId = useId();
  const [step, setStep] = useState<StepNumber>(1);
  const [need, setNeed] = useState<WizardNeed>('reading');
  const [size, setSize] = useState<WizardSize>('medium');
  const [display, setDisplay] = useState<WizardDisplay>('color');

  useScrollLock(true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const setOpen = (next: boolean) => {
    if (!next) onClose();
  };

  const recommended = recommendBooxDevice({ need, size, display }, locale);
  const peerIds = BOOX_DEVICES.filter((d) => d.id !== recommended.id)
    .slice(0, 2)
    .map((d) => d.id);
  const compareHref = `/compare?devices=${encodeURIComponent([recommended.id, ...peerIds].join(','))}`;
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const directCartPath = recommended.productId
    ? buildCartDeepLink([recommended.productId], { locale })
    : recommended.url;
  const absoluteShareUrl = recommended.productId
    ? buildCartDeepLink([recommended.productId], { locale, origin })
    : `${origin}${recommended.url}`;
  const waShareHref = buildWhatsappHref(
    null,
    isEnglishLocale(locale)
      ? `Hello Iqraa, my quiz recommended: ${recommended.name}\nQuick link: ${absoluteShareUrl}`
      : `مرحباً منصة اقرأ، رشحت لي أداة الاختيار جهاز: ${recommended.name}\nرابط الطلب المباشر: ${absoluteShareUrl}`
  );

  const renderCheckBadge = (selected: boolean) =>
    selected ? (
      <span className="iqraa-wizard-card__check" aria-hidden="true">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
    ) : null;

  return (
    <div
      className="iqraa-wizard-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        className="iqraa-wizard-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="iqraa-wizard-modal__header">
          <div className="iqraa-wizard-modal__brand">
            <IqraaLogo width={84} height={28} />
          </div>

          <div className="iqraa-wizard-modal__title-wrap">
            <h2 id={titleId} className="iqraa-wizard-modal__title">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 4 5 5" />
                <path d="M4 20 18.5 5.5" />
                <path d="M6 4v4M4 6h4M18 16v4M16 18h4" />
              </svg>
              <span>{t('pages.product.help_choose', 'ساعدني في اختيار الجهاز')}</span>
            </h2>
            <p className="iqraa-wizard-modal__subtitle">
              {t('pages.help_choose.subtitle', 'أجب عن 3 أسئلة بسيطة لنرشح لك الجهاز الأنسب لاحتياجك.')}
            </p>
          </div>

          <div className="iqraa-wizard-modal__header-end">
            {step === 4 && (
              <span className="iqraa-wizard-modal__result-pill">
                {t('pages.help_choose.result_pill', 'نتيجة التوصية')}
              </span>
            )}
            <button
              type="button"
              className="iqraa-wizard-modal__close"
              aria-label={t('blocks.header.close', 'إغلاق')}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
        </div>

        {step < 4 && (
          <div className="iqraa-wizard-stepper" aria-label={t('pages.help_choose.steps_aria', 'خطوات الاختيار')}>
            {STEPS_META.map((item, idx) => {
              const done = step > item.step;
              const active = step === item.step;
              return (
                <div key={item.step} className="iqraa-wizard-stepper__item-wrap">
                  <div
                    className={`iqraa-wizard-stepper__item${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                  >
                    <span className="iqraa-wizard-stepper__circle" aria-hidden="true">
                      {done ? '✓' : item.step}
                    </span>
                    <span className="iqraa-wizard-stepper__label">{t(item.labelKey, item.label)}</span>
                  </div>
                  {idx < STEPS_META.length - 1 && (
                    <span
                      className={`iqraa-wizard-stepper__line${done ? ' is-done' : ''}`}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="iqraa-wizard-modal__body">
          {step === 1 && (
            <div className="iqraa-wizard-step" data-wizard-step="1">
              <h3 className="iqraa-wizard-step__question">
                {t('pages.help_choose.q1', 'ما هو احتياجك الأساسي من الجهاز؟')}
              </h3>
              <p className="iqraa-wizard-step__hint">
                {t('pages.help_choose.q1_hint', 'اختر الخيار الذي يناسب استخدامك أكثر.')}
              </p>

              <div className="iqraa-wizard-grid iqraa-wizard-grid--4">
                {NEED_OPTIONS.map((opt) => {
                  const selected = need === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      className={`iqraa-wizard-card${selected ? ' is-selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setNeed(opt.value)}
                    >
                      {renderCheckBadge(selected)}
                      <span className="iqraa-wizard-card__icon" aria-hidden="true">
                        {opt.icon}
                      </span>
                      <span className="iqraa-wizard-card__label">{t(opt.labelKey, opt.label)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="iqraa-wizard-step" data-wizard-step="2">
              <h3 className="iqraa-wizard-step__question">
                {t('pages.help_choose.q2', 'ما حجم الشاشة الذي تفضله؟')}
              </h3>
              <p className="iqraa-wizard-step__hint">
                {t('pages.help_choose.q2_hint', 'اختر الحجم المناسب لتجربة القراءة والكتابة لديك.')}
              </p>

              <div className="iqraa-wizard-grid iqraa-wizard-grid--4">
                {SIZE_OPTIONS.map((opt) => {
                  const selected = size === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      className={`iqraa-wizard-card${selected ? ' is-selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setSize(opt.value)}
                    >
                      {renderCheckBadge(selected)}
                      <span className="iqraa-wizard-card__icon" aria-hidden="true">
                        {opt.icon}
                      </span>
                      <span className="iqraa-wizard-card__label">{t(opt.labelKey, opt.label)}</span>
                      {opt.subtitle && (
                        <span className="iqraa-wizard-card__sub">
                          {opt.subtitleKey ? t(opt.subtitleKey, opt.subtitle) : opt.subtitle}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="iqraa-wizard-step" data-wizard-step="3">
              <h3 className="iqraa-wizard-step__question">
                {t('pages.help_choose.q3', 'ما نوع العرض الذي تفضله؟')}
              </h3>
              <p className="iqraa-wizard-step__hint">
                {t('pages.help_choose.q3_hint', 'اختر نوع الشاشة المناسب لك.')}
              </p>

              <div className="iqraa-wizard-grid iqraa-wizard-grid--3">
                {DISPLAY_OPTIONS.map((opt) => {
                  const selected = display === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      className={`iqraa-wizard-card${selected ? ' is-selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setDisplay(opt.value)}
                    >
                      {renderCheckBadge(selected)}
                      <span className="iqraa-wizard-card__icon" aria-hidden="true">
                        {opt.icon}
                      </span>
                      <span className="iqraa-wizard-card__label">{t(opt.labelKey, opt.label)}</span>
                      {opt.subtitle && (
                        <span className="iqraa-wizard-card__sub">
                          {opt.subtitleKey ? t(opt.subtitleKey, opt.subtitle) : opt.subtitle}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="iqraa-wizard-result" data-wizard-step="4">
              <div className="iqraa-wizard-result__media">
                <img src={recommended.image} alt={recommended.name} loading="eager" />
                <div className="iqraa-wizard-result__price">
                  {money.format(recommended.price, { type: 'product' })}
                </div>
              </div>

              <div className="iqraa-wizard-result__info">
                <span className="iqraa-wizard-result__badge">
                  {t('pages.help_choose.best_pick', 'الجهاز الأنسب لك')}
                </span>
                <h3 className="iqraa-wizard-result__name" dir="ltr">
                  {recommended.name}
                </h3>
                <p className="iqraa-wizard-result__tagline">{recommended.wizard.tagline}</p>

                <div className="iqraa-wizard-result__reasons">
                  <strong className="iqraa-wizard-result__reasons-title">
                    {t('pages.help_choose.why_pick', 'لماذا نوصي به لك؟')}
                  </strong>
                  <ul>
                    {recommended.wizard.reasons.map((reason) => (
                      <li key={reason}>
                        <span className="iqraa-wizard-result__reason-icon" aria-hidden="true">
                          ✓
                        </span>
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={`iqraa-wizard-modal__footer${step === 4 ? ' is-result' : ''}`}>
          {step < 4 ? (
            <>
              <button
                type="button"
                className="iqraa-wizard-btn iqraa-wizard-btn--primary"
                onClick={() => setStep((prev) => (prev + 1) as StepNumber)}
              >
                {step === 3 ? (
                  <>
                    <span>{t('pages.help_choose.show_results', 'اعرض التوصيات')}</span>
                    <span aria-hidden="true">✨</span>
                  </>
                ) : (
                  <>
                    <span>{t('pages.help_choose.next', 'التالي')}</span>
                    <i className="sicon-arrow-left ltr:rotate-180" aria-hidden="true" />
                  </>
                )}
              </button>

              {step === 1 ? (
                <button
                  type="button"
                  className="iqraa-wizard-btn iqraa-wizard-btn--outline"
                  onClick={() => setOpen(false)}
                >
                  {t('common.actions.cancel', 'إلغاء')}
                </button>
              ) : (
                <button
                  type="button"
                  className="iqraa-wizard-btn iqraa-wizard-btn--outline"
                  onClick={() => setStep((prev) => (prev - 1) as StepNumber)}
                >
                  {t('pages.help_choose.prev', 'السابق')}
                </button>
              )}
            </>
          ) : (
            <>
              <Link
                to={recommended.url}
                className="iqraa-wizard-btn iqraa-wizard-btn--primary"
                onClick={() => setOpen(false)}
              >
                <i className="sicon-shopping-bag" aria-hidden="true" />
                <span>{t('pages.help_choose.view_device', 'عرض الجهاز')}</span>
              </Link>
              {recommended.productId && (
                <Link
                  to={directCartPath}
                  className="iqraa-wizard-btn iqraa-wizard-btn--outline-primary"
                  onClick={() => setOpen(false)}
                >
                  <span>{t('pages.products.add_to_cart', 'أضف للسلة')}</span>
                </Link>
              )}
              <Link
                to={compareHref}
                className="iqraa-wizard-btn iqraa-wizard-btn--outline-primary"
                onClick={() => setOpen(false)}
              >
                <span>{t('pages.help_choose.compare_others', 'مقارنة مع أجهزة أخرى')}</span>
              </Link>
              <a
                href={waShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="iqraa-wizard-btn iqraa-wizard-btn--outline"
              >
                <span>{t('pages.help_choose.send_whatsapp', 'إرسال عبر واتساب')}</span>
              </a>
              <button
                type="button"
                className="iqraa-wizard-btn iqraa-wizard-btn--outline"
                onClick={() => setStep(1)}
              >
                <span>{t('pages.help_choose.edit_choices', 'تعديل الاختيارات')}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
