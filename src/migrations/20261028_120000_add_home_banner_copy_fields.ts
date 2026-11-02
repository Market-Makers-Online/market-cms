import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "hero_heading" varchar;
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "hero_description" varchar;
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "hero_instructor_line" varchar;
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "courses_section_heading" varchar;
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "courses_section_subtitle" varchar;
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "courses_section_link_label" varchar;
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "instructor_section_heading" varchar;
   ALTER TABLE "home_blocks_home_banner" ADD COLUMN IF NOT EXISTS "featured_course_id" integer;
   DO $$ BEGIN
    ALTER TABLE "home_blocks_home_banner" ADD CONSTRAINT "home_blocks_home_banner_featured_course_id_courses_id_fk" FOREIGN KEY ("featured_course_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
   EXCEPTION WHEN duplicate_object THEN NULL; END $$;
   CREATE INDEX IF NOT EXISTS "home_blocks_home_banner_featured_course_idx" ON "home_blocks_home_banner" USING btree ("featured_course_id");
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "hero_heading" varchar;
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "hero_description" varchar;
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "hero_instructor_line" varchar;
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "courses_section_heading" varchar;
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "courses_section_subtitle" varchar;
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "courses_section_link_label" varchar;
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "instructor_section_heading" varchar;
   ALTER TABLE "_home_v_blocks_home_banner" ADD COLUMN IF NOT EXISTS "featured_course_id" integer;
   DO $$ BEGIN
    ALTER TABLE "_home_v_blocks_home_banner" ADD CONSTRAINT "_home_v_blocks_home_banner_featured_course_id_courses_id_fk" FOREIGN KEY ("featured_course_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
   EXCEPTION WHEN duplicate_object THEN NULL; END $$;
   CREATE INDEX IF NOT EXISTS "_home_v_blocks_home_banner_featured_course_idx" ON "_home_v_blocks_home_banner" USING btree ("featured_course_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "hero_heading";
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "hero_description";
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "hero_instructor_line";
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "courses_section_heading";
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "courses_section_subtitle";
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "courses_section_link_label";
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "instructor_section_heading";
   DROP INDEX IF EXISTS "home_blocks_home_banner_featured_course_idx";
   ALTER TABLE "home_blocks_home_banner" DROP CONSTRAINT IF EXISTS "home_blocks_home_banner_featured_course_id_courses_id_fk";
   ALTER TABLE "home_blocks_home_banner" DROP COLUMN IF EXISTS "featured_course_id";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "hero_heading";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "hero_description";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "hero_instructor_line";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "courses_section_heading";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "courses_section_subtitle";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "courses_section_link_label";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "instructor_section_heading";
   DROP INDEX IF EXISTS "_home_v_blocks_home_banner_featured_course_idx";
   ALTER TABLE "_home_v_blocks_home_banner" DROP CONSTRAINT IF EXISTS "_home_v_blocks_home_banner_featured_course_id_courses_id_fk";
   ALTER TABLE "_home_v_blocks_home_banner" DROP COLUMN IF EXISTS "featured_course_id";`)
}
