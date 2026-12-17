import { NextResponse } from 'next/server';
import { validateContact, type ContactFields } from '@/lib/contact';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const raw = (body ?? {}) as Partial<Record<keyof ContactFields, unknown>>;
  const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');
  const submission: ContactFields = {
    name: text(raw.name),
    company: text(raw.company),
    email: text(raw.email),
    phone: text(raw.phone),
    topic: text(raw.topic),
    message: text(raw.message),
    eventDate: text(raw.eventDate),
    format: text(raw.format),
  };

  const errors = validateContact(submission);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  // ==========================================================================
  // TODO: Deliver submissions before go-live. Nothing is emailed or stored yet.
  // The plan stores each submission as a lead in the admin and emails David
  // (routing to david@getonthevaluetrack.com); that needs the database and the
  // email sender chosen for hosting. Add spam protection (honeypot / rate
  // limit / Turnstile) at the same time.
  // ==========================================================================
  console.log('[contact] New submission:', {
    ...submission,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
