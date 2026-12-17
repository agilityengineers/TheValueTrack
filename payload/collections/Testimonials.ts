import type { CollectionConfig } from 'payload';
import { isLoggedIn } from '../access';
import { revalidatePaths } from '../hooks/revalidate';

// Client quotes for the home page (deck slide 11). The section appears only
// when at least one quote is marked as shown.
export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Client quote', plural: 'Client quotes' },
  admin: {
    useAsTitle: 'attribution',
    defaultColumns: ['attribution', 'company', 'pathway', 'visible'],
    group: 'Content',
    description:
      'Shown on the home page. A quote stays hidden until “Show on website” is ticked — tick it once the client has approved the wording.',
  },
  defaultSort: 'order',
  access: {
    read: ({ req }) => (req.user ? true : { visible: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'quote', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'attribution',
          type: 'text',
          required: true,
          admin: { description: 'For example: E.S., Owner & Value Track Client' },
        },
        {
          name: 'company',
          type: 'text',
          admin: { description: 'For example: Professional Services Firm' },
        },
      ],
    },
    {
      name: 'pathway',
      type: 'select',
      required: true,
      defaultValue: 'Value growth',
      options: ['Value growth', 'Business exit'],
    },
    {
      name: 'visible',
      label: 'Show on website',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: 'Lower numbers are shown first.' },
    },
  ],
  hooks: {
    afterChange: [({ req }) => revalidatePaths(req, ['/'])],
    afterDelete: [({ req }) => revalidatePaths(req, ['/'])],
  },
};
