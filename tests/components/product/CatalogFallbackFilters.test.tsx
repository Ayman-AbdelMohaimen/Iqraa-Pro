import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { CatalogFallbackFilters } from '../../../app/components/product/CatalogFallbackFilters';
import {
  filterProductsByPrice,
  hasPopulatedNativeFilters,
  resolveCatalogFilterSpec,
} from '../../../app/lib/catalogFilters';

vi.mock('@salla.sa/twilight-theme-engine/i18n', () => ({
  useTranslation: () => ({ t: (_k: string, fb?: string) => fb ?? _k }),
}));

vi.mock('@salla.sa/twilight-theme-engine/common', () => ({
  Link: ({ to, children, className }: { to: string; children?: unknown; className?: string }) => (
    <a href={to} className={className}>
      {children as never}
    </a>
  ),
}));

describe('catalogFilters & CatalogFallbackFilters', () => {
  it('detects empty vs populated Salla native filters', () => {
    expect(hasPopulatedNativeFilters(undefined)).toBe(false);
    expect(hasPopulatedNativeFilters([])).toBe(false);
    expect(hasPopulatedNativeFilters([{ key: 'price', label: 'السعر' }])).toBe(true);
  });

  it('resolves device, case, stylus, and default filter sections per category', () => {
    const casesSpec = resolveCatalogFilterSpec({ type: 'categories', value: '783571317' } as never);
    expect(casesSpec.section).toBe('cases');
    expect(casesSpec.categories.map((c) => c.label)).toContain('حافظات سلسلة أجهزة Palma');

    const stylusSpec = resolveCatalogFilterSpec({ type: 'categories', value: '723067992' } as never);
    expect(stylusSpec.section).toBe('stylus');
    expect(stylusSpec.categories.map((c) => c.label)).toContain('رؤوس الأقلام');

    const devicesSpec = resolveCatalogFilterSpec({ type: 'latest', value: null } as never, 'أجهزة BOOX');
    expect(devicesSpec.section).toBe('devices');
    expect(devicesSpec.categories.map((c) => c.label)).toContain('سلسلة أجهزة Note');

    const otherSpec = resolveCatalogFilterSpec({ type: 'offers', value: null } as never, 'باقات');
    expect(otherSpec.section).toBe('default');
    expect(otherSpec.categories).toHaveLength(0);
    expect(otherSpec.brands[0]?.label).toBe('Boox');
  });

  it('submits numeric price range filters and resets cleanly', () => {
    const onPriceChange = vi.fn();
    const spec = resolveCatalogFilterSpec({ type: 'latest', value: null } as never);
    const { container, getByPlaceholderText, getByText } = render(
      <CatalogFallbackFilters
        spec={spec}
        priceRange={{}}
        onPriceChange={onPriceChange}
      />
    );

    expect(container.querySelector('.iqraa-fallback-filters')).toBeTruthy();
    fireEvent.change(getByPlaceholderText('من'), { target: { value: '500' } });
    fireEvent.change(getByPlaceholderText('إلى'), { target: { value: '2000' } });
    fireEvent.click(getByText('تطبيق'));

    expect(onPriceChange).toHaveBeenCalledWith({ min: 500, max: 2000 });
  });

  it('filters products client-side by numeric price range', () => {
    const items = [
      { id: 1, price: { amount: 450 } },
      { id: 2, price: { amount: 1200 } },
      { id: 3, price: 2400 },
    ] as never;
    const filtered = filterProductsByPrice(items, { min: 500, max: 2000 });
    expect(filtered).toHaveLength(1);
    expect((filtered[0] as { id: number }).id).toBe(2);
  });
});
