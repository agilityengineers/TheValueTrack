import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: 'Business Readiness Self-Assessment',
  description: 'Take a quick self-assessment of your business and personal readiness.',
  alternates: { canonical: '/assessment/' },
};

// Holding page — headline and introduction from deck slide 12. The full page is a later phase.
export default function AssessmentPage() {
  return (
    <PlaceholderPage
      eyebrow="Self-Assessment"
      title="How ready is your business for its next chapter?"
      intro="Take a quick self-assessment of your business and personal readiness. Identify the areas that deserve attention and, if helpful, discuss your results with us."
    />
  );
}
