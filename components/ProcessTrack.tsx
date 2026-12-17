type Step = { title: string; copy?: string };

const COLUMNS = {
  3: 'desk:grid-cols-3',
  4: 'desk:grid-cols-4',
} as const;

// The reusable process graphic: steps drawn as numbered stations along a
// track. Across on a wide screen, down the page on a narrow one. Use it at
// most once per page (Value Growth approach, Business Exit transaction
// process, Valuation conversation).
export default function ProcessTrack({ steps, label }: { steps: Step[]; label: string }) {
  const columns = steps.length === 3 ? COLUMNS[3] : COLUMNS[4];

  return (
    <ol aria-label={label} className={`grid gap-x-8 ${columns}`}>
      {steps.map(({ title, copy }, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={title} data-reveal className="relative flex gap-5 pb-10 last:pb-0 desk:block desk:pb-0">
            {/* The track: a line running from this station to the next. */}
            {!isLast && (
              <span
                aria-hidden
                className="absolute bottom-0 left-[23px] top-12 w-[2px] bg-brand/30 desk:bottom-auto desk:left-12 desk:right-[-32px] desk:top-[23px] desk:h-[2px] desk:w-auto"
              />
            )}
            <span
              aria-hidden
              className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand font-display text-[18px] font-semibold text-white"
            >
              {index + 1}
            </span>
            <div className="desk:mt-6 desk:pr-2">
              <h3 className="mb-2.5 pt-2.5 font-display text-[21px] font-semibold leading-snug text-ink desk:pt-0">
                {title}
              </h3>
              {copy && <p className="text-[15.5px] leading-[1.75]">{copy}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
