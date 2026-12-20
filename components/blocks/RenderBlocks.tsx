import ArrowLink from '@/components/ArrowLink';
import ColumnsBand from '@/components/ColumnsBand';
import Contact from '@/components/Contact';
import ConversationBand from '@/components/ConversationBand';
import CtaBand from '@/components/CtaBand';
import FaqList from '@/components/FaqList';
import FounderProfile from '@/components/FounderProfile';
import Hero from '@/components/Hero';
import InfoCards from '@/components/InfoCards';
import LensPanel from '@/components/LensPanel';
import LinkCards from '@/components/LinkCards';
import PageHero from '@/components/PageHero';
import ProcessSection from '@/components/ProcessSection';
import RichTextSection from '@/components/RichTextSection';
import SmartLink from '@/components/SmartLink';
import SpeakingEngagements from '@/components/SpeakingEngagements';
import SpeakingInquiry from '@/components/SpeakingInquiry';
import SplitSection from '@/components/SplitSection';
import Stats from '@/components/Stats';
import StrengthsCard from '@/components/StrengthsCard';
import Testimonials from '@/components/Testimonials';
import { resolveImage } from '@/lib/images';
import type { PageSection } from '@/lib/pages/builtIn';
import type { SiteSettingsData } from '@/lib/siteDefaults';
import { btnPrimary } from '@/lib/styles';

// Draws a page from its sections, in order. Each kind of section the admin
// offers (payload/blocks/index.ts) maps to one component here; the components
// own the design, so a page is on-brand whatever it is made of.

type LinkField = { label?: string | null; href?: string | null } | null | undefined;

/** A link is shown only when it has both its wording and its address. */
const linkOf = (field: LinkField) =>
  field?.label?.trim() && field.href?.trim() ? { label: field.label.trim(), href: field.href.trim() } : undefined;

const texts = (rows: { text: string }[] | null | undefined) => (rows ?? []).map((row) => row.text).filter(Boolean);

const BACKGROUND = { white: 'white', green: 'green', blue: 'blue' } as const;
const bg = (value: string | null | undefined) => BACKGROUND[(value ?? 'white') as keyof typeof BACKGROUND] ?? 'white';

function Section({ section, index, settings }: { section: PageSection; index: number; settings: SiteSettingsData }) {
  // Every heading needs an id for its section to be named by; a section's own
  // anchor is used when it has one.
  const anchor = 'anchor' in section ? section.anchor?.trim() || undefined : undefined;
  const id = `${anchor ?? `section-${index + 1}`}-heading`;

  switch (section.blockType) {
    case 'homeHero': {
      const footnote = linkOf(section.footnote);
      return (
        <Hero
          eyebrow={section.eyebrow?.trim() || settings.tagline.replace(/\.$/, '')}
          headline={section.headline}
          intro={section.intro ?? undefined}
          image={resolveImage(section.image)}
          pathways={(section.pathways ?? []).flatMap((pathway) => {
            const cta = linkOf(pathway.cta);
            return cta
              ? [{ title: pathway.title, copy: pathway.copy ?? undefined, cta: cta.label, href: cta.href, tone: pathway.tone ?? 'green' }]
              : [];
          })}
          footnote={footnote ? { lead: section.footnoteLead?.trim() || undefined, ...footnote } : undefined}
        />
      );
    }

    case 'hero': {
      const image = section.media === 'photo' ? resolveImage(section.image) : undefined;
      const card = section.media === 'card' && section.panel?.items?.length ? section.panel : undefined;
      return (
        <PageHero
          eyebrow={section.eyebrow}
          title={section.title}
          intro={section.intro}
          cta={linkOf(section.cta)}
          image={image}
          portrait={Boolean(section.portrait)}
          chips={image ? texts(section.chips) : undefined}
          aside={
            card ? (
              <div className="flex justify-center desk:justify-end">
                <StrengthsCard title={card.title} items={card.items ?? []} tone="white" />
              </div>
            ) : undefined
          }
        />
      );
    }

    case 'stats':
      return <Stats items={section.items ?? []} />;

    case 'split': {
      const cta = linkOf(section.cta);
      const background = bg(section.background);
      const items = section.panel?.items ?? [];
      const hasPhoto = section.media === 'photo' || section.media === 'photoPanel';
      return (
        <SplitSection
          id={id}
          anchor={anchor}
          eyebrow={section.eyebrow}
          title={section.title}
          body={section.body}
          chips={texts(section.chips)}
          checklist={texts(section.checklist)}
          details={section.details ?? undefined}
          image={hasPhoto ? resolveImage(section.image) : undefined}
          overlay={
            section.media === 'photoPanel' && items.length ? (
              <LensPanel title={section.panel?.title} items={items} overlap />
            ) : undefined
          }
          media={
            section.media === 'panel' ? (
              <LensPanel title={section.panel?.title} items={items} />
            ) : section.media === 'card' ? (
              <div className="flex justify-center desk:justify-end">
                {/* The card contrasts with its section: tinted on white, white on a tint. */}
                <StrengthsCard title={section.panel?.title} items={items} tone={background === 'white' ? 'tint' : 'white'} />
              </div>
            ) : undefined
          }
          mediaSide={section.mediaSide ?? 'right'}
          background={background}
        >
          {cta &&
            (section.ctaStyle === 'button' ? (
              <SmartLink href={cta.href} className={btnPrimary}>
                {cta.label}
              </SmartLink>
            ) : (
              <ArrowLink href={cta.href}>{cta.label}</ArrowLink>
            ))}
        </SplitSection>
      );
    }

    case 'cards': {
      const cta = linkOf(section.cta);
      const Cards = section.style === 'linked' ? LinkCards : InfoCards;
      return (
        <Cards
          id={id}
          anchor={anchor}
          eyebrow={section.eyebrow}
          title={section.title}
          sub={section.sub}
          cards={section.cards ?? []}
          background={bg(section.background)}
        >
          {cta && <ArrowLink href={cta.href}>{cta.label}</ArrowLink>}
        </Cards>
      );
    }

    case 'process': {
      const steps = (section.steps ?? []).map(({ title, copy }) => ({ title, copy: copy ?? undefined }));
      return (
        <ProcessSection
          id={id}
          anchor={anchor}
          eyebrow={section.eyebrow}
          title={section.title}
          sub={section.sub}
          steps={steps}
          label={`${section.eyebrow?.trim() || section.title}: ${steps.length} steps`}
          background={bg(section.background)}
        />
      );
    }

    case 'band':
      return (
        <ColumnsBand
          id={id}
          title={section.title}
          intro={section.intro}
          columns={section.columns ?? []}
          tone={section.tone ?? 'green'}
        />
      );

    case 'cta':
      return (
        <CtaBand id={id} title={section.title} body={section.body} cta={linkOf(section.cta)} tone={section.tone ?? 'green'} />
      );

    case 'conversation':
      return <ConversationBand id={id} title={section.title} body={section.body} />;

    case 'faq':
      return (
        <FaqList
          groups={(section.groups ?? []).map((group) => ({
            id: group.anchor,
            title: group.title,
            items: group.items ?? [],
          }))}
        />
      );

    case 'founder': {
      const linkedinLabel = section.linkedinLabel?.trim();
      return (
        <FounderProfile
          id={id}
          eyebrow={section.eyebrow}
          name={section.name}
          bio={section.bio}
          image={resolveImage(section.image)}
          cta={linkOf(section.cta)}
          linkedin={linkedinLabel && settings.linkedin ? { label: linkedinLabel, href: settings.linkedin } : undefined}
        />
      );
    }

    case 'richText':
      return (
        <RichTextSection
          id={id}
          anchor={anchor}
          eyebrow={section.eyebrow}
          title={section.title}
          content={section.content as never}
          background={bg(section.background)}
        />
      );

    case 'testimonials':
      return <Testimonials id={id} title={section.title} />;

    case 'engagements':
      return (
        <SpeakingEngagements
          featured={{ eyebrow: section.featuredEyebrow, title: section.featuredTitle, sub: section.featuredSub }}
          catalog={{ eyebrow: section.catalogEyebrow, title: section.catalogTitle }}
        />
      );

    case 'contact':
      return (
        <Contact
          settings={settings}
          content={{
            eyebrow: section.eyebrow,
            title: section.title,
            intro: section.intro,
            booking: {
              title: section.booking?.title?.trim() || 'Complimentary introductory conversation',
              meta: section.booking?.meta,
              body: section.booking?.body,
              buttonLabel: section.booking?.buttonLabel?.trim() || 'View Available Times',
            },
            formTitle: section.formTitle?.trim() || 'Prefer to send a message?',
          }}
        />
      );

    case 'inquiry':
      return (
        <SpeakingInquiry
          id={id}
          anchor={anchor}
          eyebrow={section.eyebrow}
          title={section.title}
          body={section.body}
          formTitle={section.formTitle?.trim() || 'Invite David to speak'}
          phoneNumber={settings.phone}
        />
      );

    default:
      return null;
  }
}

export default function RenderBlocks({ sections, settings }: { sections: PageSection[]; settings: SiteSettingsData }) {
  return (
    <>
      {sections.map((section, index) => (
        <Section key={section.id ?? index} section={section} index={index} settings={settings} />
      ))}
    </>
  );
}

/** The questions on a page, as search engines' FAQ data — or nothing, when it has none. */
export function faqStructuredData(sections: PageSection[]) {
  const questions = sections.flatMap((section) =>
    section.blockType === 'faq' ? (section.groups ?? []).flatMap((group) => group.items ?? []) : [],
  );
  if (questions.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}
