import { type MigrateDownArgs, type MigrateUpArgs, sql } from "@payloadcms/db-vercel-postgres";

/**
 * Designed-page content columns and array tables.
 * Generated from the Payload schema. Not applied by the build.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
DO $$ BEGIN
  CREATE TYPE "enum_pages_template" AS ENUM('home', 'article', 'sector', 'city', 'location', 'tool', 'service', 'resource', 'about', 'hub', 'how', 'tech', 'programs', 'virtual', 'travel', 'places', 'stories', 'begin', 'journal', 'guides', 'assess', 'assessDone', 'assessError', 'offer', 'offerVideo', 'offerThanks');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE "enum__pages_v_version_template" AS ENUM('home', 'article', 'sector', 'city', 'location', 'tool', 'service', 'resource', 'about', 'hub', 'how', 'tech', 'programs', 'virtual', 'travel', 'places', 'stories', 'begin', 'journal', 'guides', 'assess', 'assessDone', 'assessError', 'offer', 'offerVideo', 'offerThanks');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "template" "enum_pages_template";
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_hero_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_hero_line1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_hero_line2_before" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_hero_line2_emphasis" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_hero_subtitle" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_hero_secondary_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doors_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doors_body" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_proof_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_proof_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_proof_image_src" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_proof_image_alt" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_why_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_why_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_steps_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_steps_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_steps_image_src" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_steps_image_alt" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_body" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_primary_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_primary_href" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_secondary_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_secondary_href" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_tertiary_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_tertiary_href" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_image_src" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_virtual_image_alt" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_recognition_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_recognition_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_recognition_body" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_recognition_closing" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doctor_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doctor_image_src" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doctor_image_alt" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doctor_quote_before" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doctor_quote_emphasis" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doctor_link_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_doctor_link_href" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_videos_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_videos_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_final_cta_line1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_final_cta_line2" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_body" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_address_line1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_address_line2" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_phone" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_hours_line1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_hours_line2" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_map_badge" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_home_visit_map_title" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_name" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_h1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_meta_title" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_meta_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_hero_kicker" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_hero_lead" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_cta_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_going_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_invest_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_article_treat_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_name" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_hero_line" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_what_we_investigate" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_hero_image" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_gallery_image" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_gallery_image_alt" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_card_image_alt" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sector_dismissals" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_h1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_local_intro" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_meta_title" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_meta_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_kicker" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_name" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_cta_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_going_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_city_treat_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_location_name" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_location_h1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_location_meta_title" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_location_meta_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_location_intro" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_location_serving_line" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_location_drive_note" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_tool_name" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_tool_kicker" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_tool_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_tool_meta_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_tool_resource_href" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_tool_resource_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_service_h1" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_service_local_intro" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_service_meta_title" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_service_meta_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_service_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_resource_question" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_resource_meta_title" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_resource_meta_description" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_resource_kicker" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_resource_answer_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_resource_cta_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_template" "enum__pages_v_version_template";
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_hero_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_hero_line1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_hero_line2_before" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_hero_line2_emphasis" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_hero_subtitle" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_hero_secondary_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doors_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doors_body" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_proof_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_proof_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_proof_image_src" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_proof_image_alt" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_why_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_why_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_steps_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_steps_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_steps_image_src" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_steps_image_alt" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_body" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_primary_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_primary_href" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_secondary_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_secondary_href" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_tertiary_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_tertiary_href" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_image_src" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_virtual_image_alt" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_recognition_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_recognition_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_recognition_body" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_recognition_closing" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doctor_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doctor_image_src" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doctor_image_alt" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doctor_quote_before" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doctor_quote_emphasis" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doctor_link_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_doctor_link_href" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_videos_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_videos_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_final_cta_line1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_final_cta_line2" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_body" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_address_line1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_address_line2" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_phone" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_hours_line1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_hours_line2" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_map_badge" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_home_visit_map_title" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_name" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_h1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_meta_title" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_meta_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_hero_kicker" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_hero_lead" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_cta_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_going_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_invest_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_article_treat_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_name" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_hero_line" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_what_we_investigate" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_hero_image" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_gallery_image" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_gallery_image_alt" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_card_image_alt" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sector_dismissals" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_h1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_local_intro" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_meta_title" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_meta_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_kicker" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_name" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_cta_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_going_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_city_treat_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_location_name" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_location_h1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_location_meta_title" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_location_meta_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_location_intro" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_location_serving_line" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_location_drive_note" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_tool_name" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_tool_kicker" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_tool_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_tool_meta_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_tool_resource_href" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_tool_resource_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_service_h1" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_service_local_intro" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_service_meta_title" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_service_meta_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_service_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_resource_question" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_resource_meta_title" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_resource_meta_description" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_resource_kicker" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_resource_answer_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_resource_cta_heading" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_kicker" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_excerpt" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_hero_image" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_hero_image_alt" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_cta_heading" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_cta_lead" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_cta_label" varchar;
ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "content_cta_href" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_kicker" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_excerpt" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_hero_image" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_hero_image_alt" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_cta_heading" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_cta_lead" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_cta_label" varchar;
ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_content_cta_href" varchar;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_article_faqs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "question" varchar,
  "answer" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_faqs_order_idx" ON "_pages_v_version_content_article_faqs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_faqs_parent_id_idx" ON "_pages_v_version_content_article_faqs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_article_faqs" ADD CONSTRAINT "_pages_v_version_content_article_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_article_going_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_going_paragraphs_order_idx" ON "_pages_v_version_content_article_going_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_going_paragraphs_parent_id_idx" ON "_pages_v_version_content_article_going_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_article_going_paragraphs" ADD CONSTRAINT "_pages_v_version_content_article_going_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_article_invest_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_invest_paragraphs_order_idx" ON "_pages_v_version_content_article_invest_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_invest_paragraphs_parent_id_id" ON "_pages_v_version_content_article_invest_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_article_invest_paragraphs" ADD CONSTRAINT "_pages_v_version_content_article_invest_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_article_treat_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_treat_paragraphs_order_idx" ON "_pages_v_version_content_article_treat_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_article_treat_paragraphs_parent_id_idx" ON "_pages_v_version_content_article_treat_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_article_treat_paragraphs" ADD CONSTRAINT "_pages_v_version_content_article_treat_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_city_going_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_city_going_paragraphs_order_idx" ON "_pages_v_version_content_city_going_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_city_going_paragraphs_parent_id_idx" ON "_pages_v_version_content_city_going_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_city_going_paragraphs" ADD CONSTRAINT "_pages_v_version_content_city_going_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_city_treat_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_city_treat_paragraphs_order_idx" ON "_pages_v_version_content_city_treat_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_city_treat_paragraphs_parent_id_idx" ON "_pages_v_version_content_city_treat_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_city_treat_paragraphs" ADD CONSTRAINT "_pages_v_version_content_city_treat_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_home_doctor_credentials" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "label" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_doctor_credentials_order_idx" ON "_pages_v_version_content_home_doctor_credentials" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_doctor_credentials_parent_id_idx" ON "_pages_v_version_content_home_doctor_credentials" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_home_doctor_credentials" ADD CONSTRAINT "_pages_v_version_content_home_doctor_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_home_hero_stats" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "label" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_hero_stats_order_idx" ON "_pages_v_version_content_home_hero_stats" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_hero_stats_parent_id_idx" ON "_pages_v_version_content_home_hero_stats" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_home_hero_stats" ADD CONSTRAINT "_pages_v_version_content_home_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_home_recognition_cards" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "label" varchar,
  "body" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_recognition_cards_order_idx" ON "_pages_v_version_content_home_recognition_cards" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_recognition_cards_parent_id_idx" ON "_pages_v_version_content_home_recognition_cards" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_home_recognition_cards" ADD CONSTRAINT "_pages_v_version_content_home_recognition_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_home_steps_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "number" varchar,
  "title" varchar,
  "body" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_steps_items_order_idx" ON "_pages_v_version_content_home_steps_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_steps_items_parent_id_idx" ON "_pages_v_version_content_home_steps_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_home_steps_items" ADD CONSTRAINT "_pages_v_version_content_home_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_home_videos_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "_uuid" varchar,
  "title" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_videos_items_order_idx" ON "_pages_v_version_content_home_videos_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_videos_items_parent_id_idx" ON "_pages_v_version_content_home_videos_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_home_videos_items" ADD CONSTRAINT "_pages_v_version_content_home_videos_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_home_visit_highlights" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_visit_highlights_order_idx" ON "_pages_v_version_content_home_visit_highlights" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_visit_highlights_parent_id_idx" ON "_pages_v_version_content_home_visit_highlights" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_home_visit_highlights" ADD CONSTRAINT "_pages_v_version_content_home_visit_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_home_why_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "title" varchar,
  "body" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_why_items_order_idx" ON "_pages_v_version_content_home_why_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_home_why_items_parent_id_idx" ON "_pages_v_version_content_home_why_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_home_why_items" ADD CONSTRAINT "_pages_v_version_content_home_why_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_resource_answer_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_resource_answer_paragraphs_order_idx" ON "_pages_v_version_content_resource_answer_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_resource_answer_paragraphs_parent_id_i" ON "_pages_v_version_content_resource_answer_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_resource_answer_paragraphs" ADD CONSTRAINT "_pages_v_version_content_resource_answer_paragraphs_parent_id_f" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_resource_intro" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_resource_intro_order_idx" ON "_pages_v_version_content_resource_intro" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_resource_intro_parent_id_idx" ON "_pages_v_version_content_resource_intro" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_resource_intro" ADD CONSTRAINT "_pages_v_version_content_resource_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_resource_links" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "label" varchar,
  "href" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_resource_links_order_idx" ON "_pages_v_version_content_resource_links" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_resource_links_parent_id_idx" ON "_pages_v_version_content_resource_links" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_resource_links" ADD CONSTRAINT "_pages_v_version_content_resource_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_sector_steps" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "number" varchar,
  "title" varchar,
  "body" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sector_steps_order_idx" ON "_pages_v_version_content_sector_steps" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sector_steps_parent_id_idx" ON "_pages_v_version_content_sector_steps" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_sector_steps" ADD CONSTRAINT "_pages_v_version_content_sector_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_tool_explainers" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "title" varchar,
  "body" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_tool_explainers_order_idx" ON "_pages_v_version_content_tool_explainers" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_tool_explainers_parent_id_idx" ON "_pages_v_version_content_tool_explainers" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_tool_explainers" ADD CONSTRAINT "_pages_v_version_content_tool_explainers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_tool_gallery" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "src" varchar,
  "alt" varchar,
  "caption" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_tool_gallery_order_idx" ON "_pages_v_version_content_tool_gallery" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_tool_gallery_parent_id_idx" ON "_pages_v_version_content_tool_gallery" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_tool_gallery" ADD CONSTRAINT "_pages_v_version_content_tool_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_posts_v_version_content_intro" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_intro_order_idx" ON "_posts_v_version_content_intro" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_intro_parent_id_idx" ON "_posts_v_version_content_intro" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_posts_v_version_content_intro" ADD CONSTRAINT "_posts_v_version_content_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_posts_v_version_content_sections" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "heading" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_sections_order_idx" ON "_posts_v_version_content_sections" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_sections_parent_id_idx" ON "_posts_v_version_content_sections" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_posts_v_version_content_sections" ADD CONSTRAINT "_posts_v_version_content_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_posts_v_version_content_sections_blocks" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "type" varchar,
  "text" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_sections_blocks_order_idx" ON "_posts_v_version_content_sections_blocks" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_sections_blocks_parent_id_idx" ON "_posts_v_version_content_sections_blocks" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_posts_v_version_content_sections_blocks" ADD CONSTRAINT "_posts_v_version_content_sections_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_version_content_sections"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_posts_v_version_content_sections_blocks_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_sections_blocks_items_order_idx" ON "_posts_v_version_content_sections_blocks_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_posts_v_version_content_sections_blocks_items_parent_id_idx" ON "_posts_v_version_content_sections_blocks_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_posts_v_version_content_sections_blocks_items" ADD CONSTRAINT "_posts_v_version_content_sections_blocks_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_version_content_sections_blocks"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_article_faqs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "question" varchar,
  "answer" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_article_faqs_order_idx" ON "pages_content_article_faqs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_article_faqs_parent_id_idx" ON "pages_content_article_faqs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_article_faqs" ADD CONSTRAINT "pages_content_article_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_article_going_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_article_going_paragraphs_order_idx" ON "pages_content_article_going_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_article_going_paragraphs_parent_id_idx" ON "pages_content_article_going_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_article_going_paragraphs" ADD CONSTRAINT "pages_content_article_going_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_article_invest_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_article_invest_paragraphs_order_idx" ON "pages_content_article_invest_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_article_invest_paragraphs_parent_id_idx" ON "pages_content_article_invest_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_article_invest_paragraphs" ADD CONSTRAINT "pages_content_article_invest_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_article_treat_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_article_treat_paragraphs_order_idx" ON "pages_content_article_treat_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_article_treat_paragraphs_parent_id_idx" ON "pages_content_article_treat_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_article_treat_paragraphs" ADD CONSTRAINT "pages_content_article_treat_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_city_going_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_city_going_paragraphs_order_idx" ON "pages_content_city_going_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_city_going_paragraphs_parent_id_idx" ON "pages_content_city_going_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_city_going_paragraphs" ADD CONSTRAINT "pages_content_city_going_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_city_treat_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_city_treat_paragraphs_order_idx" ON "pages_content_city_treat_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_city_treat_paragraphs_parent_id_idx" ON "pages_content_city_treat_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_city_treat_paragraphs" ADD CONSTRAINT "pages_content_city_treat_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_home_doctor_credentials" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar,
  "label" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_home_doctor_credentials_order_idx" ON "pages_content_home_doctor_credentials" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_home_doctor_credentials_parent_id_idx" ON "pages_content_home_doctor_credentials" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_home_doctor_credentials" ADD CONSTRAINT "pages_content_home_doctor_credentials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_home_hero_stats" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar,
  "label" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_home_hero_stats_order_idx" ON "pages_content_home_hero_stats" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_home_hero_stats_parent_id_idx" ON "pages_content_home_hero_stats" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_home_hero_stats" ADD CONSTRAINT "pages_content_home_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_home_recognition_cards" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "label" varchar,
  "body" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_home_recognition_cards_order_idx" ON "pages_content_home_recognition_cards" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_home_recognition_cards_parent_id_idx" ON "pages_content_home_recognition_cards" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_home_recognition_cards" ADD CONSTRAINT "pages_content_home_recognition_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_home_steps_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "number" varchar,
  "title" varchar,
  "body" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_home_steps_items_order_idx" ON "pages_content_home_steps_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_home_steps_items_parent_id_idx" ON "pages_content_home_steps_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_home_steps_items" ADD CONSTRAINT "pages_content_home_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_home_videos_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "title" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_home_videos_items_order_idx" ON "pages_content_home_videos_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_home_videos_items_parent_id_idx" ON "pages_content_home_videos_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_home_videos_items" ADD CONSTRAINT "pages_content_home_videos_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_home_visit_highlights" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_home_visit_highlights_order_idx" ON "pages_content_home_visit_highlights" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_home_visit_highlights_parent_id_idx" ON "pages_content_home_visit_highlights" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_home_visit_highlights" ADD CONSTRAINT "pages_content_home_visit_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_home_why_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "title" varchar,
  "body" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_home_why_items_order_idx" ON "pages_content_home_why_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_home_why_items_parent_id_idx" ON "pages_content_home_why_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_home_why_items" ADD CONSTRAINT "pages_content_home_why_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_resource_answer_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_resource_answer_paragraphs_order_idx" ON "pages_content_resource_answer_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_resource_answer_paragraphs_parent_id_idx" ON "pages_content_resource_answer_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_resource_answer_paragraphs" ADD CONSTRAINT "pages_content_resource_answer_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_resource_intro" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_resource_intro_order_idx" ON "pages_content_resource_intro" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_resource_intro_parent_id_idx" ON "pages_content_resource_intro" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_resource_intro" ADD CONSTRAINT "pages_content_resource_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_resource_links" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "label" varchar,
  "href" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_resource_links_order_idx" ON "pages_content_resource_links" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_resource_links_parent_id_idx" ON "pages_content_resource_links" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_resource_links" ADD CONSTRAINT "pages_content_resource_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_sector_steps" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "number" varchar,
  "title" varchar,
  "body" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_sector_steps_order_idx" ON "pages_content_sector_steps" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_sector_steps_parent_id_idx" ON "pages_content_sector_steps" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_sector_steps" ADD CONSTRAINT "pages_content_sector_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_tool_explainers" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "title" varchar,
  "body" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_tool_explainers_order_idx" ON "pages_content_tool_explainers" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_tool_explainers_parent_id_idx" ON "pages_content_tool_explainers" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_tool_explainers" ADD CONSTRAINT "pages_content_tool_explainers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_tool_gallery" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "src" varchar,
  "alt" varchar,
  "caption" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_tool_gallery_order_idx" ON "pages_content_tool_gallery" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_tool_gallery_parent_id_idx" ON "pages_content_tool_gallery" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_tool_gallery" ADD CONSTRAINT "pages_content_tool_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "posts_content_intro" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "posts_content_intro_order_idx" ON "posts_content_intro" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "posts_content_intro_parent_id_idx" ON "posts_content_intro" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "posts_content_intro" ADD CONSTRAINT "posts_content_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "posts_content_sections" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "heading" varchar
);
CREATE INDEX IF NOT EXISTS "posts_content_sections_order_idx" ON "posts_content_sections" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "posts_content_sections_parent_id_idx" ON "posts_content_sections" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "posts_content_sections" ADD CONSTRAINT "posts_content_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "posts_content_sections_blocks" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY,
  "type" varchar,
  "text" varchar
);
CREATE INDEX IF NOT EXISTS "posts_content_sections_blocks_order_idx" ON "posts_content_sections_blocks" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "posts_content_sections_blocks_parent_id_idx" ON "posts_content_sections_blocks" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "posts_content_sections_blocks" ADD CONSTRAINT "posts_content_sections_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_content_sections"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "posts_content_sections_blocks_items" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "posts_content_sections_blocks_items_order_idx" ON "posts_content_sections_blocks_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "posts_content_sections_blocks_items_parent_id_idx" ON "posts_content_sections_blocks_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "posts_content_sections_blocks_items" ADD CONSTRAINT "posts_content_sections_blocks_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_content_sections_blocks"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
  `);
  await db.execute(sql`
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_eyebrow" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_heading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_heading_emphasis" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_subheading" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_body" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_closing" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_image_src" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_image_alt" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_primary_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_primary_href" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_secondary_label" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_secondary_href" varchar;
ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "content_sheet_link_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_eyebrow" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_heading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_heading_emphasis" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_subheading" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_body" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_closing" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_image_src" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_image_alt" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_primary_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_primary_href" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_secondary_label" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_secondary_href" varchar;
ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_content_sheet_link_label" varchar;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_sheet_faqs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "question" varchar,
  "answer" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_faqs_order_idx" ON "_pages_v_version_content_sheet_faqs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_faqs_parent_id_idx" ON "_pages_v_version_content_sheet_faqs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_sheet_faqs" ADD CONSTRAINT "_pages_v_version_content_sheet_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_sheet_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "title" varchar,
  "body" varchar,
  "href" varchar,
  "label" varchar,
  "src" varchar,
  "alt" varchar,
  "kicker" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_items_order_idx" ON "_pages_v_version_content_sheet_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_items_parent_id_idx" ON "_pages_v_version_content_sheet_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_sheet_items" ADD CONSTRAINT "_pages_v_version_content_sheet_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_sheet_sections" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "key" varchar,
  "eyebrow" varchar,
  "heading" varchar,
  "body" varchar,
  "image_src" varchar,
  "image_alt" varchar,
  "cta_label" varchar,
  "cta_href" varchar,
  "closing" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_sections_order_idx" ON "_pages_v_version_content_sheet_sections" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_sections_parent_id_idx" ON "_pages_v_version_content_sheet_sections" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_sheet_sections" ADD CONSTRAINT "_pages_v_version_content_sheet_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_sheet_sections_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "title" varchar,
  "body" varchar,
  "href" varchar,
  "label" varchar,
  "src" varchar,
  "alt" varchar,
  "kicker" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_sections_items_order_idx" ON "_pages_v_version_content_sheet_sections_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_sections_items_parent_id_idx" ON "_pages_v_version_content_sheet_sections_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_sheet_sections_items" ADD CONSTRAINT "_pages_v_version_content_sheet_sections_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_content_sheet_sections"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "_pages_v_version_content_sheet_sections_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial PRIMARY KEY,
  "value" varchar,
  "_uuid" varchar
);
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_sections_paragraphs_order_idx" ON "_pages_v_version_content_sheet_sections_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_version_content_sheet_sections_paragraphs_parent_id_id" ON "_pages_v_version_content_sheet_sections_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "_pages_v_version_content_sheet_sections_paragraphs" ADD CONSTRAINT "_pages_v_version_content_sheet_sections_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_content_sheet_sections"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_sheet_faqs" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "question" varchar,
  "answer" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_sheet_faqs_order_idx" ON "pages_content_sheet_faqs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_sheet_faqs_parent_id_idx" ON "pages_content_sheet_faqs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_sheet_faqs" ADD CONSTRAINT "pages_content_sheet_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_sheet_items" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "title" varchar,
  "body" varchar,
  "href" varchar,
  "label" varchar,
  "src" varchar,
  "alt" varchar,
  "kicker" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_sheet_items_order_idx" ON "pages_content_sheet_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_sheet_items_parent_id_idx" ON "pages_content_sheet_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_sheet_items" ADD CONSTRAINT "pages_content_sheet_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_sheet_sections" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" varchar PRIMARY KEY,
  "key" varchar,
  "eyebrow" varchar,
  "heading" varchar,
  "body" varchar,
  "image_src" varchar,
  "image_alt" varchar,
  "cta_label" varchar,
  "cta_href" varchar,
  "closing" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_sheet_sections_order_idx" ON "pages_content_sheet_sections" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_sheet_sections_parent_id_idx" ON "pages_content_sheet_sections" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_sheet_sections" ADD CONSTRAINT "pages_content_sheet_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_sheet_sections_items" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY,
  "title" varchar,
  "body" varchar,
  "href" varchar,
  "label" varchar,
  "src" varchar,
  "alt" varchar,
  "kicker" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_sheet_sections_items_order_idx" ON "pages_content_sheet_sections_items" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_sheet_sections_items_parent_id_idx" ON "pages_content_sheet_sections_items" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_sheet_sections_items" ADD CONSTRAINT "pages_content_sheet_sections_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_content_sheet_sections"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS "pages_content_sheet_sections_paragraphs" (
  "_order" integer NOT NULL,
  "_parent_id" varchar NOT NULL,
  "id" varchar PRIMARY KEY,
  "value" varchar
);
CREATE INDEX IF NOT EXISTS "pages_content_sheet_sections_paragraphs_order_idx" ON "pages_content_sheet_sections_paragraphs" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_content_sheet_sections_paragraphs_parent_id_idx" ON "pages_content_sheet_sections_paragraphs" USING btree ("_parent_id");
DO $$ BEGIN
  ALTER TABLE "pages_content_sheet_sections_paragraphs" ADD CONSTRAINT "pages_content_sheet_sections_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_content_sheet_sections"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_faqs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_faqs_parent_id_idx";
ALTER TABLE "_pages_v_version_content_sheet_faqs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_sheet_faqs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_sheet_faqs";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_items_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_items_parent_id_idx";
ALTER TABLE "_pages_v_version_content_sheet_items" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_sheet_items_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_sheet_items";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_sections_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_sections_parent_id_idx";
ALTER TABLE "_pages_v_version_content_sheet_sections" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_sheet_sections_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_sheet_sections";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_sections_items_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_sections_items_parent_id_idx";
ALTER TABLE "_pages_v_version_content_sheet_sections_items" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_sheet_sections_items_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_sheet_sections_items";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_sections_paragraphs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_sheet_sections_paragraphs_parent_id_id";
ALTER TABLE "_pages_v_version_content_sheet_sections_paragraphs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_sheet_sections_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_sheet_sections_paragraphs";
DROP INDEX IF EXISTS "pages_content_sheet_faqs_order_idx";
DROP INDEX IF EXISTS "pages_content_sheet_faqs_parent_id_idx";
ALTER TABLE "pages_content_sheet_faqs" DROP CONSTRAINT IF EXISTS "pages_content_sheet_faqs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_sheet_faqs";
DROP INDEX IF EXISTS "pages_content_sheet_items_order_idx";
DROP INDEX IF EXISTS "pages_content_sheet_items_parent_id_idx";
ALTER TABLE "pages_content_sheet_items" DROP CONSTRAINT IF EXISTS "pages_content_sheet_items_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_sheet_items";
DROP INDEX IF EXISTS "pages_content_sheet_sections_order_idx";
DROP INDEX IF EXISTS "pages_content_sheet_sections_parent_id_idx";
ALTER TABLE "pages_content_sheet_sections" DROP CONSTRAINT IF EXISTS "pages_content_sheet_sections_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_sheet_sections";
DROP INDEX IF EXISTS "pages_content_sheet_sections_items_order_idx";
DROP INDEX IF EXISTS "pages_content_sheet_sections_items_parent_id_idx";
ALTER TABLE "pages_content_sheet_sections_items" DROP CONSTRAINT IF EXISTS "pages_content_sheet_sections_items_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_sheet_sections_items";
DROP INDEX IF EXISTS "pages_content_sheet_sections_paragraphs_order_idx";
DROP INDEX IF EXISTS "pages_content_sheet_sections_paragraphs_parent_id_idx";
ALTER TABLE "pages_content_sheet_sections_paragraphs" DROP CONSTRAINT IF EXISTS "pages_content_sheet_sections_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_sheet_sections_paragraphs";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_heading_emphasis";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_subheading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_body";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_closing";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_image_src";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_image_alt";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_primary_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_primary_href";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_secondary_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_secondary_href";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sheet_link_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_heading_emphasis";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_subheading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_body";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_closing";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_image_src";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_image_alt";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_primary_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_primary_href";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_secondary_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_secondary_href";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sheet_link_label";
  `);
  await db.execute(sql`
DROP INDEX IF EXISTS "_pages_v_version_content_article_faqs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_article_faqs_parent_id_idx";
ALTER TABLE "_pages_v_version_content_article_faqs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_article_faqs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_article_faqs";
DROP INDEX IF EXISTS "_pages_v_version_content_article_going_paragraphs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_article_going_paragraphs_parent_id_idx";
ALTER TABLE "_pages_v_version_content_article_going_paragraphs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_article_going_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_article_going_paragraphs";
DROP INDEX IF EXISTS "_pages_v_version_content_article_invest_paragraphs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_article_invest_paragraphs_parent_id_id";
ALTER TABLE "_pages_v_version_content_article_invest_paragraphs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_article_invest_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_article_invest_paragraphs";
DROP INDEX IF EXISTS "_pages_v_version_content_article_treat_paragraphs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_article_treat_paragraphs_parent_id_idx";
ALTER TABLE "_pages_v_version_content_article_treat_paragraphs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_article_treat_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_article_treat_paragraphs";
DROP INDEX IF EXISTS "_pages_v_version_content_city_going_paragraphs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_city_going_paragraphs_parent_id_idx";
ALTER TABLE "_pages_v_version_content_city_going_paragraphs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_city_going_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_city_going_paragraphs";
DROP INDEX IF EXISTS "_pages_v_version_content_city_treat_paragraphs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_city_treat_paragraphs_parent_id_idx";
ALTER TABLE "_pages_v_version_content_city_treat_paragraphs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_city_treat_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_city_treat_paragraphs";
DROP INDEX IF EXISTS "_pages_v_version_content_home_doctor_credentials_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_home_doctor_credentials_parent_id_idx";
ALTER TABLE "_pages_v_version_content_home_doctor_credentials" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_home_doctor_credentials_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_home_doctor_credentials";
DROP INDEX IF EXISTS "_pages_v_version_content_home_hero_stats_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_home_hero_stats_parent_id_idx";
ALTER TABLE "_pages_v_version_content_home_hero_stats" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_home_hero_stats_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_home_hero_stats";
DROP INDEX IF EXISTS "_pages_v_version_content_home_recognition_cards_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_home_recognition_cards_parent_id_idx";
ALTER TABLE "_pages_v_version_content_home_recognition_cards" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_home_recognition_cards_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_home_recognition_cards";
DROP INDEX IF EXISTS "_pages_v_version_content_home_steps_items_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_home_steps_items_parent_id_idx";
ALTER TABLE "_pages_v_version_content_home_steps_items" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_home_steps_items_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_home_steps_items";
DROP INDEX IF EXISTS "_pages_v_version_content_home_videos_items_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_home_videos_items_parent_id_idx";
ALTER TABLE "_pages_v_version_content_home_videos_items" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_home_videos_items_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_home_videos_items";
DROP INDEX IF EXISTS "_pages_v_version_content_home_visit_highlights_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_home_visit_highlights_parent_id_idx";
ALTER TABLE "_pages_v_version_content_home_visit_highlights" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_home_visit_highlights_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_home_visit_highlights";
DROP INDEX IF EXISTS "_pages_v_version_content_home_why_items_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_home_why_items_parent_id_idx";
ALTER TABLE "_pages_v_version_content_home_why_items" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_home_why_items_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_home_why_items";
DROP INDEX IF EXISTS "_pages_v_version_content_resource_answer_paragraphs_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_resource_answer_paragraphs_parent_id_i";
ALTER TABLE "_pages_v_version_content_resource_answer_paragraphs" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_resource_answer_paragraphs_parent_id_f";
DROP TABLE IF EXISTS "_pages_v_version_content_resource_answer_paragraphs";
DROP INDEX IF EXISTS "_pages_v_version_content_resource_intro_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_resource_intro_parent_id_idx";
ALTER TABLE "_pages_v_version_content_resource_intro" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_resource_intro_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_resource_intro";
DROP INDEX IF EXISTS "_pages_v_version_content_resource_links_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_resource_links_parent_id_idx";
ALTER TABLE "_pages_v_version_content_resource_links" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_resource_links_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_resource_links";
DROP INDEX IF EXISTS "_pages_v_version_content_sector_steps_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_sector_steps_parent_id_idx";
ALTER TABLE "_pages_v_version_content_sector_steps" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_sector_steps_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_sector_steps";
DROP INDEX IF EXISTS "_pages_v_version_content_tool_explainers_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_tool_explainers_parent_id_idx";
ALTER TABLE "_pages_v_version_content_tool_explainers" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_tool_explainers_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_tool_explainers";
DROP INDEX IF EXISTS "_pages_v_version_content_tool_gallery_order_idx";
DROP INDEX IF EXISTS "_pages_v_version_content_tool_gallery_parent_id_idx";
ALTER TABLE "_pages_v_version_content_tool_gallery" DROP CONSTRAINT IF EXISTS "_pages_v_version_content_tool_gallery_parent_id_fk";
DROP TABLE IF EXISTS "_pages_v_version_content_tool_gallery";
DROP INDEX IF EXISTS "_posts_v_version_content_intro_order_idx";
DROP INDEX IF EXISTS "_posts_v_version_content_intro_parent_id_idx";
ALTER TABLE "_posts_v_version_content_intro" DROP CONSTRAINT IF EXISTS "_posts_v_version_content_intro_parent_id_fk";
DROP TABLE IF EXISTS "_posts_v_version_content_intro";
DROP INDEX IF EXISTS "_posts_v_version_content_sections_order_idx";
DROP INDEX IF EXISTS "_posts_v_version_content_sections_parent_id_idx";
ALTER TABLE "_posts_v_version_content_sections" DROP CONSTRAINT IF EXISTS "_posts_v_version_content_sections_parent_id_fk";
DROP TABLE IF EXISTS "_posts_v_version_content_sections";
DROP INDEX IF EXISTS "_posts_v_version_content_sections_blocks_order_idx";
DROP INDEX IF EXISTS "_posts_v_version_content_sections_blocks_parent_id_idx";
ALTER TABLE "_posts_v_version_content_sections_blocks" DROP CONSTRAINT IF EXISTS "_posts_v_version_content_sections_blocks_parent_id_fk";
DROP TABLE IF EXISTS "_posts_v_version_content_sections_blocks";
DROP INDEX IF EXISTS "_posts_v_version_content_sections_blocks_items_order_idx";
DROP INDEX IF EXISTS "_posts_v_version_content_sections_blocks_items_parent_id_idx";
ALTER TABLE "_posts_v_version_content_sections_blocks_items" DROP CONSTRAINT IF EXISTS "_posts_v_version_content_sections_blocks_items_parent_id_fk";
DROP TABLE IF EXISTS "_posts_v_version_content_sections_blocks_items";
DROP INDEX IF EXISTS "pages_content_article_faqs_order_idx";
DROP INDEX IF EXISTS "pages_content_article_faqs_parent_id_idx";
ALTER TABLE "pages_content_article_faqs" DROP CONSTRAINT IF EXISTS "pages_content_article_faqs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_article_faqs";
DROP INDEX IF EXISTS "pages_content_article_going_paragraphs_order_idx";
DROP INDEX IF EXISTS "pages_content_article_going_paragraphs_parent_id_idx";
ALTER TABLE "pages_content_article_going_paragraphs" DROP CONSTRAINT IF EXISTS "pages_content_article_going_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_article_going_paragraphs";
DROP INDEX IF EXISTS "pages_content_article_invest_paragraphs_order_idx";
DROP INDEX IF EXISTS "pages_content_article_invest_paragraphs_parent_id_idx";
ALTER TABLE "pages_content_article_invest_paragraphs" DROP CONSTRAINT IF EXISTS "pages_content_article_invest_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_article_invest_paragraphs";
DROP INDEX IF EXISTS "pages_content_article_treat_paragraphs_order_idx";
DROP INDEX IF EXISTS "pages_content_article_treat_paragraphs_parent_id_idx";
ALTER TABLE "pages_content_article_treat_paragraphs" DROP CONSTRAINT IF EXISTS "pages_content_article_treat_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_article_treat_paragraphs";
DROP INDEX IF EXISTS "pages_content_city_going_paragraphs_order_idx";
DROP INDEX IF EXISTS "pages_content_city_going_paragraphs_parent_id_idx";
ALTER TABLE "pages_content_city_going_paragraphs" DROP CONSTRAINT IF EXISTS "pages_content_city_going_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_city_going_paragraphs";
DROP INDEX IF EXISTS "pages_content_city_treat_paragraphs_order_idx";
DROP INDEX IF EXISTS "pages_content_city_treat_paragraphs_parent_id_idx";
ALTER TABLE "pages_content_city_treat_paragraphs" DROP CONSTRAINT IF EXISTS "pages_content_city_treat_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_city_treat_paragraphs";
DROP INDEX IF EXISTS "pages_content_home_doctor_credentials_order_idx";
DROP INDEX IF EXISTS "pages_content_home_doctor_credentials_parent_id_idx";
ALTER TABLE "pages_content_home_doctor_credentials" DROP CONSTRAINT IF EXISTS "pages_content_home_doctor_credentials_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_home_doctor_credentials";
DROP INDEX IF EXISTS "pages_content_home_hero_stats_order_idx";
DROP INDEX IF EXISTS "pages_content_home_hero_stats_parent_id_idx";
ALTER TABLE "pages_content_home_hero_stats" DROP CONSTRAINT IF EXISTS "pages_content_home_hero_stats_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_home_hero_stats";
DROP INDEX IF EXISTS "pages_content_home_recognition_cards_order_idx";
DROP INDEX IF EXISTS "pages_content_home_recognition_cards_parent_id_idx";
ALTER TABLE "pages_content_home_recognition_cards" DROP CONSTRAINT IF EXISTS "pages_content_home_recognition_cards_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_home_recognition_cards";
DROP INDEX IF EXISTS "pages_content_home_steps_items_order_idx";
DROP INDEX IF EXISTS "pages_content_home_steps_items_parent_id_idx";
ALTER TABLE "pages_content_home_steps_items" DROP CONSTRAINT IF EXISTS "pages_content_home_steps_items_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_home_steps_items";
DROP INDEX IF EXISTS "pages_content_home_videos_items_order_idx";
DROP INDEX IF EXISTS "pages_content_home_videos_items_parent_id_idx";
ALTER TABLE "pages_content_home_videos_items" DROP CONSTRAINT IF EXISTS "pages_content_home_videos_items_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_home_videos_items";
DROP INDEX IF EXISTS "pages_content_home_visit_highlights_order_idx";
DROP INDEX IF EXISTS "pages_content_home_visit_highlights_parent_id_idx";
ALTER TABLE "pages_content_home_visit_highlights" DROP CONSTRAINT IF EXISTS "pages_content_home_visit_highlights_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_home_visit_highlights";
DROP INDEX IF EXISTS "pages_content_home_why_items_order_idx";
DROP INDEX IF EXISTS "pages_content_home_why_items_parent_id_idx";
ALTER TABLE "pages_content_home_why_items" DROP CONSTRAINT IF EXISTS "pages_content_home_why_items_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_home_why_items";
DROP INDEX IF EXISTS "pages_content_resource_answer_paragraphs_order_idx";
DROP INDEX IF EXISTS "pages_content_resource_answer_paragraphs_parent_id_idx";
ALTER TABLE "pages_content_resource_answer_paragraphs" DROP CONSTRAINT IF EXISTS "pages_content_resource_answer_paragraphs_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_resource_answer_paragraphs";
DROP INDEX IF EXISTS "pages_content_resource_intro_order_idx";
DROP INDEX IF EXISTS "pages_content_resource_intro_parent_id_idx";
ALTER TABLE "pages_content_resource_intro" DROP CONSTRAINT IF EXISTS "pages_content_resource_intro_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_resource_intro";
DROP INDEX IF EXISTS "pages_content_resource_links_order_idx";
DROP INDEX IF EXISTS "pages_content_resource_links_parent_id_idx";
ALTER TABLE "pages_content_resource_links" DROP CONSTRAINT IF EXISTS "pages_content_resource_links_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_resource_links";
DROP INDEX IF EXISTS "pages_content_sector_steps_order_idx";
DROP INDEX IF EXISTS "pages_content_sector_steps_parent_id_idx";
ALTER TABLE "pages_content_sector_steps" DROP CONSTRAINT IF EXISTS "pages_content_sector_steps_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_sector_steps";
DROP INDEX IF EXISTS "pages_content_tool_explainers_order_idx";
DROP INDEX IF EXISTS "pages_content_tool_explainers_parent_id_idx";
ALTER TABLE "pages_content_tool_explainers" DROP CONSTRAINT IF EXISTS "pages_content_tool_explainers_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_tool_explainers";
DROP INDEX IF EXISTS "pages_content_tool_gallery_order_idx";
DROP INDEX IF EXISTS "pages_content_tool_gallery_parent_id_idx";
ALTER TABLE "pages_content_tool_gallery" DROP CONSTRAINT IF EXISTS "pages_content_tool_gallery_parent_id_fk";
DROP TABLE IF EXISTS "pages_content_tool_gallery";
DROP INDEX IF EXISTS "posts_content_intro_order_idx";
DROP INDEX IF EXISTS "posts_content_intro_parent_id_idx";
ALTER TABLE "posts_content_intro" DROP CONSTRAINT IF EXISTS "posts_content_intro_parent_id_fk";
DROP TABLE IF EXISTS "posts_content_intro";
DROP INDEX IF EXISTS "posts_content_sections_order_idx";
DROP INDEX IF EXISTS "posts_content_sections_parent_id_idx";
ALTER TABLE "posts_content_sections" DROP CONSTRAINT IF EXISTS "posts_content_sections_parent_id_fk";
DROP TABLE IF EXISTS "posts_content_sections";
DROP INDEX IF EXISTS "posts_content_sections_blocks_order_idx";
DROP INDEX IF EXISTS "posts_content_sections_blocks_parent_id_idx";
ALTER TABLE "posts_content_sections_blocks" DROP CONSTRAINT IF EXISTS "posts_content_sections_blocks_parent_id_fk";
DROP TABLE IF EXISTS "posts_content_sections_blocks";
DROP INDEX IF EXISTS "posts_content_sections_blocks_items_order_idx";
DROP INDEX IF EXISTS "posts_content_sections_blocks_items_parent_id_idx";
ALTER TABLE "posts_content_sections_blocks_items" DROP CONSTRAINT IF EXISTS "posts_content_sections_blocks_items_parent_id_fk";
DROP TABLE IF EXISTS "posts_content_sections_blocks_items";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "template";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_hero_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_hero_line1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_hero_line2_before";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_hero_line2_emphasis";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_hero_subtitle";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_hero_secondary_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doors_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doors_body";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_proof_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_proof_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_proof_image_src";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_proof_image_alt";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_why_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_why_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_steps_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_steps_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_steps_image_src";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_steps_image_alt";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_body";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_primary_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_primary_href";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_secondary_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_secondary_href";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_tertiary_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_tertiary_href";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_image_src";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_virtual_image_alt";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_recognition_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_recognition_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_recognition_body";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_recognition_closing";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doctor_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doctor_image_src";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doctor_image_alt";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doctor_quote_before";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doctor_quote_emphasis";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doctor_link_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_doctor_link_href";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_videos_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_videos_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_final_cta_line1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_final_cta_line2";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_eyebrow";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_body";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_address_line1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_address_line2";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_phone";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_hours_line1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_hours_line2";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_map_badge";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_home_visit_map_title";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_name";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_h1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_meta_title";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_meta_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_hero_kicker";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_hero_lead";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_cta_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_going_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_invest_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_article_treat_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_name";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_hero_line";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_what_we_investigate";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_hero_image";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_gallery_image";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_gallery_image_alt";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_card_image_alt";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_sector_dismissals";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_h1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_local_intro";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_meta_title";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_meta_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_kicker";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_name";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_cta_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_going_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_city_treat_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_location_name";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_location_h1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_location_meta_title";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_location_meta_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_location_intro";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_location_serving_line";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_location_drive_note";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_tool_name";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_tool_kicker";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_tool_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_tool_meta_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_tool_resource_href";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_tool_resource_label";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_service_h1";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_service_local_intro";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_service_meta_title";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_service_meta_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_service_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_resource_question";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_resource_meta_title";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_resource_meta_description";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_resource_kicker";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_resource_answer_heading";
ALTER TABLE "pages" DROP COLUMN IF EXISTS "content_resource_cta_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_template";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_hero_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_hero_line1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_hero_line2_before";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_hero_line2_emphasis";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_hero_subtitle";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_hero_secondary_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doors_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doors_body";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_proof_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_proof_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_proof_image_src";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_proof_image_alt";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_why_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_why_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_steps_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_steps_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_steps_image_src";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_steps_image_alt";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_body";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_primary_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_primary_href";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_secondary_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_secondary_href";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_tertiary_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_tertiary_href";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_image_src";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_virtual_image_alt";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_recognition_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_recognition_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_recognition_body";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_recognition_closing";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doctor_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doctor_image_src";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doctor_image_alt";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doctor_quote_before";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doctor_quote_emphasis";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doctor_link_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_doctor_link_href";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_videos_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_videos_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_final_cta_line1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_final_cta_line2";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_eyebrow";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_body";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_address_line1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_address_line2";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_phone";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_hours_line1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_hours_line2";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_map_badge";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_home_visit_map_title";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_name";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_h1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_meta_title";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_meta_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_hero_kicker";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_hero_lead";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_cta_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_going_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_invest_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_article_treat_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_name";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_hero_line";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_what_we_investigate";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_hero_image";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_gallery_image";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_gallery_image_alt";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_card_image_alt";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_sector_dismissals";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_h1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_local_intro";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_meta_title";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_meta_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_kicker";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_name";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_cta_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_going_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_city_treat_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_location_name";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_location_h1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_location_meta_title";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_location_meta_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_location_intro";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_location_serving_line";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_location_drive_note";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_tool_name";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_tool_kicker";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_tool_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_tool_meta_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_tool_resource_href";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_tool_resource_label";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_service_h1";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_service_local_intro";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_service_meta_title";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_service_meta_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_service_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_resource_question";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_resource_meta_title";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_resource_meta_description";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_resource_kicker";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_resource_answer_heading";
ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_content_resource_cta_heading";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_kicker";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_excerpt";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_hero_image";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_hero_image_alt";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_cta_heading";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_cta_lead";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_cta_label";
ALTER TABLE "posts" DROP COLUMN IF EXISTS "content_cta_href";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_kicker";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_excerpt";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_hero_image";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_hero_image_alt";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_cta_heading";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_cta_lead";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_cta_label";
ALTER TABLE "_posts_v" DROP COLUMN IF EXISTS "version_content_cta_href";
DROP TYPE IF EXISTS "enum_pages_template";
DROP TYPE IF EXISTS "enum__pages_v_version_template";
  `);
}
