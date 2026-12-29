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
import { defaultSiteSettings, telHref } from './siteDefaults';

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

// Addresses, outside links and the tagline live in lib/siteDefaults.ts, which the
// admin's start-up can read too; they are re-exported here for the site's own code.
export { links, routes, tagline } from './siteDefaults';

// The site's public address, for links that must be absolute (RSS feed, sitemap, search data).
export const siteUrl = 'https://getonthevaluetrack.com';

// ConvertBox shows the firm's promotional messages (pop-ups and banners) on the
// public pages; the messages themselves are set up in the ConvertBox dashboard.
// This is the account's embed ID, the same one the previous site used — it is
// part of every page's HTML, not a secret. Set it to '' to switch ConvertBox off.
// The Privacy Policy describes this tool: change the two together.
export const convertBoxId = '2a294b80-4878-4fcf-8b70-f0d12571057c';

// Google Tag Manager, carried over from the previous site. The container holds one
// tag, Google Analytics. It loads only on the live site (components/TagManager.tsx).
// Set it to '' to switch it off. The Privacy Policy describes this tool: change
// the two together.
export const tagManagerId = 'GTM-KJDN5GX4';

// The contact details the site ships with. Pages read the current ones from the
// admin (Site settings, through lib/cms.ts); these are for the few places that
// state them in fixed text, such as the legal pages.
export const phone = {
  display: defaultSiteSettings.phone,
  href: telHref(defaultSiteSettings.phone),
} as const;

export const email = {
  display: defaultSiteSettings.email,
  href: `mailto:${defaultSiteSettings.email}`,
} as const;
