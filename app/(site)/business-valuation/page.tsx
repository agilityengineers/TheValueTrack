import type { Metadata } from 'next';
import CmsPage, { cmsPageMetadata } from '@/components/CmsPage';

// Business Valuation (deck slides 26–29). Its sections, wording and search-engine
// fields are edited in the admin: Pages. The page it ships with is in
// lib/pages/builtIn.ts, and is what shows if the database cannot be reached.

// Refresh from the admin at most every five minutes; publishing there also refreshes it at once.
export const revalidate = 300;

export const generateMetadata = (): Promise<Metadata> => cmsPageMetadata('business-valuation');

export default function Page() {
  return <CmsPage slug="business-valuation" />;
}
