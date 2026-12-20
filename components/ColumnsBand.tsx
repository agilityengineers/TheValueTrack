import { keepsWhole, sentences } from '@/lib/text';

const TONES = {
  green: 'bg-brand',
  navy: 'bg-navy',
} as const;

// A solid band with a headline above divided columns — the home page's
// "Preparation and execution. One connected approach." (deck slide 10).
// Edited in the admin as a "Solid band with columns" section.
export default function ColumnsBand({
  id,
  title,
  intro,
  columns,
  tone = 'green',
}: {
  id: string;
  title: string;
  intro?: string | null;
  columns: { title: string; copy?: string | null }[];
  tone?: keyof typeof TONES;
}) {
  return (
    <section aria-labelledby={id} className={`on-dark ${TONES[tone]} text-white`}>
      <div className="mx-auto max-w-shell px-6 py-[72px]">
        <div data-reveal className="mb-11 max-w-[760px]">
          {/* Each sentence stays whole, so the headline only breaks between them. */}
          <h2 id={id} className="font-display text-h2 text-white">
            {sentences(title).map((sentence, index) => (
              <span key={index}>
                {index > 0 && ' '}
                <span className={keepsWhole(sentence) ? 'sm:whitespace-nowrap' : ''}>{sentence}</span>
              </span>
            ))}
          </h2>
          {intro && <p className="mt-3 text-[17px] leading-[1.7] text-white/90">{intro}</p>}
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-9 gap-y-8">
          {columns.map(({ title: columnTitle, copy }, index) => (
            <div
              key={columnTitle}
              data-reveal
              className={index > 0 ? 'desk:border-l desk:border-white/30 desk:pl-9' : ''}
            >
              <h3 className="font-display text-[20px] font-bold">{columnTitle}</h3>
              {copy && <p className="mt-2.5 text-[15.5px] leading-[1.7] text-white/90">{copy}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
