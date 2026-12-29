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
  /** ISO date, or as much of it as is known: "2026-10-14", "2026-10" or "2026". The card shows the year. */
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

// The list David supplied on December 21, 2026: his organizations, years and talk
// titles, word for word, newest first. The two without a title (the Georgia
// Association of Business Brokers and The Georgia Society of CPAs) are his too.
// Three entries have no logo yet, so their cards show his speaking headshot.
export const engagements: Engagement[] = [
  {
    id: 'vistage',
    organization: 'Vistage',
    title: 'Think Like a Buyer. Maximize Your Business Value. Plan Your Exit.',
    type: 'Speaking',
    date: '2026',
    website: 'https://www.vistage.com/',
    // The logo shown on the previous site's speaking page.
    logo: `${LOGOS}/vistage-logo.jpg`,
    featured: true,
    approved: true,
  },
  {
    id: 'morehouse-innovation-entrepreneurship-center',
    organization: 'Morehouse Innovation & Entrepreneurship Center (MIEC)',
    title: 'Financial Readiness: Capital Strategy and Exit Planning… Company Value',
    type: 'Speaking',
    date: '2026',
    website: 'https://miecenter.org/',
    // The page's opening photograph, cropped to the card's shape.
    photo: `${LOGOS}/miec-podium.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'national-salon-suites-conference',
    organization: 'National Salon Suites Conference',
    title: 'Think Like a Buyer. Maximize Your Business Value. Plan Your Exit.',
    type: 'Speaking',
    date: '2026',
    website: 'https://nationalsalonsuitesconference.com/',
    // A frame from the clip, cropped to the card's shape.
    photo: `${LOGOS}/nssc-clip-card.jpg`,
    clip: '/video/nssc-clip.mp4',
    featured: true,
    approved: true,
  },
  {
    id: 'atlanta-airport-chamber',
    organization: 'The ATL Airport Chamber',
    title: 'What’s Keeping Your Business from Growing?',
    type: 'Speaking',
    date: '2026',
    website: 'https://airportchamber.com/',
    logo: `${LOGOS}/atl-airport-chamber-logo.jpg`,
    featured: true,
    approved: true,
  },
  {
    id: 'georgia-micro-enterprise-network',
    organization: 'Georgia Micro Enterprise Network',
    title: 'A Roadmap to a Successful Sale, From Evaluation to Closing',
    type: 'Speaking',
    date: '2026',
    featured: false,
    approved: true,
  },
  {
    id: 'exit-planning-exchange',
    organization: 'Exit Planning Exchange (XPX)',
    title: 'Engaging the Owner on the Exit Topic Before it Becomes Urgent',
    type: 'Speaking',
    date: '2025',
    website: 'https://www.exitplanningexchange.com/',
    // The national logo, without a chapter name.
    logo: `${LOGOS}/xpx-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'exit-planning-exchange-atlanta',
    organization: 'Exit Planning Exchange Atlanta (XPX)',
    title: 'The Win-Win of the Collaborative Advisory Approach',
    type: 'Speaking',
    date: '2025',
    website: 'https://www.exitplanningexchange.com/',
    logo: `${LOGOS}/xpx-logo.jpg`,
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
    organization: 'Atlanta Bar Association (SPSF)',
    title: 'Yes, You Can Build Your Firm to Sell',
    type: 'Speaking',
    date: '2024',
    website: 'https://www.atlantabar.org/',
    logo: `${LOGOS}/atlanta-bar-association-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'xpx-atlanta-exit-expo',
    organization: 'XPX Atlanta Exit Expo Conference',
    title: 'The Power of Collaborative Advisory Teams.',
    type: 'Speaking',
    date: '2024',
    website: 'https://www.exitplanningexchange.com/',
    logo: `${LOGOS}/xpx-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'vistage-2024',
    organization: 'Vistage',
    title: 'Business Valuation Reality… What is My Company Worth and Why?',
    type: 'Speaking',
    date: '2024',
    website: 'https://www.vistage.com/',
    logo: `${LOGOS}/vistage-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'shrm',
    organization: 'Society for Human Resource Management (SHRM)',
    title: 'Maximizing Business Value Through Your People… The human capital side of selling your business.',
    type: 'Speaking',
    date: '2024',
    website: 'https://www.shrm.org/',
    featured: false,
    approved: true,
  },
  {
    id: 'financial-planning-association',
    organization: 'Financial Planning Association of Georgia (FPA)',
    title: 'Exit, Succession, Transition, Retirement Planning',
    type: 'Speaking',
    date: '2024',
    website: 'https://www.financialplanningassociation.org/',
    logo: `${LOGOS}/fpa-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'naifa-georgia',
    organization: 'NAIFA Georgia',
    title: 'Working Toward a Successful Business Exit in Times of Crisis.',
    type: 'Speaking',
    date: '2020',
    website: 'https://ga.naifa.org/',
    logo: `${LOGOS}/naifa-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'institute-of-management-consultants-usa',
    organization: 'Institute of Management Consultants (IMC) National Conference',
    title: 'Riding the Wealth Transfer Wave - Helping Clients Maximize Their Exit.',
    type: 'Speaking',
    date: '2019',
    website: 'https://www.imcusa.org/',
    logo: `${LOGOS}/imc-usa-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'business-infrastructure-podcast',
    organization: 'Business Infrastructure Podcast',
    title: 'The One Thing You Need to Know About Exit Planning',
    type: 'Podcast',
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
    id: 'technology-association-of-georgia',
    organization: 'Technology Association of Georgia (TAG) CFO Finance Roundtable',
    title: 'Business Valuation and its Critical Drivers',
    type: 'Speaking',
    date: '2018',
    website: 'https://www.tagonline.org/',
    logo: `${LOGOS}/tag-logo.jpg`,
    featured: false,
    approved: true,
  },
  {
    id: 'naifa',
    organization: 'NAIFA',
    title: 'Exit Planning Success.',
    type: 'Speaking',
    date: '2015',
    website: 'https://www.naifa.org/',
    logo: `${LOGOS}/naifa-logo.jpg`,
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
  {
    id: 'rotary-clubs',
    organization: 'Rotary Clubs',
    title: 'Exit Planning Success',
    type: 'Speaking',
    website: 'https://www.rotary.org/',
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

// The five signature talks on David's speaking one-sheet, word for word.
export const speakingTopics = [
  {
    title: 'Think Like a Buyer: Maximize the Value of Your Life’s Work',
    copy: 'Discover what makes a business attractive to buyers, identify what is limiting its value, and make better strategic decisions today - regardless of when you plan to sell.',
  },
  {
    title: 'Exit Planning Is Good Business Strategy',
    copy: 'Understand why every business owner needs an exit strategy, explore succession and ownership transition options, and take practical steps today to create more choices for tomorrow.',
  },
  {
    title: 'What Would a Buyer Pay for Your Business?',
    copy: 'Separate valuation myths from reality, understand how buyers determine what they will pay, and identify the key financial and nonfinancial factors that influence business value.',
  },
  {
    title: 'Selling Your Business: What No One Tells You',
    copy: 'Gain an insider’s perspective on the business sale process, understand what buyers expect, and learn how to avoid costly mistakes and achieve a successful transaction.',
  },
  {
    title: 'Better Sale Outcomes Require the Right Advisory Team',
    copy: 'Learn how to build and leverage a collaborative team of business, financial, legal, tax, and subject matter expert advisors well before a sale to maximize value and improve transaction outcomes.',
  },
];

/** David's one-sheet: the five talks, his biography and how to book him. */
export const speakingOneSheet = '/files/value-track-speaking-flyer.pdf';
