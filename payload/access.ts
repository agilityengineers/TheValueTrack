import type { Access, PayloadRequest } from 'payload';

// Three roles: the owner (David), editors (who write and publish content) and
// admins (the web team). Owners and admins can do everything; editors manage
// content but cannot see leads or manage people.
export const ROLES = ['owner', 'editor', 'admin'] as const;
export type Role = (typeof ROLES)[number];

export function roleOf(req: PayloadRequest): Role | undefined {
  return (req.user as { role?: Role } | null)?.role;
}

export const isOwnerOrAdminRequest = (req: PayloadRequest) => {
  const role = roleOf(req);
  return role === 'owner' || role === 'admin';
};

export const anyone: Access = () => true;
export const isLoggedIn: Access = ({ req }) => Boolean(req.user);
export const isOwnerOrAdmin: Access = ({ req }) => isOwnerOrAdminRequest(req);
