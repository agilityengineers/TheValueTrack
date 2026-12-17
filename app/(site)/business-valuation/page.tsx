import type { Metadata } from 'next';
import ConversationBand from '@/components/ConversationBand';
import InfoCards from '@/components/InfoCards';
import PageHero from '@/components/PageHero';
import ProcessSection from '@/components/ProcessSection';
import { images, routes } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Business Valuation | What Is Your Business Worth?' },
  description:
    'Understand what drives your company’s potential market value and plan your next step.',
  alternates: { canonical: '/business-valuation/' },
};

// Business Valuation — deck slides 26–29. The page describes an advisor-led
// value conversation; it makes no promise of an instant or certified appraisal.
const VALUE_FRAMEWORK = [
  {
    title: 'Earnings',
    copy: 'Normalized EBITDA or other sustainable earnings, cash flow, and appropriate valuation multiples.',
  },
  {
    title: 'Risk & opportunity',
    copy: 'Owner dependence, customer concentration, growth, and market conditions.',
  },
  {
    title: 'Transaction context',
    copy: 'Buyer fit, financing, deal structure, and terms.',
  },
];

const USE_CASES = [
  {
    title: 'Growth planning',
    copy: 'Establish a baseline and monitor improvements.',
  },
  {
    title: 'Ownership transition',
    copy: 'Evaluate readiness and align expectations.',
  },
  {
    title: 'Buyer discussions',
    copy: 'Make informed decisions when opportunities arise.',
  },
];

const VALUE_DISCUSSION_STEPS = [
  { title: 'Share high-level context' },
  { title: 'Discuss earnings and risks' },
  { title: 'Agree on the next step' },
];

export default function BusinessValuationPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Valuation"
        title="What is your business worth — and why?"
        intro="Understand the earnings, risks and market factors that shape your company’s potential value. Use that insight to prioritize improvements and make informed ownership decisions."
        cta={{ label: 'Discuss your business value', href: routes.contact }}
        image={images.ownerAdvisorReview}
        imageAlt="A business owner and an advisor reviewing a document together"
        chips={['Earnings', 'Risk', 'Market']}
      />
      <InfoCards
        id="value-framework-heading"
        eyebrow="Value Framework"
        title="Value is more than a multiple."
        sub="Two companies with similar earnings can command very different prices."
        cards={VALUE_FRAMEWORK}
      />
      <InfoCards
        id="use-cases-heading"
        eyebrow="When It Helps"
        title="Know your value before you need it."
        sub="A realistic starting point makes planning more productive."
        cards={USE_CASES}
        background="green"
      />
      <ProcessSection
        id="value-discussion-heading"
        eyebrow="The Value Discussion"
        title="Start with a business value conversation."
        sub="Start with an advisor-led business value assessment. We discuss your earnings, value drivers and objectives, then determine whether a more detailed valuation is appropriate."
        steps={VALUE_DISCUSSION_STEPS}
        label="The value discussion in three steps"
      />
      <ConversationBand />
    </>
  );
}
