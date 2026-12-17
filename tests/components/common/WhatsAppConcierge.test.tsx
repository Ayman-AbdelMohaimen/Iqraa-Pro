import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import { WhatsAppConcierge } from '../../../app/components/common/WhatsAppConcierge';

vi.mock('@salla.sa/twilight-theme-engine/i18n', () => ({
  useTranslation: () => ({ t: (_k: string, fb?: string) => fb ?? _k, locale: 'ar' }),
}));

vi.mock('@salla.sa/twilight-theme-engine/hooks/useMoney', () => ({
  useMoney: () => ({ format: (val: number | string) => `${val} ر.س` }),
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

describe('WhatsAppConcierge widget', () => {
  it('opens the 3 curated buyer tracks and reveals a direct bundle deep-link on pick', () => {
    const { getByText, getByLabelText, queryByLabelText } = render(<WhatsAppConcierge />);

    expect(queryByLabelText('مستشار الشراء الذكي عبر واتساب')).toBeNull();
    fireEvent.click(getByLabelText('مستشار اقرأ عبر واتساب'));

    expect(getByText('قراءة وتدوين ملاحظات (طلاب وباحثين)')).toBeTruthy();
    expect(getByText('قراءة روايات وكتب فقط وتنقل خفيف')).toBeTruthy();
    expect(getByText('رسم، إنتاجية، وتطبيقات متقدمة')).toBeTruthy();

    fireEvent.click(getByText('قراءة روايات وكتب فقط وتنقل خفيف'));
    expect(getByText('BOOX Go 7')).toBeTruthy();

    const cartLink = getByText('أضف الجهاز وملحقاته للسلة مباشرة').closest('a');
    expect(cartLink?.getAttribute('href')).toContain('/ar/cart?add=1649236426');

    const waLink = getByText('استشارة وتأكيد عبر واتساب').closest('a');
    expect(waLink?.getAttribute('href')).toContain('https://wa.me/966506558151?text=');
  });
});
