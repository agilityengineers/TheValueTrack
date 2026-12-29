import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { type LegalSection } from '@/components/LegalPage';
import { LEGAL_ENTITY, LEGAL_LAST_UPDATED } from '@/lib/legal';
import { getSiteSettings } from '@/lib/cms';
import { routes } from '@/lib/site';
import { contactLinks, type ContactLinks } from '@/lib/siteDefaults';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms that apply to your use of The Value Track website.',
  alternates: { canonical: '/terms/' },
};

// DRAFT: to be reviewed by David and his attorney before launch. In particular
// the governing-law section and any disclosures his practice is required to make.
// The phone number, email and outside addresses are the current ones from the admin (Site settings).
const sections = ({ email, phone }: ContactLinks): LegalSection[] => [
  {
    heading: 'Agreement to these terms',
    body: (
      <p>
        This website is operated by {LEGAL_ENTITY} (“we”, “us”, “our”). By using it, you agree to
        these terms. If you do not agree, please do not use the site. Our{' '}
        <Link href={routes.privacy}>Privacy Policy</Link> explains how we handle the information
        you share with us and forms part of these terms.
      </p>
    ),
  },
  {
    heading: 'General information, not advice',
    body: (
      <>
        <p>
          The content on this site, including our articles, frequently asked questions and the
          self-assessment, is general information about building business value, exit planning,
          business valuation and selling a business. It is not legal, tax, accounting, investment
          or valuation advice, and it does not take your particular circumstances into account.
        </p>
        <p>
          Please consult your own qualified advisors before making decisions about your business.
          We work alongside our clients’ attorneys, accountants and financial advisors; we do not
          replace them.
        </p>
      </>
    ),
  },
  {
    heading: 'No client relationship',
    body: (
      <p>
        Using this site, sending us a message, completing the self-assessment or scheduling a
        complimentary conversation does not make you our client and does not create an advisory,
        brokerage or fiduciary relationship. That relationship begins only when you and we sign a
        written engagement agreement.
      </p>
    ),
  },
  {
    heading: 'The self-assessment',
    body: (
      <p>
        The self-assessment is an informal self-reflection tool. Its score reflects only the
        answers you give. It is not a business valuation, an appraisal, or a certification that a
        business is ready for sale, and it should not be relied on as one.
      </p>
    ),
  },
  {
    heading: 'No guarantee of results',
    body: (
      <p>
        Every business and every transaction is different. Nothing on this site is a promise or
        guarantee that a business will increase in value, attract a buyer, sell at a particular
        price, or close within a particular time. Examples and scenarios are illustrative only.
      </p>
    ),
  },
  {
    heading: 'What you send us',
    body: (
      <>
        <p>
          When you send us information through the site, you agree that it is accurate and that
          you have the right to share it. We handle it as described in our{' '}
          <Link href={routes.privacy}>Privacy Policy</Link>.
        </p>
        <p>
          Please do not send confidential financial information, or documents containing it,
          through the forms on this site. If we begin working together, we will agree on an
          appropriate way to exchange confidential material.
        </p>
      </>
    ),
  },
  {
    heading: 'Our content',
    body: (
      <>
        <p>
          The text, graphics, photographs, logos and other material on this site belong to{' '}
          {LEGAL_ENTITY} or to those who have licensed them to us, and are protected by copyright
          and trademark laws.
        </p>
        <p>
          You are welcome to view the site and to share links to it. You may not copy, republish
          or sell its content, or use our name or logo, without our written permission.
        </p>
      </>
    ),
  },
  {
    heading: 'Acceptable use',
    body: (
      <>
        <p>When using this site, you agree not to:</p>
        <ul>
          <li>use it for any unlawful purpose;</li>
          <li>attempt to gain unauthorized access to the site, its systems or its data;</li>
          <li>interfere with its operation, or introduce malicious code;</li>
          <li>submit false information or impersonate someone else; or</li>
          <li>collect its content by automated means in a way that burdens the site.</li>
        </ul>
      </>
    ),
  },
  {
    heading: 'Links and third-party services',
    body: (
      <p>
        This site links to, and in places uses, websites and services operated by others, such as
        our scheduling and newsletter providers, the service that displays our promotional
        messages, and LinkedIn.
        We do not control those services and are not responsible for their content, availability
        or practices.
      </p>
    ),
  },
  {
    heading: 'Disclaimer',
    body: (
      <p>
        We work to keep this site accurate and available, but it is provided “as is” and “as
        available”. To the fullest extent permitted by law, we disclaim all warranties, express or
        implied, including warranties of accuracy, merchantability, fitness for a particular
        purpose and non-infringement.
      </p>
    ),
  },
  {
    heading: 'Limitation of liability',
    body: (
      <p>
        To the fullest extent permitted by law, {LEGAL_ENTITY} and its owners, employees and
        advisors will not be liable for any indirect, incidental, special, consequential or
        punitive damages, or for any loss of profits, revenue, data or business opportunity,
        arising from your use of, or inability to use, this site or its content.
      </p>
    ),
  },
  {
    heading: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of the State of Georgia, without regard to its
        conflict of laws rules. Any dispute relating to this site will be brought in the state or
        federal courts located in Georgia, and you consent to their jurisdiction.
      </p>
    ),
  },
  {
    heading: 'Changes to these terms',
    body: (
      <p>
        We may update these terms from time to time. When we do, we will post the new version here
        and change the “Last updated” date at the top of the page. Your continued use of the site
        after a change means you accept the updated terms.
      </p>
    ),
  },
  {
    heading: 'Contact us',
    body: (
      <>
        <p>Questions about these terms are welcome:</p>
        <ul>
          <li>
            Email: <a href={email.href}>{email.display}</a>
          </li>
          <li>
            Phone: <a href={phone.href}>{phone.display}</a>
          </li>
          <li>
            Or use our <Link href={routes.contact}>contact page</Link>.
          </li>
        </ul>
      </>
    ),
  },
];

export default async function TermsPage() {
  const contact = contactLinks(await getSiteSettings());

  return (
    <LegalPage
      title="Terms of Use"
      intro="The terms that apply when you use this website."
      lastUpdated={LEGAL_LAST_UPDATED}
      sections={sections(contact)}
    />
  );
}
