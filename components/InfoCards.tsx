import SectionHeading from './SectionHeading';

type Card = { title: string; copy?: string | null };

const BACKGROUNDS = {
  white: 'bg-white',
  green: 'bg-brand-tint',
  blue: 'bg-navy-tint',
} as const;

// Three cards fill a row; four, or more than six, set four across.
function columns(count: number) {
  if (count === 4 || count > 6) return 'sm:grid-cols-2 desk:grid-cols-4';
  if (count === 2) return 'sm:grid-cols-2';
  if (count === 1) return 'mx-auto max-w-[560px]';
  return 'desk:grid-cols-3';
}

// A headline and a row of plain cards: a title and one or two sentences each.
// No icons — the deck asks for fewer graphics and more succinct sections.
// Edited in the admin as a "Cards" section.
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
  eyebrow?: string | null;
  title: string;
  sub?: string | null;
  cards: Card[];
  background?: keyof typeof BACKGROUNDS;
  /** Optional call to action under the cards. */
  children?: React.ReactNode;
}) {
  return (
    <section id={anchor} aria-labelledby={id} className={`${BACKGROUNDS[background]} py-24`}>
      <div className="mx-auto max-w-shell px-6">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} sub={sub} />
        <ul className={`grid gap-7 ${columns(cards.length)}`}>
          {cards.map(({ title: cardTitle, copy }) => (
            <li
              key={cardTitle}
              data-reveal
              className="rounded border border-line bg-white px-[34px] py-9"
            >
              <span aria-hidden className="mb-6 block h-[3px] w-10 rounded-full bg-brand" />
              <h3 className="font-display text-[21px] font-semibold text-ink">{cardTitle}</h3>
              {copy && <p className="mt-3 text-[15.5px] leading-[1.75]">{copy}</p>}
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
