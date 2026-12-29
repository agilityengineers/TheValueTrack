import type { CollectionConfig, PayloadRequest, Where } from 'payload';
import { SYSTEM_PAGE_SLUGS } from '../../lib/builtIn';
import { richTextToPlain } from '../../lib/richText';
import { isLoggedIn } from '../access';
import { revalidatePaths } from '../hooks/revalidate';
import { RESERVED_SLUGS, slugify } from '../slugs';

// A post lives at the top level of the address (getonthevaluetrack.com/post-slug/),
// beside the site's pages, so its slug must not be one of theirs.
const PAGE_SLUGS = new Set<string>(SYSTEM_PAGE_SLUGS);

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Blog post', plural: 'Blog posts' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', '_status'],
    group: 'Blog',
    description:
      'David’s own writing. Save a draft at any time; a post appears on the site once it is published and its date has arrived. The three newest posts lead the blog page, unless others are chosen under Blog front page.',
  },
  defaultSort: '-publishedAt',
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
  access: {
    // Visitors see published posts whose date has arrived. Signed-in people see everything.
    read: ({ req }) => {
      if (req.user) return true;
      const published: Where = {
        and: [
          { _status: { equals: 'published' } },
          { publishedAt: { less_than_equal: new Date().toISOString() } },
        ],
      };
      return published;
    },
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'excerpt',
      type: 'textarea',
      admin: {
        description:
          'One or two sentences shown on the blog page and in search results. Left blank, the start of the post is used.',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Shown at the top of the post and on its card.' },
    },
    {
      // Imported posts keep the image file from the original site, at its original address.
      name: 'bundledImage',
      label: 'Image from the original site',
      type: 'text',
      admin: {
        readOnly: true,
        condition: (data) => Boolean(data?.bundledImage),
        description: 'Used when no featured image is chosen above.',
      },
    },
    // Its size, so the page can reserve the right space before the image loads.
    { name: 'bundledImageWidth', type: 'number', admin: { hidden: true } },
    { name: 'bundledImageHeight', type: 'number', admin: { hidden: true } },
    { name: 'content', type: 'richText', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'The post’s address: getonthevaluetrack.com/slug/. Left blank, it is made from the title. Changing it later breaks existing links.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (typeof value === 'string' && value.trim()) return slugify(value);
            if (typeof data?.title === 'string') return slugify(data.title);
            return value;
          },
        ],
      },
      validate: async (value: unknown, { req, event }: { req: PayloadRequest; event?: string }) => {
        if (typeof value !== 'string' || !value) return 'A post needs an address.';
        if (RESERVED_SLUGS.has(value) || PAGE_SLUGS.has(value)) return `“${value}” is already the address of a page on the site.`;
        // Looked up when saving, not on every keystroke.
        if (event === 'onChange') return true;
        const page = await req.payload.count({ collection: 'pages', where: { slug: { equals: value } }, req });
        if (page.totalDocs) return `“${value}” is already the address of a page on the site.`;
        return true;
      },
    },
    {
      name: 'publishedAt',
      label: 'Publish date',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
        description: 'Set a future date to schedule the post.',
      },
    },
    {
      // Replaced by the Blog front page screen, which sets the three articles and
      // their order. Kept, hidden, so the posts ticked before it existed are known:
      // they become its first three rows (payload/seed.ts).
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { hidden: true },
    },
    {
      name: 'topics',
      type: 'relationship',
      relationTo: 'topics',
      hasMany: true,
      admin: { position: 'sidebar', description: 'The first one is shown on the post’s card. Drag to reorder.' },
    },
    {
      name: 'author',
      type: 'text',
      defaultValue: 'David Shavzin',
      admin: { position: 'sidebar' },
    },
    {
      name: 'seo',
      label: 'Search engines',
      type: 'group',
      admin: { description: 'Optional. Left blank, the title and excerpt are used.' },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
    // The post's title, excerpt and words without formatting, kept up to date on every
    // save so the blog's search box can look inside posts, not only at their titles.
    { name: 'searchText', type: 'textarea', admin: { hidden: true } },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data?.content) {
          data.searchText = [data.title, data.excerpt, richTextToPlain(data.content)].filter(Boolean).join('\n');
        }
        return data;
      },
    ],
    afterChange: [
      ({ doc, previousDoc, req }) => {
        const paths = ['/', '/blog/', '/feed/', `/${doc.slug}/`];
        if (previousDoc?.slug && previousDoc.slug !== doc.slug) paths.push(`/${previousDoc.slug}/`);
        revalidatePaths(req, paths);
        return doc;
      },
    ],
    afterDelete: [({ doc, req }) => revalidatePaths(req, ['/', '/blog/', '/feed/', `/${doc.slug}/`])],
  },
};
