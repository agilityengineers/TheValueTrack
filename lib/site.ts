// Centralized site config: self-hosted images, page addresses, external links
// and contact details. Swap any of these here in one place.

import advisoryTeamImage from '@/public/images/advisory-team-meeting.jpg';
import davidHeadshotImage from '@/public/images/david-shavzin-headshot.jpg';
import davidSpeakingHeadshotImage from '@/public/images/david-shavzin-speaking-headshot.jpg';
import davidSpeakingImage from '@/public/images/david-shavzin-speaking.jpg';
import heroImage from '@/public/images/hero-owners-warehouse.jpg';
import leadershipTeamImage from '@/public/images/leadership-team-manufacturing.jpg';
import logoWhiteImage from '@/public/images/logo-white.png';
import logoImage from '@/public/images/logo.png';
import ownerAdvisorReviewImage from '@/public/images/owner-advisor-review.jpg';
import ownerReflectingImage from '@/public/images/owner-reflecting.jpg';
import ownersInConversationImage from '@/public/images/owners-in-conversation.jpg';

// All images are hosted with the site (nothing loads from the WordPress site).
// The six editorial photographs are the images from David's refresh deck,
// enlarged from 764px-wide copies — replace them with the full-size originals
// when they arrive. The headshot and the two speaking photos are David's own;
// the speaking ones are his full-size originals.
//
// Where each one is used, so no photo repeats within a page:
//   hero                  Home hero
//   advisoryTeam          Home philosophy · About advisory team
//   ownersInConversation  Home self-assessment · Business Exit owner readiness
//   leadershipTeam        Value Growth hero
//   ownerReflecting       Business Exit hero
//   ownerAdvisorReview    Business Valuation hero
//   davidSpeaking         Speaking & Media hero (at the Morehouse podium)
//   davidSpeakingHeadshot Speaking engagement cards with no photo or logo of their own
export const images = {
  logo: logoImage,
  // White version of the same logo for the navy footer.
  logoWhite: logoWhiteImage,
  hero: heroImage,
  advisoryTeam: advisoryTeamImage,
  ownersInConversation: ownersInConversationImage,
  leadershipTeam: leadershipTeamImage,
  ownerReflecting: ownerReflectingImage,
  ownerAdvisorReview: ownerAdvisorReviewImage,
  davidHeadshot: davidHeadshotImage,
  davidSpeaking: davidSpeakingImage,
  // David's default speaking headshot: a close-up with no organization's signage.
  davidSpeakingHeadshot: davidSpeakingHeadshotImage,
} as const;

// Page addresses match the current site exactly (trailing slash included).
export const routes = {
  home: '/',
  valueGrowth: '/value-building/',
  businessExit: '/sell-your-business/',
  exitOptions: '/sell-your-business/#options',
  exitApproached: '/sell-your-business/#approached',
  valuation: '/business-valuation/',
  about: '/about-us/',
  speaking: '/speaking/',
  faq: '/sell-business-faq/',
  blog: '/blog/',
  contact: '/contact-us/',
  assessment: '/assessment/',
  privacy: '/privacy/',
  terms: '/terms/',
} as const;

// The site's public address, for links that must be absolute (RSS feed, sitemap, search data).
export const siteUrl = 'https://getonthevaluetrack.com';

export const links = {
  linkedin: 'https://www.linkedin.com/in/davidshavzin/',
  // Weekly interview articles stay on the Insights platform.
  insights: 'https://insights.getonthevaluetrack.com',
  // Complimentary 30-minute conversation — the same link the current site uses.
  booking: 'https://calendly.com/david-getonthevaluetrack/30min',
} as const;

// ConvertBox shows the firm's promotional messages (pop-ups and banners) on the
// public pages; the messages themselves are set up in the ConvertBox dashboard.
// This is the account's embed ID, the same one the previous site used — it is
// part of every page's HTML, not a secret. Set it to '' to switch ConvertBox off.
// The Privacy Policy describes this tool: change the two together.
export const convertBoxId = '2a294b80-4878-4fcf-8b70-f0d12571057c';

export const phone = {
  display: '(770) 329-5224',
  href: 'tel:7703295224',
} as const;

export const email = {
  display: 'david@getonthevaluetrack.com',
  href: 'mailto:david@getonthevaluetrack.com',
} as const;

export const tagline = 'Strategy Today, A More Valuable Tomorrow.';

type NavLink = { label: string; href: string; external?: boolean };

// Header navigation (deck slide 5). Contact lives in the top bar and behind
// the "Schedule a Conversation" button so the six items fit at the larger size.
export const primaryNav: NavLink[] = [
  { label: 'Value Growth', href: routes.valueGrowth },
  { label: 'Business Exit & M&A', href: routes.businessExit },
  { label: 'Valuation', href: routes.valuation },
  { label: 'About', href: routes.about },
  { label: 'Speaking & Media', href: routes.speaking },
];

// "Blog" is David's own writing; "Insights" is the weekly interview series.
export const resourcesNav: NavLink[] = [
  { label: 'Blog', href: routes.blog },
  { label: 'FAQ', href: routes.faq },
  { label: 'Insights', href: links.insights, external: true },
];
