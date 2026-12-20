// Inline SVG icon set (stroke-style line icons). Every icon draws in
// `currentColor`, so its color comes from the text color of its container.
// All icons are decorative; accessible names live on the surrounding
// link/button/text.

import type { IconName } from '@/lib/builtIn';

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

function svgProps(size: number, props: Omit<IconProps, 'size'>) {
  return { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, ...props } as const;
}

function line(size: number, strokeWidth: number, props: Omit<IconProps, 'size'>) {
  return {
    ...svgProps(size, props),
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  } as const;
}

/* ---- Header, footer, contact ---- */

export function PhoneIcon({ size = 15, ...props }: IconProps) {
  return (
    <svg {...line(size, 2, props)}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

export function MailIcon({ size = 15, ...props }: IconProps) {
  return (
    <svg {...line(size, 2, props)}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 6 10-6" />
    </svg>
  );
}

export function LinkedInIcon({ size = 14, ...props }: IconProps) {
  return (
    <svg {...svgProps(size, props)} fill="currentColor">
      <circle cx="5" cy="5" r="2.4" />
      <path d="M3 9.5h4V21H3zM9.5 9.5h3.8v1.6c.6-1.1 2-1.9 3.7-1.9 3.6 0 4.5 2.3 4.5 5.6V21h-4v-5.5c0-1.4-.3-2.7-1.9-2.7s-2.1 1.2-2.1 2.7V21h-4z" />
    </svg>
  );
}

export function BurgerIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...line(size, 2.2, props)}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function CloseIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...line(size, 2.2, props)}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14, ...props }: IconProps) {
  return (
    <svg {...line(size, 2.4, props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...line(size, 2.2, props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ExternalLinkIcon({ size = 13, ...props }: IconProps) {
  return (
    <svg {...line(size, 2.2, props)}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function PlayIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...svgProps(size, props)} fill="currentColor">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.5-6.86a1 1 0 0 0 0-1.72L9.5 4.28A1 1 0 0 0 8 5.14z" />
    </svg>
  );
}

/* ---- Stats strip (42px, stroke 1.6) ---- */

export function ChartIcon({ size = 42, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.6, props)}>
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 5-6" />
    </svg>
  );
}

export function AwardIcon({ size = 42, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.6, props)}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" />
    </svg>
  );
}

export function UsersIcon({ size = 42, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.6, props)}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function CalendarIcon({ size = 42, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.6, props)}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

/* ---- Cards (30px, stroke 1.7) ---- */

export function TrendingUpIcon({ size = 30, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.7, props)}>
      <path d="m23 6-9.5 9.5-5-5L1 18" />
      <path d="M17 6h6v6" />
    </svg>
  );
}

export function CompassIcon({ size = 30, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.7, props)}>
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
    </svg>
  );
}

export function InboundOfferIcon({ size = 30, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.7, props)}>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  );
}

export function BriefcaseIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.7, props)}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

export function EyeIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.7, props)}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function TargetIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg {...line(size, 1.7, props)}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

/* ---- Checkmarks & quote glyph ---- */

export function CheckIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg {...line(size, 2.4, props)}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function QuoteIcon({ size = 34, ...props }: IconProps) {
  return (
    <svg {...svgProps(size, props)} fill="currentColor">
      <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6.83v-6.83H5.5A1.67 1.67 0 0 1 7.17 9.5zM18.5 6a5.17 5.17 0 0 0-5.17 5.17V18H20v-6.83h-3.33A1.67 1.67 0 0 1 18.5 9.5z" />
    </svg>
  );
}

/* ---- By name: the icons the admin's pickers offer (lib/builtIn.ts) ---- */

const ICONS_BY_NAME: Record<IconName, (props: IconProps) => React.ReactElement> = {
  chart: ChartIcon,
  award: AwardIcon,
  users: UsersIcon,
  calendar: CalendarIcon,
  trendingUp: TrendingUpIcon,
  compass: CompassIcon,
  inboundOffer: InboundOfferIcon,
  briefcase: BriefcaseIcon,
  eye: EyeIcon,
  target: TargetIcon,
  check: CheckIcon,
  phone: PhoneIcon,
  mail: MailIcon,
};

/** An icon chosen by name in the admin, drawn at the size its section calls for. */
export function NamedIcon({ name, ...props }: Omit<IconProps, 'name'> & { name?: IconName | null }) {
  const Icon = name ? ICONS_BY_NAME[name] : undefined;
  return Icon ? <Icon {...props} /> : null;
}
