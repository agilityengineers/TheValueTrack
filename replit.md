# The Value Track — Website

The public website and admin for The Value Track, a value growth and exit advisory firm. `README.md` is the full guide; this file is the short version.

## Run & Operate

- `npm install`, then `npm run dev` — site and admin on `$PORT` (default 3000)
- `npm run build`, then `npm run start` — production
- `npx tsc --noEmit` — typecheck
- `npm run payload migrate:create <name>` and `npm run generate:types` — after changing anything in `payload/`
- `npm run generate:importmap` — after adding an admin component
- `node scripts/draw-section-thumbnails.mjs` — after adding a kind of page section
- `npm run import:wordpress` — re-import the blog from the WordPress site
- Env: see `.env.example`. `DATABASE_URL` and `PAYLOAD_SECRET` turn the admin on; without them the public site still runs on its built-in content

## Stack

- One Next.js 16 app at the repository root (App Router, TypeScript, Tailwind CSS 3), installed with **npm**
- Payload CMS 3 inside the same app: admin at `/admin`, its API under `/api`
- PostgreSQL; Node 24.22.3 or newer (or 22.23.5+)

## Where things live

- `app/(site)/` — public pages; `app/(payload)/` — the admin's own pages
- `components/` — one component per section; `lib/site.ts` — addresses, links, images, contact details
- `payload/` — collections, globals, page sections (`blocks/`), access rules, migrations, first-run content, the admin's own components and dashboard
- `app/(payload)/custom.scss` — the admin's brand theme (navy, green, Poppins, Open Sans)
- `components/blocks/RenderBlocks.tsx` — draws a page from the sections chosen in the admin
- `lib/pages/builtIn.ts`, `lib/siteDefaults.ts` — the pages and site settings the site ships with: loaded into the admin once, and the fallback when the database is unreachable
- `lib/cms.ts` — every read the public site makes from the admin, each with a built-in fallback
- `payload/seed-data/blog.json`, `public/wp-content/uploads/` — the imported blog

## Architecture decisions

- This repository is deliberately a single Next.js app, not a pnpm workspace. A workspace scaffold (`artifacts/`, a Vite copy of the previous site, an Express API server) was removed in favor of this app in December 2026; do not re-apply it.
- Page addresses match the previous WordPress site exactly, trailing slash included, and blog posts live at the top level (`/post-address/`).
- The public site never depends on the admin being reachable.
- Pages are built in the admin from sections (Website → Pages). The route files for the original pages only name their address; do not put page copy back into them.
- Page sections are stored as JSON with their page (`blocksAsJSON`), so adding a section or a field to one needs no migration. Collections and globals still do.
- Production database structure comes from `payload/migrations/`, applied at start-up under a database lock (`payload/startup.ts`).

## Gotchas

- Do not point production at a database that `npm run dev` has used.
- Next.js 16 differs from earlier versions: read the guides in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).
- The Privacy Policy describes what the site collects, including ConvertBox. Update it in the same change as anything that collects or loads something new.
