import type { Metadata } from 'next';
import CmsPage, { cmsPageMetadata } from '@/components/CmsPage';

// Contact (deck slides 51–52). Its sections, wording and search-engine
// fields are edited in the admin: Pages. The page it ships with is in
// lib/pages/builtIn.ts, and is what shows if the database cannot be reached.

// Refresh from the admin at most every five minutes; publishing there also refreshes it at once.
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => cmsPageMetadata('contact-us');

export default function Page() {
  return <CmsPage slug="contact-us" />;
}
