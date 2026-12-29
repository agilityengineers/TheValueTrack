import { withPayload } from '@payloadcms/next/withPayload';
import type { NextConfig } from 'next';
import path from 'path';
import { fileURLToPath } from 'url';
import { RETIRED_TOPICS } from './lib/blogTopics';

const dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '127.0.0.1',
    '*.replit.dev',
    ...(process.env.REPLIT_DEV_DOMAIN ? [process.env.REPLIT_DEV_DOMAIN] : []),
  ],
  // The current WordPress site serves every page and post with a trailing
  // slash (/value-building/, /your-company-is-losing-value/). Matching that
  // keeps each address identical after the move.
  trailingSlash: true,
  images: {
    localPatterns: [
      // Images uploaded through the admin.
      { pathname: '/api/media/file/**' },
      // Images bundled with the site (logo, photography).
      { pathname: '/_next/static/media/**' },
      // Images referenced by address from the admin's starting content.
      { pathname: '/images/**' },
      // Blog images kept at their original WordPress addresses.
      { pathname: '/wp-content/uploads/**' },
    ],
  },
  // Addresses from the WordPress site that have no page of their own here.
  // Every one is permanent, so search engines carry the old address's standing over.
  async redirects() {
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      // Category pages are now topic filters on the blog, under new names. Two
      // categories were already renamed on the old site; posts still link to them.
      ...[
        ...RETIRED_TOPICS,
        { slug: 'exit-succession', to: 'value-growth-exit-planning' },
        { slug: 'business-process-improvement-iso', to: 'value-growth-exit-planning' },
      ].flatMap(({ slug, to: topic }) => {
        const destination = topic ? `/blog/?topic=${topic}` : '/blog/';
        return [to(`/category/${slug}/`, destination), to(`/category/${slug}/page/:page/`, destination)];
      }),
      to('/category/:slug/page/:page/', '/blog/'),
      to('/category/:slug/', '/blog/'),
      to('/blog/page/:page/', '/blog/'),
      to('/tag/:slug/', '/blog/'),
      to('/author/:name/', '/about-us/'),
      to('/comments/feed/', '/feed/'),
      // The blog's earlier address; 27 links inside older posts still point to it.
      to('/exit-succession-planning-ideas/', '/blog/'),
      // Posts whose address changed on the old site, and posts retired from it,
      // that other posts still link to.
      to(
        '/business-merger-a-strategic-growth-and-an-exit-strategy/',
        '/business-merger-strategic-growth-tool-and-an-exit-strategy/',
      ),
      to(
        '/business-process-improvement-grew-revenue-by-seventy-a-client-case-study/',
        '/business-process-improvement-grew-revenue-by-70-a-client-case-study/',
      ),
      to('/during-post-crisis-preserving-rebuilding-growing-business-value/', '/blog/'),
      to('/how-does-iso-9000-help-grow-sales-and-increase-profitability/', '/blog/'),
      to('/winning-a-national-contract-with-iso-9000/', '/blog/'),
      // Stray pages.
      to('/speaker-contact/', '/speaking/#inquire'),
      to('/sample-page/', '/'),
      to('/retiredhome/', '/'),
    ];
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    };
    return webpackConfig;
  },
  turbopack: {
    root: path.resolve(dirname),
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
