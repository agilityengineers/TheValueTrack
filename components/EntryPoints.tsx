import Link from 'next/link';
import { routes } from '@/lib/site';
import { eyebrow, h2 } from '@/lib/styles';
import { CompassIcon, InboundOfferIcon, TrendingUpIcon } from './icons';

// Deck slide 9. Three starting points in place of the six-card services grid;
// each one leads into the matching part of a service page.
const ENTRY_POINTS = [
  {
    icon: TrendingUpIcon,
    title: 'Growing',
    copy: 'Strengthen performance, reduce risk and build transferable value.',
    href: routes.valueGrowth,
  },
  {
    icon: CompassIcon,
    title: 'Considering a transition',
    copy: 'Understand succession, partial sale and other ownership options.',
    href: routes.exitOptions,
  },
  {
    icon: InboundOfferIcon,
    title: 'Approached by a buyer',
    copy: 'Evaluate the opportunity before committing to a process.',
    href: routes.exitApproached,
  },
];

export default function EntryPoints() {
  return (
    <section aria-labelledby="entry-points-heading" className="bg-brand-tint py-24">
      <div className="mx-auto max-w-shell px-6">
        <div data-reveal className="mx-auto mb-[54px] max-w-[680px] text-center">
          <p className={`mb-4 ${eyebrow}`}>Start Here</p>
          <h2 id="entry-points-heading" className={`mb-[18px] ${h2}`}>
            Where are you today?
          </h2>
          <p className="text-[17px] leading-[1.75]">
            You do not need to have all the answers before starting a conversation.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-7">
          {ENTRY_POINTS.map(({ icon: Icon, title, copy, href }) => (
            <Link
              key={title}
              href={href}
              data-reveal
              className="group flex flex-col rounded border border-line bg-white px-[34px] py-[40px] transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-card"
            >
              <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-tint text-brand">
                <Icon />
              </span>
              <h3 className="mb-3 font-display text-[21px] font-semibold text-ink">{title}</h3>
              <p className="mb-6 text-[15.5px] leading-[1.75] text-body">{copy}</p>
              <span className="mt-auto inline-flex items-center gap-[7px] font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-brand transition-all group-hover:gap-[11px]">
                Learn More <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
