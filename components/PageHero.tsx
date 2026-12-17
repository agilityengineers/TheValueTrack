import { eyebrowOnDark } from '@/lib/styles';

// The opening band of every inner page: section name, headline, one paragraph.
export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="on-dark bg-navy text-white">
      <div className="mx-auto max-w-shell px-6 py-16 desk:py-[84px]">
        <p className={`mb-5 ${eyebrowOnDark}`}>{eyebrow}</p>
        <h1 className="mb-6 max-w-[900px] text-balance font-display text-[clamp(32px,4.6vw,50px)] font-bold leading-[1.12] tracking-[-0.01em]">
          {title}
        </h1>
        <p className="max-w-[760px] text-[18.5px] leading-[1.75] text-[#e3e8f2]">{intro}</p>
      </div>
    </section>
  );
}
