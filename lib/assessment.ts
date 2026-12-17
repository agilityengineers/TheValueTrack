// The readiness self-assessment (deck slides 12, 17 and 54).
//
// Each statement is answered yes or no and the score is the number of "yes"
// answers, as David asked. These ten are the deck's draft statements, word for
// word. They are the starting content: once the admin is running, statements
// and score bands are edited there (Self-assessment), and these serve only as
// the fallback when no database is connected.

export const assessmentStatements = [
  'Financial reports are reliable and timely.',
  'Earnings and cash flow are sustainable.',
  'Customer concentration is manageable.',
  'Revenue is reasonably predictable.',
  'Key processes are documented.',
  'Leadership can operate without me.',
  'Major legal and operational risks are managed.',
  'I understand what drives business value.',
  'My personal financial and transition goals are clear.',
  'I have a coordinated advisory team.',
] as const;

// The deck's three bands ("prioritize foundations", "address gaps", "build on
// strengths"). Its cut-offs were written for a 1–3 scale (10–16, 17–23, 24–30
// out of 30); the percentages below are the same cut-offs expressed as a share
// of the maximum, so they hold for any number of yes/no statements.
// These are the starting values; both the statements and the bands are edited
// in the admin under Self-assessment.
export type AssessmentBand = { label: string; minPercent: number; message?: string | null };

export const DEFAULT_BANDS: AssessmentBand[] = [
  { label: 'Build on strengths', minPercent: 70 },
  { label: 'Address gaps', minPercent: 35 },
  { label: 'Prioritize foundations', minPercent: 0 },
];

export type AssessmentResult = {
  score: number;
  total: number;
  band: string;
  /** Optional sentence for this band, written in the admin. */
  bandMessage?: string;
  /** The statements answered "no" — the areas that deserve attention. */
  gaps: string[];
};

// `statements` and `bands` default to the built-in ones; the site passes the
// versions edited in the admin.
export function scoreAssessment(
  answers: boolean[],
  statements: readonly string[] = assessmentStatements,
  bands: AssessmentBand[] = DEFAULT_BANDS,
): AssessmentResult {
  const total = statements.length;
  const score = answers.filter(Boolean).length;
  const percent = total === 0 ? 0 : (score / total) * 100;
  const ordered = [...bands].sort((a, b) => b.minPercent - a.minPercent);
  const band = ordered.find((item) => percent >= item.minPercent) ?? ordered[ordered.length - 1];
  return {
    score,
    total,
    band: band?.label ?? '',
    bandMessage: band?.message || undefined,
    gaps: statements.filter((_, index) => answers[index] === false),
  };
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export type AssessmentContact = { name: string; email: string };
export type AssessmentContactErrors = Partial<Record<keyof AssessmentContact, string>>;

export function validateAssessmentContact(contact: AssessmentContact): AssessmentContactErrors {
  const errors: AssessmentContactErrors = {};
  if (!contact.name.trim()) errors.name = 'Please enter your name.';
  if (!contact.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(contact.email.trim())) errors.email = 'Please enter a valid email address.';
  return errors;
}
