import type { AdminViewServerProps } from 'payload';
import { DefaultTemplate } from '@payloadcms/next/templates';
import { Gutter } from '@payloadcms/ui';
import { redirect } from 'next/navigation';
import { isOwnerOrAdminRequest } from '../access';
import { LEAD_PATHWAYS, LEAD_STATUSES } from '../collections/Leads';
import { LeadsBoardClient, type BoardLead } from './LeadsBoardClient';

// The leads pipeline: one column per status, a card per lead. Reached from
// the "Leads pipeline" link in the admin's navigation, at /admin/leads-board.
export async function LeadsBoard({ initPageResult, params, searchParams, user }: AdminViewServerProps) {
  const { req } = initPageResult;
  if (!req.user) redirect('/admin/login/');

  const allowed = isOwnerOrAdminRequest(req);
  const leads: BoardLead[] = [];
  if (allowed) {
    const { docs } = await req.payload.find({
      collection: 'leads',
      depth: 0,
      limit: 500,
      sort: '-createdAt',
      // Apply the signed-in person's own access, not the server's.
      overrideAccess: false,
      req,
    });
    for (const doc of docs) {
      leads.push({
        id: doc.id,
        name: doc.name,
        company: doc.company ?? null,
        email: doc.email,
        status: doc.status,
        pathway: doc.pathway,
        source: doc.source,
        createdAt: doc.createdAt,
        score:
          doc.assessmentScore != null && doc.assessmentTotal != null
            ? `${doc.assessmentScore} of ${doc.assessmentTotal}`
            : null,
        hasNotes: Boolean(doc.notes),
      });
    }
  }

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={initPageResult.locale}
      params={params}
      payload={req.payload}
      permissions={initPageResult.permissions}
      searchParams={searchParams}
      user={user}
      visibleEntities={initPageResult.visibleEntities}
    >
      <Gutter>
        <h1 style={{ margin: '0 0 6px' }}>Leads pipeline</h1>
        {allowed ? (
          <LeadsBoardClient
            leads={leads}
            statuses={LEAD_STATUSES.map(({ label, value }) => ({ label, value }))}
            pathways={LEAD_PATHWAYS.map(({ label, value }) => ({ label, value }))}
          />
        ) : (
          <p>Leads are visible to owners and admins only.</p>
        )}
      </Gutter>
    </DefaultTemplate>
  );
}
