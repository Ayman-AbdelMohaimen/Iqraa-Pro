export interface CartDeepLinkItem {
  id: number;
  quantity: number;
}

export interface ParsedCartDeepLink {
  items: CartDeepLinkItem[];
  coupon?: string;
  checkout: boolean;
}

const MAX_DEEP_LINK_ITEMS = 20;

/**
 * Parses `/cart?add=484563874,799663912:2&coupon=IQRAA7&checkout=1` URLs
 * used by the WhatsApp advisor and AI Sales Agent to pre-populate a bundle cart.
 */
export function parseCartDeepLink(search: string): ParsedCartDeepLink {
  if (!search) return { items: [], checkout: false };
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const rawAdd = params.get('add')?.trim();
  if (!rawAdd) return { items: [], checkout: false };

  const rawQtyList = (params.get('qty') ?? '')
    .split(',')
    .map((q) => Number.parseInt(q.trim(), 10));

  const seen = new Map<number, number>();
  const tokens = rawAdd.split(',').slice(0, MAX_DEEP_LINK_ITEMS);

  tokens.forEach((token, idx) => {
    const [rawId, rawInlineQty] = token.split(':').map((s) => s.trim());
    const id = Number.parseInt(rawId, 10);
    if (!Number.isInteger(id) || id <= 0) return;

    const inlineQty = rawInlineQty ? Number.parseInt(rawInlineQty, 10) : NaN;
    const listQty = rawQtyList[idx];
    const quantity = Number.isInteger(inlineQty) && inlineQty > 0
      ? inlineQty
      : Number.isInteger(listQty) && listQty > 0
        ? listQty
        : 1;

    seen.set(id, (seen.get(id) ?? 0) + quantity);
  });

  const items = Array.from(seen.entries()).map(([id, quantity]) => ({ id, quantity }));
  const coupon = params.get('coupon')?.trim() || undefined;
  const go = params.get('go')?.trim().toLowerCase();
  const checkoutParam = params.get('checkout')?.trim().toLowerCase();
  const checkout = checkoutParam === '1' || checkoutParam === 'true' || go === 'checkout';

  return { items, coupon, checkout };
}

/** Builds a clean store `/cart?add=...` deep-link URL for sharing or navigation. */
export function buildCartDeepLink(
  items: Array<number | { id: number; quantity?: number }>,
  options?: { locale?: string; coupon?: string; checkout?: boolean; origin?: string }
): string {
  const normalized = items
    .map((entry) =>
      typeof entry === 'number'
        ? { id: entry, quantity: 1 }
        : { id: entry.id, quantity: entry.quantity ?? 1 }
    )
    .filter((item) => Number.isInteger(item.id) && item.id > 0);

  const localePrefix = options?.locale?.toLowerCase().startsWith('en') ? '/en' : '/ar';
  if (!normalized.length) {
    return `${options?.origin ?? ''}${localePrefix}/cart`;
  }

  const params = new URLSearchParams();
  params.set(
    'add',
    normalized
      .map((item) => (item.quantity > 1 ? `${item.id}:${item.quantity}` : String(item.id)))
      .join(',')
  );
  if (options?.coupon?.trim()) params.set('coupon', options.coupon.trim());
  if (options?.checkout) params.set('checkout', '1');

  return `${options?.origin ?? ''}${localePrefix}/cart?${params.toString()}`;
}
