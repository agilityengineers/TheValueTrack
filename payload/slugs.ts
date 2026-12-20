// Addresses the site already uses for something other than an editable page or a
// blog post. Pages and posts both live at the top level of the address
// (getonthevaluetrack.com/slug/), so neither may take one of these.
export const RESERVED_SLUGS = new Set([
  'blog',
  'assessment',
  'privacy',
  'terms',
  'admin',
  'api',
  'preview',
  'category',
  'tag',
  'author',
  'feed',
  'images',
  'video',
  'media',
  'wp-content',
  'sitemap.xml',
  'robots.txt',
]);

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}
