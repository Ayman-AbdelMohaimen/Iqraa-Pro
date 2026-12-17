import { describe, it, expect } from 'vitest';
import { buildCartDeepLink, parseCartDeepLink } from '../../app/lib/cartDeepLink';
import { resolveProductCompatibility } from '../../app/lib/booxCatalog';
import {
  resolveConciergePick,
  WHATSAPP_CONCIERGE_TRACKS,
} from '../../app/lib/whatsappConcierge';

describe('cartDeepLink helpers', () => {
  it('parses comma-separated product IDs, inline quantities, coupon, and checkout flag', () => {
    const parsed = parseCartDeepLink('?add=484563874,799663912:2,invalid&coupon=IQRAA7&checkout=1');
    expect(parsed.items).toEqual([
      { id: 484563874, quantity: 1 },
      { id: 799663912, quantity: 2 },
    ]);
    expect(parsed.coupon).toBe('IQRAA7');
    expect(parsed.checkout).toBe(true);
  });

  it('builds localized /ar and /en direct cart deep-links', () => {
    expect(
      buildCartDeepLink([918199446, { id: 910579495, quantity: 2 }], {
        locale: 'en',
        coupon: 'BOOX',
      })
    ).toBe('/en/cart?add=918199446%2C910579495%3A2&coupon=BOOX');
  });
});

describe('resolveProductCompatibility & WhatsApp concierge picks', () => {
  it('hides stylus options for Go 7 / Palma and flags accessories + open-box units', () => {
    expect(resolveProductCompatibility({ name: 'BOOX Go 7 Black' }).supportsStylus).toBe(false);
    expect(resolveProductCompatibility({ name: 'BOOX Palma 2 Pro' }).isCompact).toBe(true);
    expect(resolveProductCompatibility({ name: 'BOOX Note Air 6 C' }).supportsStylus).toBe(true);
    expect(resolveProductCompatibility({ name: 'حافظة ذكية مغناطيسية' }).isAccessory).toBe(true);
    expect(
      resolveProductCompatibility({ name: 'BOOX Note Max (مفتوحة الصندوق)' }).isOpenBox
    ).toBe(true);
  });

  it('builds WhatsApp handoff URLs containing the direct cart deep-link', () => {
    const pick = resolveConciergePick(WHATSAPP_CONCIERGE_TRACKS[0], {
      locale: 'ar',
      origin: 'https://readboox.com',
      rawPhone: '0506558151',
    });
    expect(pick).toBeTruthy();
    expect(pick?.cartPath).toContain('/ar/cart?add=918199446');
    const decoded = decodeURIComponent(pick?.whatsappHref ?? '');
    expect(decoded).toContain('https://readboox.com/ar/cart?add=918199446');
    expect(pick?.whatsappHref.startsWith('https://wa.me/966506558151?text=')).toBe(true);
  });
});
