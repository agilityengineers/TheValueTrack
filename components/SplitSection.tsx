import Image from 'next/image';
import { blurProps, type ResolvedImage } from '@/lib/images';
import { eyebrow as eyebrowClass, h2 } from '@/lib/styles';
import Chips from './Chips';
import { CheckIcon } from './icons';

const BACKGROUNDS = {
  white: 'bg-white',
  green: 'bg-brand-tint',
  blue: 'bg-navy-tint',
} as const;

// Text beside a photo or a panel: the pairing behind the home page's philosophy,
// about and self-assessment sections and most inner pages. Under the paragraph
// it can carry pills, a check list or a list of terms; `media` replaces the
// photo when a panel or card belongs in the second column instead, and `overlay`
// lays a panel over the photo's lower edge.
// Edited in the admin as a "Text and picture" section.
export default function SplitSection({
  id,
  anchor,
  eyebrow,
  title,
  body,
  chips,
  checklist,
  details,
  image,
  overlay,
  media,
  mediaSide = 'right',
  background = 'white',
  children,
}: {
  id: string;
  /** Optional in-page anchor, e.g. "approached". */
  anchor?: string;
  eyebrow?: string | null;
  title: string;
  body?: string | null;
  /** Short phrases shown as pills under the text. */
  chips?: string[];
  /** Short statements, each with a green check mark. */
  checklist?: string[];
  /** Terms with a line of detail each, set in two columns. */
  details?: { term: string; detail?: string | null }[];
  image?: ResolvedImage;
  /** A panel laid over the lower edge of the photo. */
  overlay?: React.ReactNode;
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
          {eyebrow && <p className={`mb-[18px] ${eyebrowClass}`}>{eyebrow}</p>}
          <h2 id={id} className={`text-balance ${h2}`}>
            {title}
          </h2>
          {body && <p className="mt-6 text-[17px] leading-[1.8]">{body}</p>}
          {chips && chips.length > 0 && (
            <Chips items={chips} className="mt-6 [&>li]:bg-white [&>li]:ring-1 [&>li]:ring-line" />
          )}
          {checklist && checklist.length > 0 && (
            <ul className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-[11px] text-[15.5px] text-ink">
                  <CheckIcon className="mt-0.5 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {details && details.length > 0 && (
            <dl className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {details.map(({ term, detail }) => (
                <div key={term} className="border-l-2 border-brand pl-4">
                  <dt className="font-display text-[17px] font-semibold leading-snug text-ink">{term}</dt>
                  {detail && <dd className="mt-1 text-[15px] leading-[1.6]">{detail}</dd>}
                </div>
              ))}
            </dl>
          )}
          {children && <div className="mt-9">{children}</div>}
        </div>

        <div data-reveal className={`${mediaSide === 'left' ? 'desk:order-1' : ''} ${overlay ? 'pb-2' : ''}`}>
          {image ? (
            <>
              <div className="relative aspect-[3/2] overflow-hidden rounded">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  {...blurProps(image)}
                  sizes="(min-width: 981px) 580px, 100vw"
                  className="object-cover"
                />
              </div>
              {overlay}
            </>
          ) : (
            media
          )}
        </div>
      </div>
    </section>
  );
}
