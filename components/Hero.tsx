import Image from 'next/image';
import Link from 'next/link';
import { images, routes, tagline } from '@/lib/site';
import { ArrowRightIcon } from './icons';

// Two equal pathways, clear from the first screen (deck slide 7): grow the
// value of the business, or prepare for and execute an exit.
const PATHWAYS = [
  {
    title: 'Value Growth',
    copy: 'Build a stronger, more valuable business.',
    cta: 'Explore value growth',
    href: routes.valueGrowth,
    tone: 'bg-brand hover:bg-brand-dark',
  },
  {
    title: 'Business Exit & M&A',
    copy: 'Prepare for and execute the right ownership transition.',
    cta: 'Explore exit options',
    href: routes.businessExit,
    tone: 'bg-navy hover:bg-[#24376a]',
  },
];

export default function Hero() {
  return (
    <section className="on-dark relative isolate">
      <Image
        src={images.hero}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover object-[center_28%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(13,22,48,0.94)_0%,rgba(13,22,48,0.84)_42%,rgba(13,22,48,0.58)_100%)]"
      />
      <div className="mx-auto w-full max-w-shell px-6 pb-14 pt-14 desk:pb-16 desk:pt-[68px]">
        <div className="max-w-[960px]">
          <p className="mb-5 font-display text-[13.5px] font-semibold uppercase tracking-[0.28em] text-brand-light">
            {tagline.replace(/\.$/, '')}
          </p>
          {/* Each sentence stays whole, so the headline only breaks between them. */}
          <h1 className="mb-6 font-display text-hero text-white">
            <span className="sm:whitespace-nowrap">Build value.</span>{' '}
            <span className="sm:whitespace-nowrap">Create options.</span>{' '}
            <span className="sm:whitespace-nowrap">Exit on your terms.</span>
          </h1>
          <p className="max-w-[680px] text-[19px] leading-[1.7] text-[#e3e8f2]">
            Value growth and exit advisory for privately held business owners.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PATHWAYS.map(({ title, copy, cta, href, tone }) => (
            <Link
              key={title}
              href={href}
              className={`group flex flex-col rounded border border-white/15 px-8 py-7 text-white shadow-badge transition-[background-color,transform] duration-[250ms] hover:-translate-y-1 ${tone}`}
            >
              <h2 className="mb-2 font-display text-[26px] font-bold leading-tight">{title}</h2>
              <p className="mb-6 text-[16.5px] leading-[1.6] text-white/90">{copy}</p>
              <span className="mt-auto inline-flex items-center gap-2.5 font-display text-[13.5px] font-semibold uppercase tracking-[0.12em]">
                {cta}
                <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-7 text-[16.5px] text-[#e3e8f2]">
          Start with a{' '}
          <Link
            href={routes.contact}
            className="font-semibold text-white underline decoration-brand-light decoration-2 underline-offset-4 hover:text-brand-light"
          >
            complimentary 30-minute conversation
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
