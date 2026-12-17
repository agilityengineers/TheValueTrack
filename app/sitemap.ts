import type { MetadataRoute } from 'next';
import { getPostIndex } from '@/lib/cms';
import { routes, siteUrl } from '@/lib/site';

// Every public page and blog post, for search engines. (Whether they may index
// the site at all is decided in app/robots.ts.)
export const revalidate = 3600;

const PAGES = [
  routes.home,
  routes.valueGrowth,
  routes.businessExit,
  routes.valuation,
  routes.about,
  routes.speaking,
  routes.faq,
  routes.blog,
  routes.assessment,
  routes.contact,
  routes.privacy,
  routes.terms,
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPostIndex();
  return [
    ...PAGES.map((path) => ({ url: `${siteUrl}${path}` })),
    ...posts.map((post) => ({ url: `${siteUrl}/${post.slug}/`, lastModified: post.updatedAt })),
  ];
}
