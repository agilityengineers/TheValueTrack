import { postgresAdapter } from '@payloadcms/db-postgres';
import { nodemailerAdapter } from '@payloadcms/email-nodemailer';
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical';
import { s3Storage } from '@payloadcms/storage-s3';
import path from 'path';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

import { Engagements } from './payload/collections/Engagements';
import { Leads } from './payload/collections/Leads';
import { Media } from './payload/collections/Media';
import { Pages } from './payload/collections/Pages';
import { Posts } from './payload/collections/Posts';
import { Testimonials } from './payload/collections/Testimonials';
import { Topics } from './payload/collections/Topics';
import { Users } from './payload/collections/Users';
import { Assessment } from './payload/globals/Assessment';
import { BlogFrontPage } from './payload/globals/BlogFrontPage';
import { SeedState } from './payload/globals/SeedState';
import { SiteSettings } from './payload/globals/SiteSettings';
import { runStartup } from './payload/startup';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Email is sent through any SMTP provider once SMTP_HOST is set. Until then
// Payload writes each message to the server log instead of sending it.
const smtpPort = Number(process.env.SMTP_PORT || 587);
const email = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || 'no-reply@getonthevaluetrack.com',
      defaultFromName: process.env.EMAIL_FROM_NAME || 'The Value Track website',
      // A wrong password should not stop the site from starting.
      skipVerify: true,
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: process.env.SMTP_USER
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
          : undefined,
      },
    })
  : undefined;

export default buildConfig({
  admin: {
    user: Users.slug,
    // Fixed light theme avoids Payload's inline <script> inside <head>, which
    // collides with Replit's preview proxy script during React 19 hydration.
    theme: 'light',
    suppressHydrationWarning: true,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · The Value Track',
      description: 'The website admin for The Value Track.',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/icon.svg' }],
    },
    // The admin wears the site's own colours, which are a light palette.
    theme: 'light',
    dateFormat: 'MMM d, yyyy, h:mm a',
    components: {
      // Fonts and colours: payload/components/BrandFonts.tsx and app/(payload)/custom.scss.
      providers: ['/payload/components/BrandFonts#BrandFonts'],
      graphics: {
        Logo: '/payload/components/BrandGraphics#BrandLogo',
        Icon: '/payload/components/BrandGraphics#BrandIcon',
      },
      beforeLogin: ['/payload/components/LoginIntro#LoginIntro'],
      beforeNavLinks: ['/payload/components/NavHeader#NavHeader'],
      afterNavLinks: ['/payload/components/LeadsBoardNavLink#LeadsBoardNavLink'],
      views: {
        dashboard: { Component: '/payload/views/Dashboard#Dashboard' },
        leadsBoard: {
          Component: '/payload/views/LeadsBoard#LeadsBoard',
          path: '/leads-board',
          meta: { title: 'Leads pipeline' },
        },
      },
    },
  },
  // The "API" tab on each document is a developer's view of it; the people who
  // use this admin are editors, so it is left out.
  collections: [Pages, Posts, Topics, Engagements, Testimonials, Media, Leads, Users].map((collection) => ({
    ...collection,
    admin: { ...collection.admin, hideAPIURL: true },
  })),
  globals: [SiteSettings, BlogFrontPage, Assessment, SeedState].map((global) => ({
    ...global,
    admin: { ...global.admin, hideAPIURL: true },
  })),
  // The writing toolbar stays in view above the text, like a word processor. Headings
  // start at the second level because a page's title is its one top-level heading.
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures.filter((feature) => feature.key !== 'heading'),
      HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
      FixedToolbarFeature(),
    ],
  }),
  email,
  secret: process.env.PAYLOAD_SECRET || process.env.SESSION_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // Changes to the database structure are recorded here (`npm run payload migrate:create`)
    // and applied in production when the site starts — see payload/startup.ts.
    migrationDir: path.resolve(dirname, 'payload/migrations'),
    // A page's sections are stored together with the page, as one document, rather
    // than as a table per kind of section. Adding a field to a section, or a new
    // kind of section, then needs no change to the database structure.
    blocksAsJSON: true,
  }),
  plugins: [
    // Uploaded images go to S3-compatible storage (AWS S3, Cloudflare R2, …)
    // once S3_BUCKET is set. Without it they are written to the local `media`
    // folder, which is fine for development but not kept between deployments.
    s3Storage({
      enabled: Boolean(process.env.S3_BUCKET),
      // Keep the database schema identical whether or not storage is configured.
      alwaysInsertFields: true,
      collections: { media: true },
      bucket: process.env.S3_BUCKET || '',
      config: {
        region: process.env.S3_REGION || 'auto',
        endpoint: process.env.S3_ENDPOINT || undefined,
        forcePathStyle: Boolean(process.env.S3_ENDPOINT),
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
  sharp,
  onInit: async (payload) => {
    try {
      await runStartup(payload);
    } catch (error) {
      // Reported, not thrown: the public site falls back to its built-in content.
      payload.logger.error({ err: error, msg: 'Start-up tasks did not complete' });
    }
  },
});
