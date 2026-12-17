// The readiness self-assessment (deck slides 12, 17 and 54).
//
// Each statement is answered yes or no and the score is the number of "yes"
// answers, as David asked. These ten are the deck's draft statements, word for
// word. He is supplying his final fifteen: replace this list and nothing else
// needs to change — the score bands below scale with the number of statements.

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
// out of 30); the shares below are the same cut-offs expressed as a share of
// the maximum, so they hold for any number of yes/no statements.
// TODO: David to confirm the cut-offs and supply a sentence for each band.
const BANDS = [
  { minShare: 0.7, label: 'Build on strengths' },
  { minShare: 0.35, label: 'Address gaps' },
  { minShare: 0, label: 'Prioritize foundations' },
] as const;

export type AssessmentResult = {
  score: number;
  total: number;
  band: string;
  /** The statements answered "no" — the areas that deserve attention. */
  gaps: string[];
};

export function scoreAssessment(answers: boolean[]): AssessmentResult {
  const total: number = assessmentStatements.length;
  const score = answers.filter(Boolean).length;
  const share = total === 0 ? 0 : score / total;
  const band = BANDS.find((item) => share >= item.minShare) ?? BANDS[BANDS.length - 1];
  return {
    score,
    total,
    band: band.label,
    gaps: assessmentStatements.filter((_, index) => answers[index] === false),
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
