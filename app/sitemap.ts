import type { MetadataRoute } from 'next';
import { pagePath } from '@/lib/builtIn';
import { getPageIndex, getPostIndex } from '@/lib/cms';
import { routes, siteUrl } from '@/lib/site';

// Every public page and blog post, for search engines. (Whether they may index
// the site at all is decided in app/robots.ts.)
export const revalidate = 3600;

// The pages that are not built in the admin. Every other page comes from Pages there.
const FIXED_PAGES = [routes.blog, routes.assessment, routes.privacy, routes.terms];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, posts] = await Promise.all([getPageIndex(), getPostIndex()]);
  return [
    ...pages
      .filter((page) => !page.hidden)
      .map((page) => ({ url: `${siteUrl}${pagePath(page.slug)}`, lastModified: page.updatedAt })),
    ...FIXED_PAGES.map((path) => ({ url: `${siteUrl}${path}` })),
    ...posts.map((post) => ({ url: `${siteUrl}/${post.slug}/`, lastModified: post.updatedAt })),
  ];
}
