# The Value Track — Website

The website for **The Value Track**, a value growth and exit advisory firm for privately held
business owners. This repository is the 2027 refresh, which follows David Shavzin's feedback deck
("The Value Track Website Refresh 2027", Draft 5).

**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS for the public site, and
[Payload CMS](https://payloadcms.com) 3 for the admin, running inside the same Next.js app on a
PostgreSQL database. One component per section under `components/`, design tokens in
`tailwind.config.ts`, fonts self-hosted via `next/font`, images self-hosted under `public/`.

Every page of the site is built in the admin from those same sections — see
[Pages and the page builder](#pages-and-the-page-builder) — and the admin itself wears the site's
colours and type.

## Refresh status

The refresh keeps the original site's layout, fonts, spacing and section rhythm. It changes the
palette, the header, what the home page says, and how many pages sit behind it.

| Phase | Scope | Status |
|---|---|---|
| 1. Foundations | Brand colors, self-hosted logo and images, page addresses, admin, staging hidden from search | Done |
| 2. Home page, header, footer | Two-pathway hero and the new section content | Done — awaiting David's review |
| 3. Service pages | Value Growth, Business Exit & M&A, Valuation, About | Done — awaiting David's review |
| 4. Blog | 42 posts imported at their existing addresses; editor; topics, search, RSS | Done |
| 5. Speaking & Media, FAQ, Contact | Catalog, 15 FAQs, booking | Done; engagements are edited in the admin |
| 6. Assessment, forms, leads | Self-scoring assessment, stored leads, pipeline board, notification email | Done |
| 7. Page builder and branded admin | Pages made of sections, edited with a live preview; Site settings for menus and contact details; a dashboard; the admin in the site's colours | Done |
| 8. Launch preparation | Redirects, sitemap and structured data are in. Tag Manager is in, switched on with the live setting. Image storage, email sender and the domain switch are still to do | In progress |

See [Before launch](#before-launch) for what is still open.

## Run & Deploy

**Requirements:** Node **24.22.3 or newer** (or 22.23.5+ on the Node 22 line — Payload's
requirement) and, for the admin, a PostgreSQL database.

```bash
npm install
cp .env.example .env    # then fill in DATABASE_URL and PAYLOAD_SECRET
npm run dev             # http://localhost:3000 — binds 0.0.0.0, honors $PORT
npm run build && npm run start   # production
```

The public site also runs **without a database**: leave `DATABASE_URL` unset and every page
works on its built-in content (the imported blog included), the admin is unavailable, and form
submissions are written to the server log. That is the safety net — if the database is ever
unreachable, visitors still get the whole site.

### Environment variables

`.env.example` lists them all with comments. Set the same names in the host's secrets for
production; never commit real values.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string. Required for the admin. Use a separate, empty database for production. |
| `PAYLOAD_SECRET` | Long random string that signs admin sessions (`openssl rand -hex 32`). Required for the admin. |
| `NEXT_PUBLIC_SERVER_URL` | The site's own address; used for the "open in admin" link in lead emails. |
| `LEAD_NOTIFY_EMAIL` | Where each new message, speaking inquiry and self-assessment is emailed. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM_ADDRESS`, `EMAIL_FROM_NAME` | Any SMTP provider. Until `SMTP_HOST` is set, emails are written to the server log, not sent. Leads are stored either way. |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | S3-compatible storage (AWS S3, Cloudflare R2, …) for images uploaded in the admin. Until `S3_BUCKET` is set, uploads go to a local `media/` folder, which most hosts erase on each deployment. |
| `ALLOW_INDEXING` | Leave unset on staging and previews: every page sends `noindex`, `robots.txt` disallows all and Google Tag Manager stays off. Set to `true` on the live site at launch only. |

### The database

- **Development** (`npm run dev`): the database structure is kept in step with the code
  automatically.
- **Production** (`npm run build`, `npm run start`): the structure is created and updated from the
  migration files in `payload/migrations/`, applied automatically when the site starts or builds.
  Nothing to run by hand.
- **After changing a collection or field** in `payload/`, record the change before deploying:

  ```bash
  npm run payload migrate:create describe-the-change
  npm run generate:types
  ```

  Commit the new files in `payload/migrations/` and the updated `payload-types.ts`.
- Do not point production at a database that `npm run dev` has used: it is marked as a development
  database and migrations are skipped for it (a warning says so in the log).

Start-up work (migrations, then first-run content) runs under a database lock
(`payload/startup.ts`), so several copies of the site starting together do it once, not once each.

### First sign-in

Open `/admin`. On a new database it asks you to create the first user, who becomes the **owner**.
Create the other accounts from **Settings → Users**.

### First-run content

The first time the admin starts on an empty database it loads, once:

- the site's eight pages, section by section, each published as it stands (`lib/pages/builtIn.ts`);
- the site settings: contact details, header and footer menus, closing band (`lib/siteDefaults.ts`);
- the 42 imported blog posts and David's six topics (`payload/seed-data/blog.json`, `lib/blogTopics.ts`);
- the twenty speaking engagements David listed on December 21, 2026 (`lib/speaking.ts`);
- the two client quotes from the previous home page, **hidden** until someone ticks "Show on website";
- David's twenty self-assessment statements and four score bands (`lib/assessment.ts`).

What has been loaded is remembered, so content deleted later in the admin never comes back.
Pages are remembered one by one, like posts: a page already loaded is never touched again, so
nothing an editor has changed is overwritten by a later deployment.

A database that predates the page builder gains the eight pages and the site settings the next time
the site starts; nothing already in it is changed.

A database loaded by the first version of the site, which had three engagements and one logo, is
brought up to date once, the next time the site starts: those three gain their websites, logos and
clip, and the others are added. Nothing an editor has entered is changed, and an engagement
deleted since is not brought back.

### Changing content that is already loaded

Because starting content is loaded only once, editing it in the code does nothing for a site that is
already running. `payload/contentUpdates.ts` handles that: each update there is made once, the next
time the site starts, and changes a record **only if it still holds the text the site shipped with**.
Anything edited in the admin is left alone and named in the server log ("left as edited"), and an
unpublished draft stays a draft. The first set carries David's edits of December 21, 2026: six blog
topics, the newest posts on top, the twenty statements, the About wording, the speaking list and
talks, and the newsletter link in the footer.

On Replit the update also needs one new column (`seed_state.content_updates`), which Replit's
Publish step copies from the development database. So after merging, **start the app once in
development, then publish**.

### Replit

`.replit` requests Node 24, installs dependencies and starts the dev server on `0.0.0.0:$PORT`.
For production open **Deployments → Autoscale**; the build (`npm install && npm run build`) and run
(`npm run start`) commands are preconfigured. Add the environment variables above as deployment
secrets, and confirm the deployment's Node version is 24.22.3 or newer (`node -v`). `replit.md`
is the short guide Replit's Agent reads.

This repository is one Next.js app installed with **npm**. In December 2026 it replaced a pnpm
workspace scaffold on `main` (a Vite copy of the previous site under `artifacts/`, with a
placeholder API server); that scaffold should not be re-applied.

## The admin

Everything David's team changes day to day lives at `/admin`. It opens on a **dashboard**: new
leads, what is published and what is waiting, every page with its status, the latest leads and the
posts edited most recently, and a short way to everything else.

| Section | What it holds |
|---|---|
| **Website → Pages** | Every page of the site as a list of sections. See [Pages and the page builder](#pages-and-the-page-builder). |
| **Website → Site settings** | Phone, email, Calendly and LinkedIn addresses; whether visitors schedule through Calendly or the website form; the header's menu, drop-down and button; the footer's tagline and link columns; the closing band shown on most pages and every post. Owners and admins only. A change shows across the whole site at once. |
| **Blog → Blog posts** | Posts with drafts, scheduling (a future publish date), topics, featured image, excerpt and search-engine fields. Publishing or editing refreshes the site at once. |
| **Blog → Blog front page** | Empty by default, so the three newest posts lead the blog page. To feature others, choose up to three here (drag to reorder), each with an optional "Feature until" day. A chosen post shows once it is published and its date has arrived; empty slots are filled with the newest posts unless that is switched off. |
| **Blog → Topics** | The topic list used by the blog's filter. |
| **Content → Speaking engagements** | Organization, talk title (optional), the organization's website, type, date, clip link, photo and logo; "Featured" and "Show on website" switches. |
| **Content → Client quotes** | Quotes for the home page, each hidden until "Show on website" is ticked. |
| **Content → Self-assessment** | The statements and the score bands. |
| **Content → Images and files** | Uploaded images (description required). |
| **Leads → Leads** and **Leads pipeline** | Every contact message, speaking inquiry and completed self-assessment, with status, pathway and private notes. The pipeline is a board with a column per status. |
| **Settings → People** | Accounts and roles. |

**Roles:** `owner` and `admin` see everything, including leads, site settings and users. `editor`
can write and publish pages and content but cannot see leads, change site settings or manage users.
The first account created is the owner.

**Still in code:** the blog page's own layout, the self-assessment page's opening, the Privacy
Policy and Terms of Use (which must change together with what the site collects), the fields of the
forms, and the redirects from old addresses (`next.config.ts`).

Code map: collections and globals in `payload/collections/` and `payload/globals/`, the kinds of
section in `payload/blocks/`, shared field helpers in `payload/fields/`, access rules in
`payload/access.ts`, the lead email in `payload/email/`, the dashboard and pipeline board in
`payload/views/`, the admin's own components in `payload/components/`, and the site's read functions
in `lib/cms.ts`.

### The admin's look

The admin is Payload's, dressed as The Value Track: the navy of the site's top bar and footer for
the navigation, the brand green for buttons and the page you are on, Poppins for headings and
labels, Open Sans for everything else, the logo on the sign-in screen and in the navigation, and
the check mark as its icon.

- `app/(payload)/custom.scss` holds all of it. Most of the work is its first block: Payload draws
  nearly everything from one scale of greys and one of accent colours, so re-tinting those two
  scales in navy and green carries the brand to every screen, including ones added later. The
  colours are the ones in `tailwind.config.ts`; change them in both places.
- `payload/components/BrandFonts.tsx` loads the two typefaces; `BrandGraphics.tsx` is the logo and
  icon; `NavHeader.tsx` is the top of the navigation; `LoginIntro.tsx` the words on the sign-in
  screen. They are registered under `admin.components` in `payload.config.ts`.
- The admin is light only (`admin.theme: 'light'`), because the brand palette is.
- After adding or renaming an admin component, run `npm run generate:importmap`.

## Pages and the page builder

A page is a list of **sections**, top to bottom. Each kind of section is one the site already had,
so a page looks like the rest of the site whatever is put on it: the design lives in the section's
component, the words, pictures and order live in the admin. Think of it as a set of matching
building bricks rather than a blank canvas — any arrangement comes out on-brand.

Editing a page (**Website → Pages**):

- **Sections** are listed by their own headline. Drag one by its handle to move it; the ⋯ menu
  duplicates or removes it; **Add Section** offers every kind, each with a small diagram.
- **Changes save as a draft** as you type. Visitors see nothing until **Publish changes**, which
  shows on the site at once. **Versions** keeps the last 30 saves of each page and can restore one.
- **Preview**: the eye button opens the page beside the form, at phone, tablet or desktop width,
  and it follows the form as you type. The arrow button opens the same preview in its own tab,
  under a green "Preview" bar with a "Leave preview" button.
- **Search engines** tab: the page's title and description in search results, and a switch to keep
  the page out of search engines (and the sitemap).
- **Address**: a new page appears at `getonthevaluetrack.com/its-address/` and in the sitemap. To
  put it in the menus, add it under Site settings. The admin refuses an address already used by a
  blog post or another part of the site. The eight pages the site shipped with keep their addresses
  and cannot be deleted, because menus, other pages and search results point at them.

| Section in the admin | Component | What it is |
|---|---|---|
| Page hero | `PageHero` | Opening of an inner page: small heading, headline, paragraph, optional button, and a photo (with pills) or a light card of key points. |
| Home hero | `Hero` | The home page's opening: headline over a full-width photo, with the pathway cards. |
| Text and picture | `SplitSection` | Text beside a photo, a photo with a navy panel over its lower edge, a navy panel, or a light card; optional pills, check list or list of terms; a link shown as an arrow or a button. |
| Cards | `InfoCards`, `LinkCards` | A headline and a row of cards: plain (title and text), or linked (an icon, and the whole card leads somewhere). |
| Process track | `ProcessSection` | Three or four numbered stations along a line. |
| Facts strip | `Stats` | Two to four short facts, each with an icon. |
| Questions and answers | `FaqList` | Grouped, expandable questions; also passed to search engines as FAQ data. |
| Person profile | `FounderProfile` | A round headshot beside a name and biography. |
| Free text | `RichTextSection` | Headings, lists, links, quotes and pictures written in the editor, set like a blog post. |
| Solid band with columns | `ColumnsBand` | A green or navy band: headline above divided columns. |
| Call-to-action band | `CtaBand` | A solid band with a headline and one button. |
| Standard closing band | `ConversationBand` | The same band, worded once in Site settings and shown the same everywhere. |
| Client quotes | `Testimonials` | The quotes ticked "Show on website"; with none, the section stays off the page. |
| Speaking engagements | `SpeakingEngagements` | The featured row and the catalog, from Speaking engagements. |
| Contact section | `Contact` | Booking card, contact details from Site settings, and the message form. |
| Speaking inquiry form | `SpeakingInquiry` | A short invitation beside the speaking form. |

How it is put together:

- **Sections** are defined in `payload/blocks/index.ts` and drawn by
  `components/blocks/RenderBlocks.tsx`, one component each. To add a kind of section: define it in
  the first, draw it in the second, add its name to `payload/components/SectionLabel.tsx` and a
  diagram to `scripts/draw-section-thumbnails.mjs` (then run that script), and run
  `npm run generate:types`. Sections are stored with their page as one document
  (`blocksAsJSON` in `payload.config.ts`), so a new section or field needs **no** database migration.
- **Pictures** in a section are either one of the nine photographs that ship with the site, chosen
  by name (`lib/builtIn.ts`), or an upload; an upload wins. **Links** are typed as an address:
  `/contact-us/`, `#options`, or a full `https://` address, which opens in a new tab.
- **The site reads a page** through `getPage` in `lib/cms.ts`. `components/CmsPage.tsx` draws it and
  sets its search-engine fields; each original page's route file (`app/(site)/…/page.tsx`) only names
  its address. Pages added in the admin are served by `app/(site)/[slug]/page.tsx`,
  the same route that serves blog posts.
- **The safety net still holds.** The pages the site shipped with are also in the code
  (`lib/pages/builtIn.ts`), in exactly the form the admin stores them. That file is what is loaded
  into the admin on first start, and what the site shows if the database cannot be reached. Once
  loaded, the admin's copy is the one that counts — edit pages there, not in that file.
- **Preview** uses Next.js draft mode. `/api/preview/?path=/value-building/` checks the visitor is
  signed in to the admin, switches draft mode on and sends them to the page; anyone else is sent to
  the published page. `components/PreviewBar.tsx` shows the bar and keeps the admin's side-by-side
  preview in step.

## The blog

- **Addresses are unchanged.** Posts live at the top level (`/your-company-is-losing-value/`), as
  on the WordPress site — not under `/blog/`. `app/(site)/[slug]/page.tsx` serves them.
- **`/blog/`** shows the three newest articles (or those chosen on Blog front page), then every other
  post latest-first with a topic filter (`?topic=`), a full-text search (`?q=`) and "Load more"
  (`?show=`).
- **Dates are not shown** on cards or articles, at David's request. They still set the order, and the
  feed and search engines still receive them, so a search result may show one.
- **Newsletter.** Sign-up buttons at the top and foot of the blog, at the end of every article and in
  the footer open David's MailerLite form. Its address is `links.newsletter` in `lib/siteDefaults.ts`;
  the footer's copy is edited in Site settings.
- **`/feed/`** is the RSS feed at the address the old site used; **`/sitemap.xml`** lists every
  page and post.
- **Old addresses redirect** (`next.config.ts`): `/category/…` to the topic that now covers it, author and
  tag pages, the blog's earlier address, and a handful of retired or renamed posts that other
  posts still link to.

### How the posts were imported

`npm run import:wordpress` (`scripts/import-wordpress.ts`) reads the WordPress site's public API
and writes `payload/seed-data/blog.json` plus web-sized copies of the featured images under
`public/wp-content/uploads/` (their original addresses). For each post it:

- removes inline colors, fonts and empty paragraphs, so every post takes the site's typography;
- turns lines typed with "•" into real lists, and makes each post's largest heading a
  second-level heading (the title is the page's only top-level heading);
- makes links to the site itself relative, and repairs `mailto://` links;
- **checks that the converted post contains exactly the same words as the original**, and stops
  if any post differs.

Two things were deliberately left out, and are listed by the import each time: one 138-pixel
decorative inline image, and one automatic WordPress link preview.

**Posts written on WordPress before launch** are picked up by running the import again and
deploying: only posts not yet loaded are added, and posts already in the admin are never
overwritten. After the domain moves to this site, pass the old host:
`npm run import:wordpress -- --source https://old-host.example`.

The WordPress site's ten categories were replaced by David's six topics. `lib/blogTopics.ts` holds the
topics, the posts filed under each, and where each old category's address now leads. A post's first
topic is the one on its card. Change any of it in the admin, under **Blog → Topics** and on each post.

## Pages and addresses

Every address matches the current WordPress site exactly, trailing slash included
(`trailingSlash: true` in `next.config.ts`), so nothing moves at launch.

| Page | Address | Deck slides |
|---|---|---|
| Home | `/` | 7–12 |
| Value Growth | `/value-building/` | 14–17 |
| Business Exit & M&A | `/sell-your-business/` (`#options`, `#approached`) | 19–24 |
| Business Valuation | `/business-valuation/` | 26–29 |
| About | `/about-us/` (`#advisory-team`) | 31–34 |
| Speaking & Media | `/speaking/` (`#inquire`) | 36–40 |
| FAQ | `/sell-business-faq/` | 42–43 |
| Blog | `/blog/`, posts at `/post-address/` | 45–47 |
| Contact | `/contact-us/` | 51–52 |
| Self-assessment (new) | `/assessment/` | 12, 17, 54 |
| Privacy Policy, Terms of Use (new) | `/privacy/`, `/terms/` | — |
| Admin | `/admin` | — |
| Client-quotes design preview | `/preview/client-quotes/` — review only, never indexed | 11 |

Page copy is the deck's own wording, checked sentence by sentence against the deck. The deck
marks all of it "proposed, not approved", so treat it as a draft until David signs off.

Home, Value Growth, Business Exit & M&A, Business Valuation, About, Speaking & Media, FAQ and
Contact are edited in the admin under **Pages**. The blog, the self-assessment and the two legal
pages have their own route files.

The public pages are in `app/(site)/`; the admin's own pages are in `app/(payload)/`.

## Home page sections

As it ships (`lib/pages/builtIn.ts`; edited in the admin under Pages → Home), top to bottom, with
the deck slide each follows:

1. **Hero** (`Hero.tsx`, slide 7) — full-width photo with a navy overlay; "Build value. Create
   options. Exit on your terms."; two equal pathway cards, Value Growth (green) and Business Exit
   & M&A (navy); one line offering the complimentary 30-minute conversation.
2. **Stats strip** (`Stats.tsx`) — since 2000, 25+ years, team-based, 30-minute call.
3. **Philosophy** (`SplitSection.tsx`, slide 8) — text beside a photo, with the Buyer's Lens panel.
4. **Where are you today?** (`LinkCards.tsx`, slide 9) — three cards: Growing, Considering a
   transition, Approached by a buyer.
5. **Differentiators band** (`ColumnsBand.tsx`, slide 10) — solid green, three columns.
6. **About the firm** (`SplitSection.tsx` with `StrengthsCard.tsx`, slide 31) — about the firm, not David; his profile belongs
   on the About page.
7. **Client quotes** (`Testimonials.tsx`, slide 11) — shows nothing until a quote is marked "Show
   on website" in the admin.
8. **Self-assessment teaser** (`SplitSection.tsx` with a check list, slide 12).
9. **Contact** (`Contact.tsx` + `ContactForm.tsx`, slides 51–52) — booking link first, then a short
   form: name, company (optional), email, phone (optional), topic, message (optional).

`Header.tsx` and `Footer.tsx` are in the site layout and shared by every page; their menus and
contact details come from Site settings in the admin.

## Inner pages and shared blocks

Each inner page is a short list of shared blocks, which is what keeps the pages looking like one
site. The same blocks are the sections the admin's page builder offers
([Pages and the page builder](#pages-and-the-page-builder)):

| Block | What it is |
|---|---|
| `PageHero` | Opening of every inner page: section name, headline, paragraph, optional button, and a photo (with caption pills) or a panel. Light, not solid. |
| `InfoCards` | A headline and a row of plain cards — a title and a sentence or two each. No icons. |
| `ProcessSection` / `ProcessTrack` | The reusable **track graphic**: numbered stations along a line, across on a wide screen and down the page on a phone. Used once per page: Value Growth (Assess → Track), Business Exit (Prepare → Close), Valuation (three-step value conversation). |
| `SplitSection` | Text beside a photo, a panel or a card, with optional pills, check list or list of terms. |
| `LensPanel` | Navy panel of three term-and-detail pairs ("Before you respond"). |
| `CtaBand` / `ConversationBand` | The one solid band per page. `ConversationBand` is the standard closing call to action: the complimentary 30-minute conversation. |
| `FaqList` | Expandable questions built on `<details>`; the starting questions are in `lib/faq.ts`. |
| `SpeakingEngagements`, `SpeakingCatalog`, `EngagementCard` | Featured engagements and the filterable catalog, read from the admin. |
| `ClipPlayer` | The play button on a card with a video shipped with the site, and the window the clip plays in. |
| `PostCard`, `PostBody` | A post on the blog page, and the text of a post (typography under `.post-body` in `globals.css`). |
| `LegalPage` | Layout of the Privacy Policy and Terms of Use. |
| `ArrowLink`, `SmartLink`, `Chips`, `SectionHeading`, `StrengthsCard` | Small shared pieces. `SmartLink` opens a full web address in a new tab and does the same for a file such as a PDF; anything else is a page of this site. |

Each page uses one primary call to action (the conversation), a soft-blue hero, alternating white
and soft-tint sections, and a single solid band at the end.

**Speaking engagements** follow David's rule so every card looks complete whatever media exists:
a photo from the event, else the organization's logo, else his default speaking headshot. An
engagement shows when "Show on website" is ticked in the admin.

- **Links back.** When an engagement has a website, the organization's name and its picture on the
  card link to it, in a new tab.
- **Clips.** A link to a clip hosted elsewhere ("Link to a video or audio clip") shows as "Watch or
  listen". The National Salon Suites Conference clip ships with the site (`public/video/`), so it
  plays on the page instead: a play button on the card opens it in a window. That file is an
  upright video inside a wide frame with black bars; the player shows only the picture
  (`bundledClips` in `lib/speaking.ts`) and the file is untouched. The admin's upload accepts
  images and PDFs, not video, so a new clip is added as a link.
- **Talk titles and years are optional.** The list is David's, word for word; two organizations have no
  title. Only the year of a date is shown.
- **One-sheet.** The five talks are the signature talks on David's speaking flyer, which is linked
  beneath them (`public/files/value-track-speaking-flyer.pdf`).
- **Featured.** Up to three featured engagements sit in the top row; the catalog beneath lists all
  the others, so no card appears twice.
- **Logos shipped with the site** (`public/images/speaking/*-logo.jpg`) are each placed, unaltered,
  on a white canvas in the card's shape at a similar visual weight, so a square badge and a long
  wordmark read evenly in a row. A logo uploaded in the admin is shown as uploaded.

The **speaking inquiry form** is `ContactForm` in `mode="speaking"`: same endpoint, topic fixed to
"Speaking", with an event date and a format in place of the topic picker.

## Forms and leads

Both forms and the self-assessment post to the site's own endpoints (`app/(site)/api/contact/`,
`app/(site)/api/assessment/`). Each submission is validated, stored as a lead in the admin, and
emailed to `LEAD_NOTIFY_EMAIL`. A hidden field catches automated spam: such submissions get a
normal-looking reply and are discarded. If the database is unavailable the submission is written
to the server log, so it is never lost silently.

## Scheduling a conversation

**Website → Site settings → Contact details → How visitors schedule** decides where scheduling leads:

- **Calendly** (the starting choice): the header button, the closing band, the footer link, the booking
  card and the assessment's "Schedule a Debrief" open David's Calendly page in a new tab.
- **Website form:** the same five lead to the contact form instead, which offers "Schedule a
  conversation" as a topic. Requests are saved under **Leads**; until an email sender is set up, no
  alert is sent, so someone has to check there.

They all ask `schedulingHref` in `lib/siteDefaults.ts`, so they move together. The header button and
the closing band follow the choice while their "Goes to" is blank; an address entered there wins.

## Promotional messages (ConvertBox)

`components/ConvertBox.tsx` loads [ConvertBox](https://convertbox.com) on every public page — not
in the admin, and not in local development. It shows the pop-ups and banners set up in the
ConvertBox dashboard; the previous site loaded the same account. The embed ID is `convertBoxId` in
`lib/site.ts`; set it to `''` to switch ConvertBox off.

The Privacy Policy has a section describing it ("Promotional messages on this site"). Keep the two
in step: if ConvertBox is removed, or another such tool is added, change the policy in the same
commit.

## Google Tag Manager and Analytics

`components/TagManager.tsx` loads the previous site's container (`tagManagerId` in `lib/site.ts`),
which holds one tag: Google Analytics. It loads only where `ALLOW_INDEXING=true`, so staging and local
visits are never counted. The Privacy Policy describes it: a new tag added in the container may need a
change there too.

## Self-assessment

`/assessment/`, "How Sellable is Your Business?" (`components/AssessmentTool.tsx`) runs in three steps on one page: name and email,
a yes or no for each statement, then the score, the areas answered "no", and the offer of a
complimentary 30-minute debrief (on Calendly, the link opens with the visitor's name and email filled
in). The results print as a one-page sheet.

- **Statements and score bands** are edited in the admin (**Content → Self-assessment**). The twenty
  statements are David's, word for word, and so are the bands: 0–6 Start on fundamentals, 7–12 Work
  the priorities, 13–16 Address the gaps, 17–20 Build on your strengths. Cut-offs are stored as
  shares of the maximum (35%, 65%, 85%) so they hold if statements are added or removed.
- **Results** are re-scored on the server and stored with the lead, answer by answer.

## Design tokens

Defined in `tailwind.config.ts`.

### Colors

| Token | Hex | Usage |
|---|---|---|
| `brand` | `#115E30` | Primary green — buttons, links, icons, eyebrows, emphasis band |
| `brand-dark` | `#0C4623` | Green hover |
| `brand-tint` | `#EFF5F0` | Soft green — section backgrounds, icon circles |
| `brand-light` | `#A9DDB9` | Green on dark backgrounds |
| `navy` | `#1C2B52` | Primary blue — footer, pathway card, quote band |
| `navy-dark` | `#131E3B` | Top bar |
| `navy-tint` | `#EFF2F8` | Soft blue — hero and alternating section backgrounds, cards |
| `ink` | `#1C2B52` | Headings and navigation text |
| `body` | `#566070` | Body copy |
| `muted` | `#5F697C` | Small uppercase labels |
| `line` / `line-input` | `#E3E8F0` / `#CFD6E2` | Card and input borders |
| `error` | `#B42318` | Form validation messages |

Solid navy and green are for emphasis only: the hero cards, one band per page, the buttons and the
footer. Everything else is white or a soft tint. All text and button pairings meet WCAG AA
contrast (white on green is 7.9:1; white on navy is 13.9:1).

### Typography, spacing, motion

Unchanged from the original design:

- **Headings / nav / buttons:** Poppins 500/600/700. Buttons are uppercase with wide tracking.
- **Body:** Open Sans 400/600/700.
- Hero H1 `clamp(36px, 5.6vw, 62px)`; section H2 `clamp(28px, 3.6vw, 40px)`; card H3 21px.
- Standard section padding 96px top and bottom. Buttons `2px` radius, cards `3–6px`.
- Scroll reveal: elements marked `data-reveal` fade up once (`ScrollReveal.tsx`); skipped for
  visitors who prefer reduced motion.

Two deliberate changes: the content width is **1240px** (was 1180px) so six navigation items and
the button fit on one row, and navigation text is 15.5px semi-bold (was 15px medium).

### Breakpoints

- `desk` (981px): two-column layouts take their desktop form.
- `nav` (1240px): the full navigation replaces the hamburger menu.

## Images

All images are served by the site itself — nothing loads from the WordPress site, so nothing
breaks when it is switched off.

- `public/images/logo.png`, `logo-white.png` — the logo supplied in the deck ("The Value Track
  Advisory Partners"), and a white version for the navy footer. **David has not yet confirmed
  which logo is official**, and a vector original would be better than this 474px copy.
- Six editorial photographs from the deck, enlarged from 764px-wide copies. They are soft on
  high-density screens. **Replace with the full-size originals** once David sends them and confirms
  they may be published. `lib/site.ts` lists where each is used so no photo repeats within a page.
- `david-shavzin-headshot.jpg` — David's portrait, from the deck (About page, post bylines).
- `david-shavzin-speaking.jpg` — David at the Morehouse podium, his full-size original (Speaking &
  Media hero). `david-shavzin-speaking-headshot.jpg` — his default speaking headshot, full size:
  the picture on any engagement card with no photo or logo.
- `public/images/share.jpg` — the picture shown when a page is shared (a crop of the home page photo).
- `public/images/speaking/` — the organizations' logos, the Morehouse and National Salon Suites
  card pictures (crops of David's photo and of a frame of the clip), and the podcast episode's
  artwork as supplied. The nine logos from the previous site are that site's files; the Exit
  Planning Exchange logo is the national one (no chapter name) from exitplanningexchange.com, and
  the ATL Airport Chamber's is from airportchamber.com.
- `public/video/nssc-clip.mp4` — the National Salon Suites Conference clip, as supplied.
- `public/wp-content/uploads/` — the blog's 37 featured images, resized to at most 1600px wide
  (20.5 MB down to 5.5 MB) at their original addresses. Four large PNG photographs became JPEGs.
- Images uploaded in the admin go to the configured storage (see `S3_BUCKET`).

## Before launch

Hosting — these need accounts and credentials, set as environment variables:

- **Production database** (`DATABASE_URL`) and a **session secret** (`PAYLOAD_SECRET`).
- **Image storage** (`S3_*`) — without it, images uploaded in the admin disappear on redeploy.
- **Email sender** (`SMTP_*`, `LEAD_NOTIFY_EMAIL`) — without it, leads are stored but nobody is emailed.
- **`ALLOW_INDEXING=true`** on the live site only, at launch.
- Run the blog import once more just before the switch, to pick up any new WordPress posts.

David's decisions:

- **Privacy Policy and Terms of Use** are complete drafts written for this site; they need his
  attorney's review (governing law is set to Georgia). The policy's description of ConvertBox
  should be checked against ConvertBox's own documentation, and the attorney should say whether
  visitors need to be asked before it loads.
- **Speaking engagements:** the year of the Financial Planning Association talk (highlighted in his
  list); logos for the Georgia Micro Enterprise Network, SHRM and Rotary.
- **Client quotes** are loaded but hidden until he approves each one in the admin.
- **Logo and photographs:** the official logo file and full-size originals of the six photos.

After launch: search-engine set-up, tagging and Google Analytics reporting, email sending, and the menu
of the Insights site, which can only be pointed here once the domain has moved.

Not built: editing of form fields from the admin.

## Original design reference

`Value Track.dc.html` is the HTML prototype the first build was made from, and `support.js` is the
runtime that lets it open in a browser. They show the pre-refresh design (mint and slate, single
page) and are kept for reference only — **do not port `support.js`**.
