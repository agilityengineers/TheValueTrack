import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { btnPrimary, eyebrow as eyebrowClass } from '@/lib/styles';
import Chips from './Chips';

type Cta = { label: string; href: string };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  cta?: Cta;
  /** Photo beside the text. */
  image?: StaticImageData;
  imageAlt?: string;
  /** Tall crop for portrait photographs. */
  portrait?: boolean;
  /** Short phrases shown in a strip under the photo. */
  chips?: string[];
  /** Any other content for the second column, in place of a photo. */
  aside?: React.ReactNode;
};

// The opening block of every inner page: section name, headline, one
// paragraph, an optional button, and a photo or panel beside them.
// Light by design — solid navy and green are kept for emphasis lower down.
export default function PageHero({
  eyebrow,
  title,
  intro,
  cta,
  image,
  imageAlt = '',
  portrait = false,
  chips,
  aside,
}: PageHeroProps) {
  const hasSecondColumn = Boolean(image || aside);

  return (
    <section className="border-b border-line bg-navy-tint">
      <div
        className={`mx-auto grid max-w-shell items-center gap-x-[60px] gap-y-11 px-6 py-14 desk:py-[76px] ${
          hasSecondColumn ? 'desk:grid-cols-[1.08fr_1fr]' : ''
        }`}
      >
        <div>
          <p className={`mb-5 ${eyebrowClass}`}>{eyebrow}</p>
          <h1 className="mb-6 max-w-[860px] text-balance font-display text-[clamp(32px,4.4vw,48px)] font-bold leading-[1.12] tracking-[-0.01em] text-ink">
            {title}
          </h1>
          <p className="max-w-[640px] text-[18px] leading-[1.75]">{intro}</p>
          {cta && (
            <Link href={cta.href} className={`mt-9 ${btnPrimary}`}>
              {cta.label}
            </Link>
          )}
        </div>

        {image && (
          <figure className={portrait ? 'mx-auto w-full max-w-[420px] desk:mr-0' : ''}>
            <div
              className={`relative overflow-hidden ${portrait ? 'aspect-[4/5]' : 'aspect-[3/2]'} ${
                chips ? 'rounded-t' : 'rounded'
              }`}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 981px) 560px, 100vw"
                className={portrait ? 'object-cover object-top' : 'object-cover'}
              />
            </div>
            {chips && (
              <figcaption className="rounded-b border border-t-0 border-line bg-white px-5 py-4">
                <Chips items={chips} />
              </figcaption>
            )}
          </figure>
        )}

        {aside}
      </div>
    </section>
  );
}
