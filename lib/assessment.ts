// The self-assessment, "How Sellable is Your Business?" (deck slides 12, 17 and 54).
//
// Each statement is answered yes or no and the score is the number of "yes"
// answers, as David asked. These are the twenty statements he supplied on
// December 21, 2026, word for word. They are the starting content: once the
// admin is running, statements and score bands are edited there
// (Self-assessment), and these serve only as the fallback when no database is
// connected.

export const assessmentStatements = [
  'I receive, understand, and review accurate financial statements at least monthly.',
  'My revenue and profitability have generally increased over the past three years.',
  'My business has effective financial controls and procedures in place.',
  'I understand what drives the value of my business and have a realistic estimate of what it is worth today.',
  'I have a written growth plan and regularly measure and manage key indicators of business performance.',
  'My business has a strong brand and a clear, measurable, competitive advantage.',
  'My marketing efforts consistently generate qualified business opportunities.',
  'No single customer represents more than 10% of my revenue.',
  'My business has a repeatable sales process and consistently meets its sales goals.',
  'My business has a high level of customer retention and repeat business.',
  'We regularly improve our products and services to meet changing customer needs and stay competitive.',
  'My operations run efficiently, reliably, and without frequent disruptions.',
  'My employees understand our business goals and how their work contributes to achieving them.',
  'I have a strong management team & I am able to attract and retain the key employees my business needs.',
  'My business has effective measures in place to protect its systems and data.',
  'We actively evaluate and use AI and other technologies to improve business performance.',
  'Major business risks are identified, reviewed, & effectively managed, including regulatory requirements.',
  'I have a clear plan for exit & my personal finances, and my family & business partners are aligned with it.',
  'My business has the people, documented and followed processes, and infrastructure to support significant growth without my involvement.',
  'I have a collaborative team of professional advisors who can help me grow, protect, and ultimately transition my business.',
] as const;

/** The assessment's title, on its own page and in its result. */
export const ASSESSMENT_TITLE = 'How Sellable is Your Business?';

// David's four bands: 17–20, 13–16, 7–12 and 0–6 of the twenty statements. They
// are stored as a share of the maximum, so they still hold if statements are
// added or removed. These are the starting values; both the statements and the
// bands are edited in the admin under Self-assessment.
export type AssessmentBand = { label: string; minPercent: number; message?: string | null };

export const DEFAULT_BANDS: AssessmentBand[] = [
  { label: 'Build on your strengths', minPercent: 85 },
  { label: 'Address the gaps', minPercent: 65 },
  { label: 'Work the priorities', minPercent: 35 },
  { label: 'Start on fundamentals', minPercent: 0 },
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
  const percent = total === 0 ? 0 : (score * 100) / total;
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
