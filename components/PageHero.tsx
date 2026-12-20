import Image from 'next/image';
import { blurProps, type ResolvedImage } from '@/lib/images';
import { btnPrimary, eyebrow as eyebrowClass } from '@/lib/styles';
import Chips from './Chips';
import SmartLink from './SmartLink';

type Cta = { label: string; href: string };

type PageHeroProps = {
  eyebrow?: string | null;
  title: string;
  intro?: string | null;
  cta?: Cta;
  /** Photo beside the text. */
  image?: ResolvedImage;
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
// Edited in the admin as a "Page hero" section.
export default function PageHero({ eyebrow, title, intro, cta, image, portrait = false, chips, aside }: PageHeroProps) {
  const hasSecondColumn = Boolean(image || aside);
  const hasChips = Boolean(chips?.length);

  return (
    <section className="border-b border-line bg-navy-tint">
      <div
        className={`mx-auto grid max-w-shell items-center gap-x-[60px] gap-y-11 px-6 py-14 desk:py-[76px] ${
          hasSecondColumn ? 'desk:grid-cols-[1.08fr_1fr]' : ''
        }`}
      >
        <div>
          {eyebrow && <p className={`mb-5 ${eyebrowClass}`}>{eyebrow}</p>}
          <h1 className="max-w-[860px] text-balance font-display text-[clamp(32px,4.4vw,48px)] font-bold leading-[1.12] tracking-[-0.01em] text-ink">
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-[640px] text-[18px] leading-[1.75]">{intro}</p>}
          {cta && (
            <SmartLink href={cta.href} className={`mt-9 ${btnPrimary}`}>
              {cta.label}
            </SmartLink>
          )}
        </div>

        {image && (
          <figure className={portrait ? 'mx-auto w-full max-w-[420px] desk:mr-0' : ''}>
            <div
              className={`relative overflow-hidden ${portrait ? 'aspect-[4/5]' : 'aspect-[3/2]'} ${
                hasChips ? 'rounded-t' : 'rounded'
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                {...blurProps(image)}
                sizes="(min-width: 981px) 560px, 100vw"
                className={portrait ? 'object-cover object-top' : 'object-cover'}
              />
            </div>
            {hasChips && (
              <figcaption className="rounded-b border border-t-0 border-line bg-white px-5 py-4">
                <Chips items={chips ?? []} />
              </figcaption>
            )}
          </figure>
        )}

        {aside}
      </div>
    </section>
  );
}
