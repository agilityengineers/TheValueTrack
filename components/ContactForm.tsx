'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  CONTACT_TOPICS,
  SCHEDULING_TOPIC,
  EMPTY_CONTACT,
  SPEAKING_FORMATS,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from '@/lib/contact';
import { phone, routes } from '@/lib/site';
import { CheckIcon } from './icons';
import { useHydrated } from './useHydrated';

const LABEL_CLASS = 'mb-[7px] block font-display text-[13px] font-semibold text-ink';
const INPUT_CLASS =
  'w-full rounded-[3px] border border-line-input bg-white px-4 py-[13px] text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#7b8597] focus:border-brand focus:shadow-[0_0_0_3px_rgba(17,94,48,0.16)] aria-[invalid=true]:border-error';
const ERROR_CLASS = 'mt-1.5 text-[12.5px] text-error';
const OPTIONAL = <span className="font-normal text-muted">(optional)</span>;

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

// `mode="speaking"` turns this into the speaking inquiry form: the topic is
// fixed to "Speaking" and the topic picker gives way to an event date and a
// format.
export default function ContactForm({
  mode = 'general',
  phoneNumber = phone.display,
  offerScheduling = false,
}: {
  mode?: 'general' | 'speaking';
  /** The number offered if sending fails: the current one from the admin's Site settings. */
  phoneNumber?: string;
  /** Visitors schedule through this form instead of Calendly: adds that topic to the list. */
  offerScheduling?: boolean;
}) {
  const hydrated = useHydrated();
  const speaking = mode === 'speaking';
  const emptyForm: ContactFields = speaking ? { ...EMPTY_CONTACT, topic: 'Speaking' } : EMPTY_CONTACT;
  const [form, setForm] = useState<ContactFields>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // A field people never see. Automated spam fills it in; real visitors do not.
  const [website, setWebsite] = useState('');

  const setField = (field: keyof ContactFields) => (event: React.ChangeEvent<FieldElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSent(false);
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSent(false);
      return;
    }
    setSending(true);
    setSubmitError('');
    try {
      // Trailing slash matches next.config.ts, so the request is not redirected.
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, form: mode, website }),
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setSent(true);
      setForm(emptyForm);
      setErrors({});
    } catch {
      setSubmitError(
        `Something went wrong sending your message. Please try again, or call us at ${phoneNumber}.`,
      );
    } finally {
      setSending(false);
    }
  }

  const describe = (field: keyof ContactFields) =>
    errors[field] ? `contact-${field}-error` : undefined;

  const fieldError = (field: keyof ContactFields) =>
    errors[field] && (
      <div id={`contact-${field}-error`} role="alert" className={ERROR_CLASS}>
        {errors[field]}
      </div>
    );

  // Holds the form's space until it appears, so the page does not jump.
  if (!hydrated) {
    return (
      <div className="min-h-[680px] sm:min-h-[560px]">
        <noscript>Please call us at {phoneNumber}.</noscript>
      </div>
    );
  }

  return (
    <>
      {sent && (
        <div
          role="status"
          className="mb-6 flex items-center gap-2.5 rounded border border-success-border bg-brand-tint px-[18px] py-4 text-sm text-success"
        >
          <CheckIcon className="shrink-0" />
          Thank you. Your message is on its way, and we will be in touch shortly.
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate className="grid gap-x-5 gap-y-[18px] sm:grid-cols-2">
        <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="contact-name" className={LABEL_CLASS}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            data-lpignore="true"
            required
            value={form.name}
            onChange={setField('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describe('name')}
            className={INPUT_CLASS}
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="contact-company" className={LABEL_CLASS}>
            {speaking ? 'Organization' : 'Company'} {OPTIONAL}
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            data-lpignore="true"
            value={form.company}
            onChange={setField('company')}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={LABEL_CLASS}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            data-lpignore="true"
            required
            placeholder="you@company.com"
            value={form.email}
            onChange={setField('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describe('email')}
            className={INPUT_CLASS}
          />
          {fieldError('email')}
        </div>
        <div>
          <label htmlFor="contact-phone" className={LABEL_CLASS}>
            Phone {OPTIONAL}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            data-lpignore="true"
            value={form.phone}
            onChange={setField('phone')}
            className={INPUT_CLASS}
          />
        </div>
        {speaking ? (
          <>
            <div>
              <label htmlFor="contact-event-date" className={LABEL_CLASS}>
                Event date {OPTIONAL}
              </label>
              <input
                id="contact-event-date"
                name="eventDate"
                type="text"
                data-lpignore="true"
                placeholder="For example, March 2027"
                value={form.eventDate}
                onChange={setField('eventDate')}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="contact-format" className={LABEL_CLASS}>
                Format {OPTIONAL}
              </label>
              <select
                id="contact-format"
                name="format"
                value={form.format}
                onChange={setField('format')}
                className={`${INPUT_CLASS} ${form.format ? '' : 'text-[#7b8597]'}`}
              >
                <option value="">Choose a format</option>
                {SPEAKING_FORMATS.map((format) => (
                  <option key={format} value={format} className="text-ink">
                    {format}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <div className="sm:col-span-2">
            <label htmlFor="contact-topic" className={LABEL_CLASS}>
              What would you like to discuss?
            </label>
            <select
              id="contact-topic"
              name="topic"
              required
              value={form.topic}
              onChange={setField('topic')}
              aria-invalid={Boolean(errors.topic)}
              aria-describedby={describe('topic')}
              className={`${INPUT_CLASS} ${form.topic ? '' : 'text-[#7b8597]'}`}
            >
              <option value="" disabled>
                Choose a topic
              </option>
              {(offerScheduling ? [SCHEDULING_TOPIC, ...CONTACT_TOPICS] : CONTACT_TOPICS).map((topic) => (
                <option key={topic} value={topic} className="text-ink">
                  {topic}
                </option>
              ))}
            </select>
            {fieldError('topic')}
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={LABEL_CLASS}>
            {speaking ? 'About your event' : 'Message'} {OPTIONAL}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            data-gramm="false"
            data-gramm_editor="false"
            data-enable-grammarly="false"
            value={form.message}
            onChange={setField('message')}
            className={`${INPUT_CLASS} resize-y`}
          />
          {!speaking && (
            <p className="mt-1.5 text-[12.5px] leading-[1.5] text-muted">
              Please do not include confidential financial information.
            </p>
          )}
        </div>
        <p className="text-[12.5px] leading-[1.6] text-muted sm:col-span-2">
          We use your details only to respond to you. See our{' '}
          <Link href={routes.privacy} className="font-semibold text-brand underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        {submitError && (
          <div role="alert" className="text-[12.5px] text-error sm:col-span-2">
            {submitError}
          </div>
        )}
        <button
          type="submit"
          disabled={sending}
          className="mt-1 w-full cursor-pointer rounded-sm border-0 bg-brand p-[17px] font-display text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-[250ms] hover:bg-brand-dark disabled:cursor-default disabled:opacity-60 sm:col-span-2"
        >
          {sending ? 'Sending…' : speaking ? 'Send Inquiry' : 'Send Message'}
        </button>
      </form>
    </>
  );
}
