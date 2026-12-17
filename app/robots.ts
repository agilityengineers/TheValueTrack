import type { MetadataRoute } from 'next';

// Staging and previews tell search engines to stay out. Set ALLOW_INDEXING=true
// on the production deployment at launch (see also the robots meta tag in
// app/(site)/layout.tsx).
export default function robots(): MetadataRoute.Robots {
  const allowIndexing = process.env.ALLOW_INDEXING === 'true';
  return {
    rules: allowIndexing ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
  };
}
