import type { Payload } from 'payload';

type LeadLike = {
  id: number | string;
  source?: string | null;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  company?: string | null;
  topic?: string | null;
  message?: string | null;
  eventDate?: string | null;
  format?: string | null;
  assessmentScore?: number | null;
  assessmentTotal?: number | null;
  assessmentBand?: string | null;
  assessmentAnswers?: { statement?: string | null; answer?: string | null }[] | null;
};

const SOURCE_LABELS: Record<string, string> = {
  contact: 'Contact form',
  speaking: 'Speaking inquiry',
  assessment: 'Self-assessment',
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Emails the firm when a new lead arrives. The address comes from
// LEAD_NOTIFY_EMAIL; with no address set, nothing is sent. With no email
// sender configured, Payload writes the message to the server log instead.
export async function sendLeadNotification(payload: Payload, lead: LeadLike) {
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!to) return;

  const source = SOURCE_LABELS[lead.source ?? ''] ?? 'Website';
  const rows: [string, string | null | undefined][] = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Phone', lead.phone],
    [lead.source === 'speaking' ? 'Organization' : 'Company', lead.company],
    ['Topic', lead.topic],
    ['Event date', lead.eventDate],
    ['Format', lead.format],
    [
      'Score',
      lead.assessmentScore != null && lead.assessmentTotal != null
        ? `${lead.assessmentScore} of ${lead.assessmentTotal} — ${lead.assessmentBand ?? ''}`
        : null,
    ],
    ['Message', lead.message],
  ];
  const filled = rows.filter((row): row is [string, string] => Boolean(row[1]));

  const gaps = (lead.assessmentAnswers ?? [])
    .filter((item) => item.answer === 'no' && item.statement)
    .map((item) => item.statement as string);

  const serverUrl = (process.env.NEXT_PUBLIC_SERVER_URL || '').replace(/\/$/, '');
  const adminLink = serverUrl ? `${serverUrl}/admin/collections/leads/${lead.id}` : null;

  const text = [
    `New ${source.toLowerCase()} from the website`,
    '',
    ...filled.map(([label, value]) => `${label}: ${value}`),
    ...(gaps.length ? ['', 'Answered “no” to:', ...gaps.map((gap) => `- ${gap}`)] : []),
    ...(adminLink ? ['', `Open in the admin: ${adminLink}`] : []),
  ].join('\n');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1C2B52">
      <h2 style="margin:0 0 16px;font-size:19px">New ${escapeHtml(source.toLowerCase())} from the website</h2>
      <table style="border-collapse:collapse">
        ${filled
          .map(
            ([label, value]) =>
              `<tr><td style="padding:4px 18px 4px 0;color:#5F697C;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
          )
          .join('')}
      </table>
      ${
        gaps.length
          ? `<p style="margin:18px 0 6px"><strong>Answered “no” to:</strong></p><ul style="margin:0;padding-left:20px">${gaps
              .map((gap) => `<li>${escapeHtml(gap)}</li>`)
              .join('')}</ul>`
          : ''
      }
      ${adminLink ? `<p style="margin:22px 0 0"><a href="${escapeHtml(adminLink)}" style="color:#115E30">Open in the admin</a></p>` : ''}
    </div>`;

  try {
    await payload.sendEmail({
      to,
      replyTo: lead.email || undefined,
      subject: `${source}: ${lead.name ?? 'New lead'}${lead.company ? ` (${lead.company})` : ''}`,
      text,
      html,
    });
  } catch (error) {
    // A failed email must never lose the lead: it is already stored.
    payload.logger.error({ err: error, msg: `Could not send the notification for lead ${lead.id}` });
  }
}
