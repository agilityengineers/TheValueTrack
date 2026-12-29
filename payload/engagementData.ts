import type { Engagement } from '../lib/speaking';

// Where only a year is known the date is stored as January 1, and where only a
// year and month, as the 1st; the website shows the year alone. Midday rather
// than midnight, so the admin shows the same day in every American time zone.
const storedDate = (date?: string) => (date ? `${`${date}-01-01`.slice(0, 10)}T12:00:00.000Z` : undefined);

/** An engagement from lib/speaking.ts as the admin stores it. */
export const engagementData = (item: Engagement) => ({
  organization: item.organization,
  title: item.title,
  type: item.type,
  date: storedDate(item.date),
  website: item.website,
  mediaUrl: item.mediaUrl,
  bundledPhoto: item.photo,
  bundledLogo: item.logo,
  bundledClip: item.clip,
  featured: item.featured,
  visible: item.approved,
});
