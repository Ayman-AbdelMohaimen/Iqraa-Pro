import { describe, expect, it } from 'vitest';
import {
  DEFAULT_BUSINESS_HERO_IMAGE,
  DEFAULT_INTERNAL_HERO_IMAGE,
  isPngCutoutUrl,
  resolveInternalHeroBg,
  resolveInternalHeroMedia,
  resolveInternalHeroSection,
} from '../../app/lib/internalHero';

describe('resolveInternalHeroSection', () => {
  it('classifies open-box and bundles/offers before generic filter sections', () => {
    expect(
      resolveInternalHeroSection({
        filterSection: 'devices',
        sourceType: 'categories',
        title: 'أجهزة مفتوحة الصندوق (فحص المصنع)',
      })
    ).toBe('openbox');

    expect(
      resolveInternalHeroSection({
        filterSection: 'default',
        sourceType: 'offers',
        title: 'العروض والباقات',
      })
    ).toBe('bundles');

    expect(
      resolveInternalHeroSection({
        filterSection: 'cases',
        sourceType: 'categories',
        title: 'الحافظات',
      })
    ).toBe('cases');

    expect(
      resolveInternalHeroSection({
        filterSection: 'default',
        sourceType: 'latest',
        title: 'أحدث المنتجات',
      })
    ).toBe('default');
  });
});

describe('resolveInternalHeroMedia', () => {
  it('prioritizes category image over theme settings and disables rotation', () => {
    const res = resolveInternalHeroMedia({
      settings: {
        internal_hero_devices_image: 'https://cdn.example.com/devices.png',
        internal_hero_default_image: 'https://cdn.example.com/default.png',
        internal_hero_auto_rotate: true,
      },
      section: 'devices',
      categoryImage: 'https://cdn.example.com/category-specific.png',
    });

    expect(res.primaryImage).toBe('https://cdn.example.com/category-specific.png');
    expect(res.rotationPool).toEqual(['https://cdn.example.com/category-specific.png']);
    expect(res.autoRotate).toBe(false);
    expect(res.isCustomUploaded).toBe(true);
  });

  it('uses per-section theme setting, falls back to default image, and falls back to built-in', () => {
    const sectionRes = resolveInternalHeroMedia({
      settings: {
        internal_hero_cases_image: { url: 'https://cdn.example.com/cases.png' },
        internal_hero_default_image: 'https://cdn.example.com/default.png',
      },
      section: 'cases',
    });
    expect(sectionRes.primaryImage).toBe('https://cdn.example.com/cases.png');
    expect(sectionRes.isCustomUploaded).toBe(true);

    const defaultRes = resolveInternalHeroMedia({
      settings: {
        internal_hero_default_image: 'https://cdn.example.com/default.png',
      },
      section: 'stylus',
    });
    expect(defaultRes.primaryImage).toBe('https://cdn.example.com/default.png');
    expect(defaultRes.isCustomUploaded).toBe(true);

    const fallbackRes = resolveInternalHeroMedia({
      settings: {},
      section: 'business',
      fallbackImage: DEFAULT_BUSINESS_HERO_IMAGE,
    });
    expect(fallbackRes.primaryImage).toBe(DEFAULT_BUSINESS_HERO_IMAGE);
    expect(fallbackRes.isCustomUploaded).toBe(false);

    const catalogFallback = resolveInternalHeroMedia({
      settings: {},
      section: 'default',
    });
    expect(catalogFallback.primaryImage).toBe(DEFAULT_INTERNAL_HERO_IMAGE);
    expect(isPngCutoutUrl(DEFAULT_BUSINESS_HERO_IMAGE)).toBe(true);
    expect(isPngCutoutUrl(DEFAULT_INTERNAL_HERO_IMAGE)).toBe(false);
  });

  it('collects unique uploaded images for auto-rotation starting with current section', () => {
    const res = resolveInternalHeroMedia({
      settings: {
        internal_hero_auto_rotate: true,
        internal_hero_devices_image: 'https://cdn.example.com/devices.png',
        internal_hero_cases_image: 'https://cdn.example.com/cases.png',
        internal_hero_stylus_image: 'https://cdn.example.com/devices.png',
      },
      section: 'cases',
    });

    expect(res.autoRotate).toBe(true);
    expect(res.primaryImage).toBe('https://cdn.example.com/cases.png');
    expect(res.rotationPool).toEqual([
      'https://cdn.example.com/cases.png',
      'https://cdn.example.com/devices.png',
    ]);
  });

  it('respects internal_hero_show_image false', () => {
    const res = resolveInternalHeroMedia({
      settings: { internal_hero_show_image: false },
      section: 'default',
    });
    expect(res.showImage).toBe(false);
  });
});

describe('resolveInternalHeroBg', () => {
  it('handles Salla dropdown array/string shapes and custom luminance detection', () => {
    expect(resolveInternalHeroBg(undefined)).toEqual({
      style: 'lavender',
      isDark: false,
    });

    expect(
      resolveInternalHeroBg({
        internal_hero_bg_style: [{ value: 'purple-deep' }],
      })
    ).toEqual({
      style: 'purple-deep',
      isDark: true,
    });

    expect(
      resolveInternalHeroBg({
        internal_hero_bg_style: 'custom',
        internal_hero_bg_color: '#3b063b',
      })
    ).toEqual({
      style: 'custom',
      customColor: '#3b063b',
      isDark: true,
    });

    expect(
      resolveInternalHeroBg({
        internal_hero_bg_style: 'custom',
        internal_hero_bg_color: '#fdf9ff',
      })
    ).toEqual({
      style: 'custom',
      customColor: '#fdf9ff',
      isDark: false,
    });
  });
});
