'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  ASSESSMENT_TITLE,
  scoreAssessment,
  validateAssessmentContact,
  type AssessmentBand,
  type AssessmentContact,
  type AssessmentContactErrors,
  type AssessmentResult,
} from '@/lib/assessment';
import { images, links, phone, routes } from '@/lib/site';
import { isExternal } from '@/lib/siteDefaults';
import { btnPrimary, eyebrow } from '@/lib/styles';
import { CheckIcon, ExternalLinkIcon } from './icons';
import SmartLink from './SmartLink';
import { useHydrated } from './useHydrated';

const LABEL_CLASS = 'mb-[7px] block font-display text-[13px] font-semibold text-ink';
const INPUT_CLASS =
  'w-full rounded-[3px] border border-line-input bg-white px-4 py-[13px] text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#7b8597] focus:border-brand focus:shadow-[0_0_0_3px_rgba(17,94,48,0.16)] aria-[invalid=true]:border-error';
const ERROR_CLASS = 'mt-1.5 text-[12.5px] text-error';
const SECONDARY_BUTTON =
  'inline-flex cursor-pointer items-center justify-center rounded-sm border-2 border-line-input bg-white px-7 py-[14px] font-display text-[13.5px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-brand hover:text-brand';

type Step = 'details' | 'statements' | 'result';
type Answer = boolean | null;

// The self-assessment, in three steps on one page: name and email, a yes or no
// for each statement, then the score with the offer of a debrief. The
// statements and score bands come from the admin (Self-assessment).
export default function AssessmentTool({
  statements,
  bands,
  phoneNumber = phone.display,
  scheduling = links.booking,
}: {
  statements: string[];
  bands: AssessmentBand[];
  /** The firm's phone number, and where scheduling leads: the current ones from the admin's Site settings. */
  phoneNumber?: string;
  scheduling?: string;
}) {
  const TOTAL = statements.length;
  const hydrated = useHydrated();
  const [step, setStep] = useState<Step>('details');
  const [contact, setContact] = useState<AssessmentContact>({ name: '', email: '' });
  const [contactErrors, setContactErrors] = useState<AssessmentContactErrors>({});
  const [answers, setAnswers] = useState<Answer[]>(() => Array(TOTAL).fill(null));
  const [incomplete, setIncomplete] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // A field people never see. Automated spam fills it in; real visitors do not.
  const [website, setWebsite] = useState('');
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const answered = answers.filter((answer) => answer !== null).length;

  // Bring the start of the tool back into view when the step changes.
  const showStep = (next: Step) => {
    setStep(next);
    requestAnimationFrame(() => topRef.current?.focus());
  };

  function handleDetails(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateAssessmentContact(contact);
    setContactErrors(errors);
    if (Object.keys(errors).length === 0) showStep('statements');
  }

  async function handleStatements(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const firstMissing = answers.findIndex((answer) => answer === null);
    if (firstMissing !== -1) {
      setIncomplete(true);
      document.getElementById(`statement-${firstMissing}-yes`)?.focus();
      return;
    }
    const complete = answers as boolean[];
    setSending(true);
    setSubmitError('');
    try {
      // Trailing slash matches next.config.ts, so the request is not redirected.
      const res = await fetch('/api/assessment/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, answers: complete, website }),
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setResult(scoreAssessment(complete, statements, bands));
      showStep('result');
    } catch {
      setSubmitError(
        `Something went wrong recording your answers. Please try again, or call us at ${phoneNumber}.`,
      );
    } finally {
      setSending(false);
    }
  }

  function startOver() {
    setAnswers(Array(TOTAL).fill(null));
    setIncomplete(false);
    setResult(null);
    showStep('statements');
  }

  // Calendly opens with the visitor's name and email filled in. The contact form
  // does not: this site keeps personal details out of its own addresses.
  const debriefHref = isExternal(scheduling)
    ? `${scheduling}${scheduling.includes('?') ? '&' : '?'}name=${encodeURIComponent(contact.name.trim())}&email=${encodeURIComponent(contact.email.trim())}`
    : scheduling;

  return (
    <section aria-label="Self-assessment" className="bg-white py-20 print:py-0">
      <div className="mx-auto max-w-[860px] px-6">
        <div
          ref={topRef}
          tabIndex={-1}
          className="scroll-mt-[120px] rounded-md border border-line bg-white px-7 py-9 shadow-form outline-none sm:px-11 sm:py-12 print:border-0 print:p-0 print:shadow-none"
        >
          {step === 'details' && !hydrated && <div className="min-h-[480px]" />}
          {step === 'details' && hydrated && (
            <form onSubmit={handleDetails} noValidate>
              <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="assessment-website">Leave this field empty</label>
                <input
                  id="assessment-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  data-lpignore="true"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>
              <p className={`mb-3 ${eyebrow} !text-[12px]`}>Step 1 of 2</p>
              <h2 className="mb-3 font-display text-[26px] font-semibold leading-snug text-ink">
                Start with your details
              </h2>
              <p className="mb-8 text-[16.5px] leading-[1.75]">
                {TOTAL} statements, each answered yes or no. Your score appears as soon as you
                finish.
              </p>
              <div className="grid gap-x-5 gap-y-[18px] sm:grid-cols-2">
                <div>
                  <label htmlFor="assessment-name" className={LABEL_CLASS}>
                    Name
                  </label>
                  <input
                    id="assessment-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    data-lpignore="true"
                    required
                    value={contact.name}
                    onChange={(event) => {
                      setContact((prev) => ({ ...prev, name: event.target.value }));
                      setContactErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(contactErrors.name)}
                    aria-describedby={contactErrors.name ? 'assessment-name-error' : undefined}
                    className={INPUT_CLASS}
                  />
                  {contactErrors.name && (
                    <div id="assessment-name-error" role="alert" className={ERROR_CLASS}>
                      {contactErrors.name}
                    </div>
                  )}
                </div>
                <div>
                  <label htmlFor="assessment-email" className={LABEL_CLASS}>
                    Email
                  </label>
                  <input
                    id="assessment-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    data-lpignore="true"
                    required
                    placeholder="you@company.com"
                    value={contact.email}
                    onChange={(event) => {
                      setContact((prev) => ({ ...prev, email: event.target.value }));
                      setContactErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(contactErrors.email)}
                    aria-describedby={contactErrors.email ? 'assessment-email-error' : undefined}
                    className={INPUT_CLASS}
                  />
                  {contactErrors.email && (
                    <div id="assessment-email-error" role="alert" className={ERROR_CLASS}>
                      {contactErrors.email}
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-5 text-[13.5px] leading-[1.6] text-muted">
                Your answers are confidential. The Value Track may contact you about your results.
                See our{' '}
                <Link href={routes.privacy} className="font-semibold text-brand underline underline-offset-2">
                  Privacy Policy
                </Link>
                .
              </p>
              <button type="submit" className={`mt-8 cursor-pointer border-0 ${btnPrimary}`}>
                Begin the Self-Assessment
              </button>
            </form>
          )}

          {step === 'statements' && (
            <form onSubmit={handleStatements} noValidate>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <div>
                  <p className={`mb-3 ${eyebrow} !text-[12px]`}>Step 2 of 2</p>
                  <h2 className="font-display text-[26px] font-semibold leading-snug text-ink">
                    Is each statement true of your business today?
                  </h2>
                </div>
                <p aria-live="polite" className="font-display text-[14px] font-semibold text-muted">
                  {answered} of {TOTAL} answered
                </p>
              </div>

              <ol className="border-t border-line">
                {statements.map((statement, index) => {
                  const missing = incomplete && answers[index] === null;
                  return (
                    <li key={statement} className="border-b border-line py-5">
                      <fieldset className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                        <legend className="contents">
                          <span className="flex min-w-0 flex-1 basis-[280px] gap-3 text-[16.5px] leading-[1.55] text-ink">
                            <span className="font-display font-semibold text-brand">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span>
                              {statement}
                              {missing && (
                                <span className="mt-1 block text-[12.5px] text-error">
                                  Please choose yes or no.
                                </span>
                              )}
                            </span>
                          </span>
                        </legend>
                        <div className="flex shrink-0 gap-2">
                          {([true, false] as const).map((value) => {
                            const id = `statement-${index}-${value ? 'yes' : 'no'}`;
                            return (
                              <label key={id} htmlFor={id} className="cursor-pointer">
                                <input
                                  id={id}
                                  type="radio"
                                  name={`statement-${index}`}
                                  className="peer sr-only"
                                  checked={answers[index] === value}
                                  onChange={() =>
                                    setAnswers((prev) =>
                                      prev.map((item, i) => (i === index ? value : item)),
                                    )
                                  }
                                />
                                <span className="inline-flex min-w-[68px] items-center justify-center rounded-full border border-line-input bg-white px-5 py-2 font-display text-[14px] font-semibold text-ink transition-colors hover:border-brand peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                                  {value ? 'Yes' : 'No'}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                    </li>
                  );
                })}
              </ol>

              {incomplete && answered < TOTAL && (
                <p role="alert" className="mt-5 text-[14px] text-error">
                  {TOTAL - answered === 1
                    ? 'One statement still needs an answer.'
                    : `${TOTAL - answered} statements still need an answer.`}
                </p>
              )}
              {submitError && (
                <p role="alert" className="mt-5 text-[14px] text-error">
                  {submitError}
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className={`mt-8 cursor-pointer border-0 disabled:cursor-default disabled:opacity-60 ${btnPrimary}`}
              >
                {sending ? 'Scoring…' : 'See My Score'}
              </button>
            </form>
          )}

          {step === 'result' && result && (
            <div>
              {/* Printed copy only: the logo, since the site header is left off the sheet. */}
              <Image
                src={images.logo}
                alt="The Value Track Advisory Partners"
                className="mb-8 hidden h-[46px] w-auto print:block"
              />
              <p className={`mb-3 ${eyebrow} !text-[12px]`}>Your Result</p>
              <h2 className="mb-7 font-display text-[26px] font-semibold leading-snug text-ink">
                {ASSESSMENT_TITLE}
              </h2>

              <div className="mb-9 flex flex-wrap items-center gap-x-9 gap-y-5 rounded-md bg-brand-tint px-8 py-7 print:border print:border-line">
                <p className="font-display font-bold leading-none text-brand">
                  <span className="text-[64px]">{result.score}</span>
                  <span className="text-[26px] text-ink"> of {result.total}</span>
                  <span className="sr-only"> statements answered yes</span>
                </p>
                <div>
                  <p className="font-display text-[22px] font-semibold text-ink">{result.band}</p>
                  <p className="mt-1 text-[15.5px] leading-[1.6]">
                    {result.bandMessage ??
                      (result.gaps.length === 0
                        ? 'You answered yes to every statement.'
                        : 'Each “no” marks an area that deserves attention.')}
                  </p>
                </div>
              </div>

              {result.gaps.length > 0 && (
                <>
                  <h3 className="mb-4 font-display text-[19px] font-semibold text-ink">
                    Areas that deserve attention
                  </h3>
                  <ul className="mb-9 flex flex-col gap-3">
                    {result.gaps.map((gap) => (
                      <li key={gap} className="flex items-start gap-3 text-[16px] leading-[1.55] text-ink">
                        <span aria-hidden className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-brand" />
                        {gap}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mb-8 flex items-start gap-3 rounded border border-line px-5 py-4 text-[14.5px] leading-[1.6]">
                <CheckIcon className="mt-0.5 shrink-0 text-brand" />
                <p>
                  This is an informal self-reflection tool. It is not a valuation or a readiness
                  certification.
                </p>
              </div>

              <div className="print:hidden">
                <h3 className="mb-2 font-display text-[19px] font-semibold text-ink">
                  Discuss your results with us
                </h3>
                <p className="mb-6 text-[16px] leading-[1.7]">
                  We are happy to take 30 minutes to go through them with you. The conversation is
                  complimentary and confidential.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <SmartLink href={debriefHref} className={btnPrimary}>
                    Schedule a Debrief
                    {isExternal(debriefHref) && <ExternalLinkIcon size={14} />}
                  </SmartLink>
                  <button type="button" onClick={() => window.print()} className={SECONDARY_BUTTON}>
                    Print My Results
                  </button>
                  <button
                    type="button"
                    onClick={startOver}
                    className="cursor-pointer px-3 py-2 font-display text-[14px] font-semibold text-muted underline decoration-line-input underline-offset-4 hover:text-brand"
                  >
                    Start over
                  </button>
                </div>
              </div>

              {/* Printed copy only: who and when, in place of the buttons. */}
              <p className="hidden text-[13px] text-muted print:block">
                Completed by {contact.name.trim()} on{' '}
                {new Date().toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
                . The Value Track · {phoneNumber} · getonthevaluetrack.com
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
