import type { SiteSettingsData } from '@/lib/siteDefaults';
import { CONTACT_FORM_ANCHOR, telHref } from '@/lib/siteDefaults';
import { btnPrimary, eyebrow as eyebrowClass, h2 } from '@/lib/styles';
import ContactForm from './ContactForm';
import { ExternalLinkIcon, LinkedInIcon, MailIcon, PhoneIcon } from './icons';

export type ContactContent = {
  /** Left empty on the Contact page, where the page hero carries the headline. */
  eyebrow?: string | null;
  title?: string | null;
  intro?: string | null;
  booking: { title: string; meta?: string | null; body?: string | null; buttonLabel: string };
  formTitle: string;
};

// The booking card when visitors schedule through the form (Site settings → How
// visitors schedule): the page's own wording for it describes Calendly.
const FORM_REQUEST = {
  body: 'Tell us a little about your business and when you are available. We will reply to arrange a time.',
  buttonLabel: 'Request a Conversation',
};

// Deck slides 51–52. Booking comes first, the short form second.
// The wording is the page's "Contact section" in the admin; the phone, email,
// LinkedIn and scheduling addresses come from Site settings.
export default function Contact({ content, settings }: { content: ContactContent; settings: SiteSettingsData }) {
  const { eyebrow, title, intro, booking, formTitle } = content;
  const byForm = settings.bookingMethod === 'form';
  const rows = [
    { icon: PhoneIcon, label: 'Call', value: settings.phone, href: telHref(settings.phone), external: false },
    { icon: MailIcon, label: 'Email', value: settings.email, href: `mailto:${settings.email}`, external: false },
    ...(settings.linkedin
      ? [{ icon: LinkedInIcon, label: 'Connect', value: settings.linkedinLabel, href: settings.linkedin, external: true }]
      : []),
  ];

  return (
    <section id="contact" aria-label="Contact" className="bg-white py-24">
      <div className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] items-start gap-14 px-6">
        <div data-reveal>
          {eyebrow && <p className={`mb-[18px] ${eyebrowClass}`}>{eyebrow}</p>}
          {title && <h2 className={`mb-[18px] ${h2}`}>{title}</h2>}
          {intro && <p className="mb-8 max-w-[480px] text-[17px] leading-[1.8]">{intro}</p>}

          <div className="mb-9 max-w-[480px] rounded-md border border-line bg-white px-8 py-7 shadow-form">
            <h3 className="font-display text-[19px] font-semibold leading-snug text-ink">{booking.title}</h3>
            {booking.meta && <p className="mt-1 text-[15px] font-semibold text-brand">{booking.meta}</p>}
            {byForm ? (
              <>
                <p className="mt-5 text-[15.5px] leading-[1.7]">{FORM_REQUEST.body}</p>
                <a href={`#${CONTACT_FORM_ANCHOR}`} className={`mt-6 ${btnPrimary}`}>
                  {FORM_REQUEST.buttonLabel}
                </a>
              </>
            ) : (
              <>
                {booking.body && <p className="mt-5 text-[15.5px] leading-[1.7]">{booking.body}</p>}
                <a href={settings.booking} target="_blank" rel="noopener" className={`mt-6 ${btnPrimary}`}>
                  {booking.buttonLabel}
                  <ExternalLinkIcon size={14} />
                  <span className="sr-only">(opens Calendly in a new tab)</span>
                </a>
              </>
            )}
          </div>

          {rows.map(({ icon: Icon, label, value, href, external }, index) => (
            <div key={label} className={`flex items-center gap-4 ${index < rows.length - 1 ? 'mb-5' : ''}`}>
              <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
                <Icon size={21} />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">
                  {label}
                </div>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                  className="break-words font-display text-[15.5px] font-semibold text-ink hover:text-brand sm:text-[17px]"
                >
                  {value}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div
          id={CONTACT_FORM_ANCHOR}
          data-reveal
          className="rounded-md border border-line bg-white px-8 py-9 shadow-form sm:px-9 sm:py-10"
        >
          <h3 className="mb-6 font-display text-[22px] font-semibold text-ink">{formTitle}</h3>
          <ContactForm phoneNumber={settings.phone} offerScheduling={byForm} />
        </div>
      </div>
    </section>
  );
}
