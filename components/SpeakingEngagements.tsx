import { getEngagements } from '@/lib/cms';
import EngagementCard from './EngagementCard';
import SectionHeading from './SectionHeading';
import SpeakingCatalog from './SpeakingCatalog';

// Featured engagements, then the catalog of all the others (deck slides 38–39).
// Managed in the admin (Speaking engagements); an entry shows while "Show on
// website" is ticked. The two headings are the page's own "Speaking engagements" section. An engagement appears once: the three in the featured row
// are not repeated in the catalog directly beneath it.
export default async function SpeakingEngagements({
  featured: featuredHeading = { eyebrow: 'Featured', title: 'Featured engagements', sub: 'Selected examples of presentations and conversations.' },
  catalog = { eyebrow: 'Appearances & Media', title: 'A sampling of appearances and media' },
}: {
  featured?: { eyebrow?: string | null; title: string; sub?: string | null };
  catalog?: { eyebrow?: string | null; title: string };
} = {}) {
  const all = await getEngagements();
  if (all.length === 0) return null;

  const featured = all.filter((item) => item.featured).slice(0, 3);
  const others = all.filter((item) => !featured.includes(item));

  return (
    <>
      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="bg-brand-tint py-24">
          <div className="mx-auto max-w-shell px-6">
            <SectionHeading
              id="featured-heading"
              eyebrow={featuredHeading.eyebrow}
              title={featuredHeading.title}
              sub={featuredHeading.sub}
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
      {others.length > 0 && (
        <section aria-labelledby="catalog-heading" className="bg-white py-24">
          <div className="mx-auto max-w-shell px-6">
            <SectionHeading
              id="catalog-heading"
              eyebrow={catalog.eyebrow}
              title={catalog.title}
            />
            <SpeakingCatalog engagements={others} />
          </div>
        </section>
      )}
    </>
  );
}
