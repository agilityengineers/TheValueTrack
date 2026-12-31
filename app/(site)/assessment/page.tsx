import type { Metadata } from 'next';
import AssessmentTool from '@/components/AssessmentTool';
import PageHero from '@/components/PageHero';
import { ASSESSMENT_TITLE } from '@/lib/assessment';
import { getAssessment, getSiteSettings } from '@/lib/cms';
import { schedulingHref } from '@/lib/siteDefaults';

export const metadata: Metadata = {
  title: `${ASSESSMENT_TITLE} Self-Assessment`,
  description: 'Take a quick self-assessment of your business and personal readiness.',
  alternates: { canonical: '/assessment/' },
};

// Refresh from the admin at most every five minutes; edits there also refresh it at once.
export const revalidate = 300;

// Self-assessment — deck slides 12, 17 and 54. Statements and score bands are
// edited in the admin (Self-assessment); lib/assessment.ts holds the starting set.
export default async function AssessmentPage() {
  const [{ statements, bands }, settings] = await Promise.all([getAssessment(), getSiteSettings()]);

  return (
    <>
      <div className="print:hidden">
        <PageHero
          eyebrow="Self-Assessment"
          title={ASSESSMENT_TITLE}
          intro="Take a quick self-assessment of your business and personal readiness. Identify the areas that deserve attention and, if helpful, discuss your results with us."
        />
      </div>
      <AssessmentTool
        statements={statements}
        bands={bands}
        phoneNumber={settings.phone}
        scheduling={schedulingHref(settings)}
      />
    </>
  );
}
