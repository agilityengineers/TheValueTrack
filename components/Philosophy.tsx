import Image from 'next/image';
import Link from 'next/link';
import { images, routes } from '@/lib/site';
import { eyebrow, eyebrowOnDark, h2, textLink, textLinkArrow } from '@/lib/styles';

// Deck slide 8. Same text-and-photo layout as the original mission section;
// the Buyer's Lens panel takes the place of the years badge.
const BUYERS_LENS = [
  { term: 'Performance', detail: 'Sustainable earnings' },
  { term: 'Transferability', detail: 'A business beyond its owner' },
  { term: 'Options', detail: 'Greater flexibility' },
];

export default function Philosophy() {
  return (
    <section aria-labelledby="philosophy-heading" className="mx-auto max-w-shell px-6 py-24">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] items-center gap-[60px]">
        <div data-reveal>
          <p className={`mb-[18px] ${eyebrow}`}>Our Philosophy</p>
          <h2 id="philosophy-heading" className={`mb-6 ${h2}`}>
            The best time to build value is before you need to.
          </h2>
          <p className="mb-[30px] text-[17px] leading-[1.8]">
            We help you think like a buyer long before you need one. Build a stronger business today
            and create more options for tomorrow.
          </p>
          <Link href={routes.valueGrowth} className={textLink}>
            Explore our approach{' '}
            <span aria-hidden className={textLinkArrow}>
              →
            </span>
          </Link>
        </div>

        <div data-reveal className="pb-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded">
            <Image
              src={images.philosophy}
              alt="A leadership team standing together on a manufacturing floor"
              fill
              placeholder="blur"
              sizes="(min-width: 981px) 560px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="on-dark relative mx-4 -mt-12 rounded bg-navy px-7 py-6 text-white shadow-badge sm:mx-7">
            <p className={`mb-4 ${eyebrowOnDark} !text-[12px]`}>The Buyer’s Lens</p>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-3">
              {BUYERS_LENS.map(({ term, detail }) => (
                <div key={term} className="border-l-2 border-brand-light pl-3.5">
                  <dt className="font-display text-[16.5px] font-semibold leading-snug">{term}</dt>
                  <dd className="mt-0.5 text-[14px] leading-[1.45] text-navy-light">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
