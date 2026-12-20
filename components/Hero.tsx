import Image from 'next/image';
import { blurProps, type ResolvedImage } from '@/lib/images';
import { images } from '@/lib/site';
import { keepsWhole, sentences } from '@/lib/text';
import { ArrowRightIcon } from './icons';
import SmartLink from './SmartLink';

export type HeroPathway = { title: string; copy?: string; cta: string; href: string; tone: 'green' | 'navy' };

const TONES = {
  green: 'bg-brand hover:bg-brand-dark',
  navy: 'bg-navy hover:bg-[#24376a]',
} as const;

const COLUMNS = { 1: '', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' } as const;

// The home page's opening (deck slide 7): the headline over a full-width photo,
// and the pathways — grow the value of the business, or prepare for and execute
// an exit — as equal cards, clear from the first screen.
// Edited in the admin: Pages → Home → Home hero.
export default function Hero({
  eyebrow,
  headline,
  intro,
  image,
  pathways,
  footnote,
}: {
  eyebrow?: string;
  headline: string;
  intro?: string;
  image?: ResolvedImage;
  pathways: HeroPathway[];
  footnote?: { lead?: string; label: string; href: string };
}) {
  const background: ResolvedImage = image ?? { src: images.hero, alt: '', blur: true };

  return (
    <section className="on-dark relative isolate">
      <Image
        src={background.src}
        alt=""
        fill
        priority
        {...blurProps(background)}
        sizes="100vw"
        className="-z-10 object-cover object-[center_28%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(13,22,48,0.94)_0%,rgba(13,22,48,0.84)_42%,rgba(13,22,48,0.58)_100%)]"
      />
      <div className="mx-auto w-full max-w-shell px-6 pb-14 pt-14 desk:pb-16 desk:pt-[68px]">
        <div className="max-w-[960px]">
          {eyebrow && (
            <p className="mb-5 font-display text-[13.5px] font-semibold uppercase tracking-[0.28em] text-brand-light">
              {eyebrow}
            </p>
          )}
          {/* Each sentence stays whole, so the headline only breaks between them. */}
          <h1 className="mb-6 font-display text-hero text-white">
            {sentences(headline).map((sentence, index) => (
              <span key={index}>
                {index > 0 && ' '}
                <span className={keepsWhole(sentence) ? 'sm:whitespace-nowrap' : ''}>{sentence}</span>
              </span>
            ))}
          </h1>
          {intro && <p className="max-w-[680px] text-[19px] leading-[1.7] text-[#e3e8f2]">{intro}</p>}
        </div>

        {pathways.length > 0 && (
          <div className={`mt-10 grid gap-5 ${COLUMNS[Math.min(pathways.length, 3) as 1 | 2 | 3]}`}>
            {pathways.map(({ title, copy, cta, href, tone }) => (
              <SmartLink
                key={title}
                href={href}
                className={`group flex flex-col rounded border border-white/15 px-8 py-7 text-white shadow-badge transition-[background-color,transform] duration-[250ms] hover:-translate-y-1 ${TONES[tone]}`}
              >
                <h2 className="mb-2 font-display text-[26px] font-bold leading-tight">{title}</h2>
                {copy && <p className="mb-6 text-[16.5px] leading-[1.6] text-white/90">{copy}</p>}
                <span className="mt-auto inline-flex items-center gap-2.5 font-display text-[13.5px] font-semibold uppercase tracking-[0.12em]">
                  {cta}
                  <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </SmartLink>
            ))}
          </div>
        )}

        {footnote && (
          <p className="mt-7 text-[16.5px] text-[#e3e8f2]">
            {footnote.lead && `${footnote.lead} `}
            <SmartLink
              href={footnote.href}
              className="font-semibold text-white underline decoration-brand-light decoration-2 underline-offset-4 hover:text-brand-light"
            >
              {footnote.label}
            </SmartLink>
            .
          </p>
        )}
      </div>
    </section>
  );
}
