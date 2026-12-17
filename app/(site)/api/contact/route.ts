import { NextResponse } from 'next/server';
import { createLead, type NewLead } from '@/lib/cms';
import { validateContact, type ContactFields } from '@/lib/contact';

// Which part of the practice a message is about, taken from its topic.
const PATHWAY_BY_TOPIC: Record<string, NewLead['pathway']> = {
  'Value growth': 'value-growth',
  'Business exit': 'business-exit',
  Valuation: 'valuation',
  Speaking: 'speaking',
};

// Generous limits that no real message reaches; they keep junk out of the database.
const LIMITS: Record<keyof ContactFields, number> = {
  name: 200,
  company: 200,
  email: 320,
  phone: 60,
  topic: 60,
  message: 5000,
  eventDate: 100,
  format: 60,
};

// Receives the contact form and the speaking inquiry form.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  const text = (key: keyof ContactFields) =>
    typeof raw[key] === 'string' ? (raw[key] as string).trim().slice(0, LIMITS[key]) : '';
  const submission: ContactFields = {
    name: text('name'),
    company: text('company'),
    email: text('email'),
    phone: text('phone'),
    topic: text('topic'),
    message: text('message'),
    eventDate: text('eventDate'),
    format: text('format'),
  };

  // The forms carry a field that people never see or fill in. Automated spam
  // usually does; it is told "thank you" and nothing is stored.
  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const errors = validateContact(submission);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const isSpeakingInquiry = raw.form === 'speaking';
  const stored = await createLead({
    source: isSpeakingInquiry ? 'speaking' : 'contact',
    pathway: isSpeakingInquiry ? 'speaking' : (PATHWAY_BY_TOPIC[submission.topic] ?? 'general'),
    name: submission.name,
    email: submission.email,
    company: submission.company || null,
    phone: submission.phone || null,
    topic: submission.topic,
    message: submission.message || null,
    eventDate: submission.eventDate || null,
    format: submission.format || null,
  });

  if (!stored) {
    // No database is connected (or it is unreachable). Keep a record in the
    // server log so the message is not lost without trace.
    console.warn('[contact] Not stored — no admin database. Submission:', {
      ...submission,
      receivedAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({ ok: true });
}
