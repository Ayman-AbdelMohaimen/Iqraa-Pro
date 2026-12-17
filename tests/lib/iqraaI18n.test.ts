import { describe, it, expect } from 'vitest';
import ar from '../../locales/ar.json';
import en from '../../locales/en.json';
import preview from '../../twilight.preview.json';
import { getIqraaMegaPanels, getIqraaMenu } from '../../app/lib/brandMenu';
import { getBooxDevices, recommendBooxDevice } from '../../app/lib/booxCatalog';
import { resolveCatalogFilterSpec } from '../../app/lib/catalogFilters';
import { isEnglishLocale, pickLocalized } from '../../app/lib/i18nHelpers';

describe('Iqraa Arabic / English i18n coverage', () => {
  it('keeps locales/ar.json and locales/en.json symmetrical with non-empty strings', () => {
    const arKeys = Object.keys(ar);
    const enKeys = Object.keys(en);
    expect(enKeys.length).toBe(arKeys.length);
    for (const key of arKeys) {
      expect((en as Record<string, string>)[key]?.trim()).toBeTruthy();
      expect((ar as Record<string, string>)[key]?.trim()).toBeTruthy();
    }
  });

  it('switches navigation menu and mega panels cleanly for English locale', () => {
    expect(isEnglishLocale('en')).toBe(true);
    expect(isEnglishLocale('ar')).toBe(false);

    const enMenu = getIqraaMenu('en');
    expect(enMenu.map((item) => item.title)).toEqual([
      'E-Ink Devices',
      'E-Ink Accessories',
      'Focus & Productivity',
      'Bundles & Offers',
      'Discover More',
    ]);

    const enPanels = getIqraaMegaPanels('en');
    expect(enPanels['iqraa-devices'].columns[0].title).toBe('E-Ink Devices');
    expect(enPanels['iqraa-accessories'].featured?.heading).toBe('Curated Accessories');
  });

  it('localizes BOOX catalog specs, wizard reasons, and catalog fallback filters', () => {
    const devices = getBooxDevices('en');
    expect(devices.every((d) => !/[\u0600-\u06FF]/.test(d.subtitle))).toBe(true);
    expect(devices.every((d) => !/[\u0600-\u06FF]/.test(d.specs.bestFor))).toBe(true);

    const rec = recommendBooxDevice({ need: 'study', size: 'medium', display: 'color' }, 'en');
    expect(rec.wizard.tagline).toContain('Ideal for');
    expect(rec.wizard.reasons[0]).not.toMatch(/[\u0600-\u06FF]/);

    const filters = resolveCatalogFilterSpec(
      { type: 'latest', value: '' } as never,
      'Latest Products',
      '/en/latest-products',
      'en'
    );
    expect(filters.categories[0].label).toBe('Palma Series');
  });

  it('resolves English preview block content in twilight.preview.json via pickLocalized', () => {
    const layout = preview.layout as Array<{ path: string; fields: Record<string, unknown> }>;
    const slider = layout.find((b) => b.path === 'enhanced-slider');
    const firstSlide = (slider?.fields.slides as Record<string, unknown>[])[0];
    expect(pickLocalized(firstSlide, 'title', 'en')).toBe('Where Knowledge Begins');
    expect(pickLocalized(firstSlide, 'title', 'ar')).toBe('حيث تبدأ المعرفة');

    const business = layout.find((b) => b.path === 'business-solutions');
    expect(pickLocalized(business?.fields, 'cta_label', 'en')).toBe('Request a quote');
  });
});
