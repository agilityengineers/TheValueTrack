import Image from 'next/image';
import logo from '@/public/images/logo.png';

// The firm's logo on the sign-in screen, and its check mark as the small icon
// at the start of the admin's breadcrumb trail.

export function BrandLogo() {
  return <Image src={logo} alt="The Value Track Advisory Partners" priority className="tvt-logo" />;
}

export function BrandIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="2.5 -0.25 124 124" width="22" height="22" aria-hidden className="tvt-icon">
      <defs>
        <linearGradient id="tvt-icon-short" gradientUnits="userSpaceOnUse" x1="5" y1="70" x2="62" y2="78">
          <stop offset="0" stopColor="#74AE3B" />
          <stop offset="1" stopColor="#3A7837" />
        </linearGradient>
        <linearGradient id="tvt-icon-long" gradientUnits="userSpaceOnUse" x1="48" y1="112" x2="118" y2="12">
          <stop offset="0" stopColor="#5E8E3B" />
          <stop offset="1" stopColor="#21642F" />
        </linearGradient>
      </defs>
      <path d="M5 58H47.5L65 81L40 113.5Z" fill="url(#tvt-icon-short)" />
      <path d="M87.5 10H124L74 113.5H40Z" fill="url(#tvt-icon-long)" />
    </svg>
  );
}
