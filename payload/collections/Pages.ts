import type { CollectionConfig, PayloadRequest, Where } from 'payload';
import { pagePath, SYSTEM_PAGE_SLUGS } from '../../lib/builtIn';
import { isLoggedIn } from '../access';
import { pageBlocks } from '../blocks';
import { revalidatePaths } from '../hooks/revalidate';
import { RESERVED_SLUGS, slugify } from '../slugs';

const SYSTEM = new Set<string>(SYSTEM_PAGE_SLUGS);

type PageDoc = { slug?: string | null; system?: boolean | null; _status?: string | null };

// Where the site shows a page while it is being edited: the preview route signs
// the editor in to draft mode, then sends them on to the page itself.
const previewUrl = (slug?: string | null) =>
  slug ? `/api/preview/?path=${encodeURIComponent(pagePath(slug))}` : null;

// The site's pages. Each is a list of sections ("blocks") in the order they
// appear. The pages that shipped with the site are loaded here on first start
// (lib/pages/builtIn.ts) and keep their addresses; new pages can be added freely
// and appear at getonthevaluetrack.com/their-address/.
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    group: 'Website',
    description:
      'Every page of the site, built from sections. Open a page to change its words, pictures and the order of its sections; changes are saved as a draft and go live when you press Publish.',
    preview: (doc) => previewUrl((doc as PageDoc)?.slug),
    livePreview: {
      url: ({ data }) => previewUrl((data as PageDoc)?.slug) ?? '/',
      breakpoints: [
        { name: 'phone', label: 'Phone', width: 390, height: 780 },
        { name: 'tablet', label: 'Tablet', width: 834, height: 1112 },
        { name: 'desktop', label: 'Desktop', width: 1440, height: 900 },
      ],
    },
  },
  defaultSort: 'title',
  versions: {
    // A draft is saved as you type, so the preview beside the form keeps up and
    // nothing is lost; visitors see only what has been published.
    drafts: { autosave: { interval: 1200 } },
    maxPerDoc: 30,
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      const published: Where = { _status: { equals: 'published' } };
      return published;
    },
    create: isLoggedIn,
    update: isLoggedIn,
    // The pages the site shipped with cannot be deleted: the navigation, the
    // footer and other pages link to them.
    delete: ({ req }) => {
      if (!req.user) return false;
      const removable: Where = { system: { not_equals: true } };
      return removable;
    },
  },
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'The page’s name in this admin and, unless set otherwise below, in search results.' } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Sections',
          description: 'The page, top to bottom. Drag a section by its handle to move it; use the ⋯ menu to duplicate or remove it.',
          fields: [
            {
              name: 'layout',
              label: 'Sections',
              type: 'blocks',
              labels: { singular: 'Section', plural: 'Sections' },
              blocks: pageBlocks,
              admin: { initCollapsed: true },
            },
          ],
        },
        {
          label: 'Search engines',
          description: 'How the page is listed by Google and when it is shared. All optional.',
          fields: [
            {
              name: 'seo',
              label: false,
              type: 'group',
              fields: [
                {
                  name: 'title',
                  label: 'Search title',
                  type: 'text',
                  admin: { description: 'Left blank, the page’s title is used. About 60 characters shows in full.' },
                },
                {
                  name: 'fullTitle',
                  label: 'Use this title exactly',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: { description: 'Unticked, “ | The Value Track” is added after the title.' },
                },
                {
                  name: 'description',
                  label: 'Search description',
                  type: 'textarea',
                  admin: { description: 'One or two sentences. About 155 characters shows in full.' },
                },
                {
                  name: 'hidden',
                  label: 'Keep this page out of search engines',
                  type: 'checkbox',
                  defaultValue: false,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'slug',
      label: 'Address',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'getonthevaluetrack.com/address/. Left blank, it is made from the title. The addresses of the site’s original pages are fixed, so existing links and search results keep working.',
      },
      access: {
        // A page that shipped with the site keeps its address.
        update: ({ doc }) => !(doc as PageDoc | undefined)?.system,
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
      validate: async (
        value: unknown,
        { req, id, event }: { req: PayloadRequest; id?: number | string; event?: string },
      ) => {
        if (typeof value !== 'string' || !value) return 'A page needs an address.';
        if (RESERVED_SLUGS.has(value)) return `“${value}” is already used by another part of the site.`;
        // Looked up when saving, not on every keystroke.
        if (event === 'onChange') return true;
        if (SYSTEM.has(value)) {
          // The original pages own their addresses; the first-run seed creates them.
          const own = id
            ? await req.payload.count({
                collection: 'pages',
                where: { and: [{ id: { equals: id } }, { system: { equals: true } }] },
                req,
              })
            : { totalDocs: 0 };
          if (!own.totalDocs && !req.context?.seedingPages) {
            return `“${value}” is the address of one of the site’s original pages.`;
          }
        }
        const post = await req.payload.count({ collection: 'posts', where: { slug: { equals: value } }, req });
        if (post.totalDocs) return `A blog post already lives at /${value}/. Choose a different address.`;
        return true;
      },
    },
    {
      // Marks the pages that shipped with the site. Set only by the first-run seed.
      name: 'system',
      type: 'checkbox',
      defaultValue: false,
      access: { create: () => false, update: () => false },
      admin: { hidden: true },
    },
  ],
  hooks: {
    afterChange: [
      ({ doc, previousDoc, req }) => {
        // A draft changes nothing visitors can see.
        if (doc._status !== 'published' && previousDoc?._status !== 'published') return doc;
        const paths = [pagePath(doc.slug), '/sitemap.xml'];
        if (previousDoc?.slug && previousDoc.slug !== doc.slug) paths.push(pagePath(previousDoc.slug));
        revalidatePaths(req, paths);
        return doc;
      },
    ],
    afterDelete: [({ doc, req }) => revalidatePaths(req, [pagePath(doc.slug), '/sitemap.xml'])],
  },
};
