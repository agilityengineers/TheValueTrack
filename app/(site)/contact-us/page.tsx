import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: { absolute: 'Contact The Value Track' },
  description: 'Schedule a complimentary 30-minute conversation.',
  alternates: { canonical: '/contact-us/' },
};

// Deck slides 51–52: booking first, then the short message form.
export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s start a conversation."
        intro="Whether you want to increase business value, explore succession or discuss selling your company, we welcome a confidential conversation. Schedule a complimentary 30-minute introductory call."
      />
      <Contact showIntro={false} />
    </>
  );
}
