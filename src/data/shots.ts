// Product screenshots. The images live in public/shots/ as WebP; a second,
// half-width file is listed where the full image is wide enough to need one.
// Alt text and captions are display text and live in the dictionaries.
import type { ShotId } from '../i18n/types';

export interface ShotFile {
  /** Site-relative path of the full-size image. */
  src: string;
  width: number;
  height: number;
  /** Width of the half-size variant (same path with -<width> before .webp). */
  half?: number;
}

function shot(name: string, width: number, height: number, half?: number): ShotFile {
  return { src: `/shots/${name}.webp`, width, height, half };
}

export const SHOTS: Record<ShotId, ShotFile> = {
  authorityPicture: shot('authority-picture', 1440, 900, 720),
  authorityAircraft: shot('authority-aircraft', 415, 471),
  authorityViolations: shot('authority-violations', 1199, 424, 600),
  authorityRegister: shot('authority-register', 1440, 900, 720),
  usspJoin: shot('ussp-join', 1440, 560, 720),
  usspClients: shot('ussp-clients', 1440, 395, 720),
  usspIntentNew: shot('ussp-intent-new', 1440, 900, 720),
  usspIntentAccepted: shot('ussp-intent-accepted', 1440, 900, 720),
  usspTraffic: shot('ussp-traffic', 1440, 884, 720),
  usspOverview: shot('ussp-overview', 1440, 850, 720),
  usspAlerts: shot('ussp-alerts', 1199, 585, 600),
  cispMap: shot('cisp-map', 1440, 900, 720),
  cispPublications: shot('cisp-publications', 1199, 305, 600),
  cispDeliveries: shot('cisp-deliveries', 1199, 222, 600),
  anspRestriction: shot('ansp-restriction', 1440, 900, 720),
  anspInbox: shot('ansp-inbox', 1175, 447, 588),
  anspAdapters: shot('ansp-adapters', 1175, 490, 588),
};
