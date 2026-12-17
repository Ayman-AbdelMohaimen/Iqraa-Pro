import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { ProductBuyTogether } from '../../../app/components/product/ProductBuyTogether';

vi.mock('@salla.sa/twilight-theme-engine/i18n', () => ({
  useTranslation: () => ({ t: (_k: string, fb?: string) => fb ?? _k }),
}));

vi.mock('@salla.sa/twilight-theme-engine/hooks/useMoney', () => ({
  useMoney: () => ({ format: (val: number | string) => `${val} ر.س` }),
}));

afterEach(() => {
  cleanup();
});

describe('ProductBuyTogether', () => {
  const product = {
    id: 555,
    name: 'BOOX Go 10.3 Gen II',
    price: 2099,
    image: { url: 'https://cdn.salla.sa/WZNRy/device.jpg' },
  } as never;

  it('renders main item, cover, stylus, and recalculates 7% bundle discount on toggle', () => {
    const { getByText, getByLabelText, queryByText } = render(
      <ProductBuyTogether product={product} />
    );

    expect(getByText('اشترِ معاً ووفر أكثر')).toBeTruthy();
    expect(getByText('BOOX Go 10.3 Gen II')).toBeTruthy();
    expect(getByText('وفر 7%')).toBeTruthy();
    // 2099 + 138 + 233 = 2470 -> * 0.93 = 2297
    expect(getByText('2470 ر.س')).toBeTruthy();
    expect(getByText('2297 ر.س')).toBeTruthy();

    // Uncheck both accessories -> no discount badge, returns to base price 2099
    fireEvent.click(getByLabelText('الغلاف'));
    fireEvent.click(getByLabelText('القلم'));
    expect(queryByText('وفر 7%')).toBeNull();
    expect(getByText('2099 ر.س')).toBeTruthy();
  });

  it('adds selected main product and accessories to cart when clicking bundle CTA', async () => {
    const addItem = vi.fn().mockResolvedValue({});
    (window as unknown as { salla: unknown }).salla = { cart: { addItem } };

    const { getByText } = render(<ProductBuyTogether product={product} />);
    fireEvent.click(getByText('إضافة الباقة إلى السلة'));

    await waitFor(() => expect(addItem).toHaveBeenCalledTimes(3));
    expect(addItem).toHaveBeenNthCalledWith(1, { id: 555, quantity: 1 });
    expect(addItem).toHaveBeenNthCalledWith(2, { id: 799663912, quantity: 1 });
    expect(addItem).toHaveBeenNthCalledWith(3, { id: 910579495, quantity: 1 });
  });
});
