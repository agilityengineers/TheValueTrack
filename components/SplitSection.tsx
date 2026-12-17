import Image, { type StaticImageData } from 'next/image';
import { eyebrow as eyebrowClass, h2 } from '@/lib/styles';
import Chips from './Chips';

const BACKGROUNDS = {
  white: 'bg-white',
  green: 'bg-brand-tint',
  blue: 'bg-navy-tint',
} as const;

// Text beside a photo or a panel — the same pairing as the home page's
// philosophy and self-assessment sections. `media` replaces the photo when a
// panel or card belongs in the second column instead.
export default function SplitSection({
  id,
  anchor,
  eyebrow,
  title,
  body,
  chips,
  image,
  imageAlt = '',
  media,
  mediaSide = 'right',
  background = 'white',
  children,
}: {
  id: string;
  /** Optional in-page anchor, e.g. "approached". */
  anchor?: string;
  eyebrow: string;
  title: string;
  body: string;
  /** Short phrases shown under the text. */
  chips?: string[];
  image?: StaticImageData;
  imageAlt?: string;
  media?: React.ReactNode;
  mediaSide?: 'left' | 'right';
  background?: keyof typeof BACKGROUNDS;
  /** Call to action under the text. */
  children?: React.ReactNode;
}) {
  return (
    <section id={anchor} aria-labelledby={id} className={`${BACKGROUNDS[background]} py-24`}>
      <div className="mx-auto grid max-w-shell items-center gap-x-[60px] gap-y-12 px-6 desk:grid-cols-2">
        <div data-reveal className={mediaSide === 'left' ? 'desk:order-2' : ''}>
          <p className={`mb-[18px] ${eyebrowClass}`}>{eyebrow}</p>
          <h2 id={id} className={`mb-6 text-balance ${h2}`}>
            {title}
          </h2>
          <p className="text-[17px] leading-[1.8]">{body}</p>
          {chips && <Chips items={chips} className="mt-6 [&>li]:bg-white [&>li]:ring-1 [&>li]:ring-line" />}
          {children && <div className="mt-9">{children}</div>}
        </div>

        <div data-reveal className={mediaSide === 'left' ? 'desk:order-1' : ''}>
          {image ? (
            <div className="relative aspect-[3/2] overflow-hidden rounded">
              <Image
                src={image}
                alt={imageAlt}
                fill
                placeholder="blur"
                sizes="(min-width: 981px) 580px, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            media
          )}
        </div>
      </div>
    </section>
  );
}
