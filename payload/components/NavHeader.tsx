'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import logoWhite from '@/public/images/logo-white.png';

// The top of the admin's navigation: the firm's logo, then the two places an
// editor goes most — the dashboard, and the website itself.
export function NavHeader() {
  const pathname = usePathname() ?? '';
  const onDashboard = pathname.replace(/\/$/, '') === '/admin';

  return (
    <div className="tvt-nav-header">
      <Link href="/admin/" className="tvt-nav-header__logo" aria-label="The Value Track admin — dashboard">
        <Image src={logoWhite} alt="The Value Track Advisory Partners" priority />
      </Link>
      <Link href="/admin/" aria-current={onDashboard ? 'page' : undefined} className="nav__link tvt-nav-header__link">
        <span className="nav__link-label">Dashboard</span>
      </Link>
      <a href="/" target="_blank" rel="noopener" className="nav__link tvt-nav-header__link">
        <span className="nav__link-label">View website</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
        </svg>
        <span className="tvt-sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
