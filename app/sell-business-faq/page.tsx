import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: 'Business Exit Planning FAQ',
  description: 'Answers to common valuation and exit questions.',
  alternates: { canonical: '/sell-business-faq/' },
};

// Holding page — headline and introduction from deck slides 42–43. The full page is a later phase.
export default function FaqPage() {
  return (
    <PlaceholderPage
      eyebrow="FAQ"
      title="Frequently asked questions"
      intro="Answers on building value, planning your exit and selling your business."
    />
  );
}
