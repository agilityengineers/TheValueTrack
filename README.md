# The Value Track — Website

The website for **The Value Track**, a value growth and exit advisory firm for privately held
business owners. This repository is the build target for the 2027 refresh, which follows David
Shavzin's feedback deck ("The Value Track Website Refresh 2027", Draft 5).

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. One component per section under
`components/`, design tokens in `tailwind.config.ts`, fonts self-hosted via `next/font`, images
self-hosted under `public/images/`.

## Refresh status

The refresh keeps the original site's layout, fonts, spacing and section rhythm. It changes the
palette, the header, what the home page says, and how many pages sit behind it.

| Phase | Scope | Status |
|---|---|---|
| 1. Foundations | Brand colors, self-hosted logo and images, page addresses, staging hidden from search | Done, except the admin install |
| 2. Home page, header, footer | Two-pathway hero and the new section content | Done — awaiting David's review |
| 3. Service pages | Value Growth, Business Exit & M&A, Valuation, About | Done — awaiting David's review |
| 4. Blog | Import 42 posts at their existing addresses; editor | Holding page only |
| 5. Speaking & Media, FAQ, Contact | Catalog, 15 FAQs, booking | Done; engagements hidden until David verifies his list |
| 6. Assessment, forms, leads | Self-scoring assessment, lead pipeline | Assessment built; results are logged only until the admin stores leads |
| 7. Launch preparation | Redirects, sitemap, structured data, analytics | Not started (FAQ structured data is in) |

Still to do in Phase 1: install the admin (Payload CMS is the recommendation). That needs the
hosting decisions first — a Postgres database, storage for uploaded images, and an email sender.
The blog waits on it, because posts need somewhere to live and be edited.

## Run & Deploy

**Run locally** (Node 18.18+):

```bash
npm install
npm run dev     # http://localhost:3000 — binds 0.0.0.0, honors $PORT
npm run build && npm run start   # production
```

**Run on Replit:** import this repo (Create Repl → Import from GitHub) and press **Run**.
`.replit` + `replit.nix` pin Node 20, install dependencies, and start the dev server bound to
`0.0.0.0:$PORT`.

**Deploy on Replit:** open **Deployments → Autoscale** and deploy — the build
(`npm install && npm run build`) and run (`npm run start`) commands are preconfigured in
`.replit`.

**Environment variables**

| Variable | Purpose |
|---|---|
| `ALLOW_INDEXING` | Leave unset on staging and previews: every page sends `noindex` and `robots.txt` disallows all. Set to `true` on the production deployment at launch only. |

## Pages and addresses

Every address matches the current WordPress site exactly, trailing slash included
(`trailingSlash: true` in `next.config.mjs`), so nothing moves at launch.

| Page | Address | State | Deck slides |
|---|---|---|---|
| Home | `/` | Built | 7–12 |
| Value Growth | `/value-building/` | Built | 14–17 |
| Business Exit & M&A | `/sell-your-business/` | Built (`#options`, `#approached`) | 19–24 |
| Business Valuation | `/business-valuation/` | Built | 26–29 |
| About | `/about-us/` | Built (`#advisory-team`) | 31–34 |
| Speaking & Media | `/speaking/` | Built (`#inquire`); engagements hidden | 36–40 |
| FAQ | `/sell-business-faq/` | Built | 42–43 |
| Blog | `/blog/` | Holding page | 45–47 |
| Contact | `/contact-us/` | Built | 51–52 |
| Self-assessment (new) | `/assessment/` | Built | 12, 17, 54 |
| Client-quotes design preview | `/preview/client-quotes/` | Review only, never indexed | 11 |
| Speaking engagements design preview | `/preview/speaking/` | Review only, never indexed | 38–39 |

The one holding page left, the blog (`components/PlaceholderPage.tsx`), carries its headline and
introduction from the deck and keeps the navigation working during review. It is not meant to be
published.

Page copy is the deck's own wording, checked sentence by sentence against the deck. The deck
marks all of it "proposed, not approved", so treat it as a draft until David signs off.

Blog posts live at the top level of the address on the current site
(`/your-company-is-losing-value/`), not under `/blog/`. The blog phase must keep that.

## Home page sections

Top to bottom (`app/page.tsx`), with the deck slide each follows:

1. **Hero** (`Hero.tsx`, slide 7) — full-width photo with a navy overlay; "Build value. Create
   options. Exit on your terms."; two equal pathway cards, Value Growth (green) and Business Exit
   & M&A (navy); one line offering the complimentary 30-minute conversation.
2. **Stats strip** (`Stats.tsx`) — since 2000, 25+ years, team-based, 30-minute call.
3. **Philosophy** (`Philosophy.tsx`, slide 8) — text beside a photo, with the Buyer's Lens panel.
4. **Where are you today?** (`EntryPoints.tsx`, slide 9) — three cards: Growing, Considering a
   transition, Approached by a buyer.
5. **Differentiators band** (`Differentiators.tsx`, slide 10) — solid green, three columns.
6. **About the firm** (`AboutFirm.tsx`, slide 31) — about the firm, not David; his profile belongs
   on the About page.
7. **Client quotes** (`Testimonials.tsx`, slide 11) — **hidden** until a quote in
   `lib/testimonials.ts` is marked `approved: true`.
8. **Self-assessment teaser** (`AssessmentTeaser.tsx`, slide 12).
9. **Contact** (`Contact.tsx` + `ContactForm.tsx`, slides 51–52) — booking link first, then a short
   form: name, company (optional), email, phone (optional), topic, message (optional).

`Header.tsx` and `Footer.tsx` are in the root layout and shared by every page.

## Inner pages and shared blocks

Each inner page is a short list of shared blocks, which is what keeps twelve pages looking like
one site:

| Block | What it is |
|---|---|
| `PageHero` | Opening of every inner page: section name, headline, paragraph, optional button, and a photo (with caption pills) or a panel. Light, not solid. |
| `InfoCards` | A headline and a row of plain cards — a title and a sentence or two each. No icons. |
| `ProcessSection` / `ProcessTrack` | The reusable **track graphic**: numbered stations along a line, across on a wide screen and down the page on a phone. Used once per page: Value Growth (Assess → Track), Business Exit (Prepare → Close), Valuation (three-step value conversation). |
| `SplitSection` | Text beside a photo or a panel. |
| `LensPanel` | Navy panel of three term-and-detail pairs ("Before you respond"). |
| `CtaBand` / `ConversationBand` | The one solid band per page. `ConversationBand` is the standard closing call to action: the complimentary 30-minute conversation. |
| `FaqList` | Expandable questions built on `<details>`; data in `lib/faq.ts`. |
| `SpeakingEngagements`, `SpeakingCatalog`, `EngagementCard` | Featured engagements and the filterable catalog; data in `lib/speaking.ts`. |
| `ArrowLink`, `Chips`, `SectionHeading`, `StrengthsCard` | Small shared pieces. |

Each page uses one primary call to action (the conversation), a soft-blue hero, alternating white
and soft-tint sections, and a single solid band at the end.

**Speaking engagements** follow David's rule so every card looks complete whatever media exists:
a photo from the event, else the organization's logo, else his headshot; a clip is linked from the
card when there is one. An engagement shows only when `approved: true` in `lib/speaking.ts`. The
three entries there now are the deck's unverified candidates, so the live page shows none.

The **speaking inquiry form** is `ContactForm` in `mode="speaking"`: same endpoint, topic fixed to
"Speaking", with an event date and a format in place of the topic picker.

## Self-assessment

`/assessment/` (`components/AssessmentTool.tsx`) runs in three steps on one page: name and email,
a yes or no for each statement, then the score, the areas answered "no", and the offer of a
complimentary 30-minute debrief (the Calendly link opens with the visitor's name and email filled
in). The results print as a one-page sheet.

- **Statements** are in `lib/assessment.ts`. The ten there are the deck's draft (slide 54), word
  for word. David is supplying his final fifteen: replace the list and nothing else changes.
- **Score bands** are the deck's three (prioritize foundations, address gaps, build on strengths)
  with its cut-offs converted to shares of the maximum, so they hold for any number of statements:
  below 35%, 35–69%, 70% and above. David still needs to confirm them.
- **Results** go to `app/api/assessment/route.ts`, which re-scores them on the server and logs
  them. Nothing is stored or emailed yet.

## Design tokens

Defined in `tailwind.config.ts`.

### Colors

| Token | Hex | Usage |
|---|---|---|
| `brand` | `#115E30` | Primary green — buttons, links, icons, eyebrows, emphasis band |
| `brand-dark` | `#0C4623` | Green hover |
| `brand-tint` | `#EFF5F0` | Soft green — section backgrounds, icon circles |
| `brand-light` | `#A9DDB9` | Green on dark backgrounds |
| `navy` | `#1C2B52` | Primary blue — footer, pathway card, quote band, inner-page hero |
| `navy-dark` | `#131E3B` | Top bar |
| `navy-tint` | `#EFF2F8` | Soft blue — alternating section backgrounds, cards |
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

All images are served from `public/images/` — nothing loads from the WordPress site, so nothing
breaks when it is switched off.

- `logo.png`, `logo-white.png` — the logo supplied in the deck ("The Value Track Advisory
  Partners"), and a white version for the navy footer. **David has not yet confirmed which logo is
  official**, and a vector original would be better than this 474px copy.
- Six editorial photographs from the deck, enlarged from 764px-wide copies. They are soft on
  high-density screens. **Replace with the full-size originals** once David sends them and confirms
  they may be published. `lib/site.ts` lists where each is used so no photo repeats within a page.
- `david-shavzin-headshot.jpg`, `david-shavzin-speaking.jpg` — David's own photographs, from the
  deck. Publication rights still to be confirmed.

## Wiring left for production

- **Form delivery.** `app/api/contact/route.ts` (contact and speaking inquiries) and
  `app/api/assessment/route.ts` (self-assessment results) validate and log each submission; they
  do not email or store anything yet. See the `TODO` in each.
- **Privacy policy.** The assessment and both forms collect names and email addresses. Link the
  policy from them once David supplies it.
- **Speaking engagements and downloads.** David's verified list goes in `lib/speaking.ts`; the
  speaker biography, one-sheet and headshot downloads are not on the page until he supplies them.
- **David's bio** on the About page uses the deck's wording, which he is still confirming.
- **Newsletter, Privacy and Terms** links are left out of the footer until David supplies the
  newsletter destination and the policy pages.
- **Client quotes** need David's approval (`lib/testimonials.ts`).
- **Page copy** comes from the deck, which marks all of it "proposed, not approved".

## Original design reference

`Value Track.dc.html` is the HTML prototype the first build was made from, and `support.js` is the
runtime that lets it open in a browser. They show the pre-refresh design (mint and slate, single
page) and are kept for reference only — **do not port `support.js`**.
