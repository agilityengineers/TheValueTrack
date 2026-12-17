// Centralized site config: self-hosted images, page addresses, external links
// and contact details. Swap any of these here in one place.

import heroImage from '@/public/images/hero-owners-warehouse.jpg';
import teamImage from '@/public/images/leadership-team-manufacturing.jpg';
import reviewImage from '@/public/images/owner-advisor-review.jpg';
import logoImage from '@/public/images/logo.png';
import logoWhiteImage from '@/public/images/logo-white.png';

// All images are hosted with the site (nothing loads from the WordPress site).
// The three photographs are the editorial images from David's refresh deck,
// enlarged from 764px-wide copies — replace them with the full-size originals
// when they arrive.
export const images = {
  logo: logoImage,
  // White version of the same logo for the navy footer.
  logoWhite: logoWhiteImage,
  hero: heroImage,
  philosophy: teamImage,
  assessment: reviewImage,
} as const;

// Page addresses match the current site exactly (trailing slash included).
export const routes = {
  home: '/',
  valueGrowth: '/value-building/',
  businessExit: '/sell-your-business/',
  exitOptions: '/sell-your-business/#options',
  exitApproached: '/sell-your-business/#approached',
  valuation: '/business-valuation/',
  about: '/about-us/',
  speaking: '/speaking/',
  faq: '/sell-business-faq/',
  blog: '/blog/',
  contact: '/contact-us/',
  assessment: '/assessment/',
} as const;

export const links = {
  linkedin: 'https://www.linkedin.com/in/davidshavzin/',
  // Weekly interview articles stay on the Insights platform.
  insights: 'https://insights.getonthevaluetrack.com',
  // Complimentary 30-minute conversation — the same link the current site uses.
  booking: 'https://calendly.com/david-getonthevaluetrack/30min',
} as const;

export const phone = {
  display: '(770) 329-5224',
  href: 'tel:7703295224',
} as const;

export const email = {
  display: 'david@getonthevaluetrack.com',
  href: 'mailto:david@getonthevaluetrack.com',
} as const;

export const tagline = 'Strategy Today, A More Valuable Tomorrow.';

type NavLink = { label: string; href: string; external?: boolean };

// Header navigation (deck slide 5). Contact lives in the top bar and behind
// the "Schedule a Conversation" button so the six items fit at the larger size.
export const primaryNav: NavLink[] = [
  { label: 'Value Growth', href: routes.valueGrowth },
  { label: 'Business Exit & M&A', href: routes.businessExit },
  { label: 'Valuation', href: routes.valuation },
  { label: 'About', href: routes.about },
  { label: 'Speaking & Media', href: routes.speaking },
];

// "Blog" is David's own writing; "Insights" is the weekly interview series.
export const resourcesNav: NavLink[] = [
  { label: 'Blog', href: routes.blog },
  { label: 'FAQ', href: routes.faq },
  { label: 'Insights', href: links.insights, external: true },
];
