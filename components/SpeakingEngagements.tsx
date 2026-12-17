import { visibleEngagements } from '@/lib/speaking';
import EngagementCard from './EngagementCard';
import SectionHeading from './SectionHeading';
import SpeakingCatalog from './SpeakingCatalog';

// Featured engagements, then the full catalog (deck slides 38–39). Both render
// nothing until an engagement is approved in lib/speaking.ts, so no unverified
// appearance is ever published. `preview` is for /preview/speaking/ only.
export default function SpeakingEngagements({ preview = false }: { preview?: boolean }) {
  const all = visibleEngagements(preview);
  if (all.length === 0) return null;

  const featured = all.filter((item) => item.featured).slice(0, 3);

  return (
    <>
      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="bg-brand-tint py-24">
          <div className="mx-auto max-w-shell px-6">
            <SectionHeading
              id="featured-heading"
              eyebrow="Featured"
              title="Featured engagements"
              sub="Selected examples of presentations and conversations."
            />
            <ul className="grid gap-7 sm:grid-cols-2 desk:grid-cols-3">
              {featured.map((engagement) => (
                <li key={engagement.id} data-reveal>
                  <EngagementCard engagement={engagement} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* The catalog earns its place once there is more to show than the featured row. */}
      {all.length > featured.length && (
        <section aria-labelledby="catalog-heading" className="bg-white py-24">
          <div className="mx-auto max-w-shell px-6">
            <SectionHeading
              id="catalog-heading"
              eyebrow="Appearances & Media"
              title="Explore appearances and media."
            />
            <SpeakingCatalog engagements={all} />
          </div>
        </section>
      )}
    </>
  );
}
