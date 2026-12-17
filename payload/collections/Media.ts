import type { CollectionConfig } from 'payload';
import { anyone, isLoggedIn } from '../access';

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image or file', plural: 'Images and files' },
  admin: {
    group: 'Content',
    description: 'Photos, logos and documents uploaded for use on the site.',
  },
  access: {
    read: anyone,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  upload: {
    mimeTypes: ['image/*', 'application/pdf'],
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 800 },
      { name: 'large', width: 1600 },
    ],
  },
  fields: [
    {
      name: 'alt',
      label: 'Description',
      type: 'text',
      required: true,
      admin: {
        description:
          'A short description of what the image shows. Read aloud to visitors who cannot see it.',
      },
    },
  ],
};
