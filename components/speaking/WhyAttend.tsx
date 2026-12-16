const AUDIENCES = [
  {
    title: 'Business owners',
    copy: 'As an owner (and future seller), you will walk away understanding how to build value and the transaction process. You learn the critical steps for a successful transaction — and why you need to start planning now, regardless of how far you are from your exit.',
  },
  {
    title: 'Professional advisors',
    copy: 'You will gain insights into an advisory approach that focuses on maximizing client transaction value and improves the services you provide. A collaborative advisory team brings better advice and outcomes for our clients.',
  },
];

export default function WhyAttend() {
  return (
    <section aria-labelledby="why-attend" className="bg-mint">
      <div className="mx-auto grid max-w-shell gap-9 px-6 py-16 desk:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="text-white">
          <h2 id="why-attend" className="font-display text-[clamp(26px,3vw,34px)] font-bold leading-[1.15]">
            Why attend?
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#e9fbf5]">
            Sessions built for two audiences.
          </p>
        </div>
        {AUDIENCES.map(({ title, copy }) => (
          <div
            key={title}
            className="border-t border-white/[0.28] pt-8 text-white desk:border-l desk:border-t-0 desk:pl-9 desk:pt-0"
          >
            <h3 className="mb-2.5 font-display text-[20px] font-bold">{title}</h3>
            <p className="text-[15px] leading-[1.7] text-[#e9fbf5]">{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
