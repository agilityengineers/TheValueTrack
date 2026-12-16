// Content for the Speaking & Media page (app/speaking). Copy is sourced from
// the live site's speaking page and the organizations' own sites — no invented
// facts. Swap photos, the video clip, logos, and links here in one place.

import type { StaticImageData } from 'next/image';

import podcastCover from '@/public/speaking/business-infrastructure-podcast-061.webp';
import miecPhoto from '@/public/speaking/david-shavzin-miec.jpg';
import headshot from '@/public/speaking/david-shavzin-speaking.jpg';
import abaLogo from '@/public/speaking/logos/atlanta-bar-association.png';
import podcastLogo from '@/public/speaking/logos/business-infrastructure-podcast.png';
import fpaLogo from '@/public/speaking/logos/fpa.png';
import gabbLogo from '@/public/speaking/logos/gabb.png';
import gscpaLogo from '@/public/speaking/logos/gscpa.png';
import imcLogo from '@/public/speaking/logos/imc-usa.png';
import miecLogo from '@/public/speaking/logos/miec-white.png';
import naifaLogo from '@/public/speaking/logos/naifa.png';
import nsscLogo from '@/public/speaking/logos/nssc.png';
import taacLogo from '@/public/speaking/logos/taac.png';
import tagLogo from '@/public/speaking/logos/tag.png';
import vistageLogo from '@/public/speaking/logos/vistage.png';
import xpxLogo from '@/public/speaking/logos/xpx.svg';

/* ---- Speaker ---- */

export const speaker = {
  name: 'David Shavzin',
  role: 'Founder, The Value Track',
  // Default speaking headshot.
  headshot,
  headshotAlt: 'David Shavzin smiling at a podium, holding a microphone',
};

/* ---- Topics (verbatim from the live speaking page) ---- */

export type Topic = { title: string; audience: string };

export const topics: Topic[] = [
  {
    title: 'Critical Path: From Value Creation to the Closing Table',
    audience: 'Owners & advisors',
  },
  { title: 'Business Valuation — Realities and Myths', audience: 'Owners & advisors' },
  { title: 'Building Your Exit Strategy Advisory Team', audience: 'Owners & advisors' },
  { title: 'The Transaction Process', audience: 'Owners & advisors' },
  {
    title: 'How to Have the Conversation with Your Clients',
    audience: 'For professional advisors',
  },
];

/* ---- Featured engagements & media ---- */

const SITES = {
  miec: 'https://miecenter.org/',
  nssc: 'https://nationalsalonsuitesconference.com/',
  podcastEpisode:
    'https://www.eqbsystems.com/podcast/061-the-one-thing-you-need-to-know-about-exit-planning-david-shavzin/',
} as const;

export const featured = {
  nssc: {
    kicker: 'Conference · Video',
    name: 'National Salon Suites Conference',
    blurb: 'David on stage at the National Salon Suites Conference. Clip: NSSC26 · Atlanta, Georgia.',
    href: SITES.nssc,
    linkLabel: 'Visit NSSC',
    // The clip is a vertical (9:16) video delivered inside a 16:9 frame with
    // black side bars; components/speaking/VideoClip.tsx crops the bars in CSS.
    video: '/speaking/nssc-clip.mp4',
    // Poster frame taken from the clip itself (6.4s in).
    poster: '/speaking/nssc-clip-poster.jpg',
  },
  miec: {
    kicker: 'Speaking Engagement',
    name: 'Morehouse Innovation & Entrepreneurship Center',
    blurb: 'David at the podium for the Morehouse Innovation & Entrepreneurship Center (MIEC).',
    href: SITES.miec,
    linkLabel: 'Visit MIEC',
    photo: miecPhoto,
    photoAlt:
      'David Shavzin speaking at a lectern draped with a Morehouse Innovation & Entrepreneurship Center banner',
  },
  podcast: {
    kicker: 'Podcast · Episode 061',
    show: 'Business Infrastructure: Curing Back Office Blues',
    name: 'The One Thing You Need to Know About… Exit Planning',
    blurb:
      'On the Business Infrastructure podcast, David defines what an exit plan is — and the people, processes, and tools needed to create and update it.',
    href: SITES.podcastEpisode,
    linkLabel: 'Listen to the Episode',
    cover: podcastCover,
    coverAlt:
      'Business Infrastructure podcast, Season 5, Episode #061: The One Thing You Need to Know About… Exit Planning, with David Shavzin',
  },
};

/* ---- Logo wall — every logo links back to the organization's website ---- */

export type Organization = {
  name: string;
  href: string;
  logo: StaticImageData;
  /** Background plate for logos that are only supplied in white. */
  plate?: string;
};

export const organizations: Organization[] = [
  { name: 'Georgia Association of Business Brokers', href: 'https://www.gabb.org/', logo: gabbLogo },
  { name: 'Atlanta Bar Association', href: 'https://www.atlantabar.org/', logo: abaLogo },
  {
    name: 'Financial Planning Association',
    href: 'https://www.financialplanningassociation.org/',
    logo: fpaLogo,
  },
  // National XPX logo (no chapter name), from exitplanningexchange.com.
  { name: 'XPX — Exit Planning Exchange', href: 'https://www.exitplanningexchange.com/', logo: xpxLogo },
  { name: 'IMC USA — Institute of Management Consultants', href: 'https://www.imcusa.org/', logo: imcLogo },
  { name: 'NAIFA', href: 'https://www.naifa.org/', logo: naifaLogo },
  { name: 'TAG — Technology Association of Georgia', href: 'https://www.tagonline.org/', logo: tagLogo },
  { name: 'Vistage', href: 'https://www.vistage.com/', logo: vistageLogo },
  { name: 'The Georgia Society of CPAs', href: 'https://www.gscpa.org/', logo: gscpaLogo },
  {
    name: 'MIEC — Morehouse Innovation & Entrepreneurship Center',
    href: SITES.miec,
    logo: miecLogo,
    // MIEC publishes its logo in white; this is the maroon from its own site.
    plate: '#5e001b',
  },
  { name: 'NSSC — National Salon Suites Conference', href: SITES.nssc, logo: nsscLogo },
  { name: 'TAAC — The ATL Airport Chamber', href: 'https://airportchamber.com/', logo: taacLogo },
  {
    name: 'Business Infrastructure Podcast — Episode 061 with David Shavzin',
    href: SITES.podcastEpisode,
    logo: podcastLogo,
  },
];
