import { useId, useMemo, useState } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useMoney } from '@salla.sa/twilight-theme-engine/hooks/useMoney';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { openHelpChooseModal } from '../../lib/helpChooseModal';
import {
  buildWhatsappHref,
  resolveConciergePick,
  WHATSAPP_CONCIERGE_TRACKS,
  type ConciergeTrack,
} from '../../lib/whatsappConcierge';

/**
 * Interactive WhatsApp Sales Concierge floating widget (`ملف التحسينات المقترحة`).
 * Offers the 3 curated buyer tracks with instant device recommendation, 1-click
 * `/cart?add=...` direct deep-link, and pre-filled WhatsApp handoff.
 */
export function WhatsAppConcierge() {
  const { t, locale } = useTranslation();
  const { store } = useTwilight();
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<ConciergeTrack['id'] | null>(null);
  const dialogId = useId();

  const rawPhone = store?.contacts?.whatsapp;
  const generalWaHref = useMemo(
    () =>
      buildWhatsappHref(
        rawPhone,
        t(
          'blocks.concierge.general_message',
          'مرحباً منصة اقرأ، أحتاج مساعدة لاختيار جهاز BOOX المناسب لاحتياجي.'
        )
      ),
    [rawPhone, t]
  );

  return (
    <div className="iqraa-concierge">
      {open && (
        <WhatsAppConciergeCard
          id={dialogId}
          selectedId={selectedId}
          rawPhone={rawPhone}
          generalWaHref={generalWaHref}
          locale={locale}
          onSelect={setSelectedId}
          onClose={() => setOpen(false)}
        />
      )}

      <button
        type="button"
        className="iqraa-concierge__trigger"
        aria-expanded={open}
        aria-controls={dialogId}
        aria-label={t('blocks.concierge.trigger_aria', 'مستشار اقرأ عبر واتساب')}
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
        </svg>
        <span className="iqraa-concierge__trigger-text">
          {t('blocks.concierge.trigger_label', 'مستشار اقرأ')}
        </span>
      </button>
    </div>
  );
}

function WhatsAppConciergeCard({
  id,
  selectedId,
  rawPhone,
  generalWaHref,
  locale,
  onSelect,
  onClose,
}: {
  id: string;
  selectedId: ConciergeTrack['id'] | null;
  rawPhone?: string | null;
  generalWaHref: string;
  locale?: string;
  onSelect: (id: ConciergeTrack['id'] | null) => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const money = useMoney();
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const picks = useMemo(
    () =>
      WHATSAPP_CONCIERGE_TRACKS.map((track) =>
        resolveConciergePick(track, { locale, origin, rawPhone })
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [locale, origin, rawPhone]
  );

  const activePick = selectedId ? picks.find((p) => p.track.id === selectedId) : null;

  return (
    <section
      id={id}
      className="iqraa-concierge__panel"
      aria-label={t('blocks.concierge.title', 'مستشار الشراء الذكي عبر واتساب')}
    >
      <header className="iqraa-concierge__head">
        <div>
          <strong className="iqraa-concierge__title">
            {t('blocks.concierge.title', 'مستشار اقرأ')}
          </strong>
          <p className="iqraa-concierge__subtitle">
            {t('blocks.concierge.subtitle', 'اختر احتياجك لنرشح لك الجهاز ونجهز سلتك فوراً')}
          </p>
        </div>
        <button
          type="button"
          className="iqraa-concierge__close"
          aria-label={t('blocks.header.close', 'إغلاق')}
          onClick={onClose}
        >
          ×
        </button>
      </header>

      {!activePick ? (
        <div className="iqraa-concierge__body">
          <p className="iqraa-concierge__prompt">
            {t('blocks.concierge.pick_prompt', 'ما هو هدفك الأساسي من الجهاز؟')}
          </p>
          <div className="iqraa-concierge__tracks">
            {picks.map((pick, index) => (
              <button
                key={pick.track.id}
                type="button"
                className="iqraa-concierge__track-btn"
                onClick={() => onSelect(pick.track.id)}
              >
                <span className="iqraa-concierge__track-num">{index + 1}</span>
                <span className="iqraa-concierge__track-text">{pick.label}</span>
              </button>
            ))}
          </div>

          <div className="iqraa-concierge__footer-links">
            <button
              type="button"
              className="iqraa-concierge__wizard-link"
              onClick={() => {
                onClose();
                openHelpChooseModal();
              }}
            >
              {t('blocks.concierge.open_wizard', 'أو افتح أداة الاختيار التفاعلية')}
            </button>
            <a
              href={generalWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="iqraa-concierge__wa-direct"
            >
              {t('blocks.concierge.chat_whatsapp', 'تحدث مباشرة عبر واتساب')}
            </a>
          </div>
        </div>
      ) : (
        <div className="iqraa-concierge__body">
          <button
            type="button"
            className="iqraa-concierge__back"
            onClick={() => onSelect(null)}
          >
            {t('blocks.concierge.back_tracks', '← تغيير الاحتياج')}
          </button>

          <div className="iqraa-concierge__result">
            <img
              src={activePick.device.image}
              alt={activePick.device.name}
              className="iqraa-concierge__result-img"
              loading="lazy"
            />
            <div className="iqraa-concierge__result-info">
              <span className="iqraa-concierge__result-badge">{activePick.badge}</span>
              <strong className="iqraa-concierge__result-name" dir="ltr">
                {activePick.device.name}
              </strong>
              <span className="iqraa-concierge__result-price">
                {money.format(activePick.device.price, { type: 'product' })}
              </span>
            </div>
          </div>

          <p className="iqraa-concierge__result-desc">{activePick.summary}</p>

          <div className="iqraa-concierge__result-actions">
            <Link
              to={activePick.cartPath}
              className="iqraa-concierge__btn-cart"
              onClick={onClose}
            >
              {t('blocks.concierge.add_bundle_direct', 'أضف الجهاز وملحقاته للسلة مباشرة')}
            </Link>
            <a
              href={activePick.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="iqraa-concierge__btn-wa"
            >
              {t('blocks.concierge.send_to_whatsapp', 'استشارة وتأكيد عبر واتساب')}
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
