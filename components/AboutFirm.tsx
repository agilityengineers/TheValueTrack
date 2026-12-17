import Link from 'next/link';
import { routes } from '@/lib/site';
import { eyebrow, h2, textLink, textLinkArrow } from '@/lib/styles';
import { BriefcaseIcon, EyeIcon, TargetIcon } from './icons';

// Deck slide 31. The home page block is about the firm; David's own profile
// and headshot live on the About page.
const STRENGTHS = [
  { icon: BriefcaseIcon, term: 'Experience', detail: 'Finance • operations • M&A' },
  { icon: EyeIcon, term: 'Perspective', detail: 'Think like a buyer' },
  { icon: TargetIcon, term: 'Execution', detail: 'Practical advisory support' },
];

export default function AboutFirm() {
  return (
    <section aria-labelledby="about-heading" className="mx-auto max-w-shell px-6 py-24">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] items-center gap-[60px]">
        <div data-reveal>
          <p className={`mb-[18px] ${eyebrow}`}>About The Value Track</p>
          <h2 id="about-heading" className={`mb-6 ${h2}`}>
            Strategic thinking. Practical execution.
          </h2>
          <p className="mb-[30px] text-[17px] leading-[1.8]">
            Founded in 2000, The Value Track is a boutique value growth and exit advisory firm based
            in the Atlanta area. We help privately held business owners build value and navigate
            ownership transitions, combining strategic consulting with hands-on M&amp;A experience.
          </p>
          <Link href={routes.about} className={textLink}>
            Get to know our approach{' '}
            <span aria-hidden className={textLinkArrow}>
              →
            </span>
          </Link>
        </div>

        <div data-reveal className="flex justify-center desk:justify-end">
          <div className="w-full max-w-[440px] rounded-md border border-line bg-navy-tint px-9 py-10">
            <p className={`mb-7 ${eyebrow} !text-[12px]`}>Strategy Through Execution</p>
            <dl className="flex flex-col gap-6">
              {STRENGTHS.map(({ icon: Icon, term, detail }) => (
                <div key={term} className="flex items-center gap-4">
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-white text-brand">
                    <Icon />
                  </span>
                  <div>
                    <dt className="font-display text-[18px] font-semibold text-ink">{term}</dt>
                    <dd className="text-[15px] leading-[1.5] text-body">{detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
