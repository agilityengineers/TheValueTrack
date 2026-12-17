import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "engagements" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "engagements" ADD COLUMN "website" varchar;
  ALTER TABLE "engagements" ADD COLUMN "bundled_photo" varchar;
  ALTER TABLE "engagements" ADD COLUMN "bundled_clip" varchar;
  ALTER TABLE "seed_state" ADD COLUMN "engagement_media" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "engagements" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "engagements" DROP COLUMN "website";
  ALTER TABLE "engagements" DROP COLUMN "bundled_photo";
  ALTER TABLE "engagements" DROP COLUMN "bundled_clip";
  ALTER TABLE "seed_state" DROP COLUMN "engagement_media";`)
}
