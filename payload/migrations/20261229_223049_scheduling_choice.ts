import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_booking_method" AS ENUM('calendly', 'form');
  ALTER TABLE "site_settings" ALTER COLUMN "booking" DROP NOT NULL;
  ALTER TABLE "site_settings" ALTER COLUMN "header_cta_href" DROP NOT NULL;
  ALTER TABLE "site_settings" ALTER COLUMN "closing_cta_href" DROP NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "booking_method" "enum_site_settings_booking_method" DEFAULT 'calendly';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "booking" SET NOT NULL;
  ALTER TABLE "site_settings" ALTER COLUMN "header_cta_href" SET NOT NULL;
  ALTER TABLE "site_settings" ALTER COLUMN "closing_cta_href" SET NOT NULL;
  ALTER TABLE "site_settings" DROP COLUMN "booking_method";
  DROP TYPE "public"."enum_site_settings_booking_method";`)
}
