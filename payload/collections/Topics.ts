import type { CollectionConfig } from 'payload';
import { anyone, isLoggedIn } from '../access';
import { revalidatePaths } from '../hooks/revalidate';

// Blog topics. They start as the categories from the WordPress blog, with the
// same addresses, and can be renamed, merged or added to here.
export const Topics: CollectionConfig = {
  slug: 'topics',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'order'],
    group: 'Blog',
  },
  defaultSort: 'order',
  access: {
    read: anyone,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'Used in the address: /blog/?topic=this-value. Lowercase letters, numbers and hyphens.',
      },
      validate: (value: unknown) =>
        typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
          ? true
          : 'Use lowercase letters, numbers and hyphens only.',
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: { description: 'Lower numbers are listed first.' },
    },
  ],
  hooks: {
    afterChange: [({ req }) => revalidatePaths(req, ['/blog/'])],
    afterDelete: [({ req }) => revalidatePaths(req, ['/blog/'])],
  },
};
