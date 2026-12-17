import SectionHeading from './SectionHeading';

type Card = { title: string; copy: string };

const BACKGROUNDS = {
  white: 'bg-white',
  green: 'bg-brand-tint',
  blue: 'bg-navy-tint',
} as const;

const COLUMNS = {
  3: 'desk:grid-cols-3',
  4: 'sm:grid-cols-2 desk:grid-cols-4',
} as const;

// A headline and a row of plain cards: a title and one or two sentences each.
// No icons — the deck asks for fewer graphics and more succinct sections.
export default function InfoCards({
  id,
  anchor,
  eyebrow,
  title,
  sub,
  cards,
  background = 'white',
  children,
}: {
  id: string;
  /** Optional in-page anchor, e.g. "options" for /sell-your-business/#options. */
  anchor?: string;
  eyebrow: string;
  title: string;
  sub?: string;
  cards: Card[];
  background?: keyof typeof BACKGROUNDS;
  /** Optional call to action under the cards. */
  children?: React.ReactNode;
}) {
  const columns = cards.length === 4 ? COLUMNS[4] : COLUMNS[3];

  return (
    <section id={anchor} aria-labelledby={id} className={`${BACKGROUNDS[background]} py-24`}>
      <div className="mx-auto max-w-shell px-6">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} sub={sub} />
        <ul className={`grid gap-7 ${columns}`}>
          {cards.map(({ title: cardTitle, copy }) => (
            <li
              key={cardTitle}
              data-reveal
              className="rounded border border-line bg-white px-[34px] py-9"
            >
              <span aria-hidden className="mb-6 block h-[3px] w-10 rounded-full bg-brand" />
              <h3 className="mb-3 font-display text-[21px] font-semibold text-ink">{cardTitle}</h3>
              <p className="text-[15.5px] leading-[1.75]">{copy}</p>
            </li>
          ))}
        </ul>
        {children && (
          <div data-reveal className="mt-12 text-center">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
