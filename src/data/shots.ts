// Product screenshots, one per language. The images live in public/shots/ as
// <name>.<locale>.webp; a second, 720 px wide file is listed where the full
// image is wide enough to need one. Alt text and captions are display text
// and live in the dictionaries.
import type { Locale, ShotId } from '../i18n/types';

export interface ShotFile {
  /** Site-relative path of the full-size image. */
  src: string;
  width: number;
  height: number;
  /** Width of the smaller variant (same path with -<width> before .webp). */
  half?: number;
}

type Size = [width: number, height: number, half?: number];

function shots(name: string, en: Size, ka: Size): Record<Locale, ShotFile> {
  const file = (locale: Locale, [width, height, half]: Size): ShotFile => ({
    src: `/shots/${name}.${locale}.webp`,
    width,
    height,
    half,
  });
  return { en: file('en', en), ka: file('ka', ka) };
}

export const SHOTS: Record<ShotId, Record<Locale, ShotFile>> = {
  authorityPicture: shots('authority-picture', [1440, 900, 720], [1440, 900, 720]),
  authorityAircraft: shots('authority-aircraft', [415, 520], [415, 520]),
  authorityViolations: shots('authority-violations', [1440, 500, 720], [1440, 500, 720]),
  authorityRegister: shots('authority-register', [1440, 900, 720], [1440, 900, 720]),
  usspJoin: shots('ussp-join', [1440, 560, 720], [1440, 560, 720]),
  usspClients: shots('ussp-clients', [1440, 395, 720], [1440, 478, 720]),
  usspIntentNew: shots('ussp-intent-new', [1440, 900, 720], [1440, 900, 720]),
  usspIntentAccepted: shots('ussp-intent-accepted', [1440, 900, 720], [1440, 900, 720]),
  usspTraffic: shots('ussp-traffic', [1440, 884, 720], [1440, 884, 720]),
  usspOverview: shots('ussp-overview', [1440, 850, 720], [1440, 850, 720]),
  usspAlerts: shots('ussp-alerts', [1440, 698, 720], [1440, 712, 720]),
  cispMap: shots('cisp-map', [1440, 900, 720], [1440, 900, 720]),
  cispPublications: shots('cisp-publications', [1440, 400, 720], [1440, 400, 720]),
  cispDeliveries: shots('cisp-deliveries', [1440, 830, 720], [1440, 830, 720]),
  anspRestriction: shots('ansp-restriction', [1440, 900, 720], [1440, 900, 720]),
  anspInbox: shots('ansp-inbox', [1440, 900, 720], [1440, 900, 720]),
  anspAdapters: shots('ansp-adapters', [1440, 590, 720], [1440, 590, 720]),
};
