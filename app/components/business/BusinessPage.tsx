import { memo, useState, type FormEvent } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { useTwilight } from '@salla.sa/twilight-theme-engine/providers';
import { BOOX_DEVICES } from '../../lib/booxCatalog';
import { isEnglishLocale } from '../../lib/i18nHelpers';
import {
  DEFAULT_BUSINESS_HERO_IMAGE,
  isPngCutoutUrl,
  resolveInternalHeroBg,
  resolveInternalHeroMedia,
} from '../../lib/internalHero';

interface SectorDevice {
  name: string;
  specs: string;
  image: string;
  tag: string;
}

const SECTOR_DEVICES: Record<string, SectorDevice[]> = {
  schools: [
    {
      name: 'BOOX Go 10.3',
      specs: 'شاشة حبر إلكتروني بيضاء بدقة 300PPI ووزن خفيف',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'مناسب للطلاب',
    },
    {
      name: 'BOOX Go Color 7',
      specs: 'شاشة ألوان Kaleido 3 محمولة لمطالعة الكتب التعليمية المصورة',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'ألوان حية',
    },
  ],
  universities: [
    {
      name: 'BOOX Note Air4 C',
      specs: 'شاشة 10.3 بوصة ملونة مع معالج BSR وكتابة بالقلم للأبحاث والمذكرات',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'مناسب للجامعات',
    },
    {
      name: 'BOOX Note Max',
      specs: 'شاشة عملاقة 13.3" A4 تماثل الورقة الحقيقية لمطالعة رسائل الماجستير والـ PDF',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'حجم A4 كامل',
    },
  ],
  centers: [
    {
      name: 'BOOX Palma 2 Pro',
      specs: 'قارئ بحجم الجيب مع كاميرا لمسح المستندات',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'حجم الجيب',
    },
    {
      name: 'BOOX Go 10.3',
      specs: 'شاشة بدون وهج لدعم القراءة والتركيز',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'شاشة بدون وهج',
    },
  ],
  companies: [
    {
      name: 'BOOX Tab Ultra C Pro',
      specs: 'معالج ثماني النواة مع كاميرا مسح ولوحة مفاتيح تاتش باد مدمجة للإنتاجية',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'محطة عمل متنقلة',
    },
    {
      name: 'BOOX Note Air4 C',
      specs: 'إدارة وتوقيع العقود الرقمية وتدوين محاضر مجالس الإدارة بسلاسة',
      image: 'https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp',
      tag: 'لرجال الأعمال',
    },
  ],
};

interface QuoteProductRow {
  id: string;
  product: string;
  quantity: number;
}

const SAUDI_CITIES = [
  { value: 'الرياض', en: 'Riyadh' },
  { value: 'جدة', en: 'Jeddah' },
  { value: 'مكة المكرمة', en: 'Makkah' },
  { value: 'المدينة المنورة', en: 'Madinah' },
  { value: 'الدمام', en: 'Dammam' },
  { value: 'الخبر', en: 'Khobar' },
  { value: 'الطائف', en: 'Taif' },
  { value: 'أبها', en: 'Abha' },
  { value: 'تبوك', en: 'Tabuk' },
  { value: 'أخرى', en: 'Other' },
];

export const BusinessPage = memo(function BusinessPage() {
  const { t, locale } = useTranslation();
  const isEn = isEnglishLocale(locale);
  const { store, theme } = useTwilight();
  const themeSettings = theme?.settings as Record<string, unknown> | undefined;
  const heroMedia = resolveInternalHeroMedia({
    settings: themeSettings,
    section: 'business',
    fallbackImage: DEFAULT_BUSINESS_HERO_IMAGE,
  });
  const heroBg = resolveInternalHeroBg(themeSettings);
  const [activeTab, setActiveTab] = useState<'schools' | 'universities' | 'centers' | 'companies'>('schools');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    orgName: '',
    city: '',
    phone: '',
    contactName: '',
    notes: '',
  });
  const [productRows, setProductRows] = useState<QuoteProductRow[]>([
    { id: 'row-1', product: '', quantity: 20 },
  ]);

  const addProductRow = () => {
    setProductRows((prev) => [
      ...prev,
      { id: `row-${Date.now()}-${prev.length + 1}`, product: '', quantity: 10 },
    ]);
  };

  const removeProductRow = (id: string) => {
    setProductRows((prev) => {
      if (prev.length <= 1) {
        return [{ ...prev[0], product: '', quantity: 20 }];
      }
      return prev.filter((row) => row.id !== id);
    });
  };

  const updateProductRow = (id: string, patch: Partial<Omit<QuoteProductRow, 'id'>>) => {
    setProductRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, ...patch } : row))
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const rawWhatsapp = store?.contacts?.whatsapp?.replace(/[^\d]/g, '') || '966506558151';
  const whatsappNumber = rawWhatsapp.startsWith('05')
    ? `966${rawWhatsapp.slice(1)}`
    : rawWhatsapp;

  const formattedItems = productRows
    .filter((row) => row.product || row.quantity > 0)
    .map((row, idx) => `${idx + 1}. ${row.product || (isEn ? 'Unspecified product' : 'منتج غير محدد')} — ${isEn ? 'Qty' : 'الكمية'}: ${row.quantity}`);

  const whatsappLines = [
    'مرحباً منصة اقرأ، أود الاستفسار عن حلول المؤسسات وطلب عرض سعر للكميات.',
    `اسم الجهة: ${formData.orgName || '-'}`,
    formData.city ? `المدينة: ${formData.city}` : '',
    `الاسم المسؤول: ${formData.contactName || '-'}`,
    formData.phone ? `رقم التواصل: ${formData.phone}` : '',
    formattedItems.length ? `المنتجات المطلوبة:\n${formattedItems.join('\n')}` : '',
    formData.notes ? `ملاحظات إضافية: ${formData.notes}` : '',
  ].filter(Boolean);
  const whatsappMessage = encodeURIComponent(whatsappLines.join('\n'));
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="iqraa-business-page">
      {/* 1. Hero Section */}
      <section
        className={[
          'business-hero',
          `business-hero--${heroBg.style}`,
          heroBg.isDark ? 'business-hero--dark' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={
          heroBg.style === 'custom' && heroBg.customColor
            ? { background: heroBg.customColor }
            : undefined
        }
      >
        <div className="business-hero__container">
          <div className="business-hero__content">
            <span className="business-hero__eyebrow">Business Solutions</span>
            <h1 className="business-hero__title">حلول المؤسسات</h1>
            <p className="business-hero__desc">
              أجهزة قراءة وكتابة إلكترونية تدعم التعليم والعمل وتناسب مختلف الجهات. نوفر باقات مخصصة وتوريد بالكميات مع الدعم الفني الكامل.
            </p>
            <div className="business-hero__actions">
              <a href="#quote-form" className="btn-primary-b2b">
                اطلب عرض سعر
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-b2b"
              >
                تواصل معنا
              </a>
            </div>
          </div>
          {heroMedia.showImage && (
            <div className="business-hero__media">
              <img
                src={heroMedia.primaryImage}
                alt="حلول المؤسسات منصة اقرأ"
                className={`business-hero__img${heroMedia.isCustomUploaded || isPngCutoutUrl(heroMedia.primaryImage) ? ' business-hero__img--cutout' : ''}`}
                loading="eager"
              />
            </div>
          )}
        </div>
      </section>

      {/* 2. Value Proposition Strip (5 Badges) */}
      <section className="business-props">
        <div className="business-props__container">
          <div className="business-prop-card">
            <span className="business-prop-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
            </span>
            <div className="business-prop-text">
              <strong>أسعار خاصة</strong>
              <span>للشراء بالكميات</span>
            </div>
          </div>

          <div className="business-prop-card">
            <span className="business-prop-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
            </span>
            <div className="business-prop-text">
              <strong>دعم فني مخصص</strong>
              <span>للمؤسسات والجهات</span>
            </div>
          </div>

          <div className="business-prop-card">
            <span className="business-prop-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </span>
            <div className="business-prop-text">
              <strong>حلول مرنة</strong>
              <span>حسب احتياج الجهة</span>
            </div>
          </div>

          <div className="business-prop-card">
            <span className="business-prop-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            </span>
            <div className="business-prop-text">
              <strong>شحن وتجهيز</strong>
              <span>لكافة مناطق المملكة</span>
            </div>
          </div>

          <div className="business-prop-card">
            <span className="business-prop-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="22.01"/><line x1="15" y1="22" x2="15" y2="22.01"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><line x1="9" y1="18" x2="9" y2="18.01"/><line x1="15" y1="18" x2="15" y2="18.01"/></svg>
            </span>
            <div className="business-prop-text">
              <strong>إمكانية التخصيص</strong>
              <span>والشراكات الرسمية</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Target Sectors (الفئات المستهدفة) */}
      <section className="business-sectors">
        <div className="business-section-header text-center">
          <h2 className="business-section-title">الفئات المستهدفة</h2>
          <p className="business-section-subtitle">نقدم حلولاً مصممة لتلبية احتياجات مختلف القطاعات</p>
        </div>

        <div className="business-sectors__grid">
          <div className="sector-card">
            <div className="sector-card__thumb">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80"
                alt="المدارس"
                loading="lazy"
              />
            </div>
            <div className="sector-card__body">
              <h3 className="sector-card__title">المدارس</h3>
              <p className="sector-card__desc">
                توفير المقررات والكتب المدرسية رقمياً مع شاشات صحية خالية من الضوء الأزرق لراحة الطلاب والمعلمين.
              </p>
              <a href="#quote-form" className="sector-card__link">
                تعرف أكثر &larr;
              </a>
            </div>
          </div>

          <div className="sector-card">
            <div className="sector-card__thumb">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80"
                alt="الجامعات"
                loading="lazy"
              />
            </div>
            <div className="sector-card__body">
              <h3 className="sector-card__title">الجامعات</h3>
              <p className="sector-card__desc">
                أجهزة شاشات كبيرة 10.3" و 13.3" لقراءة الأبحاث والرسائل العلمية وتدوين الملاحظات والمحاضرات.
              </p>
              <a href="#quote-form" className="sector-card__link">
                تعرف أكثر &larr;
              </a>
            </div>
          </div>

          <div className="sector-card">
            <div className="sector-card__thumb">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80"
                alt="المراكز التعليمية"
                loading="lazy"
              />
            </div>
            <div className="sector-card__body">
              <h3 className="sector-card__title">المراكز التعليمية ومراكز التربية الخاصة</h3>
              <p className="sector-card__desc">
                بيئة قراءة وكتابة إلكترونية خالية من المشتتات تدعم التركيز والتعلم المستمر لذوي الاحتياجات.
              </p>
              <a href="#quote-form" className="sector-card__link">
                تعرف أكثر &larr;
              </a>
            </div>
          </div>

          <div className="sector-card">
            <div className="sector-card__thumb">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
                alt="الشركات"
                loading="lazy"
              />
            </div>
            <div className="sector-card__body">
              <h3 className="sector-card__title">الشركات</h3>
              <p className="sector-card__desc">
                تدوين الملاحظات وتوقيع المستندات إلكترونياً واجتماعات مجالس الإدارة دون الحاجة للورق.
              </p>
              <a href="#quote-form" className="sector-card__link">
                تعرف أكثر &larr;
              </a>
            </div>
          </div>

          <div className="sector-card">
            <div className="sector-card__thumb">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
                alt="الجهات الحكومية"
                loading="lazy"
              />
            </div>
            <div className="sector-card__body">
              <h3 className="sector-card__title">الجهات الحكومية</h3>
              <p className="sector-card__desc">
                حلول رقمية متوافقة مع متطلبات الخصوصية والأمان ورقمنة بيئات العمل واللجان الوزارية.
              </p>
              <a href="#quote-form" className="sector-card__link">
                تعرف أكثر &larr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Showcase & Advantages */}
      <section className="business-dual">
        <div className="business-dual__container">
          {/* Right Column: استخدامات الأجهزة في المؤسسات */}
          <div className="business-dual__col">
            <h3 className="business-dual__title">استخدامات الأجهزة في المؤسسات</h3>
            <div className="business-usage-box">
              <div className="business-usage-img">
                <img
                  src="https://cdn.files.salla.network/other/1935517889/77ef714f-cec6-4030-b79e-1834d356604b-original.webp"
                  alt="استخدامات الأجهزة"
                  loading="lazy"
                />
              </div>
              <ul className="business-checklist">
                <li><span className="check-icon">&#10003;</span> تعزيز مهارات القراءة والكتابة</li>
                <li><span className="check-icon">&#10003;</span> توفير محتوى تعليمي وتدريبي رقمي</li>
                <li><span className="check-icon">&#10003;</span> تدوين الملاحظات في الاجتماعات والتدريب</li>
                <li><span className="check-icon">&#10003;</span> دعم الطلاب والموظفين بأحدث التقنيات</li>
                <li><span className="check-icon">&#10003;</span> تقليل استخدام وتكاليف الورق والطباعة</li>
                <li><span className="check-icon">&#10003;</span> مناسب للبرامج التعليمية والمهنية المعتمدة</li>
              </ul>
            </div>
          </div>

          {/* Left Column: لماذا تختار منصة اقرأ؟ */}
          <div className="business-dual__col">
            <h3 className="business-dual__title">لماذا تختار منصة اقرأ؟</h3>
            <div className="business-why-grid">
              <div className="why-card">
                <span className="why-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </span>
                <div>
                  <h4>أجهزة معتمدة وموثوقة</h4>
                  <p>وكيل وموزع رسمي لأجهزة BOOX العالمية مع ضمان سنتين.</p>
                </div>
              </div>

              <div className="why-card">
                <span className="why-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
                </span>
                <div>
                  <h4>دعم فني وخدمة ما بعد البيع</h4>
                  <p>فريق فني عربي متخصص لمساعدة منسوبيكم وتدريبهم.</p>
                </div>
              </div>

              <div className="why-card">
                <span className="why-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                </span>
                <div>
                  <h4>تجربة قراءة محسنة بالعربية</h4>
                  <p>دعم كامل للخطوط والمكتبات وتطبيقات المحتوى العربي.</p>
                </div>
              </div>

              <div className="why-card">
                <span className="why-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </span>
                <div>
                  <h4>حلول متكاملة للجهات</h4>
                  <p>تجهيز الأجهزة بالتطبيقات والملحقات المطلوبة مسبقاً.</p>
                </div>
              </div>

              <div className="why-card">
                <span className="why-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </span>
                <div>
                  <h4>مرونة في الطلب والتوريد</h4>
                  <p>عقود توريد مرنة وتسهيلات سداد للمؤسسات والجهات الحكومية.</p>
                </div>
              </div>

              <div className="why-card">
                <span className="why-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </span>
                <div>
                  <h4>مناسب للتعليم والعمل</h4>
                  <p>تكامل تام مع بيئات Google Workspace وMicrosoft 365.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Devices per Sector */}
      <section className="business-showcase">
        <div className="business-section-header text-center">
          <h2 className="business-section-title">أجهزة مناسبة لكل قطاع</h2>
          <p className="business-section-subtitle">اختر القطاع لاستعراض الأجهزة الموصى بها</p>
        </div>

        <div className="business-tabs">
          <button
            type="button"
            className={`b2b-tab ${activeTab === 'schools' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('schools')}
          >
            للمدارس
          </button>
          <button
            type="button"
            className={`b2b-tab ${activeTab === 'universities' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('universities')}
          >
            للجامعات
          </button>
          <button
            type="button"
            className={`b2b-tab ${activeTab === 'centers' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('centers')}
          >
            للمراكز التعليمية
          </button>
          <button
            type="button"
            className={`b2b-tab ${activeTab === 'companies' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('companies')}
          >
            للشركات
          </button>
        </div>

        <div className="business-devices-grid">
          {SECTOR_DEVICES[activeTab]?.map((device, idx) => (
            <div key={`${device.name}-${idx}`} className="b2b-device-card">
              <div className="b2b-device-card__thumb">
                <span className="b2b-device-tag">{device.tag}</span>
                <img src={device.image} alt={device.name} loading="lazy" />
              </div>
              <div className="b2b-device-card__info">
                <h4>{device.name}</h4>
                <p>{device.specs}</p>
                <a href="#quote-form" className="b2b-device-btn">
                  طلب تسعير لهذا الجهاز &larr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Quote Form Section */}
      <section id="quote-form" className="business-quote-section">
        <div className="business-quote-container b2b-quote-card">
          <div className="b2b-quote-card__header">
            <h2 className="b2b-quote-card__title">
              <span className="b2b-quote-card__title-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </span>
              <span>{t('pages.business.quote.title', 'اطلب عرض سعر')}</span>
            </h2>
            <p className="b2b-quote-card__desc">
              {t(
                'pages.business.quote.subtitle',
                'أخبرنا عن جهتك واحتياجاتك، وسيتواصل معك فريق الأعمال قريباً.'
              )}
            </p>
          </div>

          {submitted ? (
            <div className="b2b-success-box">
              <span className="b2b-success-icon">&#10003;</span>
              <h3>{t('pages.business.quote.success_title', 'تم تجهيز طلبكم بنجاح!')}</h3>
              <p>
                {t(
                  'pages.business.quote.success_desc',
                  'شكراً لاهتمامكم. يمكنكم إرسال تفاصيل الطلب مباشرة لفريق مبيعات المؤسسات عبر واتساب للمتابعة الفورية.'
                )}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-b2b"
                >
                  {t('pages.business.quote.send_whatsapp', 'إرسال التفاصيل عبر واتساب')}
                </a>
                <button
                  type="button"
                  className="btn-primary-b2b"
                  onClick={() => setSubmitted(false)}
                >
                  {t('pages.business.quote.send_another', 'إرسال طلب آخر')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="b2b-form">
              <div className="b2b-form-grid">
                <div className="b2b-form-group">
                  <label htmlFor="orgName">
                    {t('pages.business.quote.org_name', 'اسم الجهة')} <span className="b2b-req">*</span>
                  </label>
                  <div className="b2b-input-wrap">
                    <span className="b2b-input-icon" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="7" width="20" height="14" rx="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                    </span>
                    <input
                      id="orgName"
                      type="text"
                      required
                      placeholder={t('pages.business.quote.org_placeholder', 'مثال: مدرسة النور')}
                      value={formData.orgName}
                      onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="b2b-form-group">
                  <label htmlFor="city">
                    {t('pages.business.quote.city', 'المدينة')} <span className="b2b-req">*</span>
                  </label>
                  <div className="b2b-input-wrap">
                    <span className="b2b-input-icon" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <select
                      id="city"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    >
                      <option value="">{t('pages.business.quote.city_placeholder', 'اختر المدينة')}</option>
                      {SAUDI_CITIES.map((c) => (
                        <option key={c.value} value={c.value}>
                          {isEn ? c.en : c.value}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="b2b-form-group">
                  <label htmlFor="phone">
                    {t('pages.business.quote.phone', 'رقم التواصل')} <span className="b2b-req">*</span>
                  </label>
                  <div className="b2b-input-wrap">
                    <span className="b2b-input-icon" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="05XXXXXXXX"
                      dir="ltr"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="b2b-form-group">
                  <label htmlFor="contactName">
                    {t('pages.business.quote.contact_name', 'الاسم المسؤول')} <span className="b2b-req">*</span>
                  </label>
                  <div className="b2b-input-wrap">
                    <span className="b2b-input-icon" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <input
                      id="contactName"
                      type="text"
                      required
                      placeholder={t('pages.business.quote.contact_placeholder', 'مثال: أ. سارة أحمد')}
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Products Selector Section */}
              <div className="b2b-products-block">
                <div className="b2b-block-heading">
                  <span className="b2b-block-heading__icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 12 12 17 22 12" />
                      <polyline points="2 17 12 22 22 17" />
                    </svg>
                  </span>
                  <span>{t('pages.business.quote.products_heading', 'المنتجات المطلوبة')}</span>
                </div>

                <div className="b2b-product-rows">
                  {productRows.map((row, idx) => (
                    <div key={row.id} className="b2b-product-row">
                      <div className="b2b-product-row__select-col">
                        <select
                          aria-label={`${t('pages.business.quote.choose_product', 'اختر المنتج')} ${idx + 1}`}
                          value={row.product}
                          onChange={(e) => updateProductRow(row.id, { product: e.target.value })}
                        >
                          <option value="">
                            {t('pages.business.quote.choose_product', 'اختر المنتج')}
                          </option>
                          {BOOX_DEVICES.map((device) => (
                            <option key={device.id} value={device.name}>
                              {device.name}
                            </option>
                          ))}
                          <option value={isEn ? 'BOOX Accessories & Covers' : 'ملحقات وحافظات BOOX'}>
                            {isEn ? 'BOOX Accessories & Covers' : 'ملحقات وحافظات BOOX'}
                          </option>
                          <option value={isEn ? 'Custom / Mixed Batch' : 'تشكيلة متنوعة / أجهزة أخرى'}>
                            {isEn ? 'Custom / Mixed Batch' : 'تشكيلة متنوعة / أجهزة أخرى'}
                          </option>
                        </select>
                      </div>

                      <div className="b2b-product-row__qty-col">
                        <span className="b2b-product-row__qty-label">
                          {t('pages.business.quote.quantity', 'الكمية')} <span className="b2b-req">*</span>
                        </span>
                        <div className="b2b-qty-box">
                          <div className="b2b-qty-stepper">
                            <button
                              type="button"
                              aria-label={t('pages.business.quote.increase_qty', 'زيادة الكمية')}
                              onClick={() => updateProductRow(row.id, { quantity: row.quantity + 1 })}
                            >
                              +
                            </button>
                            <input
                              type="number"
                              min={1}
                              required
                              aria-label={t('pages.business.quote.quantity', 'الكمية')}
                              value={row.quantity}
                              onChange={(e) => {
                                const parsed = Number(e.target.value);
                                updateProductRow(row.id, {
                                  quantity: Number.isFinite(parsed) && parsed >= 1 ? parsed : 1,
                                });
                              }}
                            />
                            <button
                              type="button"
                              aria-label={t('pages.business.quote.decrease_qty', 'تقليل الكمية')}
                              onClick={() =>
                                updateProductRow(row.id, { quantity: Math.max(1, row.quantity - 1) })
                              }
                            >
                              −
                            </button>
                          </div>

                          <button
                            type="button"
                            className="b2b-row-delete"
                            aria-label={t('pages.business.quote.remove_product', 'حذف المنتج')}
                            onClick={() => removeProductRow(row.id)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                              <line x1="10" y1="11" x2="10" y2="17" />
                              <line x1="14" y1="11" x2="14" y2="17" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="b2b-add-row-wrap">
                  <button type="button" className="b2b-add-product-btn" onClick={addProductRow}>
                    <span aria-hidden="true">+</span>
                    <span>{t('pages.business.quote.add_product', 'إضافة منتج')}</span>
                  </button>
                </div>
              </div>

              {/* Notes Section */}
              <div className="b2b-notes-block">
                <label htmlFor="notes" className="b2b-block-heading">
                  <span className="b2b-block-heading__icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </span>
                  <span>{t('pages.business.quote.notes', 'ملاحظات إضافية')}</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder={t('pages.business.quote.notes_placeholder', 'أضف أي تفاصيل أخرى عن احتياجاتكم...')}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <div className="b2b-form-actions">
                <button type="submit" className="b2b-submit-btn">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  <span>{t('pages.business.quote.submit', 'إرسال عرض سعر')}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
});
