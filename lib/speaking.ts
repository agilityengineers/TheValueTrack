import type { StaticImageData } from 'next/image';
import vistageLogo from '@/public/images/speaking/vistage-logo.jpg';

// Speaking & Media content (deck slides 37–39).
//
// An engagement appears on the site only when it is marked `approved: true`.
// The three below are the deck's featured engagements, approved for use as the
// deck states them. Add David's fuller list here as he assembles it.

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
  title: string;
  type: EngagementType;
  /** ISO date, or year and month: "2026-10-14" or "2026-10". */
  date?: string;
  /** Link to a video or audio clip. */
  mediaUrl?: string;
  /** A photo from the event. */
  photo?: StaticImageData;
  /** The organization's logo, shown when there is no photo. */
  logo?: StaticImageData;
  /** Up to three featured engagements are shown above the catalog. */
  featured: boolean;
  approved: boolean;
};

export const engagements: Engagement[] = [
  {
    id: 'vistage',
    organization: 'Vistage',
    title: 'Value growth, valuation and exit readiness.',
    type: 'Speaking',
    // The logo shown on the current site's speaking page.
    logo: vistageLogo,
    featured: true,
    approved: true,
  },
  {
    id: 'national-salon-suites-conference',
    organization: 'National Salon Suites Conference',
    title: 'Exit Strategy and What It’s Worth.',
    type: 'Speaking',
    featured: true,
    approved: true,
  },
  {
    id: 'atlanta-airport-chamber',
    organization: 'Atlanta Airport Chamber',
    title: 'What’s Keeping Your Business from Growing?',
    type: 'Speaking',
    featured: true,
    approved: true,
  },
];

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

/** Engagements that may be shown. `preview` includes unapproved ones, for design review only. */
export function visibleEngagements(preview = false): Engagement[] {
  return engagements.filter((item) => preview || item.approved);
}
