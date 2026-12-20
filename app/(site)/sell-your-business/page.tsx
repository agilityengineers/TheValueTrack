import type { Metadata } from 'next';
import CmsPage, { cmsPageMetadata } from '@/components/CmsPage';

// Business Exit & M&A (deck slides 19–24). Its sections, wording and search-engine
// fields are edited in the admin: Pages. The page it ships with is in
// lib/pages/builtIn.ts, and is what shows if the database cannot be reached.

// Refresh from the admin at most every five minutes; publishing there also refreshes it at once.
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => cmsPageMetadata('sell-your-business');

export default function Page() {
  return <CmsPage slug="sell-your-business" />;
}
