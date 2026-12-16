import { topics } from '@/lib/speaking';

export default function Topics() {
  return (
    <section id="topics" className="bg-section py-24">
      <div className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] items-start gap-[60px] px-6">
        <div data-reveal>
          <p className="mb-[18px] font-display text-[13px] font-semibold uppercase tracking-[0.24em] text-mint">
            Choose a Topic
          </p>
          <h2 className="mb-5 font-display text-h2 text-ink">
            Understand what drives business value — what a buyer will pay.
          </h2>
          <p className="mb-[18px] text-base leading-[1.8]">
            Business owners start out to create their future but soon get so caught up in the
            day-to-day that they lose their focus on value creation. They are too often unprepared
            when the time comes to sell.
          </p>
          <p className="mb-7 text-base leading-[1.8]">
            Owners need to understand what drives business value, then get laser-focused on making
            decisions that will help them reach the sale price they want or need.
          </p>
          <p className="border-l-[3px] border-mint pl-5 font-display text-[18px] font-semibold leading-[1.55] text-ink">
            In the next 5–10 years, nearly 4 million businesses will be up for sale. How will they
            separate themselves from the noise?
          </p>
        </div>
        <ol data-reveal className="flex flex-col gap-4">
          {topics.map(({ title, audience }, index) => (
            <li
              key={title}
              className="flex items-start gap-5 rounded border border-line bg-white px-7 py-6"
            >
              <span
                aria-hidden
                className="mt-0.5 w-7 shrink-0 font-display text-[15px] font-semibold tabular-nums tracking-[0.08em] text-mint"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-[18px] font-semibold leading-[1.4] text-ink">
                  {title}
                </h3>
                <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                  {audience}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
