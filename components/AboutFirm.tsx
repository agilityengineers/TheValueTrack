import { routes } from '@/lib/site';
import { eyebrow, h2 } from '@/lib/styles';
import ArrowLink from './ArrowLink';
import StrengthsCard from './StrengthsCard';

// Deck slide 31. The home page block is about the firm; David's own profile
// and headshot live on the About page.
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
          <ArrowLink href={routes.about}>Get to know our approach</ArrowLink>
        </div>

        <div data-reveal className="flex justify-center desk:justify-end">
          <StrengthsCard />
        </div>
      </div>
    </section>
  );
}
