import Image from 'next/image';
import Link from 'next/link';
import { images, routes } from '@/lib/site';
import { btnPrimary, eyebrow, h2 } from '@/lib/styles';
import { CheckIcon } from './icons';

// Deck slide 12. The original "kick the tires" photo-and-checklist layout,
// now introducing the readiness self-assessment. The statements are six of
// the ten in the deck's draft (slide 54); David's final list replaces them.
const SAMPLE_STATEMENTS = [
  'Financial reports are reliable and timely.',
  'Leadership can operate without me.',
  'Customer concentration is manageable.',
  'Key processes are documented.',
  'I understand what drives business value.',
  'My personal financial and transition goals are clear.',
];

export default function AssessmentTeaser() {
  return (
    <section aria-labelledby="assessment-heading" className="bg-brand-tint py-24">
      <div className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] items-center gap-[60px] px-6">
        <div data-reveal>
          <div className="relative aspect-[3/2] overflow-hidden rounded">
            <Image
              src={images.assessment}
              alt="A business owner and an advisor reviewing a document together"
              fill
              placeholder="blur"
              sizes="(min-width: 981px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div data-reveal>
          <p className={`mb-[18px] ${eyebrow}`}>Self-Assessment</p>
          <h2 id="assessment-heading" className={`mb-[18px] ${h2}`}>
            How ready is your business for its next chapter?
          </h2>
          <p className="mb-7 text-[17px] leading-[1.8]">
            Take a quick self-assessment of your business and personal readiness. Identify the areas
            that deserve attention and, if helpful, discuss your results with us.
          </p>
          <ul className="mb-9 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-3">
            {SAMPLE_STATEMENTS.map((item) => (
              <li key={item} className="flex items-start gap-[11px] text-[15.5px] text-ink">
                <CheckIcon className="mt-0.5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
          <Link href={routes.assessment} className={btnPrimary}>
            Take the Self-Assessment
          </Link>
        </div>
      </div>
    </section>
  );
}
