import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import { CompareDevicesPage } from '../../../app/components/compare/CompareDevicesPage';

vi.mock('@salla.sa/twilight-theme-engine/i18n', () => ({
  useTranslation: () => ({ t: (_k: string, fb?: string) => fb ?? _k }),
}));

vi.mock('@salla.sa/twilight-theme-engine/hooks/useMoney', () => ({
  useMoney: () => ({ format: (val: number | string) => `${val} ر.س` }),
}));

vi.mock('@salla.sa/twilight-theme-engine/providers', () => ({
  useLocation: () => ({ searchStr: '', pathname: '/compare' }),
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

describe('CompareDevicesPage (/compare)', () => {
  it('renders the 3 default devices, 10 spec rows, and sidebar selector matching design', () => {
    const { container, getByText, getByPlaceholderText } = render(<CompareDevicesPage />);

    expect(container.querySelectorAll('.iqraa-compare__device-card')).toHaveLength(3);
    expect(container.querySelectorAll('.iqraa-compare-matrix__row')).toHaveLength(10);
    expect(getByText('عدد الأجهزة المحددة: 3 من 3')).toBeTruthy();
    expect(getByText('نظام التشغيل')).toBeTruthy();
    expect(getByText('مكبرات الصوت')).toBeTruthy();
    expect(getByText('الاستخدام الأنسب')).toBeTruthy();

    // Filter sidebar search narrows devices
    fireEvent.change(getByPlaceholderText('ابحث عن جهاز ...'), { target: { value: 'Max' } });
    expect(container.querySelectorAll('.iqraa-compare-sidebar__item')).toHaveLength(1);
    expect(getByText('BOOX Note Max')).toBeTruthy();
  });

  it('clears and restores comparison selection cleanly', () => {
    const { container, getByText } = render(<CompareDevicesPage />);

    fireEvent.click(getByText('مسح المقارنة'));
    expect(container.querySelectorAll('.iqraa-compare__device-card')).toHaveLength(0);
    expect(getByText('عدد الأجهزة المحددة: 0 من 3')).toBeTruthy();

    fireEvent.click(getByText('استعادة المقارنة الافتراضية'));
    expect(container.querySelectorAll('.iqraa-compare__device-card')).toHaveLength(3);
  });
});
