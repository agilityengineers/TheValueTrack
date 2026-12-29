import type { GlobalConfig } from 'payload';

// Remembers which starting content has been loaded, so the first-run seed
// never runs twice — even if someone later deletes everything on purpose.
// Hidden from the admin and closed to visitors.
export const SeedState: GlobalConfig = {
  slug: 'seed-state',
  admin: { hidden: true },
  access: {
    read: () => false,
    update: () => false,
  },
  fields: [
    { name: 'topics', type: 'checkbox', defaultValue: false },
    // The imported posts already loaded, by address. A later import adds only posts
    // that are not on this list, so a post deleted in the admin never comes back.
    { name: 'postSlugs', type: 'json' },
    { name: 'engagements', type: 'checkbox', defaultValue: false },
    // The websites, logos, photos and clip added to the starting engagements later.
    { name: 'engagementMedia', type: 'checkbox', defaultValue: false },
    { name: 'testimonials', type: 'checkbox', defaultValue: false },
    { name: 'assessment', type: 'checkbox', defaultValue: false },
    // The posts ticked "Featured" before the Blog front page screen existed, copied into it.
    { name: 'frontPage', type: 'checkbox', defaultValue: false },
    // The site's original pages already loaded, by address — tracked one by one, like the posts.
    { name: 'pageSlugs', type: 'json' },
    { name: 'siteSettings', type: 'checkbox', defaultValue: false },
    // The one-time updates to that content already made, by name (payload/contentUpdates.ts).
    { name: 'contentUpdates', type: 'json' },
  ],
};
