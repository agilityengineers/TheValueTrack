// The photographs and icons that ship with the site, by name. The admin offers
// these names in its pickers and the site turns them into the real files
// (lib/site.ts, components/icons.tsx).
//
// This file imports nothing, so the admin's start-up and command-line tools can
// read it as well as the site.

export const BUILT_IN_IMAGES = [
  { value: 'hero', label: 'Owners in a warehouse (home hero)' },
  { value: 'advisoryTeam', label: 'Owners and advisors around a table' },
  { value: 'ownersInConversation', label: 'Two owners in conversation' },
  { value: 'leadershipTeam', label: 'Leadership team on a manufacturing floor' },
  { value: 'ownerReflecting', label: 'Owner looking out of an office window' },
  { value: 'ownerAdvisorReview', label: 'Owner and advisor reviewing a document' },
  { value: 'davidHeadshot', label: 'David Shavzin — headshot' },
  { value: 'davidSpeaking', label: 'David Shavzin — speaking at a podium' },
  { value: 'davidSpeakingHeadshot', label: 'David Shavzin — speaking headshot' },
] as const;

export type BuiltInImage = (typeof BUILT_IN_IMAGES)[number]['value'];

export const ICONS = [
  { value: 'chart', label: 'Chart' },
  { value: 'award', label: 'Award' },
  { value: 'users', label: 'People' },
  { value: 'calendar', label: 'Calendar' },
  { value: 'trendingUp', label: 'Rising line' },
  { value: 'compass', label: 'Compass' },
  { value: 'inboundOffer', label: 'Incoming offer' },
  { value: 'briefcase', label: 'Briefcase' },
  { value: 'eye', label: 'Eye' },
  { value: 'target', label: 'Target' },
  { value: 'check', label: 'Check mark' },
  { value: 'phone', label: 'Phone' },
  { value: 'mail', label: 'Envelope' },
] as const;

export type IconName = (typeof ICONS)[number]['value'];

/** The pages that ship with the site, by address. Their addresses are fixed. */
export const SYSTEM_PAGE_SLUGS = [
  'home',
  'value-building',
  'sell-your-business',
  'business-valuation',
  'about-us',
  'speaking',
  'sell-business-faq',
  'contact-us',
] as const;

/** A page's address on the site: the home page is "/", every other page "/its-slug/". */
export const pagePath = (slug: string) => (slug === 'home' ? '/' : `/${slug}/`);
