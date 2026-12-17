import type { Metadata } from 'next';
import AboutFirm from '@/components/AboutFirm';
import AssessmentTeaser from '@/components/AssessmentTeaser';
import Contact from '@/components/Contact';
import Differentiators from '@/components/Differentiators';
import EntryPoints from '@/components/EntryPoints';
import Hero from '@/components/Hero';
import Philosophy from '@/components/Philosophy';
import Stats from '@/components/Stats';
import Testimonials from '@/components/Testimonials';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Refresh from the admin at most every five minutes; edits there also refresh it at once.
export const revalidate = 300;

// Home (deck slides 7–12). The client-quotes section renders nothing until a
// quote is marked "Show on website" in the admin; its design can be reviewed
// at /preview/client-quotes/.
export default function Page() {
  return (
    <>
      <Hero />
      <Stats />
      <Philosophy />
      <EntryPoints />
      <Differentiators />
      <AboutFirm />
      <Testimonials />
      <AssessmentTeaser />
      <Contact />
    </>
  );
}
