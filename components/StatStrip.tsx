// Icon + uppercase label + bold value strip (the band under each page's hero).

export type StatItem = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

type StatStripProps = {
  /** Accessible name for the strip. */
  label: string;
  items: StatItem[];
  /** Slightly smaller values, for strips whose values run longer. */
  compact?: boolean;
};

export default function StatStrip({ label, items, compact = false }: StatStripProps) {
  return (
    <section aria-label={label} className="border-b border-[#e9ecee] bg-section">
      <dl className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-8 px-6 py-12">
        {items.map(({ icon, label: itemLabel, value }) => (
          <div key={itemLabel} className="flex items-center gap-4">
            <span className="shrink-0">{icon}</span>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                {itemLabel}
              </dt>
              <dd className={`font-display font-bold text-ink ${compact ? 'text-xl' : 'text-2xl'}`}>
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
