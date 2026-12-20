import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "blog_front_page_slots" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"post_id" integer,
  	"pin_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "blog_front_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"fill_with_newest" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "seed_state" ADD COLUMN "front_page" boolean DEFAULT false;
  ALTER TABLE "blog_front_page_slots" ADD CONSTRAINT "blog_front_page_slots_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_front_page_slots" ADD CONSTRAINT "blog_front_page_slots_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_front_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "blog_front_page_slots_order_idx" ON "blog_front_page_slots" USING btree ("_order");
  CREATE INDEX "blog_front_page_slots_parent_id_idx" ON "blog_front_page_slots" USING btree ("_parent_id");
  CREATE INDEX "blog_front_page_slots_post_idx" ON "blog_front_page_slots" USING btree ("post_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "blog_front_page_slots" CASCADE;
  DROP TABLE "blog_front_page" CASCADE;
  ALTER TABLE "seed_state" DROP COLUMN "front_page";`)
}
