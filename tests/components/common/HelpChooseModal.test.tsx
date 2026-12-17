import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, act, cleanup } from '@testing-library/react';
import { HelpChooseModal } from '../../../app/components/common/HelpChooseModal';
import { openHelpChooseModal } from '../../../app/lib/helpChooseModal';

vi.mock('@salla.sa/twilight-theme-engine/i18n', () => ({
  useTranslation: () => ({ t: (_k: string, fb?: string) => fb ?? _k }),
}));

vi.mock('@salla.sa/twilight-theme-engine/hooks/useMoney', () => ({
  useMoney: () => ({ format: (val: number | string) => `${val} ر.س` }),
}));

vi.mock('@salla.sa/twilight-theme-engine/common', () => ({
  Link: ({
    to,
    children,
    className,
    onClick,
  }: {
    to: string;
    children?: unknown;
    className?: string;
    onClick?: () => void;
  }) => (
    <a href={to} className={className} onClick={onClick}>
      {children as never}
    </a>
  ),
}));

afterEach(() => {
  cleanup();
});

describe('HelpChooseModal (4-step Wizard)', () => {
  it('stays hidden until openHelpChooseModal() is triggered, then walks through all 4 steps', () => {
    const { container, getByText } = render(<HelpChooseModal />);
    expect(container.querySelector('.iqraa-wizard-modal')).toBeNull();

    act(() => {
      openHelpChooseModal();
    });

    // Screen 1: Primary Need
    expect(container.querySelector('[data-wizard-step="1"]')).toBeTruthy();
    expect(getByText('ما هو احتياجك الأساسي من الجهاز؟')).toBeTruthy();
    fireEvent.click(getByText('الدراسة والبحث'));
    fireEvent.click(getByText('التالي'));

    // Screen 2: Screen Size
    expect(container.querySelector('[data-wizard-step="2"]')).toBeTruthy();
    expect(getByText('ما حجم الشاشة الذي تفضله؟')).toBeTruthy();
    fireEvent.click(getByText('متوسطة'));
    fireEvent.click(getByText('التالي'));

    // Screen 3: Display Type
    expect(container.querySelector('[data-wizard-step="3"]')).toBeTruthy();
    expect(getByText('ما نوع العرض الذي تفضله؟')).toBeTruthy();
    fireEvent.click(getByText('ملون'));
    fireEvent.click(getByText('اعرض التوصيات'));

    // Screen 4: Recommendation Result
    expect(container.querySelector('[data-wizard-step="4"]')).toBeTruthy();
    expect(getByText('نتيجة التوصية')).toBeTruthy();
    expect(getByText('BOOX Note Air 6 C')).toBeTruthy();
    expect(getByText('عرض الجهاز')).toBeTruthy();
    expect(getByText('مقارنة مع أجهزة أخرى').closest('a')?.getAttribute('href')).toContain(
      '/compare?devices='
    );

    // Edit choices returns to step 1
    fireEvent.click(getByText('تعديل الاختيارات'));
    expect(container.querySelector('[data-wizard-step="1"]')).toBeTruthy();
  });
});
