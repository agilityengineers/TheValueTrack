import { NextResponse } from 'next/server';
import {
  assessmentStatements,
  scoreAssessment,
  validateAssessmentContact,
} from '@/lib/assessment';

// Receives a completed self-assessment: who took it and their yes/no answers.
// The score is recalculated here rather than trusted from the browser.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const raw = (body ?? {}) as { name?: unknown; email?: unknown; answers?: unknown };
  const contact = {
    name: typeof raw.name === 'string' ? raw.name.trim() : '',
    email: typeof raw.email === 'string' ? raw.email.trim() : '',
  };
  const errors = validateAssessmentContact(contact);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const answers = raw.answers;
  if (
    !Array.isArray(answers) ||
    answers.length !== assessmentStatements.length ||
    !answers.every((answer) => typeof answer === 'boolean')
  ) {
    return NextResponse.json(
      { ok: false, error: 'Every statement needs a yes or no answer.' },
      { status: 400 },
    );
  }

  const result = scoreAssessment(answers as boolean[]);

  // ==========================================================================
  // TODO: Deliver results before go-live. Nothing is emailed or stored yet.
  // The plan stores each completed assessment as a lead in the admin, with the
  // score and every answer attached, and emails David. That needs the database
  // and the email sender chosen for hosting. Add spam protection then too.
  // ==========================================================================
  console.log('[assessment] Completed:', {
    ...contact,
    score: `${result.score}/${result.total}`,
    band: result.band,
    answers,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, result });
}
