import type { Metadata } from 'next';
import PlaceholderPage from '@/components/PlaceholderPage';

export const metadata: Metadata = {
  title: 'Sell Your Business | M&A Advisory',
  description: 'Explore succession, partial or full sale with experienced sell-side M&A guidance.',
  alternates: { canonical: '/sell-your-business/' },
};

// Holding page — headline and introduction from deck slide 19. The full page is a later phase.
export default function BusinessExitPage() {
  return (
    <PlaceholderPage
      eyebrow="Business Exit & M&A"
      title="Selling your business starts with the right strategy."
      intro="Whether you are considering succession, a partial sale or a full exit, we help you evaluate your options and execute the right strategy. Our sell-side M&A and business brokerage experience connects preparation with execution."
    />
  );
}
