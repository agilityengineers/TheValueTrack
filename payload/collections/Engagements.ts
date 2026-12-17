import type { CollectionConfig } from 'payload';
import { anyone, isLoggedIn } from '../access';
import { revalidatePaths } from '../hooks/revalidate';

export const ENGAGEMENT_TYPES = ['Speaking', 'Podcast', 'Panel', 'Workshop'] as const;

// Speaking & Media appearances (deck slides 38–39). Every card looks complete
// whatever media exists: an event photo, else the organization's logo, else
// David's headshot; a clip is linked when there is one.
export const Engagements: CollectionConfig = {
  slug: 'engagements',
  labels: { singular: 'Speaking engagement', plural: 'Speaking engagements' },
  admin: {
    useAsTitle: 'organization',
    defaultColumns: ['organization', 'title', 'type', 'date', 'featured', 'visible'],
    group: 'Content',
    description:
      'Talks, podcasts, panels and workshops shown on the Speaking & Media page. Add a photo or logo if you have one; the card still looks complete without.',
  },
  defaultSort: '-date',
  access: {
    read: ({ req }) => (req.user ? true : { visible: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'organization', type: 'text', required: true },
    {
      name: 'title',
      label: 'Talk title or topic',
      type: 'text',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'Speaking',
          options: ENGAGEMENT_TYPES.map((value) => ({ label: value, value })),
        },
        {
          name: 'date',
          type: 'date',
          admin: { date: { pickerAppearance: 'dayOnly' }, description: 'Optional.' },
        },
      ],
    },
    {
      name: 'mediaUrl',
      label: 'Link to a video or audio clip',
      type: 'text',
      admin: { description: 'Optional. A full web address, starting with https://' },
      validate: (value: unknown) =>
        !value || (typeof value === 'string' && /^https?:\/\//.test(value))
          ? true
          : 'Enter a full web address, starting with https://',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'photo',
          label: 'Photo from the event',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'logo',
          label: 'Organization logo',
          type: 'upload',
          relationTo: 'media',
          admin: { description: 'Used when there is no photo.' },
        },
      ],
    },
    {
      // A logo shipped with the site, for entries created before uploads were available.
      name: 'bundledLogo',
      label: 'Logo from the original site',
      type: 'text',
      admin: {
        readOnly: true,
        condition: (data) => Boolean(data?.bundledLogo),
        description: 'Used when no photo or logo is uploaded above.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Up to three featured engagements are shown at the top of the page.',
      },
    },
    {
      name: 'visible',
      label: 'Show on website',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
  ],
  hooks: {
    afterChange: [({ req }) => revalidatePaths(req, ['/speaking/'])],
    afterDelete: [({ req }) => revalidatePaths(req, ['/speaking/'])],
  },
};
