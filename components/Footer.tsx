import Image from 'next/image';
import Link from 'next/link';
import { email, images, links, phone, routes, tagline } from '@/lib/site';
import { ExternalLinkIcon, LinkedInIcon } from './icons';

// Deck slide 53. Columns follow the header navigation.
const SERVICE_LINKS = [
  { label: 'Value Growth', href: routes.valueGrowth },
  { label: 'Business Exit & M&A', href: routes.businessExit },
  { label: 'Business Valuation', href: routes.valuation },
];

const COMPANY_LINKS = [
  { label: 'About', href: routes.about },
  { label: 'Speaking & Media', href: routes.speaking },
  { label: 'Contact', href: routes.contact },
];

const RESOURCE_LINKS = [
  { label: 'Blog', href: routes.blog },
  { label: 'FAQ', href: routes.faq },
  { label: 'Self-Assessment', href: routes.assessment },
];

const FOOTER_LINK_CLASS = 'text-footer-text transition-colors hover:text-white';
const HEADING_CLASS = 'mb-5 font-display text-base font-semibold text-white';

function LinkColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className={HEADING_CLASS}>{title}</h2>
      <ul className="flex flex-col gap-3 text-[14.5px]">
        {items.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} className={FOOTER_LINK_CLASS}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-navy text-footer-text print:hidden">
      <div className="mx-auto grid max-w-shell gap-x-10 gap-y-11 px-6 pb-11 pt-[70px] sm:grid-cols-2 desk:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr]">
        <div className="sm:col-span-2 desk:col-span-1">
          <Link href={routes.home} aria-label="The Value Track — home" className="inline-block">
            <Image
              src={images.logoWhite}
              alt="The Value Track Advisory Partners"
              className="h-[50px] w-auto"
            />
          </Link>
          <p className="mt-5 font-display text-[16px] font-semibold leading-snug text-white">
            {tagline}
          </p>
          <p className="mb-[22px] mt-2 text-[14.5px] leading-[1.7]">Value Growth and Exit Advisory</p>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener"
            aria-label="David Shavzin on LinkedIn (opens in a new tab)"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-[250ms] hover:bg-brand"
          >
            <LinkedInIcon size={16} />
          </a>
        </div>

        <LinkColumn title="Services" items={SERVICE_LINKS} />
        <LinkColumn title="Company" items={COMPANY_LINKS} />

        <nav aria-label="Resources">
          <h2 className={HEADING_CLASS}>Resources</h2>
          <ul className="flex flex-col gap-3 text-[14.5px]">
            {RESOURCE_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className={FOOTER_LINK_CLASS}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={links.insights}
                target="_blank"
                rel="noopener"
                className={`inline-flex items-center gap-1.5 ${FOOTER_LINK_CLASS}`}
              >
                Insights
                <ExternalLinkIcon size={12} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={HEADING_CLASS}>Get in Touch</h2>
          <ul className="flex flex-col gap-3 text-[14.5px]">
            <li>
              <a href={phone.href} className={FOOTER_LINK_CLASS}>
                {phone.display}
              </a>
            </li>
            <li>
              <a href={email.href} className={`break-all ${FOOTER_LINK_CLASS}`}>
                {email.display}
              </a>
            </li>
            <li>
              <a href={links.booking} target="_blank" rel="noopener" className={FOOTER_LINK_CLASS}>
                Schedule a conversation
                <span className="sr-only"> (opens Calendly in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        {/* TODO: add a Newsletter link here once David chooses its destination (deck slide 53). */}
        <div className="mx-auto flex max-w-shell flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-[22px] text-[13px] text-footer-fine">
          <p>Copyright © 2010 – {new Date().getFullYear()} The Value Track. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href={routes.privacy} className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href={routes.terms} className="transition-colors hover:text-white">
                Terms of Use
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
