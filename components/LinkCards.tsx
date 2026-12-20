import type { IconName } from '@/lib/builtIn';
import { NamedIcon } from './icons';
import SectionHeading from './SectionHeading';
import SmartLink from './SmartLink';

const BACKGROUNDS = {
  white: 'bg-white',
  green: 'bg-brand-tint',
  blue: 'bg-navy-tint',
} as const;

type LinkCard = { icon?: IconName | null; title: string; copy?: string | null; href?: string | null };

// Cards that are links: an icon in a soft circle, a title, a sentence, and the
// whole card leads somewhere — the home page's "Where are you today?" (deck
// slide 9). Edited in the admin as a "Cards" section in the linked style.
export default function LinkCards({
  id,
  anchor,
  eyebrow,
  title,
  sub,
  cards,
  background = 'green',
  children,
}: {
  id: string;
  anchor?: string;
  eyebrow?: string | null;
  title: string;
  sub?: string | null;
  cards: LinkCard[];
  background?: keyof typeof BACKGROUNDS;
  children?: React.ReactNode;
}) {
  const cardClass =
    'group flex h-full flex-col rounded border border-line bg-white px-[34px] py-[40px] transition-[transform,box-shadow] duration-300';

  return (
    <section id={anchor} aria-labelledby={id} className={`${BACKGROUNDS[background]} py-24`}>
      <div className="mx-auto max-w-shell px-6">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} sub={sub} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-7">
          {cards.map(({ icon, title: cardTitle, copy, href }) => {
            const inner = (
              <>
                {icon && (
                  <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-tint text-brand">
                    <NamedIcon name={icon} size={30} />
                  </span>
                )}
                <h3 className="mb-3 font-display text-[21px] font-semibold text-ink">{cardTitle}</h3>
                {copy && <p className="mb-6 text-[15.5px] leading-[1.75] text-body">{copy}</p>}
                {href && (
                  <span className="mt-auto inline-flex items-center gap-[7px] font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-brand transition-all group-hover:gap-[11px]">
                    Learn More <span aria-hidden>→</span>
                  </span>
                )}
              </>
            );
            return href ? (
              <SmartLink
                key={cardTitle}
                href={href}
                data-reveal
                className={`${cardClass} hover:-translate-y-2 hover:shadow-card`}
              >
                {inner}
              </SmartLink>
            ) : (
              <div key={cardTitle} data-reveal className={cardClass}>
                {inner}
              </div>
            );
          })}
        </div>
        {children && (
          <div data-reveal className="mt-12 text-center">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
