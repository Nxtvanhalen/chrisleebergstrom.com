// The live, public projects — rendered by components/ProjectCard on the home
// page ("Things I've Built") and on /projects ("Live"). One record per project so
// the two pages can't drift apart.

export type Project = {
  title: string;
  kind: string;
  href: string;
  stat: string;
  blurb: string;
  /** A separate factual line under the blurb (Beacons' operator credit). */
  credit?: string;
  image: {
    src: string;
    alt: string;
    /** `cover` fills the frame; `contain` letterboxes logos and brand sheets. */
    fit: 'cover' | 'contain';
    /** Sit the (transparent) artwork on a soft violet radial glow. */
    glow?: boolean;
  };
};

const PROJECTS = {
  underground: {
    title: 'Beacon Underground',
    kind: 'A game about running a venue',
    href: 'https://underground-venue-manager.onrender.com',
    stat: 'Live · Browser game',
    blurb:
      "You're running a rock club in an old palace theatre. Book the bands, look after your crew and try to make rent. I wanted to see how long you could keep the doors open while taking good care of the people on both sides of them.",
    image: {
      src: '/images/projects/beacon-underground.jpg',
      alt: 'Beacon Underground — the 3D Live Room seen from the sound booth: a band on a lit stage in an old palace theatre, a packed floor, the mixing desk in front and the simulated Beacons readout at the side',
      fit: 'cover',
    },
  },
  byte: {
    title: 'Byte',
    kind: 'AI by email',
    href: 'https://firstlyte.co',
    stat: 'Live · firstlyte.co',
    blurb:
      'What if you could just send the damn thing an email? Write to byte@firstlyte.co, attach a file if you like, and carry on the conversation in your inbox. You already know how to use it.',
    image: {
      src: '/images/ByteEdit.jpeg',
      alt: 'Byte — AI assistant over email; brand sheet showing the BYTE wordmark, the B logo, and the prioritize / understand / remember / act process flow',
      fit: 'contain',
    },
  },
  fuelEstimator: {
    title: 'Fuel Estimator',
    kind: 'Tour bus fuel calculator',
    href: 'https://fuel-estimator.onrender.com',
    stat: 'Live · fuel-estimator.onrender.com',
    blurb:
      "Somebody has to figure out what it'll cost to get the bus to the next gig. This does the math for the whole tour, with fuel prices along the route. I'm rather fond of anything that saves a tour manager a little arithmetic.",
    image: {
      src: '/images/projects/fuel-estimator.png',
      alt: 'Fuel Estimator — tour-bus fuel cost calculator logo with a fuel pump, gauge, and mountain road',
      fit: 'contain',
      glow: true,
    },
  },
  beacons: {
    title: 'Beacons',
    kind: 'Live sound monitoring',
    href: 'https://beaconsio.com',
    stat: 'Live · beaconsio.com',
    blurb:
      "I know what the show sounds like at the mixing desk. What's happening at the back of the room? How about across the street? Beacons lets a crew follow sound levels in several places at once and look back at what happened over the course of the night.",
    credit: 'Operated by Christopher Lee Bergstrom (CLB Consulting), Portland, Oregon.',
    image: {
      src: '/images/projects/beacons.png',
      alt: 'Beacons — iPhone-based SPL and acoustic monitoring dashboard for live events',
      fit: 'cover',
    },
  },
} satisfies Record<string, Project>;

/** Home page "Things I've Built". */
export const FEATURED_PROJECTS: Project[] = [
  PROJECTS.beacons,
  PROJECTS.underground,
  PROJECTS.byte,
  PROJECTS.fuelEstimator,
];

/** /projects "Live" — everything shipped and public. */
export const LIVE_PROJECTS: Project[] = [
  PROJECTS.beacons,
  PROJECTS.underground,
  PROJECTS.byte,
  PROJECTS.fuelEstimator,
];

/** Two-digit index for card eyebrows: 0 → "01". */
export const cardCode = (index: number) => String(index + 1).padStart(2, '0');
