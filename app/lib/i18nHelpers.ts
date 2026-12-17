/**
 * Helpers for resolving bilingual Arabic/English storefront content from Salla
 * block/preview payloads and static theme data.
 *
 * Existing tests sometimes mock `useTranslation()` without a `locale` field;
 * treating only `en*` locales as English keeps Arabic as the safe default.
 */
export function isEnglishLocale(locale?: string): boolean {
  return typeof locale === 'string' && locale.toLowerCase().startsWith('en');
}

/**
 * Picks a localized field from an object that may hold `en` / `ar` sub-buckets
 * (used by `twilight.preview.json` and dual-language block entries) or plain
 * top-level values (live Salla Theme Editor output).
 */
export function pickLocalized<T = string>(
  source: Record<string, unknown> | undefined | null,
  key: string,
  locale?: string
): T | undefined {
  if (!source) return undefined;
  const bucketKey = isEnglishLocale(locale) ? 'en' : 'ar';
  const bucket = source[bucketKey];
  if (bucket && typeof bucket === 'object' && !Array.isArray(bucket)) {
    const localized = (bucket as Record<string, unknown>)[key];
    if (localized !== undefined && localized !== null && localized !== '') {
      return localized as T;
    }
  }
  const direct = source[key];
  return direct === undefined || direct === null || direct === '' ? undefined : (direct as T);
}
