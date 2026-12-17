// Deck slide 10. The same solid band and three divided columns as before,
// in brand green, with the connected-approach headline above them.
const DIFFERENTIATORS = [
  {
    title: 'Buyer perspective',
    copy: 'Think like a buyer: understand value drivers, transferability and risk.',
  },
  {
    title: 'Hands-on partnership',
    copy: 'We go beyond assessments and recommendations, working alongside owners, management teams and specialized advisors to implement initiatives that strengthen business performance and increase enterprise value.',
  },
  {
    title: 'Collaborative team',
    copy: 'Work alongside your legal, tax, financial and other advisors.',
  },
];

export default function Differentiators() {
  return (
    <section aria-labelledby="differentiators-heading" className="on-dark bg-brand text-white">
      <div className="mx-auto max-w-shell px-6 py-[72px]">
        <div data-reveal className="mb-11 max-w-[760px]">
          <h2 id="differentiators-heading" className="mb-3 font-display text-h2 text-white">
            <span className="sm:whitespace-nowrap">Preparation and execution.</span>{' '}
            <span className="sm:whitespace-nowrap">One connected approach.</span>
          </h2>
          <p className="text-[17px] leading-[1.7] text-white/90">
            Strategic consulting, finance, operations and sell-side M&amp;A — one connected advisory
            approach.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-9 gap-y-8">
          {DIFFERENTIATORS.map(({ title, copy }, index) => (
            <div
              key={title}
              data-reveal
              className={index > 0 ? 'desk:border-l desk:border-white/30 desk:pl-9' : ''}
            >
              <h3 className="mb-2.5 font-display text-[20px] font-bold">{title}</h3>
              <p className="text-[15.5px] leading-[1.7] text-white/90">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
