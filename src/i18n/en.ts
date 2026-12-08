import type { Dict } from './types';

export const en: Dict = {
  locale: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  otherLanguageName: 'ქართული',
  ui: {
    skipToContent: 'Skip to content',
    menu: 'Menu',
    primaryNav: 'Main navigation',
    languageSwitch: 'Language',
    themeToggle: 'Dark theme',
    footerTagline:
      'A U-space platform for authorities, air navigation service providers, U-space service providers and drone operators. It observes and informs; it never commands an aircraft.',
    footerSystems: 'Systems',
    footerSite: 'Site',
    footerContact: 'Contact',
    learnMore: 'Learn more',
    whoUsesIt: 'Who uses it',
    capabilities: 'What it does',
    screens: 'In the product',
    byDesign: 'Where its role ends',
    interfacesAndStandards: 'Interfaces and standards',
    worksWith: 'Works with',
    allSystems: 'All four systems',
    enlarge: 'Open the image at full size',
    scrollHint: 'Scroll sideways to see the whole diagram.',
    ogImageAlt: 'chikox — U-space platform',
  },
  nav: {
    home: 'Home',
    how: 'How it works',
    platform: 'The four systems',
    authority: 'Authority',
    cisp: 'CISP',
    ussp: 'USSP',
    ansp: 'ANSP',
    sensors: 'Sensors and Remote ID',
    security: 'Security and reliability',
    openSource: 'Standards and open source',
    contact: 'Contact',
  },
  navShort: {
    home: 'Home',
    how: 'How it works',
    platform: 'Systems',
    authority: 'Authority',
    cisp: 'CISP',
    ussp: 'USSP',
    ansp: 'ANSP',
    sensors: 'Remote ID',
    security: 'Security',
    openSource: 'Standards',
    contact: 'Contact',
  },
  meta: {
    home: {
      title: 'chikox — U-space platform for drone traffic management',
      description:
        'chikox is a U-space platform: four connected systems and Remote ID receivers that register drones, publish airspace, decide flight requests and show low-altitude traffic to the people responsible for it.',
    },
    how: {
      title: 'How it works',
      description:
        'A drone operator’s journey through chikox, from registration to a monitored flight, and what happens in every system when the airspace changes.',
    },
    platform: {
      title: 'The four systems',
      description:
        'Authority, CISP, USSP and ANSP: the four chikox systems, what each one is responsible for, what they share and how the platform is delivered.',
    },
    authority: {
      title: 'Authority',
      description:
        'The oversight system: the registry of operators, drones and remote pilots, certificates and the public register, a live airspace picture, violations, incidents and the audit log.',
    },
    cisp: {
      title: 'CISP',
      description:
        'The common information service: validates, versions, signs and delivers geo-zones, U-space airspace, dynamic restrictions and the list of certified USSPs, with a public map.',
    },
    ussp: {
      title: 'USSP',
      description:
        'The U-space service provider: an operator portal and API for flight intents, traffic information, alerts, geo-awareness and weather, and a supervisor console.',
    },
    ansp: {
      title: 'ANSP',
      description:
        'The air navigation service provider’s system: manned traffic from surveillance, temporary restrictions declared once and published everywhere, and coordination with drone traffic.',
    },
    sensors: {
      title: 'Sensors and Remote ID',
      description:
        'Direct and network Remote ID in chikox: how receivers report, how every track is identified against the registry and how unknown drones appear.',
    },
    security: {
      title: 'Security and reliability',
      description:
        'How chikox protects accounts, personal data and records, and how it behaves when a source or a connection fails.',
    },
    openSource: {
      title: 'Standards and open source',
      description:
        'The regulations and standards chikox follows, and the two components published under the Apache License 2.0.',
    },
    contact: {
      title: 'Contact',
      description: 'Write to chikox to arrange a demonstration or discuss a deployment.',
    },
  },
  cta: {
    title: 'See it from your own seat',
    body: 'Tell us which role you hold: authority, air navigation service provider, U-space service provider or operator. We will show you the platform from that side.',
    button: 'Contact us',
  },
  home: {
    eyebrow: 'U-space platform',
    title: 'Drone traffic management for a whole airspace.',
    lead:
      'chikox is a U-space platform. It gives an aviation authority, an air navigation service provider, U-space service providers and drone operators one connected set of systems to register drones, publish airspace, decide flight requests and see low-altitude traffic as it happens.',
    primaryCta: 'How it works',
    secondaryCta: 'Request a demonstration',
    audienceTitle: 'Who it is for',
    audiences: [
      {
        title: 'Aviation authorities',
        body: 'Keep the registry, certify service providers, define geo-zones and U-space airspace, and oversee traffic from an independent picture.',
      },
      {
        title: 'Air navigation service providers',
        body: 'Bring manned traffic into U-space, declare a temporary restriction once and see that every provider has received it.',
      },
      {
        title: 'U-space service providers',
        body: 'Serve operators with flight authorisation, traffic information, alerts, geo-awareness and weather, with a console for the supervisor on duty.',
      },
      {
        title: 'Drone operators',
        body: 'File a flight intent from the portal or from fleet software, get a decision with its reasons, and fly with live traffic and alerts.',
      },
    ],
    systemsTitle: 'Four systems, one platform',
    systemsLead:
      'Each system takes one role of the EU U-space model and exchanges information with the others through standard, documented interfaces.',
    howTitle: 'How it works',
    howLead:
      'A flight passes through every system. The operator sees one portal; behind it, each role does its part.',
    howSteps: [
      {
        title: 'Register',
        body: 'The authority registers the operator, its drones and its remote pilots and issues the registration number.',
      },
      {
        title: 'Plan',
        body: 'The operator files a flight intent with a USSP. It is checked against the registry, the published airspace and other flights.',
      },
      {
        title: 'Decide',
        body: 'The answer names every reason: authorised with an authorisation number, or rejected with the conflicts listed.',
      },
      {
        title: 'Fly',
        body: 'During the flight the USSP monitors conformance and sends traffic information and alerts to the operator.',
      },
      {
        title: 'Oversee',
        body: 'The authority sees the flight through Remote ID receivers and every USSP, checked against the registry. Every act is recorded.',
      },
    ],
    howCta: 'Follow a flight step by step',
    shotsTitle: 'The product',
    shotsLead:
      'Consoles and portals share one design, two languages and light and dark themes, and adapt from a phone to a control-room display.',
    principlesTitle: 'Built on four principles',
    principles: [
      {
        title: 'It observes and informs',
        body: 'No part of the platform sends anything to an aircraft. Decisions, traffic information and alerts go to people: operators, supervisors and inspectors.',
      },
      {
        title: 'Nothing is hidden silently',
        body: 'A source that is late, stale or switched off is shown as such, with its age and the reason. An empty screen never stands in for an empty sky.',
      },
      {
        title: 'Every act is recorded',
        body: 'Changes, exports and reads of personal data are written to an append-only, hash-chained audit log that can be verified.',
      },
      {
        title: 'Standard interfaces',
        body: 'Systems talk through ASTM and EUROCAE formats and documented APIs, so another service provider can connect on the same terms.',
      },
    ],
    standardsTitle: 'Standards',
    standardsLead: 'The platform follows the EU U-space framework and the standards its roles exchange data in.',
    standards: [
      'Regulation (EU) 2021/664',
      'Regulation (EU) 2021/665',
      'Regulation (EU) 2019/947',
      'ASTM F3411 Remote ID',
      'ASTM F3548 strategic coordination',
      'EUROCAE ED-318',
      'EUROCAE ED-269',
    ],
    standardsCta: 'Standards and open source',
  },
  how: {
    title: 'How it works',
    lead:
      'Follow one drone operator, a courier company, from its registration to a monitored delivery flight. Then see what every system does when the airspace changes in the middle of the day.',
    flowTitle: 'What flows between the systems',
    flowLead:
      'Four systems and the sensors exchange a small number of well-defined flows. Each arrow is a standard format or a documented interface.',
    architecture: {
      label:
        'Data flow: Remote ID receivers report to Authority; ADS-B receivers feed ANSP; Authority and ANSP publish through CISP; CISP delivers signed publications to USSP; ANSP sends manned traffic to Authority and USSP; USSP provides network Remote ID and flight records to Authority; operators exchange flight intents, telemetry, decisions and alerts with USSP.',
      boxes: {
        authority: { title: 'Authority', lines: ['registry, certificates,', 'oversight, audit'] },
        cisp: { title: 'CISP', lines: ['signed common', 'information'] },
        ussp: { title: 'USSP', lines: ['intents, traffic,', 'alerts'] },
        ansp: { title: 'ANSP', lines: ['restrictions,', 'manned traffic'] },
        ridRx: { title: 'Remote ID receivers', lines: ['direct broadcast'] },
        adsbRx: { title: 'ADS-B receivers', lines: ['manned aircraft'] },
        operators: { title: 'Operators', lines: ['portal and API'] },
      },
      radio: {
        drones: 'drones broadcasting Remote ID',
        manned: 'manned aircraft',
      },
      edges: {
        observations: 'signed reports',
        surveillance: 'surveillance feed',
        zones: 'zones, airspace, USSP list',
        restrictions: 'restrictions',
        publications: 'signed publications',
        netId: 'network Remote ID, flight records',
        manned: 'manned traffic',
        operatorsUp: 'intents, telemetry',
        operatorsDown: 'decisions, alerts',
      },
      footnote: 'No arrow points at an aircraft. The platform receives from aircraft and informs people.',
      flowsTitle: 'The flows, one by one',
      flows: [
        'Remote ID receivers send signed observation reports to Authority.',
        'ADS-B receivers feed ANSP, which turns them into one manned traffic picture.',
        'Authority publishes geo-zones, U-space airspace and the list of certified USSPs through CISP.',
        'ANSP publishes dynamic restrictions through CISP.',
        'CISP delivers signed, versioned publications to every USSP and subscriber.',
        'ANSP streams manned traffic to USSPs, which pass it to their operators as traffic information; Authority receives the same stream for oversight. The address of the stream is published through the common information service, so every provider finds it in the same place.',
        'USSPs provide network Remote ID and flight records to Authority.',
        'Operators send flight intents and telemetry to their USSP and receive decisions, traffic information and alerts.',
        'USSPs and ANSP coordinate flight intents and restrictions through a shared discovery and synchronisation service (DSS).',
      ],
    },
    journeyTitle: 'One operator, one flight',
    journeyLead:
      'A courier company flies parcels across a city with a small fleet. This is what it does, and what the platform does for it.',
    steps: [
      {
        system: 'authority',
        title: 'Register with the authority',
        body: 'A registrar enters the company as a UAS operator, together with its drones and its remote pilots. The operator receives a registration number with a secret part that only it knows.',
        points: [
          'One registry for operators, drones and remote pilots, each with a status and a validity period.',
          'Personal data is encrypted; reading it requires a stated purpose and is recorded.',
        ],
      },
      {
        system: 'ussp',
        title: 'Join a USSP',
        body: 'In the USSP portal the company gives its full registration number. The authority confirms it, a confirmation link goes to the contact address held in the registry, and the first administrator sets up two-step sign-in.',
        points: [
          'The USSP learns whether the registration is valid, not the registry’s personal data.',
          'The administrator adds colleagues as administrators, remote pilots or viewers.',
        ],
      },
      {
        system: 'ussp',
        title: 'Connect the fleet software',
        body: 'The administrator creates a machine client for the dispatch system. It signs in with its own credentials and is bound to the serial numbers of the drones it speaks for.',
        points: [
          'Each client gets only the scopes it needs: intents, telemetry, traffic, geo-awareness.',
          'The secret is shown once and can be rotated with an overlap, so the fleet keeps working.',
        ],
      },
      {
        system: 'ussp',
        title: 'File a flight intent',
        body: 'For each delivery the dispatcher, or the fleet software, files an operational intent: the aircraft, the area, the lowest and highest altitude and the time window.',
        points: [
          'The area is drawn on the map or sent as coordinates through the API.',
          'Geo-awareness shows the zones and restrictions that apply before anything is filed.',
        ],
      },
      {
        system: 'ussp',
        title: 'Get a decision',
        body: 'The USSP checks the request against the registry, geo-zones, U-space airspace requirements, active and planned restrictions and the intents of other operators, including those served by other USSPs.',
        points: [
          'Authorised intents carry an authorisation number; rejected ones list every conflict.',
          'Weather and airspace requirements are attached as conditions.',
          'Each decision records the versions of the airspace data it was made on.',
        ],
      },
      {
        system: 'ussp',
        title: 'Fly with traffic information and alerts',
        body: 'When the flight starts the operator activates the intent and the drone’s telemetry flows to the USSP. From then on the USSP compares the flight with what was authorised.',
        points: [
          'Traffic information shows manned and unmanned aircraft nearby, each with its source and its age.',
          'Alerts cover converging aircraft, leaving the authorised volume, zone incursion, lost link and a restriction that becomes active.',
          'A critical alert that nobody acknowledges escalates to the USSP supervisor.',
        ],
      },
      {
        system: 'authority',
        title: 'Stay visible to oversight',
        body: 'The flight is identified to the authority in two ways: through the USSP’s network Remote ID and through the receivers that hear the drone’s own broadcast. Each track is checked against the registry.',
        points: [
          'The inspector’s live picture shows who is flying, how the aircraft was identified and how old each position is.',
          'Flight records are kept by the USSP and provided to the authority.',
        ],
      },
    ],
    changeTitle: 'When the airspace changes',
    changeLead:
      'At noon a search and rescue operation needs the airspace over part of the city. The watch supervisor at the air navigation service provider declares the restriction once.',
    change: {
      label:
        'A temporary restriction: declared in ANSP, published by CISP, applied by every USSP, shown to operators and to the authority',
      steps: [
        { title: 'ANSP', lines: ['supervisor declares', 'the restriction'] },
        { title: 'CISP', lines: ['validates, versions,', 'signs, notifies'] },
        { title: 'USSP', lines: ['re-checks every', 'intent'] },
        { title: 'Operators', lines: ['decision updated,', 'alert raised'] },
      ],
      links: [['signed'], ['change notice'], ['decision, alert']],
    },
    changeSteps: [
      'The supervisor draws the volume, sets the time window and gives the reason. The restriction can later be extended, ended early or cancelled, each time with a reason.',
      'ANSP delivers it to CISP and, as a constraint, to the discovery service that USSPs coordinate through. The console shows the delivery state for each destination.',
      'CISP validates the publication, stores it as a new version, signs it and notifies every subscriber.',
      'Each USSP checks all its intents again. An accepted intent that now conflicts is withdrawn, and the operator of a flight in the air receives a critical alert with the reason.',
      'The authority’s picture and the public map show the restriction once it is published.',
      'While CISP cannot be reached, ANSP delivers the signed restriction to USSPs and the authority directly.',
    ],
    degradedTitle: 'When a source goes quiet',
    degraded:
      'Every system names the inputs it depends on and shows their state: live, stale since a given time, unreachable, or switched off by a named person with a reason. Decisions are granted only on current airspace data, and a missing source is always shown as missing.',
  },
  platform: {
    title: 'The four systems',
    lead:
      'chikox follows the roles of the EU U-space regulation. An authority oversees, an air navigation service provider reconfigures airspace, a common information service publishes, and service providers serve operators. Each role is a system of its own, with its own data and its own console.',
    systemsTitle: 'One system per role',
    sensorsCard: {
      title: 'Sensors and Remote ID',
      body: 'Remote ID receivers hear what drones broadcast and report it, signed, to the authority. Network Remote ID arrives through every USSP. Together they show who is in the air.',
    },
    sharedTitle: 'What the systems share',
    shared: [
      {
        title: 'One set of rules',
        body: 'Decoding Remote ID, geometry and terrain, zone applicability, identification and proximity are implemented once, in a shared open-source library. Every system gives the same answer to the same question.',
      },
      {
        title: 'One interface kit',
        body: 'All consoles and portals are built on one open-source kit: the same map symbols, legends, tables and forms, in two languages and in light and dark themes.',
      },
      {
        title: 'Separate failure domains',
        body: 'Each system runs its own services and databases. A slow service on one side does not stall another, and a missing source is shown as missing.',
      },
      {
        title: 'One identity for machines',
        body: 'Systems authenticate each other with mutual TLS and short-lived signed tokens from one issuer, and they sign what they publish.',
      },
    ],
    deliveryTitle: 'How it is delivered',
    deliveryLead: 'The platform is installed for the organisation that holds each role and is operated by its own staff.',
    delivery: [
      {
        title: 'Runs on your infrastructure',
        body: 'Each system is delivered as signed container images with a software bill of materials, and is installed and updated from documented runbooks. Data stays in your own databases.',
      },
      {
        title: 'Works with your receivers',
        body: 'Remote ID receivers report through a documented, authenticated interface, and manned traffic comes from standard ADS-B decoders.',
      },
      {
        title: 'Documented interfaces',
        body: 'Every system has an OpenAPI 3.1 description, and the exchanges between systems follow ASTM and EUROCAE formats. Interface documentation is available on request.',
      },
      {
        title: 'Open to other providers',
        body: 'A USSP built by someone else connects through the same interfaces as ours: the common information service, the discovery service, the registry check and the manned traffic feed.',
      },
    ],
  },
  systems: {
    authority: {
      name: 'Authority',
      role: 'Oversight system',
      card: 'The registry, certificates and the public register, the authority’s own live picture of the airspace, violations, incidents and the audit log.',
      lead:
        'The system for the competent authority. It keeps the registry, certifies service providers, defines geo-zones and U-space airspace, and builds its own picture of the airspace from Remote ID receivers and from every USSP. It observes and records.',
      users: [
        'Registrars, who keep operators, drones and remote pilots',
        'Inspectors, who watch the live picture and review violations',
        'Incident officers, who handle incidents and occurrence reports',
        'Administrators, who manage accounts, sources and the audit log',
      ],
      capabilities: [
        {
          title: 'Registry',
          body: 'UAS operators, drones and remote pilots with registration numbers, status and validity. Service providers and the public can check whether a registration is valid; the answer is the status and nothing else.',
        },
        {
          title: 'Certificates and the public register',
          body: 'Certificates of USSPs and of the common information service are issued, limited, suspended, revoked and reinstated. The list of certified providers is published and is open to the public.',
        },
        {
          title: 'Geo-zones and U-space airspace',
          body: 'Zones are drawn in a map editor or imported, versioned, approved and published in the ED-318 format through the CISP. ED-269 data is imported as well.',
        },
        {
          title: 'Live oversight picture',
          body: 'Direct Remote ID from the authority’s receivers, network Remote ID from every USSP and manned traffic from the ANSP on one map. Each track shows its source, its age and its identification status.',
        },
        {
          title: 'Violations',
          body: 'Detected from the authority’s own evidence: flight above the height limit, zone incursion, an unregistered aircraft in a restricted zone, identification mismatch, and flight in U-space airspace without an authorisation.',
        },
        {
          title: 'Incidents and evidence',
          body: 'An incident gathers notices, observations and notes. Its evidence pack is sealed with a SHA-256 hash and a signature, and can be verified at any later date.',
        },
        {
          title: 'Occurrence reports',
          body: 'Safety reports under Regulation (EU) 376/2014 are kept apart from enforcement. The reporter’s identity is visible only to the officer who handles the report.',
        },
        {
          title: 'Audit',
          body: 'Every change, export and read of personal data is written to an append-only, hash-chained log. Sensitive reads require a stated purpose.',
        },
        {
          title: 'Law-enforcement access',
          body: 'A separate access for law enforcement answers who was flying in a given place at a given time. Every query carries a purpose and a case reference and is audited.',
        },
      ],
      boundary:
        'Authority oversees. Authorising individual flights and alerting pilots during a flight are services of the USSP, and nothing in Authority reaches an aircraft.',
      interfaces: [
        'Regulation (EU) 2019/947 registration; 2021/664 oversight and certification; 376/2014 occurrence reporting',
        'ASTM F3411 Network Remote ID, in the display provider role',
        'EUROCAE ED-318 and ED-269 geo-zone data',
        'Signed observation reports from Remote ID receivers',
        'OAuth 2.0 token issuer for the systems, with a published key set',
        'Documented API (OpenAPI 3.1)',
      ],
      worksWith: [
        { system: 'cisp', text: 'publishes geo-zones, U-space airspace and the list of certified USSPs' },
        { system: 'ussp', text: 'receives network Remote ID, flight records and occurrence reports; answers registration checks' },
        { system: 'ansp', text: 'receives manned traffic; sends restriction requests' },
      ],
    },
    cisp: {
      name: 'CISP',
      role: 'Common information service',
      card: 'The single source of common information: validates, versions, signs and delivers geo-zones, U-space airspace, restrictions and the list of certified USSPs.',
      lead:
        'The common information service of the U-space model. It takes what the authority and the air navigation service provider publish, validates it, keeps every version, signs it and delivers it to every subscriber when it changes. It publishes; it does not author.',
      users: [
        'Service operators, who watch publications, publishers and deliveries',
        'USSPs and other subscribers, through the API',
        'The public, through the map of zones and the list of certified USSPs',
      ],
      capabilities: [
        {
          title: 'Four datasets',
          body: 'Geo-zones in ED-318, U-space airspace with its requirements, dynamic restrictions, and the list of certified USSPs with their services and terms.',
        },
        {
          title: 'Validated and versioned',
          body: 'A publication is accepted or refused as a whole, with every problem named. Every version is kept, and the console shows what changed between two versions.',
        },
        {
          title: 'Signed, with provenance',
          body: 'Every version is signed by the CISP and carries the publisher’s own signature, so a subscriber can verify where the data came from. Signing keys rotate with an overlap period.',
        },
        {
          title: 'Three ways to receive',
          body: 'Subscribers pull with version deltas, follow a live change stream or receive signed webhooks. They can ask what applies at a given instant.',
        },
        {
          title: 'Subscriptions and deliveries',
          body: 'Each subscription shows its deliveries, attempts and results. Failed deliveries are retried automatically and can be retried by hand.',
        },
        {
          title: 'Public map',
          body: 'Anyone can see the zones and restrictions in force now, or at a chosen moment, on a public map in two languages, with the list of certified USSPs beside it.',
        },
        {
          title: 'Freshness shown',
          body: 'If a publisher goes quiet, the console, the data stream and the public map say so, with the time since when.',
        },
        {
          title: 'Audit',
          body: 'Publications and administrative acts are written to a hash-chained log that can be exported and verified.',
        },
      ],
      boundary:
        'CISP carries airspace information; it does not write or edit it, it holds no operator or flight data, and it judges no flight.',
      interfaces: [
        'Regulation (EU) 2021/664, Article 5 (common information services)',
        'EUROCAE ED-318, with ED-269 import and export',
        'Documented API (OpenAPI 3.1) with ETag and version deltas',
        'Signed webhooks and a published key set',
        'Publishers authenticated by token and by a signature over each publication',
      ],
      worksWith: [
        { system: 'authority', text: 'publisher of geo-zones, U-space airspace and the list of certified USSPs' },
        { system: 'ansp', text: 'publisher of dynamic restrictions' },
        { system: 'ussp', text: 'subscriber, on the same terms as any other USSP' },
      ],
    },
    ussp: {
      name: 'USSP',
      role: 'U-space service provider',
      card: 'The operator portal and API for flight intents, traffic information, alerts, geo-awareness and weather, and the console of the supervisor on duty.',
      lead:
        'The system of a U-space service provider. Operators use its portal and its API to plan and fly; its supervisors use the console to watch flights, alerts and the health of every input. It informs operators; the remote pilot stays in command.',
      users: [
        'Drone operators and remote pilots, in the portal',
        'Operators’ fleet and ground-station software, through machine clients',
        'USSP supervisors, in the console',
        'USSP administrators, who set policy and manage accounts',
      ],
      capabilities: [
        {
          title: 'Operator accounts',
          body: 'An operator joins with its registration number, verified with the authority. Administrators, remote pilots and viewers each have their own sign-in.',
        },
        {
          title: 'Machine clients',
          body: 'Fleet software connects with its own credentials, limited to the scopes it needs and bound to the serial numbers of its drones.',
        },
        {
          title: 'Flight intents with a decision',
          body: 'Each intent is checked against the registry, geo-zones, U-space airspace, restrictions and other intents, and is authorised or rejected with every reason named.',
        },
        {
          title: 'Strategic coordination',
          body: 'Intents are coordinated with other USSPs through the shared discovery service, following ASTM F3548, so each provider knows the others’ intents before it decides.',
        },
        {
          title: 'Conformance monitoring',
          body: 'Telemetry is compared with the authorised intent. Leaving the volume, a lost link or entering a zone raises an alert to the operator and notifies nearby operators, other USSPs and the ANSP.',
        },
        {
          title: 'Traffic information',
          body: 'Manned traffic from the ANSP and unmanned traffic from other providers, each with its source, trust class and age. Converging aircraft raise a proximity alert.',
        },
        {
          title: 'Geo-awareness',
          body: 'Zones, U-space airspace and restrictions from the CISP, always with the version in use. When they change, every intent is checked again.',
        },
        {
          title: 'Weather',
          body: 'Aerodrome observations and forecasts (METAR, SPECI, TAF) for the configured stations, with their age.',
        },
        {
          title: 'Network Remote ID',
          body: 'Active flights are served as network Remote ID under ASTM F3411, so the authority and other providers can identify them.',
        },
        {
          title: 'Supervisor console',
          body: 'Alerts with escalation, flights, emergency cases with a checklist, the health of every input, and versioned policy with its history.',
        },
        {
          title: 'Records and reports',
          body: 'Flight records with every decision, alert and conformance change are kept and provided to the authority, and occurrence reports are sent to it.',
        },
      ],
      boundary:
        'USSP informs and alerts. It does not resolve a conflict on the pilot’s behalf and it sends nothing to an aircraft. It is one of possibly many: every interface it uses is a standard or a documented one.',
      interfaces: [
        'Regulation (EU) 2021/664, Articles 7 to 13 and 15',
        'ASTM F3411 Network Remote ID, in the service provider role',
        'ASTM F3548 strategic coordination and conformance',
        'EUROCAE ED-318 geo-awareness',
        'Documented operator API (OpenAPI 3.1), OAuth 2.0 client credentials',
        'Telemetry over WebSocket or HTTP',
      ],
      worksWith: [
        { system: 'cisp', text: 'subscribes to geo-zones, U-space airspace and restrictions' },
        { system: 'ansp', text: 'receives manned traffic; sends flight intents and conformance notices' },
        { system: 'authority', text: 'provides network Remote ID, flight records and occurrence reports; checks registrations' },
      ],
    },
    ansp: {
      name: 'ANSP',
      role: 'Air navigation service provider',
      card: 'Manned traffic from surveillance, temporary restrictions declared once and published everywhere, and coordination with drone traffic.',
      lead:
        'The U-space system of an air navigation service provider. It brings manned traffic into U-space, lets the watch supervisor reconfigure U-space airspace for a limited time, and receives coordination notices from service providers.',
      users: [
        'Watch supervisors, who declare restrictions and acknowledge notices',
        'Technical staff, who look after the surveillance feeds',
        'Administrators, who manage users, policy and the audit log',
      ],
      capabilities: [
        {
          title: 'Manned traffic',
          body: 'ADS-B surveillance feeds are normalised into one manned traffic picture and streamed to USSPs for their traffic information service. The authority receives the same stream for oversight. Each feed has its own adapter and its own switch.',
        },
        {
          title: 'Temporary restrictions',
          body: 'Plan, activate, extend, end or cancel a time-bounded restriction inside U-space airspace. Every act asks for a reason and says what will be sent to whom.',
        },
        {
          title: 'Declared once, published everywhere',
          body: 'A restriction goes to the CISP, signed, and to the discovery service as an ASTM F3548 constraint. The console shows the delivery state for each destination and raises an alarm if one fails.',
        },
        {
          title: 'A direct path',
          body: 'While the CISP cannot be reached, the signed restriction is delivered directly to USSPs and to the authority.',
        },
        {
          title: 'Restriction requests',
          body: 'Requests from the authority arrive in the console; the supervisor accepts or declines each one.',
        },
        {
          title: 'Coordination inbox',
          body: 'Flight intents in controlled U-space airspace and conformance notices from USSPs arrive in one inbox. Notices left unacknowledged escalate.',
        },
        {
          title: 'Feed health',
          body: 'Each surveillance adapter shows whether it is running, silent since a given time, or switched off, by whom and why. Aircraft from a stopped source are marked stale, not dropped.',
        },
        {
          title: 'Audit and occurrence reports',
          body: 'Every act is written to a hash-chained audit log. Occurrences are reported to the authority from the console.',
        },
      ],
      boundary:
        'ANSP is the U-space side of air navigation services. Clearances and separation stay with air traffic control, alerts to drone operators come from their USSP, and nothing here reaches an aircraft.',
      interfaces: [
        'Regulations (EU) 2021/664 and 2021/665',
        'ASTM F3548 constraints',
        'EUROCAE ED-318 restriction data',
        'ADS-B input from standard decoders',
        'Documented API (OpenAPI 3.1); mutual TLS between systems',
      ],
      worksWith: [
        { system: 'cisp', text: 'publishes dynamic restrictions' },
        { system: 'ussp', text: 'streams manned traffic; receives flight intents and conformance notices' },
        { system: 'authority', text: 'streams manned traffic; receives restriction requests; files occurrence reports' },
      ],
    },
  },
  sensors: {
    title: 'Sensors and Remote ID',
    lead:
      'Oversight should not depend on what an operator chooses to share. chikox identifies drones in two independent ways and shows, for every track, where the information came from and how far it can be trusted.',
    kinds: [
      {
        title: 'Direct Remote ID',
        body: 'Drones broadcast their identity and position over Bluetooth and Wi-Fi, as ASTM F3411 describes. Receivers on the ground hear the broadcast and report it to the authority.',
        items: [
          'Serial number and operator registration, as broadcast',
          'Position, height, speed and heading of the drone',
          'Signal strength and the receiver’s own time of reception',
        ],
      },
      {
        title: 'Network Remote ID',
        body: 'Each USSP serves the identity and position of the flights it supports over the network. The authority finds the providers for an area through the discovery service and asks each of them.',
        items: [
          'Works wherever the operator’s telemetry reaches the USSP',
          'Covers flights out of range of any receiver',
          'Labelled as reported by a provider, so it is not mistaken for an observation',
        ],
      },
    ],
    pathTitle: 'From broadcast to picture',
    pathLead:
      'A broadcast cannot be authenticated, but the receiver that heard it can be. Receivers only listen; they forward each frame as received and the platform decodes it in one place.',
    path: {
      label: 'Direct Remote ID: the drone broadcasts, the receiver sends a signed report, Authority verifies, decodes and identifies',
      steps: [
        { title: 'Drone', lines: ['Bluetooth or Wi-Fi', 'broadcast'] },
        { title: 'Receiver', lines: ['listens, timestamps,', 'signs each report'] },
        { title: 'Authority', lines: ['verifies, decodes,', 'checks the registry'] },
        { title: 'Live picture', lines: ['track with source,', 'age and status'] },
      ],
      links: [['radio, one way'], ['signed report'], []],
    },
    connectTitle: 'How a receiver connects',
    connect: [
      'Each receiver is registered with its mounted position and has credentials of its own.',
      'Every report is signed; a report far from the platform’s clock, or one that repeats an earlier report, is refused.',
      'After an outage a receiver sends what it heard in the meantime, with the original times of reception.',
      'Credentials rotate with a grace period, or are revoked at once if a receiver is lost.',
      'A receiver that reports from somewhere other than its mounted position is recorded.',
      'Any receiver that implements the documented interface can report.',
    ],
    statusTitle: 'How an unknown drone appears',
    statusLead:
      'Every track is compared with the registry and receives one identification status. Nothing is filtered out: a drone that cannot be identified is on the picture, and says so.',
    statuses: [
      { name: 'Registered', body: 'The operator registration that was broadcast or reported is valid in the registry.' },
      { name: 'Suspended', body: 'The registration exists but is suspended.' },
      { name: 'Unknown operator', body: 'The registration is not in the registry, or it does not match the aircraft.' },
      { name: 'Unidentified', body: 'The aircraft was seen, but it gave no usable identification.' },
      { name: 'Pending', body: 'The check has not been answered; the track is shown with its status still open.' },
    ],
    statusNote:
      'Each track also carries its trust label, such as “as broadcast and unverified” or “as reported by a provider”, and the age of its last position. An unregistered aircraft in a restricted zone, or a mismatch between what was broadcast and the registry, opens a violation for an inspector to review.',
    mannedTitle: 'Manned aircraft',
    manned:
      'ADS-B receivers hear the positions that manned aircraft broadcast. They feed the ANSP, which normalises them into one manned traffic picture and streams it to USSPs; the authority receives it for oversight. A manned aircraft in an emergency near an active drone flight is brought to the operator’s attention.',
    silentTitle: 'A silent source is shown as silent',
    silent:
      'A receiver that stops reporting is shown as stale or silent, with the time it went quiet. A source that somebody switched off shows who did it and why. The picture never presents missing data as an empty sky.',
  },
  security: {
    title: 'Security and reliability',
    lead:
      'The platform holds personal data and an official record, and publishes information that other systems act on. This is how it protects them and how it behaves when something fails.',
    securityTitle: 'Security',
    groups: [
      {
        title: 'Sign-in and accounts',
        items: [
          'Multi-factor sign-in with one-time codes for console accounts and operator administrators.',
          'Passwords are stored as memory-hard hashes; repeated failures lock the account.',
          'Roles carry the least privilege each task needs.',
        ],
      },
      {
        title: 'Two-person approval',
        items: [
          'Sensitive acts on administrator accounts, such as creating an administrator or resetting an administrator’s sign-in, need a second administrator to approve.',
          'Rotating the key that signs the systems’ tokens needs two people as well.',
        ],
      },
      {
        title: 'Personal data',
        items: [
          'Personal data in the registry is encrypted at the application layer.',
          'Reading it requires a stated purpose, and the read is recorded.',
          'Registration checks answer with the status only.',
          'The identity of an occurrence reporter is visible only to the role that handles the report.',
        ],
      },
      {
        title: 'Audit',
        items: [
          'Changes, exports and sensitive reads are written to an append-only log.',
          'The log is hash-chained, and its integrity can be verified at any time.',
          'Evidence packs are sealed by hash and signature and re-verified periodically.',
        ],
      },
      {
        title: 'Between systems',
        items: [
          'Mutual TLS between systems.',
          'Short-lived, scoped tokens from one issuer, with a published key set.',
          'Publications and webhooks are signed by the sender and verified by the receiver.',
          'Each Remote ID receiver has its own credentials and signs every report.',
        ],
      },
      {
        title: 'Verified releases',
        items: [
          'Every release is a signed container image with a software bill of materials.',
          'The signature and the bill of materials are verified before an image is deployed.',
          'Images are deployed by digest, so what runs is exactly what was signed.',
        ],
      },
    ],
    reliabilityTitle: 'Reliability',
    reliabilityLead: 'A traffic system must say what it does not know. These behaviours are part of the product.',
    reliability: [
      {
        title: 'Honest about its inputs',
        body: 'Every source has a visible state and age. Late, stale, unreachable and switched-off inputs are named on the screen that depends on them.',
      },
      {
        title: 'Decisions on current data only',
        body: 'A flight decision is granted only on airspace data that is still current when the decision is made, and it records the versions it used.',
      },
      {
        title: 'Separate failure domains',
        body: 'Each system has its own services and databases. If the common information service is unreachable, restrictions still reach providers by a direct, signed path.',
      },
      {
        title: 'Deliveries that are accounted for',
        body: 'Publications, restrictions and notices go through delivery queues with a record of each attempt, automatic retries and an alarm when a delivery fails.',
      },
      {
        title: 'Backups with restore checks',
        body: 'Each backup is read back before it is kept, and restore checks load backups into scratch databases and compare the contents.',
      },
      {
        title: 'Retention and legal holds',
        body: 'Oversight records are archived with integrity checks and kept for their retention period; records under a legal hold are kept until it is lifted.',
      },
    ],
  },
  openSource: {
    title: 'Standards and open source',
    lead:
      'chikox follows the European U-space framework and the industry standards its roles exchange data in. The parts every system shares are published as open source.',
    standardsTitle: 'Regulations and standards',
    standardsLead: 'What each text covers in the platform.',
    standardsHead: { name: 'Text', scope: 'What it covers here' },
    standards: [
      { name: 'Regulation (EU) 2021/664', scope: 'The U-space framework: the roles, the U-space services and the common information service' },
      { name: 'Regulation (EU) 2021/665', scope: 'Obligations of air traffic service providers in U-space airspace, including dynamic reconfiguration' },
      { name: 'Regulation (EU) 2019/947', scope: 'Registration of UAS operators and the rules of UAS operations' },
      { name: 'Regulation (EU) 376/2014', scope: 'Occurrence reporting, kept apart from enforcement' },
      { name: 'ASTM F3411', scope: 'Remote ID: direct broadcast and network Remote ID' },
      { name: 'ASTM F3548', scope: 'Strategic coordination between USSPs, constraints and conformance' },
      { name: 'EUROCAE ED-318', scope: 'Geo-zone and U-space airspace data' },
      { name: 'EUROCAE ED-269', scope: 'Geo-zone data, imported and exported' },
      { name: 'OpenAPI 3.1, OAuth 2.0', scope: 'Interface descriptions and machine authentication' },
    ],
    openTitle: 'Open-source components',
    openLead:
      'Two components are shared by all four systems and are published under the Apache License 2.0.',
    components: [
      {
        name: 'uspace-core',
        kind: 'Go library',
        body: 'The rules every system applies, in one library. Each system builds it in, so the same question gets the same answer everywhere. Its behaviour is fixed by a published set of test cases.',
        items: [
          'Remote ID message decoding',
          'Geometry, terrain height and geoid',
          'ED-269 and ED-318 geo-zone data',
          'ASTM F3411 and F3548 data types',
          'Identification, zone and height rules, proximity and alerting',
          'Verification of receiver reports and tokens',
        ],
      },
      {
        name: 'uspace-ui',
        kind: 'Interface kit',
        body: 'The kit all consoles and portals are built on. It draws what each system reports and decides nothing itself.',
        items: [
          'Map layers and legends for zones, tracks, alerts, manned traffic and receivers',
          'Two languages, with bundled Noto Sans fonts',
          'Light and dark themes',
          'Live-data client with status and degraded-state components',
          'Accessible tables and forms',
        ],
      },
    ],
    reportTitle: 'Reporting a vulnerability',
    report: 'Please report security issues privately by email to info@chikox.net.',
  },
  contact: {
    title: 'Contact',
    lead: 'To arrange a demonstration, discuss a deployment or ask about the platform, write to us.',
    emailLabel: 'Email',
    topicsTitle: 'What to write about',
    topics: [
      'A demonstration of the platform',
      'Deploying it for an authority, an air navigation service provider or a U-space service provider',
      'Connecting another USSP or operator fleet software',
      'Remote ID and ADS-B receivers',
      'The open-source components',
    ],
    privacyTitle: 'Privacy',
    privacy:
      'This site sets no cookies and uses no analytics or trackers. It has no forms: an email you send is the only information we receive. Your theme choice is kept in your browser and nowhere else.',
  },
  notFound: {
    title: 'Page not found',
    body: 'The page you were looking for does not exist or has moved.',
    home: 'Go to the home page',
  },
  shots: {
    authorityPicture: {
      alt: 'Authority console, live picture: a map of a city with a prohibited zone and aircraft symbols; beside it the aircraft list with three unmanned aircraft, two labelled registered and one unknown operator, and one manned aircraft; above the map the feed state, thresholds and counts.',
      caption: 'Authority, live picture: direct and network Remote ID and manned traffic on one map, with the identification status and age of every aircraft.',
    },
    authorityAircraft: {
      alt: 'Authority live picture, aircraft list: three unmanned aircraft with serial numbers, two labelled registered and one labelled unknown operator, each with height, speed and age, and one manned aircraft from the ANSP.',
      caption: 'Authority, live picture: every aircraft with its identification status and the age of its last position.',
    },
    authorityViolations: {
      alt: 'Authority violations list with two rows: above the height limit, a warning, and zone incursion, critical; each row shows the aircraft as broadcast, the evidence and when it was opened.',
      caption: 'Authority, violations: findings from the authority’s own evidence, with severity, evidence and review status.',
    },
    authorityRegister: {
      alt: 'Authority registry, the form to register an operator, with sections for identity, contact and address, and validity, and tabs for operators, UAS, remote pilots, import and applications.',
      caption: 'Authority, registry: registering a UAS operator.',
    },
    usspJoin: {
      alt: 'USSP portal, register an operator: one field for the full operator registration number and a button to ask for the confirmation link.',
      caption: 'USSP portal: an operator joins with the registration number the authority issued.',
    },
    usspClients: {
      alt: 'USSP portal, machine clients: two clients with their scopes (intents, telemetry, traffic, geo-awareness), state and bound drone serial numbers.',
      caption: 'USSP portal, machine clients: credentials for fleet software, with scopes and bound serial numbers.',
    },
    usspIntentNew: {
      alt: 'USSP portal, the form to file an operational intent: aircraft and operator fields on the left, and on the right a map with the outline of the flight area drawn as four numbered points.',
      caption: 'USSP portal: filing an operational intent, with the flight area drawn on the map.',
    },
    usspIntentAccepted: {
      alt: 'USSP portal, an accepted intent: state accepted, decision authorised, the authorisation number, the time window, no conflicts, two conditions, and the actions activate, modify and end.',
      caption: 'USSP portal: an authorised intent with its key facts, conflicts, conditions and next actions.',
    },
    usspTraffic: {
      alt: 'USSP portal, traffic information for an activated flight: a map with the operator’s aircraft and nearby tracks, a notice naming an input that is missing, and the alerts panel with a critical converging-aircraft alert showing time and distance at the closest point, escalated to the supervisor.',
      caption: 'USSP portal, traffic information: nearby aircraft on the map and a converging-aircraft alert with the closest point of approach.',
    },
    usspOverview: {
      alt: 'USSP supervisor console overview: a status strip of inputs (unreachable, stale, lagging, never heard, switched off, healthy), counters for escalations, critical alerts, emergency cases and non-conforming intents, a notice naming the input that is missing, the live map of tracks, and the escalated alert to handle.',
      caption: 'USSP console, overview: what needs handling now, the live map, and which inputs are missing or late.',
    },
    usspAlerts: {
      alt: 'USSP supervisor console, alerts: one escalation to handle and three active alerts: converging aircraft, outside the authorised intent, and zone incursion.',
      caption: 'USSP console, alerts: escalations first, then every active alert.',
    },
    cispMap: {
      alt: 'CISP public map: geographical zones and a U-space airspace outline drawn over a city, a legend of zone types (prohibited, authorisation required, conditional, U-space airspace, no restriction), a time control to show what applies now or at a chosen instant, and the list of features.',
      caption: 'CISP, public map: the zones, U-space airspace and restrictions in force now or at a chosen moment, with the version of each dataset.',
    },
    cispPublications: {
      alt: 'CISP console, publications: versions of the geographical zones dataset with the time received, the publisher and the number of objects added, changed and removed; tabs for U-space airspace, dynamic restrictions and the USSP list.',
      caption: 'CISP console, publications: every version of each dataset, with what changed.',
    },
    cispDeliveries: {
      alt: 'CISP console, a subscription: its datasets, last success and consecutive failures, counters of deliveries by state, and the deliveries of the last 24 hours, one failed after three attempts with a retry button and one delivered.',
      caption: 'CISP console, a subscription: its state, and each delivery with its attempts and result.',
    },
    anspRestriction: {
      alt: 'ANSP console, an active restriction: the actions extend and end now, the time window, U-space airspace, zone type, limits and reason, the delivery state for the CISP and the DSS, and the restricted volume drawn on a map of the city.',
      caption: 'ANSP console, a restriction: its window, limits and reason, its volume on the map, and the delivery state for each destination.',
    },
    anspInbox: {
      alt: 'ANSP console, coordination inbox: an escalated non-conformance notice from a USSP awaiting acknowledgement, its details with the operational intent concerned, an acknowledge button, and the volumes on a map.',
      caption: 'ANSP console, coordination inbox: notices from USSPs, escalated ones first.',
    },
    anspAdapters: {
      alt: 'ANSP console, surveillance adapters: one running, one disabled with who disabled it, when and why, and one silent since a given time, each with counters.',
      caption: 'ANSP console, surveillance adapters: running, switched off by whom and why, or silent since when.',
    },
  },
};
