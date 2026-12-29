import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { type LegalSection } from '@/components/LegalPage';
import { LEGAL_ENTITY, LEGAL_LAST_UPDATED } from '@/lib/legal';
import { getSiteSettings } from '@/lib/cms';
import { links as outsideLinks, routes } from '@/lib/site';
import { contactLinks, type ContactLinks } from '@/lib/siteDefaults';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How The Value Track collects, uses and protects the information you share with us.',
  alternates: { canonical: '/privacy/' },
};

// Written to describe what this website actually does. If the site starts
// collecting anything new — another tag in Google Tag Manager, a different
// newsletter service, advertising tools — update this page in the same change.
// DRAFT: to be reviewed by David and his attorney before launch.
// The phone number, email and outside addresses are the current ones from the admin (Site settings).
const sections = ({ email, links, phone }: ContactLinks): LegalSection[] => [
  {
    heading: 'Who we are',
    body: (
      <>
        <p>
          This website is operated by {LEGAL_ENTITY} (“we”, “us”, “our”), a value growth and exit
          advisory firm based in the Atlanta, Georgia area. This policy explains what information
          we collect through this website, how we use it, and the choices you have.
        </p>
        <p>
          It covers this website only. It does not cover information you share with us during an
          advisory engagement, which is governed by our agreement with you.
        </p>
      </>
    ),
  },
  {
    heading: 'Information you give us',
    body: (
      <>
        <p>We collect the information you choose to send us through the site:</p>
        <ul>
          <li>
            <strong>Contact form.</strong> Your name and email address, the topic you want to
            discuss and, if you provide them, your company, phone number and message.
          </li>
          <li>
            <strong>Speaking inquiry.</strong> Your name and email address and, if you provide
            them, your organization, phone number, event date, the format you have in mind and a
            description of your event.
          </li>
          <li>
            <strong>Self-assessment.</strong> Your name and email address, your yes or no answer to
            each statement, and the resulting score.
          </li>
          <li>
            <strong>Scheduling.</strong> When you book a conversation, you do so through Calendly,
            a third-party scheduling service. We receive the details you enter there, such as your
            name, email address and any notes. Calendly handles that information under its own
            privacy policy.
          </li>
          <li>
            <strong>Newsletter.</strong> When you sign up for our newsletter, you do so on a form
            hosted by MailerLite, a third-party email service. The details you enter there, such as
            your name and email address, are added to our mailing list. The form also uses Google
            reCAPTCHA to block automated sign-ups. MailerLite and Google handle the information
            they receive under their own privacy policies.
          </li>
        </ul>
        <p>
          Please do not send confidential financial information, or documents containing it,
          through the forms on this site.
        </p>
      </>
    ),
  },
  {
    heading: 'Information collected automatically',
    body: (
      <>
        <p>
          Like most websites, the servers that host this site record standard technical information
          when you visit: your IP address, browser and device type, the pages you request, the page
          that referred you, and the date and time. We use it to keep the site running and secure.
        </p>
        <p>
          We also use Google Analytics, which we load through Google Tag Manager, to understand how
          visitors find and use this site: for example, how many people visit, which pages they
          read and how they arrived. Google Analytics sets cookies in your browser and sends Google
          information such as the pages you view, your browser and device type, and your
          approximate location. We use the results to improve the site. You can block or delete
          these cookies in your browser settings, or opt out with{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">
            Google’s opt-out browser add-on
          </a>
          . Google explains{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">
            how it uses information from sites that use its services
          </a>
          .
        </p>
        <p>
          Apart from these tools and the promotional messages described in the next section, this
          site does not use advertising networks or third-party tracking pixels. If we add others in
          the future, we will update this policy first.
        </p>
      </>
    ),
  },
  {
    heading: 'Promotional messages on this site',
    body: (
      <>
        <p>
          We use ConvertBox, a third-party service, to show promotional messages on this website,
          such as a pop-up or a banner. Its purpose is advertising: it lets us tell you about
          services, resources, events and offers that we have chosen to promote. We do not use it
          to follow your activity on other websites, and we do not sell the information it
          collects or share it with advertisers.
        </p>
        <p>To show these messages, ConvertBox works as follows:</p>
        <ul>
          <li>
            <strong>It loads from ConvertBox’s servers.</strong> When it does, ConvertBox receives
            the same kind of technical information any website receives: your IP address, your
            browser and device type, and the page you are viewing.
          </li>
          <li>
            <strong>It remembers your browser.</strong> ConvertBox stores a cookie or similar
            identifier in your browser and records how you interact with its messages, for example
            whether you have seen, closed or responded to one. This is how it decides which message
            to show and avoids repeating one you have already dismissed.
          </li>
          <li>
            <strong>It collects what you enter.</strong> If a message includes a form and you
            choose to fill it in, the details you enter, such as your name and email address, are
            collected by ConvertBox and passed to us. We handle them as described in this policy.
          </li>
        </ul>
        <p>
          You can close any message, and you do not need to respond to one to use this site. You
          can also block or delete cookies in your browser settings; the rest of the site works
          without them. ConvertBox handles the information it receives under its own privacy
          policy.
        </p>
      </>
    ),
  },
  {
    heading: 'How we use your information',
    body: (
      <>
        <p>We use the information described above to:</p>
        <ul>
          <li>respond to your message or inquiry;</li>
          <li>review your self-assessment results and, if you would like, discuss them with you;</li>
          <li>schedule and prepare for a conversation with you;</li>
          <li>consider and arrange speaking engagements;</li>
          <li>send you our newsletter, if you sign up for it;</li>
          <li>show you promotional messages on this site, as described above;</li>
          <li>understand how the site is used and improve it;</li>
          <li>operate, maintain and protect this website; and</li>
          <li>meet our legal obligations.</li>
        </ul>
        <p>
          We will not add you to a newsletter or mailing list unless you ask us to, and you can
          unsubscribe at any time using the link in any newsletter. We do not sell your personal
          information.
        </p>
      </>
    ),
  },
  {
    heading: 'When we share information',
    body: (
      <>
        <p>We share personal information only in these situations:</p>
        <ul>
          <li>
            <strong>Service providers.</strong> Companies that host this website, store form
            submissions, deliver our email and newsletter, provide scheduling, measure how the site
            is used and display our promotional messages act on our behalf and may handle your
            information to provide those services.
          </li>
          <li>
            <strong>Legal reasons.</strong> When we are required to by law, or when it is necessary
            to protect our rights, our clients or the public.
          </li>
          <li>
            <strong>Business changes.</strong> If the firm is merged, sold or reorganized, the
            information may pass to the successor, which would remain bound by this policy.
          </li>
        </ul>
        <p>We do not share your information with third parties for their own marketing.</p>
      </>
    ),
  },
  {
    heading: 'How long we keep it',
    body: (
      <p>
        We keep messages, inquiries and self-assessment results for as long as we need them to
        respond to you and to maintain our business records, and then delete them. You can ask us
        to delete your information sooner; see “Your choices” below.
      </p>
    ),
  },
  {
    heading: 'How we protect it',
    body: (
      <p>
        We use reasonable administrative and technical safeguards to protect the information we
        hold, and access to submissions is limited to the people at our firm who need it. No
        website or method of transmission is completely secure, so we cannot guarantee absolute
        security.
      </p>
    ),
  },
  {
    heading: 'Your choices',
    body: (
      <>
        <p>
          You can ask us at any time to tell you what information we hold about you, to correct
          it, or to delete it. Email <a href={email.href}>{email.display}</a> and we will respond
          within a reasonable time. We may need to confirm your identity first.
        </p>
        <p>
          Depending on where you live, you may have additional rights under your local privacy
          laws. We will honor requests that those laws entitle you to make.
        </p>
      </>
    ),
  },
  {
    heading: 'Links to other sites',
    body: (
      <p>
        This site links to services we do not operate, including{' '}
        <a href={links.booking} target="_blank" rel="noopener">
          Calendly
        </a>
        ,{' '}
        <a href={links.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
        , our{' '}
        <a href={outsideLinks.newsletter} target="_blank" rel="noopener">
          newsletter sign-up form
        </a>{' '}
        and our{' '}
        <a href={outsideLinks.insights} target="_blank" rel="noopener">
          Insights
        </a>{' '}
        articles, which are published on a separate platform. Their privacy practices are their
        own, and we encourage you to read their policies.
      </p>
    ),
  },
  {
    heading: 'Children',
    body: (
      <p>
        This website is intended for business owners and their advisors. It is not directed to
        anyone under 18, and we do not knowingly collect personal information from children.
      </p>
    ),
  },
  {
    heading: 'Changes to this policy',
    body: (
      <p>
        We may update this policy as the website or our practices change. When we do, we will post
        the new version here and change the “Last updated” date at the top of the page.
      </p>
    ),
  },
  {
    heading: 'Contact us',
    body: (
      <>
        <p>Questions about this policy or about your information are welcome:</p>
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

export default async function PrivacyPage() {
  const contact = contactLinks(await getSiteSettings());

  return (
    <LegalPage
      title="Privacy Policy"
      intro="What we collect through this website, how we use it, and the choices you have."
      lastUpdated={LEGAL_LAST_UPDATED}
      sections={sections(contact)}
    />
  );
}
