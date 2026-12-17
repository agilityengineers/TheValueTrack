import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import InfoCards from '@/components/InfoCards';
import PageHero from '@/components/PageHero';
import ProcessSection from '@/components/ProcessSection';
import { images, routes } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Increase Business Value',
  description: 'Strengthen earnings, reduce risk and build transferable value.',
  alternates: { canonical: '/value-building/' },
};

// Value Growth — deck slides 14–17.
const VALUE_DRIVERS = [
  {
    title: 'Financial strength',
    copy: 'Sustainable earnings, cash flow, and reliable financial reporting.',
  },
  {
    title: 'Transferability',
    copy: 'Buyers want a business that can thrive without its current owner. Building a strong management team, documenting critical processes and reducing owner dependence can significantly improve transferability and attractiveness to buyers.',
  },
  {
    title: 'Market resilience',
    copy: 'Customer diversity, recurring revenue, and competitive position.',
  },
];

const APPROACH_STEPS = [
  { title: 'Assess', copy: 'Understand current value, risks, and owner goals.' },
  { title: 'Prioritize', copy: 'Identify opportunities with meaningful impact.' },
  { title: 'Execute', copy: 'Work with your team and advisors to implement changes.' },
  { title: 'Track', copy: 'Monitor results and revisit priorities as conditions change.' },
];

export default function ValueGrowthPage() {
  return (
    <>
      <PageHero
        eyebrow="Value Growth"
        title="Increase the value of your business."
        intro="Build sustainable earnings, reduce risk and make your business less dependent on you. A more transferable business gives you more choices, whether or not you plan to sell."
        cta={{ label: 'Discuss your growth priorities', href: routes.contact }}
        image={images.leadershipTeam}
        imageAlt="A leadership team standing together on a manufacturing floor"
        chips={['Strengthen earnings', 'Reduce risk', 'Build management depth']}
      />
      <InfoCards
        id="value-drivers-heading"
        eyebrow="Value Drivers"
        title="Think like a buyer. Run a better business."
        sub="A buyer looks beyond revenue and earnings to the durability of the business."
        cards={VALUE_DRIVERS}
      />
      <ProcessSection
        id="approach-heading"
        eyebrow="Our Approach"
        title="Turn priorities into progress."
        sub="A practical plan, tailored to your business and objectives."
        steps={APPROACH_STEPS}
        label="Our approach in four steps"
        background="green"
      />
      <CtaBand
        id="next-step-heading"
        title="Start with a clearer picture."
        body="You do not need to be preparing for a sale to benefit from a buyer-focused assessment of your business. Identify opportunities and decide what to work on first."
        cta={{ label: 'Take the Self-Assessment', href: routes.assessment }}
      />
    </>
  );
}
