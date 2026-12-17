import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: { absolute: 'Business Valuation | What Is Your Business Worth?' },
  description: 'Understand what drives your company’s potential market value and plan your next step.',
  alternates: { canonical: '/business-valuation/' },
};

// Holding page — headline and introduction from deck slide 26. The full page is a later phase.
export default function BusinessValuationPage() {
  return (
    <PlaceholderPage
      eyebrow="Business Valuation"
      title="What is your business worth — and why?"
      intro="Understand the earnings, risks and market factors that shape your company’s potential value. Use that insight to prioritize improvements and make informed ownership decisions."
    />
  );
}
