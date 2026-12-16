import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ScrollReveal from '@/components/ScrollReveal';
import Engagements from '@/components/speaking/Engagements';
import SpeakerBio from '@/components/speaking/SpeakerBio';
import SpeakerContact from '@/components/speaking/SpeakerContact';
import SpeakerFacts from '@/components/speaking/SpeakerFacts';
import SpeakingHero from '@/components/speaking/SpeakingHero';
import Topics from '@/components/speaking/Topics';
import WhyAttend from '@/components/speaking/WhyAttend';

export const metadata: Metadata = {
  title: 'Speaking & Media — David Shavzin | The Value Track',
  description:
    'Invite David Shavzin to speak. Critical topics for business owners and their professional advisors: what happens in the business sale process, value from the perspective of a buyer, and how to maximize value so owners can exit on their own terms.',
};

export default function SpeakingPage() {
  return (
    <>
      <a
        href="#speaking"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[70] focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <SpeakingHero />
        <SpeakerFacts />
        <SpeakerBio />
        <Topics />
        <WhyAttend />
        <Engagements />
        <SpeakerContact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
