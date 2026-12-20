import type { AdminViewServerProps, Where } from 'payload';
import { Gutter } from '@payloadcms/ui';
import Link from 'next/link';
import { pagePath, SYSTEM_PAGE_SLUGS } from '../../lib/builtIn';
import { isOwnerOrAdminRequest } from '../access';
import { LEAD_PATHWAYS, LEAD_STATUSES } from '../collections/Leads';

// The admin's home screen: where the site stands today and the shortest way to
// each thing an editor comes here to do. It replaces Payload's grid of
// collection cards, which listed the same things with no context.

const ORDER = new Map<string, number>(SYSTEM_PAGE_SLUGS.map((slug, index) => [slug, index]));

const label = (options: readonly { label: string; value: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value;

const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' });

function greeting() {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/New_York' }).format(new Date()),
  );
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function Stat({ value, title, note, href }: { value: number | string; title: string; note?: string; href: string }) {
  return (
    <Link href={href} className="tvt-stat">
      <span className="tvt-stat__value">{value}</span>
      <span className="tvt-stat__title">{title}</span>
      {note && <span className="tvt-stat__note">{note}</span>}
    </Link>
  );
}

type Shortcut = { title: string; note: string; href: string };

function Shortcuts({ heading, items }: { heading: string; items: Shortcut[] }) {
  return (
    <div className="tvt-shortcuts">
      <h3 className="tvt-eyebrow">{heading}</h3>
      <ul>
        {items.map(({ title, note, href }) => (
          <li key={href}>
            <Link href={href}>
              <span className="tvt-shortcuts__title">{title}</span>
              <span className="tvt-shortcuts__note">{note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function Dashboard({ initPageResult }: AdminViewServerProps) {
  const { req } = initPageResult;
  const { payload, user } = req;
  const seesLeads = isOwnerOrAdminRequest(req);
  const firstName = ((user as { name?: string } | null)?.name ?? '').trim().split(/\s+/)[0];
  const now = new Date().toISOString();

  // Everything is read with the signed-in person's own access, not the server's.
  const own = { overrideAccess: false, req, depth: 0 } as const;
  const count = (collection: 'posts' | 'engagements' | 'testimonials' | 'leads', where: Where) =>
    payload.count({ collection, where, overrideAccess: false, req }).then((result) => result.totalDocs);

  const [pages, livePosts, scheduledPosts, draftPosts, engagements, quotes, recentPosts, newLeads, openLeads, recentLeads] =
    await Promise.all([
      payload.find({ collection: 'pages', draft: true, limit: 100, select: { title: true, slug: true, _status: true, updatedAt: true }, ...own }),
      count('posts', { and: [{ _status: { equals: 'published' } }, { publishedAt: { less_than_equal: now } }] }),
      count('posts', { and: [{ _status: { equals: 'published' } }, { publishedAt: { greater_than: now } }] }),
      count('posts', { _status: { equals: 'draft' } }),
      count('engagements', { visible: { equals: true } }),
      count('testimonials', { visible: { equals: true } }),
      payload.find({ collection: 'posts', draft: true, sort: '-updatedAt', limit: 5, select: { title: true, _status: true, publishedAt: true, updatedAt: true }, ...own }),
      seesLeads ? count('leads', { status: { equals: 'new' } }) : 0,
      seesLeads ? count('leads', { status: { in: ['contacted', 'meeting-booked', 'qualified'] } }) : 0,
      seesLeads ? payload.find({ collection: 'leads', sort: '-createdAt', limit: 5, ...own }) : null,
    ]);

  // The site's own pages in menu order, then any added since, by name.
  const sortedPages = [...pages.docs].sort(
    (a, b) => (ORDER.get(a.slug) ?? 99) - (ORDER.get(b.slug) ?? 99) || a.title.localeCompare(b.title),
  );
  const pagesWithChanges = sortedPages.filter((page) => page._status !== 'published').length;

  const postStatus = (post: { _status?: string | null; publishedAt: string }) =>
    post._status !== 'published' ? 'Draft' : post.publishedAt > now ? 'Scheduled' : 'Published';

  return (
    <Gutter className="tvt-dash">
      <section className="tvt-dash__hero">
        <div>
          <p className="tvt-eyebrow tvt-eyebrow--on-dark">The Value Track · Website admin</p>
          <h1>
            {greeting()}
            {firstName ? `, ${firstName}` : ''}.
          </h1>
          <p className="tvt-dash__lead">
            {seesLeads && newLeads > 0
              ? `${newLeads} new ${newLeads === 1 ? 'lead is' : 'leads are'} waiting for a reply.`
              : pagesWithChanges > 0
                ? `${pagesWithChanges} ${pagesWithChanges === 1 ? 'page has' : 'pages have'} changes that are not published yet.`
                : 'Everything on the site is published and up to date.'}
          </p>
        </div>
        <div className="tvt-dash__actions">
          <Link href="/admin/collections/posts/create/" className="tvt-btn tvt-btn--primary">
            Write a blog post
          </Link>
          <Link href="/admin/collections/pages/" className="tvt-btn tvt-btn--on-dark">
            Edit a page
          </Link>
          <a href="/" target="_blank" rel="noopener" className="tvt-btn tvt-btn--ghost">
            View website <Arrow />
          </a>
        </div>
      </section>

      <section aria-label="At a glance" className="tvt-dash__stats">
        {seesLeads ? (
          <Stat
            value={newLeads}
            title={newLeads === 1 ? 'New lead' : 'New leads'}
            note={`${openLeads} more in conversation`}
            href="/admin/leads-board/"
          />
        ) : (
          <Stat value={quotes} title="Client quotes shown" note="On the home page" href="/admin/collections/testimonials/" />
        )}
        <Stat
          value={livePosts}
          title="Blog posts live"
          note={[draftPosts && `${draftPosts} in draft`, scheduledPosts && `${scheduledPosts} scheduled`].filter(Boolean).join(' · ') || 'None waiting'}
          href="/admin/collections/posts/"
        />
        <Stat
          value={sortedPages.length}
          title="Pages"
          note={pagesWithChanges ? `${pagesWithChanges} with unpublished changes` : 'All published'}
          href="/admin/collections/pages/"
        />
        <Stat value={engagements} title="Speaking engagements" note="Shown on Speaking & Media" href="/admin/collections/engagements/" />
      </section>

      <div className="tvt-dash__columns">
        <section className="tvt-panel" aria-labelledby="tvt-pages-heading">
          <header className="tvt-panel__head">
            <div>
              <p className="tvt-eyebrow">Website</p>
              <h2 id="tvt-pages-heading">Pages</h2>
            </div>
            <Link href="/admin/collections/pages/create/" className="tvt-link">
              Add a page <Arrow />
            </Link>
          </header>
          <ul className="tvt-rows">
            {sortedPages.map((page) => (
              <li key={page.id}>
                <Link href={`/admin/collections/pages/${page.id}/`} className="tvt-rows__main">
                  <span className="tvt-rows__title">{page.title}</span>
                  <span className="tvt-rows__meta">{pagePath(page.slug)}</span>
                </Link>
                <span className={`tvt-pill ${page._status === 'published' ? 'tvt-pill--live' : 'tvt-pill--draft'}`}>
                  {page._status === 'published' ? 'Published' : 'Unpublished changes'}
                </span>
                <a href={pagePath(page.slug)} target="_blank" rel="noopener" className="tvt-rows__view">
                  View<span className="tvt-sr-only"> {page.title} on the website (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <footer className="tvt-panel__foot">
            <Link href="/admin/globals/site-settings/" className="tvt-link">
              Menus, contact details and the closing band <Arrow />
            </Link>
          </footer>
        </section>

        <div className="tvt-dash__side">
          {seesLeads && recentLeads && (
            <section className="tvt-panel" aria-labelledby="tvt-leads-heading">
              <header className="tvt-panel__head">
                <div>
                  <p className="tvt-eyebrow">Leads</p>
                  <h2 id="tvt-leads-heading">Latest from the website</h2>
                </div>
                <Link href="/admin/leads-board/" className="tvt-link">
                  Pipeline <Arrow />
                </Link>
              </header>
              {recentLeads.docs.length === 0 ? (
                <p className="tvt-empty">
                  No leads yet. Messages, speaking inquiries and completed self-assessments from the website appear here.
                </p>
              ) : (
                <ul className="tvt-rows">
                  {recentLeads.docs.map((lead) => (
                    <li key={lead.id}>
                      <Link href={`/admin/collections/leads/${lead.id}/`} className="tvt-rows__main">
                        <span className="tvt-rows__title">{lead.name}</span>
                        <span className="tvt-rows__meta">
                          {[lead.company, label(LEAD_PATHWAYS, lead.pathway), day(lead.createdAt)].filter(Boolean).join(' · ')}
                        </span>
                      </Link>
                      <span className={`tvt-pill ${lead.status === 'new' ? 'tvt-pill--new' : 'tvt-pill--quiet'}`}>
                        {label(LEAD_STATUSES, lead.status)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          <section className="tvt-panel" aria-labelledby="tvt-posts-heading">
            <header className="tvt-panel__head">
              <div>
                <p className="tvt-eyebrow">Blog</p>
                <h2 id="tvt-posts-heading">Recently edited</h2>
              </div>
              <Link href="/admin/globals/blog-front-page/" className="tvt-link">
                Front page <Arrow />
              </Link>
            </header>
            <ul className="tvt-rows">
              {recentPosts.docs.map((post) => {
                const status = postStatus(post);
                return (
                  <li key={post.id}>
                    <Link href={`/admin/collections/posts/${post.id}/`} className="tvt-rows__main">
                      <span className="tvt-rows__title">{post.title}</span>
                      <span className="tvt-rows__meta">Edited {day(post.updatedAt)}</span>
                    </Link>
                    <span className={`tvt-pill ${status === 'Published' ? 'tvt-pill--live' : 'tvt-pill--draft'}`}>{status}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>

      <section className="tvt-dash__more" aria-label="Everything else">
        <Shortcuts
          heading="Blog"
          items={[
            { title: 'Blog posts', note: 'Write, schedule and publish', href: '/admin/collections/posts/' },
            { title: 'Blog front page', note: 'The three articles that lead the blog', href: '/admin/globals/blog-front-page/' },
            { title: 'Topics', note: 'The blog’s filter', href: '/admin/collections/topics/' },
          ]}
        />
        <Shortcuts
          heading="Content"
          items={[
            { title: 'Speaking engagements', note: 'Talks, podcasts, panels, workshops', href: '/admin/collections/engagements/' },
            { title: 'Client quotes', note: `${quotes} shown on the website`, href: '/admin/collections/testimonials/' },
            { title: 'Self-assessment', note: 'Statements and score bands', href: '/admin/globals/assessment/' },
            { title: 'Images and files', note: 'Everything uploaded', href: '/admin/collections/media/' },
          ]}
        />
        <Shortcuts
          heading={seesLeads ? 'Leads and people' : 'Your account'}
          items={
            seesLeads
              ? [
                  { title: 'Leads pipeline', note: 'A column per status', href: '/admin/leads-board/' },
                  { title: 'All leads', note: 'Search and filter', href: '/admin/collections/leads/' },
                  { title: 'People', note: 'Who can sign in, and their roles', href: '/admin/collections/users/' },
                ]
              : [{ title: 'Your account', note: 'Name and password', href: '/admin/account/' }]
          }
        />
      </section>
    </Gutter>
  );
}
