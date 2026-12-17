'use client';

import { useAuth } from '@payloadcms/ui';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Adds "Leads pipeline" to the admin's navigation, for owners and admins.
export function LeadsBoardNavLink() {
  const { user } = useAuth();
  const pathname = usePathname() ?? '';
  const role = (user as { role?: string } | null)?.role;
  if (role !== 'owner' && role !== 'admin') return null;

  const active = pathname.startsWith('/admin/leads-board');

  return (
    <Link
      href="/admin/leads-board/"
      aria-current={active ? 'page' : undefined}
      className="nav__link"
      style={{ fontWeight: active ? 600 : undefined }}
    >
      <span className="nav__link-label">Leads pipeline</span>
    </Link>
  );
}
