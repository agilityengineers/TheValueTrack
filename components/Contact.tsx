import { email, links, phone } from '@/lib/site';
import { btnPrimary, eyebrow, h2 } from '@/lib/styles';
import ContactForm from './ContactForm';
import { ExternalLinkIcon, LinkedInIcon, MailIcon, PhoneIcon } from './icons';

const INFO_ROWS = [
  { icon: PhoneIcon, label: 'Call', value: phone.display, href: phone.href, external: false },
  { icon: MailIcon, label: 'Email', value: email.display, href: email.href, external: false },
  {
    icon: LinkedInIcon,
    label: 'Connect',
    value: 'David Shavzin on LinkedIn',
    href: links.linkedin,
    external: true,
  },
];

// Deck slides 51–52. Booking comes first, the short form second.
// `showIntro` is off on the Contact page, where the page hero carries the
// headline instead.
export default function Contact({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section id="contact" aria-label="Contact" className="bg-white py-24">
      <div className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] items-start gap-14 px-6">
        <div data-reveal>
          {showIntro && (
            <>
              <p className={`mb-[18px] ${eyebrow}`}>Contact Us</p>
              <h2 className={`mb-[18px] ${h2}`}>Let’s start a conversation.</h2>
              <p className="mb-8 max-w-[480px] text-[17px] leading-[1.8]">
                Whether you want to increase business value, explore succession or discuss selling
                your company, we welcome a confidential conversation.
              </p>
            </>
          )}

          <div className="mb-9 max-w-[480px] rounded-md border border-line bg-white px-8 py-7 shadow-form">
            <h3 className="font-display text-[19px] font-semibold leading-snug text-ink">
              Complimentary introductory conversation
            </h3>
            <p className="mb-5 mt-1 text-[15px] font-semibold text-brand">30 minutes • Confidential</p>
            <p className="mb-6 text-[15.5px] leading-[1.7]">
              Choose an available date and time through our scheduling partner.
            </p>
            <a href={links.booking} target="_blank" rel="noopener" className={btnPrimary}>
              View Available Times
              <ExternalLinkIcon size={14} />
              <span className="sr-only">(opens Calendly in a new tab)</span>
            </a>
          </div>

          {INFO_ROWS.map(({ icon: Icon, label, value, href, external }, index) => (
            <div
              key={label}
              className={`flex items-center gap-4 ${index < INFO_ROWS.length - 1 ? 'mb-5' : ''}`}
            >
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

        <div data-reveal className="rounded-md border border-line bg-white px-8 py-9 shadow-form sm:px-9 sm:py-10">
          <h3 className="mb-6 font-display text-[22px] font-semibold text-ink">
            Prefer to send a message?
          </h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
