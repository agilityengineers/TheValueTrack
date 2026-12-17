// Speaking & Media content (deck slides 37–39).
//
// Engagements are managed in the admin (Speaking engagements). The list below
// is the starting content loaded into the admin, and what the page shows if no
// database is connected.
//
// This file imports nothing, so the admin's start-up (payload/seed.ts) can read
// it as well as the site. Photos, logos and clips are named by their address
// under `public/`.

export const ENGAGEMENT_TYPES = ['Speaking', 'Podcast', 'Panel', 'Workshop'] as const;
export type EngagementType = (typeof ENGAGEMENT_TYPES)[number];

// Filter labels for the catalog (deck slide 39).
export const ENGAGEMENT_TYPE_LABELS: Record<EngagementType, string> = {
  Speaking: 'Speaking',
  Podcast: 'Podcasts',
  Panel: 'Panels',
  Workshop: 'Workshops',
};

export type Engagement = {
  id: string;
  organization: string;
  /** Talk title or topic, where one is known. */
  title?: string;
  type: EngagementType;
  /** ISO date, or year and month: "2026-10-14" or "2026-10". */
  date?: string;
  /** The organization's own website; its name and logo on the card link to it. */
  website?: string;
  /** Link to a video or audio clip hosted elsewhere. */
  mediaUrl?: string;
  /** A photo from the event. */
  photo?: string;
  /** The organization's logo, shown when there is no photo. */
  logo?: string;
  /** A video clip shipped with the site, played on the card (see `bundledClips`). */
  clip?: string;
  /** Up to three featured engagements are shown above the catalog. */
  featured: boolean;
  approved: boolean;
};

const LOGOS = '/images/speaking';

// The first three are the deck's featured engagements. The podcast and the
// Morehouse entry are David's additions; the last eight are the organizations
// whose logos were on the previous site's speaking page, in that page's order.
// Talk titles are shown only where David supplied one — the rest are added in
// the admin as he recalls them.
export const engagements: Engagement[] = [
  {
    id: 'vistage',
    organization: 'Vistage',
    title: 'Value growth, valuation and exit readiness.',
    type: 'Speaking',
    website: 'https://www.vistage.com/',
    // The logo shown on the previous site's speaking page.
    logo: `${LOGOS}/vistage-logo.jpg`,
    featured: true,
    approved: true,
  },
  {
    id: 'national-salon-suites-conference',
    organization: 'National Salon Suites Conference',
    title: 'Exit Strategy and What It’s Worth.',
    type: 'Speaking',
    website: 'https://nationalsalonsuitesconference.com/',
    // A frame from the clip, cropped to the card's shape.
    photo: `${LOGOS}/nssc-clip-card.jpg`,
    clip: '/video/nssc-clip.mp4',
    featured: true,
    approved: true,
  },
  {
    id: 'atlanta-airport-chamber',
    organization: 'Atlanta Airport Chamber',
    title: 'What’s Keeping Your Business from Growing?',
    type: 'Speaking',
    website: 'https://airportchamber.com/',
    logo: `${LOGOS}/atl-airport-chamber-logo.jpg`,
    featured: true,
    approved: true,
  },
  {
    id: 'business-infrastructure-podcast',
    organization: 'Business Infrastructure Podcast',
    title: 'Episode 061: The One Thing You Need to Know About Exit Planning.',
    type: 'Podcast',
    // The episode's air date, from its page.
    date: '2019-09-01',
    website:
      'https://www.eqbsystems.com/podcast/061-the-one-thing-you-need-to-know-about-exit-planning-david-shavzin/',
    mediaUrl:
      'https://www.eqbsystems.com/podcast/061-the-one-thing-you-need-to-know-about-exit-planning-david-shavzin/',
    // The episode's artwork is all text, so it is shown whole, like a logo.
    logo: `${LOGOS}/business-infrastructure-podcast-061.webp`,
    featured: false,
    approved: true,
  },
  {
    id: 'morehouse-innovation-entrepreneurship-center',
    organization: 'Morehouse Innovation & Entrepreneurship Center',
    type: 'Speaking',
    website: 'https://miecenter.org/',
    // The page's opening photograph, cropped to the card's shape.
    photo: `${LOGOS}/miec-podium.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'georgia-association-of-business-brokers',
    organization: 'Georgia Association of Business Brokers',
    type: 'Speaking',
    website: 'https://www.gabb.org/',
    logo: `${LOGOS}/gabb-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'atlanta-bar-association',
    organization: 'Atlanta Bar Association',
    type: 'Speaking',
    website: 'https://www.atlantabar.org/',
    logo: `${LOGOS}/atlanta-bar-association-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'financial-planning-association',
    organization: 'Financial Planning Association',
    type: 'Speaking',
    website: 'https://www.financialplanningassociation.org/',
    logo: `${LOGOS}/fpa-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'exit-planning-exchange',
    organization: 'Exit Planning Exchange (XPX)',
    type: 'Speaking',
    website: 'https://www.exitplanningexchange.com/',
    // The national logo, without a chapter name.
    logo: `${LOGOS}/xpx-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'institute-of-management-consultants-usa',
    organization: 'Institute of Management Consultants USA',
    type: 'Speaking',
    website: 'https://www.imcusa.org/',
    logo: `${LOGOS}/imc-usa-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'naifa',
    organization: 'NAIFA',
    type: 'Speaking',
    website: 'https://www.naifa.org/',
    logo: `${LOGOS}/naifa-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'technology-association-of-georgia',
    organization: 'Technology Association of Georgia',
    type: 'Speaking',
    website: 'https://www.tagonline.org/',
    logo: `${LOGOS}/tag-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'georgia-society-of-cpas',
    organization: 'The Georgia Society of CPAs',
    type: 'Speaking',
    website: 'https://www.gscpa.org/',
    logo: `${LOGOS}/gscpa-logo.jpg`,
    featured: false,
    approved: true,
  },
];

// Video clips shipped with the site, by address.
//   poster  — the still shown before the clip plays.
//   picture — the width and height of the picture itself. The National Salon
//             Suites clip is an upright video delivered inside a wide frame with
//             black bars either side; the player shows this part only.
export const bundledClips: Record<string, { poster: string; picture: [number, number] }> = {
  '/video/nssc-clip.mp4': {
    poster: `${LOGOS}/nssc-clip-poster.jpg`,
    picture: [606, 1080],
  },
};

export const speakingTopics = [
  {
    title: 'Think like a buyer',
    copy: 'Build transferable value and reduce risk.',
  },
  {
    title: 'Exit strategy & M&A',
    copy: 'Understand options, preparation and the sale process.',
  },
  {
    title: 'Business valuation',
    copy: 'Understand what drives value and how buyers evaluate it.',
  },
];
