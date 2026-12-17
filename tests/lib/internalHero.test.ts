import { describe, expect, it } from 'vitest';
import {
  DEFAULT_BUSINESS_HERO_IMAGE,
  DEFAULT_INTERNAL_HERO_IMAGE,
  SECTION_DEFAULT_HERO_IMAGES,
  isPngCutoutUrl,
  resolveInternalHeroBg,
  resolveInternalHeroMedia,
  resolveInternalHeroSection,
} from '../../app/lib/internalHero';

describe('resolveInternalHeroSection', () => {
  it('classifies all 11 specialized sections cleanly', () => {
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
        filterSection: 'default',
        sourceType: 'categories',
        title: 'أجهزة التحكم والتقليب عن بُعد',
      })
    ).toBe('controllers');

    expect(
      resolveInternalHeroSection({
        filterSection: 'default',
        sourceType: 'search',
        title: 'مؤقتات التركيز ومخططات المهام',
      })
    ).toBe('focus');

    expect(
      resolveInternalHeroSection({
        filterSection: 'devices',
        sourceType: 'categories',
        title: 'أجهزة بشاشة ملونة',
      })
    ).toBe('color-ink');

    expect(
      resolveInternalHeroSection({
        filterSection: 'devices',
        sourceType: 'search',
        title: 'BOOX Palma',
      })
    ).toBe('readers');

    expect(
      resolveInternalHeroSection({
        filterSection: 'cases',
        sourceType: 'categories',
        title: 'الحافظات',
      })
    ).toBe('cases');

    expect(
      resolveInternalHeroSection({
        filterSection: 'stylus',
        sourceType: 'categories',
        title: 'الأقلام',
      })
    ).toBe('stylus');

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
  it('prioritizes category image over theme settings and built-in PNGs', () => {
    const res = resolveInternalHeroMedia({
      settings: {
        internal_hero_devices_image: 'https://cdn.example.com/devices.png',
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

  it('uses per-section theme setting or built-in transparent PNG per section', () => {
    const sectionRes = resolveInternalHeroMedia({
      settings: {
        internal_hero_cases_image: { url: 'https://cdn.example.com/cases.png' },
        internal_hero_default_image: 'https://cdn.example.com/default.png',
      },
      section: 'cases',
    });
    expect(sectionRes.primaryImage).toBe('https://cdn.example.com/cases.png');
    expect(sectionRes.isCustomUploaded).toBe(true);

    // Default override updates default/generic listings without clobbering specialized PNGs
    const stylusRes = resolveInternalHeroMedia({
      settings: {
        internal_hero_default_image: 'https://cdn.example.com/default.png',
      },
      section: 'stylus',
    });
    expect(stylusRes.primaryImage).toBe(SECTION_DEFAULT_HERO_IMAGES.stylus);
    expect(isPngCutoutUrl(stylusRes.primaryImage)).toBe(true);

    const genericRes = resolveInternalHeroMedia({
      settings: {
        internal_hero_default_image: 'https://cdn.example.com/default.png',
      },
      section: 'default',
    });
    expect(genericRes.primaryImage).toBe('https://cdn.example.com/default.png');

    const businessRes = resolveInternalHeroMedia({
      settings: {},
      section: 'business',
      fallbackImage: DEFAULT_BUSINESS_HERO_IMAGE,
    });
    expect(businessRes.primaryImage).toBe('/banners/internal-business.png');
    expect(isPngCutoutUrl(businessRes.primaryImage)).toBe(true);
  });

  it('builds a full deduplicated rotation pool across curated PNGs and overrides when auto-rotate is on', () => {
    const res = resolveInternalHeroMedia({
      settings: {
        internal_hero_auto_rotate: true,
        internal_hero_cases_image: 'https://cdn.example.com/cases-override.png',
      },
      section: 'cases',
    });

    expect(res.autoRotate).toBe(true);
    expect(res.primaryImage).toBe('https://cdn.example.com/cases-override.png');
    expect(res.rotationPool[0]).toBe('https://cdn.example.com/cases-override.png');
    expect(res.rotationPool.length).toBeGreaterThanOrEqual(9);
  });

  it('respects internal_hero_show_image false and PNG extension check', () => {
    const res = resolveInternalHeroMedia({
      settings: { internal_hero_show_image: false },
      section: 'default',
    });
    expect(res.showImage).toBe(false);
    expect(res.primaryImage).toBe(DEFAULT_INTERNAL_HERO_IMAGE);
    expect(isPngCutoutUrl(DEFAULT_INTERNAL_HERO_IMAGE)).toBe(true);
    expect(isPngCutoutUrl('/banners/hero-02.jpg')).toBe(false);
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
