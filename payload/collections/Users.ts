import type { CollectionConfig } from 'payload';
import { isOwnerOrAdmin, isOwnerOrAdminRequest, ROLES } from '../access';

const ROLE_LABELS: Record<(typeof ROLES)[number], string> = {
  owner: 'Owner — everything',
  editor: 'Editor — blog, speaking and client quotes',
  admin: 'Admin — everything (web team)',
};

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Person', plural: 'People' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Settings',
    description: 'Everyone who can sign in to this admin.',
  },
  auth: {
    // Stay signed in for a working day.
    tokenExpiration: 60 * 60 * 8,
  },
  access: {
    // Everyone signed in can use the admin; what they see depends on their role.
    admin: ({ req }) => Boolean(req.user),
    read: ({ req }) => {
      if (!req.user) return false;
      if (isOwnerOrAdminRequest(req)) return true;
      return { id: { equals: req.user.id } };
    },
    create: isOwnerOrAdmin,
    update: ({ req }) => {
      if (!req.user) return false;
      if (isOwnerOrAdminRequest(req)) return true;
      return { id: { equals: req.user.id } };
    },
    delete: isOwnerOrAdmin,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: ROLES.map((value) => ({ label: ROLE_LABELS[value], value })),
      access: {
        // Only owners and admins can change anyone's role.
        update: ({ req }) => isOwnerOrAdminRequest(req),
      },
    },
  ],
  hooks: {
    beforeChange: [
      // The very first account, created on the first-run screen, is the owner.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data;
        const existing = await req.payload.count({ collection: 'users', req });
        if (existing.totalDocs === 0) return { ...data, role: 'owner' };
        return data;
      },
    ],
  },
};
