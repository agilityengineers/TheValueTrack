import type { Metadata } from 'next';
import ConversationBand from '@/components/ConversationBand';
import FaqList from '@/components/FaqList';
import PageHero from '@/components/PageHero';
import { faqGroups } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'Business Exit Planning FAQ',
  description: 'Answers to common valuation and exit questions.',
  alternates: { canonical: '/sell-business-faq/' },
};

// Structured data for search engines, built from the same questions the page shows.
const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((group) =>
    group.items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  ),
};

// FAQ — deck slides 42–43.
export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // The content is our own static data, serialized; "<" is escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, '\\u003c'),
        }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Answers on building value, planning your exit and selling your business."
      />
      <FaqList groups={faqGroups} />
      <ConversationBand />
    </>
  );
}
