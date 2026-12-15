/**
 * Real CCTV and life-safety installation photos.
 *
 * Files live in `/public/installations` (4:3 JPEG, EXIF stripped).
 * Copy refers only to the industry or setting — never a customer name,
 * a person's name, or a street address.
 */

export const INSTALLATION_WIDTH = 1152;
export const INSTALLATION_HEIGHT = 864;

export interface InstallationPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface OgImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

function photo(
  id: string,
  file: string,
  alt: string,
  caption: string,
): InstallationPhoto {
  return {
    id,
    src: `/installations/${file}`,
    alt,
    caption,
    width: INSTALLATION_WIDTH,
    height: INSTALLATION_HEIGHT,
  };
}

export const PHOTO = {
  commercialRack: photo(
    'commercial-rack',
    'commercial-wall-mounted-poe-nvr-rack.jpg',
    'Open wall-mounted network rack for a commercial CCTV installation, with a PoE switch, power distribution unit, and network video recorder.',
    'Wall-mounted PoE switch, PDU, and NVR in a lockable commercial cabinet.',
  ),
  ceilingDome: photo(
    'ceiling-dome',
    'specialty-cafe-ceiling-dome-cctv.jpg',
    'Ceiling-mounted white dome CCTV camera in a specialty café, installed beside modern architectural track lighting.',
    'Ceiling dome camera beside track lighting in a specialty café.',
  ),
  counterDome: photo(
    'counter-dome',
    'specialty-cafe-counter-dome-cctv-smoke-detector.jpg',
    'Ceiling dome CCTV camera and smoke detector above a commercial hospitality counter with display screens.',
    'Counter coverage: dome camera and smoke detector above the display wall.',
  ),
  twoLevel: photo(
    'two-level',
    'specialty-cafe-two-level-hospitality-cctv.jpg',
    'Wide view of a two-level specialty café with discreet ceiling and mezzanine dome CCTV cameras covering the staircase and seating.',
    'Two-level café interior with ceiling and mezzanine dome cameras.',
  ),
  kitchen: photo(
    'kitchen',
    'commercial-kitchen-cctv-ceiling-fire-extinguisher.jpg',
    'Commercial kitchen ceiling with a dome CCTV camera, automatic fire extinguisher, and exhaust hood in a hospitality installation.',
    'Kitchen dome camera beside a ceiling fire extinguisher and exhaust hood.',
  ),
  mezzanine: photo(
    'mezzanine',
    'specialty-cafe-mezzanine-staircase-dome-cctv.jpg',
    'Discreet dome CCTV camera covering a specialty café mezzanine staircase beside a backlit timber beam.',
    'Mezzanine staircase covered by a discreet dome camera.',
  ),
  storefront: photo(
    'storefront',
    'commercial-storefront-outdoor-bullet-cctv.jpg',
    'Weatherproof outdoor bullet CCTV camera mounted on a modern commercial storefront facade.',
    'Outdoor bullet camera on a commercial storefront facade.',
  ),
  cornerDome: photo(
    'corner-dome',
    'hospitality-interior-corner-dome-cctv.jpg',
    'Hospitality interior corner with warm architectural lighting and a discreet corner-mounted dome CCTV camera.',
    'Corner dome camera in a warmly lit hospitality interior.',
  ),
  dualBullet: photo(
    'dual-bullet',
    'warehouse-dual-bullet-cctv-fulfillment-floor.jpg',
    'Twin overhead bullet CCTV cameras on a galvanized cable tray overlooking a large logistics and e-commerce fulfillment warehouse floor.',
    'Twin overhead bullet cameras above a fulfillment warehouse floor.',
  ),
  cableTray: photo(
    'cable-tray',
    'warehouse-overhead-cable-tray-bullet-cctv.jpg',
    'Four industrial bullet CCTV cameras mounted in a row on an overhead perforated galvanized cable tray in a warehouse.',
    'Four bullet cameras in a row on a perforated cable tray.',
  ),
  enterpriseRack: photo(
    'enterprise-rack',
    'warehouse-enterprise-poe-rack-structured-cabling.jpg',
    'Enterprise wall-mounted network rack with dual 24-port PoE switches, horizontal cable managers, structured patch cabling, and a power distribution unit.',
    'Dual 24-port PoE switches, cable managers, and a PDU in a wall rack.',
  ),
  commandCenter: photo(
    'command-center',
    'warehouse-cctv-command-center-nvr-racks.jpg',
    'Dual wall-mounted CCTV command center racks with structured cabling, recording equipment, and live warehouse monitoring displays.',
    'Command-center racks with structured cabling and live monitoring displays.',
  ),
  monitoring24: photo(
    'monitoring-24',
    'warehouse-24-channel-live-cctv-monitoring.jpg',
    '24-channel live CCTV monitoring display showing full-aisle coverage of a logistics fulfillment warehouse.',
    '24-channel live view of warehouse aisles and packing areas.',
  ),
  firePanel: photo(
    'fire-panel',
    'addressable-fire-alarm-control-panel-system-healthy.jpg',
    'Analogue addressable fire alarm control panel displaying a system healthy status for a commercial life-safety installation.',
    'Addressable fire alarm panel powered on and showing system healthy.',
  ),
} as const satisfies Record<string, InstallationPhoto>;

export type InstallationSectionId =
  | 'hospitality'
  | 'warehouse'
  | 'network'
  | 'fire';

export interface InstallationSection {
  id: InstallationSectionId;
  title: string;
  description: string;
  projectSlug: string;
  cover: InstallationPhoto;
  photos: InstallationPhoto[];
}

export const INSTALLATION_SECTIONS: InstallationSection[] = [
  {
    id: 'hospitality',
    title: 'Commercial hospitality and specialty café CCTV',
    description:
      'Discreet dome cameras for counters, seating, mezzanine stairs, and kitchens, plus a weatherproof bullet camera on the storefront. Smoke detection and a ceiling fire extinguisher sit alongside the kitchen camera.',
    projectSlug: 'specialty-cafe-commercial-hospitality-cctv',
    cover: PHOTO.twoLevel,
    photos: [
      PHOTO.twoLevel,
      PHOTO.ceilingDome,
      PHOTO.counterDome,
      PHOTO.mezzanine,
      PHOTO.cornerDome,
      PHOTO.storefront,
      PHOTO.kitchen,
    ],
  },
  {
    id: 'warehouse',
    title: 'Enterprise logistics and fulfillment warehouse CCTV',
    description:
      'Overhead bullet cameras on galvanized cable trays watch racking aisles and packing stations, with a 24-channel live view of the floor.',
    projectSlug: 'enterprise-logistics-warehouse-cctv',
    cover: PHOTO.dualBullet,
    photos: [PHOTO.dualBullet, PHOTO.cableTray, PHOTO.monitoring24],
  },
  {
    id: 'network',
    title: 'Structured PoE racks, NVRs, and command centers',
    description:
      'From a compact commercial cabinet to an enterprise wall rack: PoE switches, horizontal cable managers, structured patch cabling, PDUs, and live monitoring beside the recorders.',
    projectSlug: 'structured-poe-nvr-command-center',
    cover: PHOTO.commandCenter,
    photos: [PHOTO.commandCenter, PHOTO.enterpriseRack, PHOTO.commercialRack],
  },
  {
    id: 'fire',
    title: 'Addressable fire alarm and life safety',
    description:
      'An analogue addressable fire alarm control panel left in a healthy state, used with detection and suppression on commercial sites.',
    projectSlug: 'addressable-fire-alarm-life-safety',
    cover: PHOTO.firePanel,
    photos: [PHOTO.firePanel],
  },
];

/** Every installation photo, each path once, in section order. */
export const INSTALLATION_PHOTOS: InstallationPhoto[] = INSTALLATION_SECTIONS.flatMap(
  (section) => section.photos,
);

export function getInstallationPhoto(src: string): InstallationPhoto | undefined {
  return INSTALLATION_PHOTOS.find((photo) => photo.src === src);
}

export function getInstallationSection(
  id: InstallationSectionId,
): InstallationSection {
  const section = INSTALLATION_SECTIONS.find((item) => item.id === id);
  if (!section) {
    throw new Error(`Unknown installation section: ${id}`);
  }
  return section;
}

/** Photos shown with the fire-alarm service page (panel plus kitchen suppression). */
export const FIRE_SAFETY_PHOTOS: InstallationPhoto[] = [
  PHOTO.firePanel,
  PHOTO.kitchen,
];

export const OG_IMAGES = {
  hospitality: {
    src: '/og/specialty-cafe-cctv-installation.jpg',
    width: 1200,
    height: 630,
    alt: 'Two-level specialty café with discreet ceiling and mezzanine dome CCTV cameras',
  },
  warehouse: {
    src: '/og/warehouse-cctv-installation.jpg',
    width: 1200,
    height: 630,
    alt: 'Overhead bullet CCTV cameras above a logistics fulfillment warehouse floor',
  },
  network: {
    src: '/og/structured-poe-network-rack.jpg',
    width: 1200,
    height: 630,
    alt: 'Enterprise wall rack with dual PoE switches and structured patch cabling',
  },
  fire: {
    src: '/og/addressable-fire-alarm-panel.jpg',
    width: 1200,
    height: 630,
    alt: 'Analogue addressable fire alarm control panel showing a system healthy status',
  },
} as const satisfies Record<string, OgImage>;

/** Service-card photos. Keys match `services.ts` ids. */
export const SERVICE_CARD_IMAGES: Record<string, InstallationPhoto> = {
  'cctv-installation': PHOTO.twoLevel,
  'cctv-amc': PHOTO.monitoring24,
  'fire-alarm-systems': PHOTO.firePanel,
  'biometric-attendance': PHOTO.cornerDome,
  'repair-maintenance': PHOTO.commandCenter,
  'video-door-phone': PHOTO.storefront,
  'smart-home-automation': PHOTO.ceilingDome,
  'access-control-systems': PHOTO.commercialRack,
  'public-address-systems': PHOTO.twoLevel,
};

/**
 * Cover photo for a service name already used on location and catalogue pages.
 * Falls back to a general commercial CCTV install when the topic has no closer frame.
 */
export function photoForServiceLabel(service: string): InstallationPhoto {
  const label = service.toLowerCase();
  if (label.includes('fire')) return PHOTO.firePanel;
  if (label.includes('biometric')) return PHOTO.cornerDome;
  if (label.includes('access')) return PHOTO.commercialRack;
  if (label.includes('door')) return PHOTO.storefront;
  if (label.includes('smart')) return PHOTO.ceilingDome;
  if (label.includes('repair') || label.includes('maintenance') || label.includes('amc')) {
    return PHOTO.monitoring24;
  }
  if (label.includes('address') || label.includes('public')) return PHOTO.twoLevel;
  return PHOTO.dualBullet;
}

/** Blog cover photos, keyed by post slug. */
export const BLOG_COVERS: Record<string, InstallationPhoto> = {
  'best-cctv-cameras-pune-2025': PHOTO.ceilingDome,
  'cctv-benefits-apartments-societies': PHOTO.monitoring24,
  'cctv-installation-cost-pune-2026': PHOTO.storefront,
  'dvr-vs-nvr-which-to-buy': PHOTO.commercialRack,
  'cctv-for-shops-pune': PHOTO.counterDome,
  'cctv-for-housing-societies-pune': PHOTO.commandCenter,
  'cctv-storage-calculator': PHOTO.enterpriseRack,
  'cctv-laws-india-2026': PHOTO.storefront,
  'fire-alarm-installation-cost-pune': PHOTO.firePanel,
  'smart-home-automation-cost-pune': PHOTO.ceilingDome,
  'biometric-attendance-system-guide': PHOTO.cornerDome,
  'access-control-system-guide': PHOTO.commercialRack,
  'cctv-buying-guide-india-2026': PHOTO.cableTray,
  'cctv-maintenance-guide': PHOTO.monitoring24,
  'security-checklist-for-businesses-pune': PHOTO.dualBullet,
  'video-door-phone-buying-guide': PHOTO.storefront,
  'cctv-installation-process-explained': PHOTO.cableTray,
  'best-cctv-brands-india-2026': PHOTO.dualBullet,
};

const PROJECT_OG: Record<string, OgImage> = {
  'specialty-cafe-commercial-hospitality-cctv': OG_IMAGES.hospitality,
  'enterprise-logistics-warehouse-cctv': OG_IMAGES.warehouse,
  'structured-poe-nvr-command-center': OG_IMAGES.network,
  'addressable-fire-alarm-life-safety': OG_IMAGES.fire,
};

export function projectOgImage(slug: string): OgImage | undefined {
  return PROJECT_OG[slug];
}

export function serviceSchemaImage(slug: string): string | undefined {
  const id = slug.replace(/^\//, '');
  if (SERVICE_CARD_IMAGES[id]) return SERVICE_CARD_IMAGES[id].src;
  if (id.startsWith('cctv-installation')) return PHOTO.dualBullet.src;
  if (id.includes('fire-alarm')) return PHOTO.firePanel.src;
  if (id.includes('biometric')) return PHOTO.cornerDome.src;
  if (id.includes('access-control')) return PHOTO.commercialRack.src;
  return undefined;
}
