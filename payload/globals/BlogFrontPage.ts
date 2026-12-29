import type { GlobalConfig } from 'payload';
import { anyone, isLoggedIn } from '../access';
import { revalidatePaths } from '../hooks/revalidate';

export const FRONT_PAGE_SLOTS = 3;

// The three articles that lead the blog page, in the order chosen here. It replaces
// the "Featured" tick box on each post, which could only nominate posts: the page
// showed the three newest ticked, so the order could not be set and a fourth tick
// quietly pushed the oldest off.
export const BlogFrontPage: GlobalConfig = {
  slug: 'blog-front-page',
  label: 'Blog front page',
  admin: {
    group: 'Blog',
    description:
      'Leave this empty and the three newest posts lead the blog page. To feature others, choose them here, in the order they should appear. Drag a row by its handle to reorder it. A post appears here once it is published and its date has arrived.',
    preview: () => '/blog/',
  },
  access: {
    read: anyone,
    update: isLoggedIn,
  },
  fields: [
    {
      name: 'slots',
      label: 'Featured articles',
      type: 'array',
      maxRows: FRONT_PAGE_SLOTS,
      labels: { singular: 'Featured article', plural: 'Featured articles' },
      admin: {
        initCollapsed: false,
        components: { RowLabel: '/payload/components/FrontPageSlotLabel#FrontPageSlotLabel' },
      },
      validate: (rows: unknown) => {
        // A custom check replaces Payload's own, so the row limit is enforced here too.
        if (!Array.isArray(rows)) return true;
        if (rows.length > FRONT_PAGE_SLOTS) return `The blog page shows ${FRONT_PAGE_SLOTS} featured articles. Remove a row.`;
        const ids = rows
          .map((row) => (row as { post?: unknown })?.post)
          .map((post) => (post && typeof post === 'object' ? (post as { id?: unknown }).id : post))
          .filter((id) => id != null);
        return new Set(ids).size === ids.length ? true : 'The same post is chosen twice. Pick a different post for one of the rows.';
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'post',
              type: 'relationship',
              relationTo: 'posts',
              // Checked here rather than with `required`, so the database lets a deleted
              // post leave its row empty instead of refusing the delete.
              validate: (value: unknown) => (value == null || value === '' ? 'Choose a post, or remove this row.' : true),
              admin: { width: '65%' },
            },
            {
              name: 'pinUntil',
              label: 'Feature until',
              type: 'date',
              admin: {
                width: '35%',
                date: { pickerAppearance: 'dayOnly', displayFormat: 'MMM d, yyyy' },
                description: 'Optional. After this day the row is set aside and the slot is filled by the rule below.',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'fillWithNewest',
      label: 'Fill empty slots with the newest posts',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description:
          'Keeps three articles at the top of the blog page when fewer are chosen above, or when a chosen one is not yet published or its feature date has passed.',
      },
    },
  ],
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        revalidatePaths(req, ['/blog/']);
        return doc;
      },
    ],
  },
};
