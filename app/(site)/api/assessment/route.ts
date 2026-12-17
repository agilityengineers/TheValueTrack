import { NextResponse } from 'next/server';
import { scoreAssessment, validateAssessmentContact } from '@/lib/assessment';
import { createLead, getAssessment } from '@/lib/cms';

// Receives a completed self-assessment: who took it and their yes/no answers.
// The score is recalculated here, from the statements as they stand in the
// admin, rather than trusted from the browser.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  const contact = {
    name: typeof raw.name === 'string' ? raw.name.trim().slice(0, 200) : '',
    email: typeof raw.email === 'string' ? raw.email.trim().slice(0, 320) : '',
  };

  // Hidden field that only automated spam fills in; see the contact route.
  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const errors = validateAssessmentContact(contact);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const { statements, bands } = await getAssessment();
  const answers = raw.answers;
  if (
    !Array.isArray(answers) ||
    answers.length !== statements.length ||
    !answers.every((answer) => typeof answer === 'boolean')
  ) {
    return NextResponse.json(
      { ok: false, error: 'Every statement needs a yes or no answer.' },
      { status: 400 },
    );
  }

  const result = scoreAssessment(answers as boolean[], statements, bands);

  const stored = await createLead({
    source: 'assessment',
    pathway: 'assessment',
    name: contact.name,
    email: contact.email,
    assessmentScore: result.score,
    assessmentTotal: result.total,
    assessmentBand: result.band,
    assessmentAnswers: statements.map((statement, index) => ({
      statement,
      answer: answers[index] ? 'yes' : 'no',
    })),
  });

  if (!stored) {
    console.warn('[assessment] Not stored — no admin database. Result:', {
      ...contact,
      score: `${result.score}/${result.total}`,
      band: result.band,
      answers,
      receivedAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({ ok: true, result });
}
