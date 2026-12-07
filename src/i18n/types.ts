// Shape of the display text. Every string shown on the site lives in a
// dictionary of this type, one per locale (ka.ts, en.ts); templates never
// hold display text of their own.

export type Locale = 'ka' | 'en';

export type RouteKey =
  | 'home'
  | 'how'
  | 'platform'
  | 'authority'
  | 'cisp'
  | 'ussp'
  | 'ansp'
  | 'sensors'
  | 'security'
  | 'openSource'
  | 'contact';

export type SystemKey = 'authority' | 'cisp' | 'ussp' | 'ansp';

/** Product screenshots; files and sizes are in src/data/shots.ts. */
export type ShotId =
  | 'authorityPicture'
  | 'authorityAircraft'
  | 'authorityViolations'
  | 'authorityRegister'
  | 'usspJoin'
  | 'usspClients'
  | 'usspIntentNew'
  | 'usspIntentAccepted'
  | 'usspTraffic'
  | 'usspOverview'
  | 'usspAlerts'
  | 'cispMap'
  | 'cispPublications'
  | 'cispDeliveries'
  | 'anspRestriction'
  | 'anspInbox'
  | 'anspAdapters';

export interface PageMeta {
  title: string;
  description: string;
}

/** A box in a diagram: a bold title and up to three short lines. */
export interface DiagramStep {
  title: string;
  lines: string[];
}

export interface Pipeline {
  /** Accessible name of the diagram. */
  label: string;
  steps: DiagramStep[];
  /** One label per gap between steps (length = steps.length - 1); lines. */
  links: string[][];
}

export interface Section {
  title: string;
  body?: string;
  items?: string[];
}

export interface Titled {
  title: string;
  body: string;
}

export interface SystemContent {
  /** Short name used in navigation and cards, e.g. "Authority". */
  name: string;
  /** Expanded role name, e.g. "Common information service". */
  role: string;
  /** One or two sentences for the cards on the home and systems pages. */
  card: string;
  lead: string;
  /** Who works with it day to day. */
  users: string[];
  capabilities: Titled[];
  /** Where the system's role ends and another's begins. */
  boundary: string;
  interfaces: string[];
  /** Which other systems it exchanges information with, and what. */
  worksWith: { system: SystemKey; text: string }[];
}

export interface ArchitectureLabels {
  label: string;
  boxes: Record<SystemKey | 'ridRx' | 'adsbRx' | 'operators', DiagramStep>;
  radio: { drones: string; manned: string };
  edges: {
    observations: string;
    surveillance: string;
    zones: string;
    restrictions: string;
    publications: string;
    netId: string;
    manned: string;
    operatorsUp: string;
    operatorsDown: string;
  };
  footnote: string;
  /** The same flows as a text list, for small screens and screen readers. */
  flowsTitle: string;
  flows: string[];
}

export interface JourneyStep {
  /** The system the step happens in. */
  system: SystemKey;
  title: string;
  body: string;
  points: string[];
}

export interface Dict {
  locale: Locale;
  /** BCP 47 tag for <html lang>. */
  htmlLang: string;
  /** Open Graph locale. */
  ogLocale: string;
  /** Name of the other language, written in that language. */
  otherLanguageName: string;
  ui: {
    skipToContent: string;
    menu: string;
    primaryNav: string;
    languageSwitch: string;
    themeToggle: string;
    footerTagline: string;
    footerSystems: string;
    footerSite: string;
    footerContact: string;
    learnMore: string;
    whoUsesIt: string;
    capabilities: string;
    screens: string;
    byDesign: string;
    interfacesAndStandards: string;
    worksWith: string;
    allSystems: string;
    enlarge: string;
    scrollHint: string;
    ogImageAlt: string;
  };
  nav: Record<RouteKey, string>;
  /** Shorter labels for the header; the footer uses nav. */
  navShort: Record<RouteKey, string>;
  meta: Record<RouteKey, PageMeta>;
  /** The contact band shown at the foot of every page but Contact. */
  cta: { title: string; body: string; button: string };
  home: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    audienceTitle: string;
    audiences: Titled[];
    systemsTitle: string;
    systemsLead: string;
    howTitle: string;
    howLead: string;
    howSteps: Titled[];
    howCta: string;
    shotsTitle: string;
    shotsLead: string;
    principlesTitle: string;
    principles: Titled[];
    standardsTitle: string;
    standardsLead: string;
    standards: string[];
    standardsCta: string;
  };
  how: {
    title: string;
    lead: string;
    flowTitle: string;
    flowLead: string;
    architecture: ArchitectureLabels;
    journeyTitle: string;
    journeyLead: string;
    steps: JourneyStep[];
    changeTitle: string;
    changeLead: string;
    change: Pipeline;
    changeSteps: string[];
    degradedTitle: string;
    degraded: string;
  };
  platform: {
    title: string;
    lead: string;
    systemsTitle: string;
    sensorsCard: Titled;
    sharedTitle: string;
    shared: Titled[];
    deliveryTitle: string;
    deliveryLead: string;
    delivery: Titled[];
  };
  systems: Record<SystemKey, SystemContent>;
  sensors: {
    title: string;
    lead: string;
    kinds: Section[];
    pathTitle: string;
    pathLead: string;
    path: Pipeline;
    connectTitle: string;
    connect: string[];
    statusTitle: string;
    statusLead: string;
    statuses: { name: string; body: string }[];
    statusNote: string;
    mannedTitle: string;
    manned: string;
    silentTitle: string;
    silent: string;
  };
  security: {
    title: string;
    lead: string;
    securityTitle: string;
    groups: Section[];
    reliabilityTitle: string;
    reliabilityLead: string;
    reliability: Section[];
  };
  openSource: {
    title: string;
    lead: string;
    standardsTitle: string;
    standardsLead: string;
    standardsHead: { name: string; scope: string };
    standards: { name: string; scope: string }[];
    openTitle: string;
    openLead: string;
    components: { name: string; kind: string; body: string; items: string[] }[];
    reportTitle: string;
    report: string;
  };
  contact: {
    title: string;
    lead: string;
    emailLabel: string;
    topicsTitle: string;
    topics: string[];
    privacyTitle: string;
    privacy: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
  shots: Record<ShotId, { alt: string; caption: string }>;
}
