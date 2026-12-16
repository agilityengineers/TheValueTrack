import Image from 'next/image';
import { organizations, type Organization } from '@/lib/speaking';

// Logos arrive in very different shapes (square badges, long wordmarks), so
// each is sized to a similar visual area rather than a shared width or height.
const LOGO_AREA = 8800;
const LOGO_MAX_WIDTH = 188;
const LOGO_MAX_HEIGHT = 76;

function logoSize({ width, height }: { width: number; height: number }, scale = 1) {
  const ratio = width / height;
  let w = Math.sqrt(LOGO_AREA * ratio);
  let h = w / ratio;
  if (w > LOGO_MAX_WIDTH) {
    w = LOGO_MAX_WIDTH;
    h = w / ratio;
  }
  if (h > LOGO_MAX_HEIGHT) {
    h = LOGO_MAX_HEIGHT;
    w = h * ratio;
  }
  return { width: Math.round(w * scale), height: Math.round(h * scale) };
}

function Logo({ name, logo, plate }: Organization) {
  // A logo on a plate gets a little smaller so plate + logo match its neighbors.
  const size = logoSize(logo, plate ? 0.84 : 1);
  const image = (
    <Image
      src={logo}
      alt={name}
      width={size.width}
      height={size.height}
      sizes={`${size.width}px`}
      className="h-auto max-w-full"
    />
  );
  if (!plate) return image;
  return (
    <span
      className="inline-flex max-w-full items-center justify-center rounded-[3px] px-3.5 py-3"
      style={{ backgroundColor: plate }}
    >
      {image}
    </span>
  );
}

export default function LogoWall() {
  return (
    <div
      data-reveal
      className="mt-[72px] rounded-md border border-line bg-section px-4 py-10 sm:px-10 sm:py-12"
    >
      <h3 className="mx-auto mb-9 max-w-[620px] text-balance text-center font-display text-[21px] font-semibold leading-[1.45] text-ink">
        We have been honored to speak at a diverse group of organizations that include:
      </h3>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 desk:grid-cols-4">
        {organizations.map((org) => (
          <li key={org.name}>
            <a
              href={org.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[104px] items-center justify-center rounded border border-line bg-white px-3.5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-mint hover:shadow-card sm:h-[132px] sm:px-5"
            >
              <Logo {...org} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        {/* Fills the rest of the last row at every column count (13 logos). */}
        <li className="sm:col-span-2 desk:col-span-3">
          <a
            href="#contact"
            className="group flex h-full min-h-[104px] flex-col items-start justify-center gap-1.5 rounded border border-dashed border-mint bg-mint-tint px-4 py-4 sm:min-h-[132px] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8"
          >
            <span>
              <span className="block font-display text-[15px] font-semibold leading-snug text-ink sm:text-[19px]">
                Your organization next?
              </span>
              <span className="mt-1 hidden text-[15px] leading-[1.6] text-body sm:block">
                Invite David to speak at your group, association, or organization.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-[7px] font-display text-[12px] font-semibold uppercase tracking-[0.1em] text-mint transition-all group-hover:gap-[11px] sm:text-[13px]">
              Invite David <span aria-hidden>→</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}
