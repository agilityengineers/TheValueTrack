import PageHero from './PageHero';

export type LegalSection = { heading: string; body: React.ReactNode };

// Layout for the Privacy Policy and Terms: a plain reading column with
// numbered sections and a list of them at the top.
export default function LegalPage({
  title,
  intro,
  lastUpdated,
  sections,
}: {
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
}) {
  const id = (index: number) => `section-${index + 1}`;

  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={intro} />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[820px] px-6">
          <p className="mb-10 text-[15px] text-muted">Last updated: {lastUpdated}</p>

          <nav aria-label="On this page" className="mb-14 rounded-md border border-line bg-navy-tint px-8 py-7">
            <h2 className="mb-4 font-display text-[17px] font-semibold text-ink">On this page</h2>
            <ol className="grid gap-x-8 gap-y-2 text-[15.5px] sm:grid-cols-2">
              {sections.map(({ heading }, index) => (
                <li key={heading}>
                  <a href={`#${id(index)}`} className="text-ink underline decoration-line-input underline-offset-4 hover:text-brand hover:decoration-brand">
                    {index + 1}. {heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-col gap-12">
            {sections.map(({ heading, body }, index) => (
              <section key={heading} id={id(index)} aria-labelledby={`${id(index)}-heading`}>
                <h2
                  id={`${id(index)}-heading`}
                  className="mb-4 font-display text-[24px] font-semibold leading-snug text-ink"
                >
                  {index + 1}. {heading}
                </h2>
                <div className="flex flex-col gap-4 text-[17px] leading-[1.8] [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-brand-dark [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
                  {body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
