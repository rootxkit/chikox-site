import { en } from './en';
import { ka } from './ka';
import type { Dict, Locale, RouteKey, SystemKey } from './types';

export type { Dict, Locale, RouteKey, ShotId, SystemKey } from './types';

export const DEFAULT_LOCALE: Locale = 'ka';
export const LOCALES: readonly Locale[] = ['ka', 'en'];

/**
 * U-space and Wi-Fi are written with a non-breaking hyphen (U+2011) so that
 * a line never ends in "U-" or "Wi-". Done once here; the dictionaries keep
 * the plain spelling.
 */
function keepTogether<T>(value: T): T {
  if (typeof value === 'string') return value.replaceAll('U-space', 'U\u2011space').replaceAll('Wi-Fi', 'Wi\u2011Fi') as T;
  if (Array.isArray(value)) return value.map(keepTogether) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, keepTogether(v)])) as T;
  }
  return value;
}

const DICTS: Record<Locale, Dict> = { ka: keepTogether(ka), en: keepTogether(en) };

export function t(locale: Locale): Dict {
  return DICTS[locale];
}

/** URL slug of each page, shared by both locales. */
export const ROUTES: Record<RouteKey, string> = {
  home: '',
  how: 'how-it-works',
  platform: 'platform',
  authority: 'authority',
  cisp: 'cisp',
  ussp: 'ussp',
  ansp: 'ansp',
  sensors: 'sensors',
  security: 'security',
  openSource: 'open-source',
  contact: 'contact',
};

export const ROUTE_KEYS = Object.keys(ROUTES) as RouteKey[];
export const SYSTEM_KEYS: readonly SystemKey[] = ['authority', 'cisp', 'ussp', 'ansp'];

/** Header navigation, in order. System pages are reached from Systems. */
export const HEADER_NAV: readonly RouteKey[] = [
  'how',
  'platform',
  'sensors',
  'security',
  'openSource',
  'contact',
];

/** Site-relative path of a page, with a trailing slash. */
export function pathFor(locale: Locale, route: RouteKey): string {
  const prefix = locale === DEFAULT_LOCALE ? '' : `${locale}/`;
  const slug = ROUTES[route];
  return `/${prefix}${slug ? `${slug}/` : ''}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'ka' ? 'en' : 'ka';
}

export const CONTACT_EMAIL = 'info@chikox.net';
export const SITE_NAME = 'chikox';
