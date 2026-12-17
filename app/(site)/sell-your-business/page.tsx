import type { Metadata } from 'next';
import ArrowLink from '@/components/ArrowLink';
import ConversationBand from '@/components/ConversationBand';
import InfoCards from '@/components/InfoCards';
import LensPanel from '@/components/LensPanel';
import PageHero from '@/components/PageHero';
import ProcessSection from '@/components/ProcessSection';
import SplitSection from '@/components/SplitSection';
import { images, routes } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Sell Your Business | M&A Advisory',
  description: 'Explore succession, partial or full sale with experienced sell-side M&A guidance.',
  alternates: { canonical: '/sell-your-business/' },
};

// Business Exit & M&A — deck slides 19–24. The home page links straight to two
// parts of this page: #options and #approached.
const EXIT_OPTIONS = [
  {
    title: 'Third-party sale',
    copy: 'Strategic or financial buyer; full or partial ownership sale.',
  },
  {
    title: 'Internal transition',
    copy: 'Family succession or management ownership.',
  },
  {
    title: 'Other structures',
    copy: 'Recapitalization, merger or staged transition where appropriate.',
  },
];

const TRANSACTION_STEPS = [
  {
    title: 'Prepare',
    copy: 'Assess business readiness, establish realistic valuation expectations, normalize financial results and develop a compelling presentation of your business, its strengths and growth opportunities.',
  },
  {
    title: 'Go to market',
    copy: 'Develop a targeted buyer strategy, confidentially market the business, identify and qualify prospective buyers, and manage communications while protecting sensitive information.',
  },
  {
    title: 'Negotiate',
    copy: 'Evaluate competing offers, negotiate purchase price and deal structure, assess buyer fit, and navigate the letter of intent to achieve terms aligned with your financial and personal objectives.',
  },
  {
    title: 'Close',
    copy: 'Manage the due diligence process, address emerging issues, collaborate with your legal, tax and financial advisors, and help facilitate a successful closing and ownership transition.',
  },
];

const BEFORE_YOU_RESPOND = [
  { term: 'Protect', detail: 'Confidentiality' },
  { term: 'Evaluate', detail: 'Buyer and offer' },
  { term: 'Compare', detail: 'Alternatives' },
];

const DEAL_QUALITY = [
  {
    title: 'Economics',
    copy: 'Cash at closing, contingent payments, taxes, and risk.',
  },
  {
    title: 'People',
    copy: 'Employees, family, culture, and continuity.',
  },
  {
    title: 'Your future',
    copy: 'Timing, future involvement, and personal goals.',
  },
];

export default function BusinessExitPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Exit & M&A"
        title="Selling your business starts with the right strategy."
        intro="Whether you are considering succession, a partial sale or a full exit, we help you evaluate your options and execute the right strategy. Our sell-side M&A and business brokerage experience connects preparation with execution."
        cta={{ label: 'Explore your exit options', href: '#options' }}
        image={images.ownerReflecting}
        imageAlt="A business owner looking out of an office window, thinking"
        chips={['Full sale', 'Partial sale', 'Succession']}
      />
      <InfoCards
        id="options-heading"
        anchor="options"
        eyebrow="Exit Options"
        title="There is more than one way to exit."
        sub="The right structure depends on your objectives, timeline, business and family."
        cards={EXIT_OPTIONS}
      />
      <SplitSection
        id="owner-readiness-heading"
        eyebrow="Owner Readiness"
        title="Prepare yourself, not just your company."
        body="What will life after selling your business look like? How much capital will you need? What role do you want to retain? We collaborate with your financial, tax and estate advisors to align your personal and business plans."
        chips={['Life', 'Capital', 'Future role']}
        image={images.ownersInConversation}
        imageAlt="Two business owners talking through their plans"
        mediaSide="left"
        background="green"
      >
        <ArrowLink href={routes.assessment}>Assess your readiness</ArrowLink>
      </SplitSection>
      <ProcessSection
        id="process-heading"
        eyebrow="Transaction Process"
        title="From preparation to closing."
        sub="Our sell-side M&A process helps you stay focused on running your business."
        steps={TRANSACTION_STEPS}
        label="The transaction process in four steps"
      />
      <SplitSection
        id="inbound-offer-heading"
        anchor="approached"
        eyebrow="Unsolicited Offers"
        title="Someone wants to buy your business. Now what?"
        body="An unsolicited offer can create opportunity — and risk. Before sharing sensitive information or agreeing to exclusivity, evaluate the buyer, the terms and your alternatives."
        media={<LensPanel title="Before You Respond" items={BEFORE_YOU_RESPOND} />}
        background="blue"
      >
        <ArrowLink href={routes.contact}>Discuss the opportunity confidentially</ArrowLink>
      </SplitSection>
      <InfoCards
        id="deal-quality-heading"
        eyebrow="Deal Quality"
        title="A successful exit is more than the price."
        sub="Evaluate the whole outcome, not simply the headline number."
        cards={DEAL_QUALITY}
      />
      <ConversationBand />
    </>
  );
}
