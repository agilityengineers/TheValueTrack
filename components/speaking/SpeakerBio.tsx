import { links } from '@/lib/site';
import { CheckIcon, LinkedInIcon } from '../icons';

const LINK_CLASS = 'font-semibold text-ink underline decoration-mint decoration-2 underline-offset-4 hover:text-mint';

export default function SpeakerBio() {
  return (
    <section id="about-david" className="mx-auto max-w-shell px-6 py-24">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] items-center gap-[60px]">
        <div data-reveal>
          <p className="mb-[18px] font-display text-[13px] font-semibold uppercase tracking-[0.24em] text-mint">
            Meet Your Speaker
          </p>
          <h2 className="mb-5 font-display text-h2 text-ink">
            David Shavzin helps owners sell their companies.
          </h2>
          <p className="mb-[22px] font-display text-[20px] font-semibold text-mint">
            Interactive, engaging, and real-life client stories.
          </p>
          <p className="mb-[18px] text-base leading-[1.8]">
            David helps owners sell their companies, optimizing price and sale terms, allowing them
            to monetize their life’s work.
          </p>
          <p className="mb-[30px] text-base leading-[1.8]">
            He is a frequent speaker to business owners and professional advisors on the realities
            of the sale process, business value, and the preparation needed to create a smooth,
            timely, and successful transaction of a lifetime.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-sm bg-mint px-8 py-4 font-display text-[13.5px] font-semibold uppercase tracking-[0.14em] text-white transition-[background-color,transform] duration-[250ms] hover:-translate-y-0.5 hover:bg-mint-dark"
            >
              Invite David to Speak
            </a>
            <a
              href={links.linkedin}
              className="inline-flex items-center gap-[9px] font-display text-[13px] font-semibold tracking-[0.06em] text-mint hover:text-mint-dark"
            >
              <LinkedInIcon size={17} fill="currentColor" />
              Connect on LinkedIn
            </a>
          </div>
        </div>
        <div data-reveal>
          <div className="rounded-md border border-line bg-section px-8 py-10 sm:px-10 sm:py-11">
            <h3 className="mb-6 font-display text-[21px] font-semibold text-ink">
              Leadership &amp; credentials
            </h3>
            <ul className="flex flex-col gap-[18px] text-[15px] leading-[1.6] text-[#4c545b]">
              <li className="flex items-start gap-[11px]">
                <CheckIcon className="mt-0.5 shrink-0" />
                <span>
                  President and Co-Founder of{' '}
                  <a href={links.xpxAtlanta} className={LINK_CLASS}>
                    XPX Atlanta
                  </a>{' '}
                  (Exit Planning Exchange)
                </span>
              </li>
              <li className="flex items-start gap-[11px]">
                <CheckIcon className="mt-0.5 shrink-0" />
                <span>
                  Past President of the Institute of Management Consultants, Georgia Chapter
                </span>
              </li>
              <li className="flex items-start gap-[11px]">
                <CheckIcon className="mt-0.5 shrink-0" />
                <span>Certified Management Consultant (CMC) for 20 years</span>
              </li>
              <li className="flex items-start gap-[11px]">
                <CheckIcon className="mt-0.5 shrink-0" />
                <span>Founder of The Value Track — a practice created in 2000</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
