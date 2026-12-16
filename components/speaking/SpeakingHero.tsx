import Image from 'next/image';
import { speaker } from '@/lib/speaking';

export default function SpeakingHero() {
  return (
    <section
      id="speaking"
      className="relative overflow-hidden bg-[linear-gradient(120deg,#1e2c32,#26373c)]"
    >
      <div className="mx-auto grid max-w-shell items-center gap-x-[60px] gap-y-14 px-6 pb-[92px] pt-20 desk:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] desk:py-24">
        <div className="max-w-[620px]">
          <p className="mb-5 font-display text-[14px] font-semibold uppercase tracking-[0.32em] text-mint-light">
            Speaking &amp; Media
          </p>
          <h1 className="mb-6 font-display text-hero text-white">
            Critical topics for owners and their advisors.
          </h1>
          <p className="mb-[38px] max-w-[540px] text-[19px] leading-[1.7] text-[#e6ecee]">
            David Shavzin shares what happens in the business sale process, value from the
            perspective of a buyer, and how to maximize value so you can exit on your own terms.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-sm bg-mint px-9 py-[18px] font-display text-[13.5px] font-semibold uppercase tracking-[0.14em] text-white transition-[background-color,transform] duration-[250ms] hover:-translate-y-0.5 hover:bg-mint-dark"
            >
              Invite David to Speak
            </a>
            <a
              href="#topics"
              className="inline-flex items-center gap-2.5 rounded-sm border-2 border-white/[0.55] px-[34px] py-4 font-display text-[13.5px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-[250ms] hover:border-white hover:bg-white hover:text-ink"
            >
              Choose a Topic
            </a>
          </div>
        </div>
        <figure className="relative mx-auto w-full max-w-[520px] desk:max-w-none">
          <Image
            src={speaker.headshot}
            alt={speaker.headshotAlt}
            priority
            placeholder="blur"
            sizes="(min-width: 981px) 490px, (min-width: 568px) 520px, calc(100vw - 48px)"
            className="h-auto w-full rounded"
          />
          <figcaption className="absolute -bottom-[22px] left-4 rounded bg-mint px-[26px] py-5 text-white shadow-badge desk:-left-[22px]">
            <div className="font-display text-[20px] font-bold leading-tight">{speaker.name}</div>
            <div className="mt-1 text-sm leading-[1.4]">{speaker.role}</div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
