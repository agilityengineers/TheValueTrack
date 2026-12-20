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
import { Posts } from './payload/collections/Posts';
import { Testimonials } from './payload/collections/Testimonials';
import { Topics } from './payload/collections/Topics';
import { Users } from './payload/collections/Users';
import { Assessment } from './payload/globals/Assessment';
import { BlogFrontPage } from './payload/globals/BlogFrontPage';
import { SeedState } from './payload/globals/SeedState';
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
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · The Value Track',
    },
    components: {
      afterNavLinks: ['/payload/components/LeadsBoardNavLink#LeadsBoardNavLink'],
      views: {
        leadsBoard: {
          Component: '/payload/views/LeadsBoard#LeadsBoard',
          path: '/leads-board',
          meta: { title: 'Leads pipeline' },
        },
      },
    },
  },
  collections: [Posts, Topics, Engagements, Testimonials, Media, Leads, Users],
  globals: [BlogFrontPage, Assessment, SeedState],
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
