import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import { BusinessPage } from '../../../app/components/business/BusinessPage';

vi.mock('@salla.sa/twilight-theme-engine/i18n', () => ({
  useTranslation: () => ({ t: (_k: string, fb?: string) => fb ?? _k, locale: 'ar' }),
}));

vi.mock('@salla.sa/twilight-theme-engine/providers', () => ({
  useTwilight: () => ({ store: { contacts: { whatsapp: '966506558151' } } }),
}));

vi.mock('@salla.sa/twilight-theme-engine/common', () => ({
  Link: ({ to, children, className }: { to: string; children?: unknown; className?: string }) => (
    <a href={to} className={className}>
      {children as never}
    </a>
  ),
}));

afterEach(() => {
  cleanup();
});

describe('BusinessPage quote form section', () => {
  it('keeps existing B2B sections and supports repeatable product rows with quantity steppers', () => {
    const { getByText, getByLabelText, getAllByLabelText, getByPlaceholderText } = render(
      <BusinessPage />
    );

    // Existing page sections remain intact
    expect(getByText('حلول المؤسسات')).toBeTruthy();
    expect(getByText('الفئات المستهدفة')).toBeTruthy();
    expect(getByText('أجهزة مناسبة لكل قطاع')).toBeTruthy();

    // New quote form fields and defaults
    expect(getByPlaceholderText('مثال: مدرسة النور')).toBeTruthy();
    expect(getByPlaceholderText('مثال: أ. سارة أحمد')).toBeTruthy();
    expect(getByText('المنتجات المطلوبة').tagName).toBe('SPAN');

    // Repeatable product rows & stepper
    expect(getAllByLabelText('حذف المنتج')).toHaveLength(1);
    fireEvent.click(getByText('إضافة منتج'));
    expect(getAllByLabelText('حذف المنتج')).toHaveLength(2);

    const plusButtons = getAllByLabelText('زيادة الكمية');
    fireEvent.click(plusButtons[0]);
    const qtyInputs = getAllByLabelText('الكمية') as HTMLInputElement[];
    expect(qtyInputs[0].value).toBe('21');

    // Fill required fields and submit
    fireEvent.change(getByPlaceholderText('مثال: مدرسة النور'), {
      target: { value: 'جامعة الملك سعود' },
    });
    fireEvent.change(getByLabelText(/المدينة/), { target: { value: 'الرياض' } });
    fireEvent.change(getByPlaceholderText('05XXXXXXXX'), { target: { value: '0551234567' } });
    fireEvent.change(getByPlaceholderText('مثال: أ. سارة أحمد'), {
      target: { value: 'أ. خالد' },
    });
    fireEvent.change(getByLabelText('اختر المنتج 1'), {
      target: { value: 'BOOX Note Air 6 C' },
    });

    fireEvent.click(getByText('إرسال عرض سعر'));
    expect(getByText('تم تجهيز طلبكم بنجاح!')).toBeTruthy();
    const waLink = getByText('إرسال التفاصيل عبر واتساب').closest('a');
    const decoded = decodeURIComponent(waLink?.getAttribute('href') || '');
    expect(decoded).toContain('جامعة الملك سعود');
    expect(decoded).toContain('BOOX Note Air 6 C');
    expect(decoded).toContain('21');
  });
});
