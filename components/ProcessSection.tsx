import ProcessTrack from './ProcessTrack';
import SectionHeading from './SectionHeading';

const BACKGROUNDS = {
  white: 'bg-white',
  green: 'bg-brand-tint',
  blue: 'bg-navy-tint',
} as const;

// A headline followed by the track graphic.
export default function ProcessSection({
  id,
  eyebrow,
  title,
  sub,
  steps,
  label,
  background = 'white',
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  sub?: string;
  steps: { title: string; copy?: string }[];
  /** Accessible name for the list of steps. */
  label: string;
  background?: keyof typeof BACKGROUNDS;
  /** Optional call to action under the track. */
  children?: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`${BACKGROUNDS[background]} py-24`}>
      <div className="mx-auto max-w-shell px-6">
        <SectionHeading id={id} eyebrow={eyebrow} title={title} sub={sub} />
        <ProcessTrack steps={steps} label={label} />
        {children && (
          <div data-reveal className="mt-14 text-center">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
