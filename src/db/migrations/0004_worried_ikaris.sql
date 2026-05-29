CREATE TYPE "public"."experiment_status" AS ENUM('ACTIVE', 'PAUSED', 'COMPLETED');--> statement-breakpoint
CREATE TYPE "public"."redirect_type" AS ENUM('TEMPORARY', 'PERMANENT');--> statement-breakpoint
CREATE TABLE "internal_links" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_page_id" uuid NOT NULL,
	"target_page_id" uuid NOT NULL,
	"anchor_text" text NOT NULL,
	"is_orphan_target" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "seo_keywords" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"page_id" uuid NOT NULL,
	"keyword" varchar(100) NOT NULL,
	"target_volume" integer,
	"current_ranking" integer,
	"last_checked" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "seo_redirects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_path" text NOT NULL,
	"target_path" text NOT NULL,
	"redirect_type" "redirect_type" DEFAULT 'TEMPORARY' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "seo_redirects_source_path_unique" UNIQUE("source_path")
);
--> statement-breakpoint
CREATE TABLE "seo_analytics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"page_id" uuid NOT NULL,
	"date" timestamp with time zone DEFAULT now() NOT NULL,
	"clicks" integer DEFAULT 0 NOT NULL,
	"impressions" integer DEFAULT 0 NOT NULL,
	"ctr" double precision DEFAULT 0 NOT NULL,
	"avg_position" double precision DEFAULT 0 NOT NULL,
	"lcp" integer,
	"cls" double precision,
	"fid" integer,
	"bounce_rate" double precision DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "seo_experiments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(255) NOT NULL,
	"status" "experiment_status" DEFAULT 'ACTIVE' NOT NULL,
	"variant_a_page_id" uuid NOT NULL,
	"variant_b_page_id" uuid NOT NULL,
	"traffic_split_ratio" double precision DEFAULT 0.5 NOT NULL,
	"metric_goal" varchar(50) DEFAULT 'ctr' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ended_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "seo_settings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"page_id" uuid NOT NULL,
	"meta_title" text,
	"meta_description" varchar(160),
	"canonical_url" text,
	"robots_meta" varchar(50) DEFAULT 'index, follow' NOT NULL,
	"og_title" text,
	"og_description" text,
	"og_image" text,
	"twitter_card" varchar(50) DEFAULT 'summary_large_image' NOT NULL,
	"json_ld_schema" jsonb,
	"hreflangs" jsonb,
	"focus_keyword" varchar(100),
	"seo_score" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "seo_settings_page_id_unique" UNIQUE("page_id")
);
--> statement-breakpoint
ALTER TABLE "internal_links" ADD CONSTRAINT "internal_links_source_page_id_blog_posts_id_fk" FOREIGN KEY ("source_page_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "internal_links" ADD CONSTRAINT "internal_links_target_page_id_blog_posts_id_fk" FOREIGN KEY ("target_page_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seo_keywords" ADD CONSTRAINT "seo_keywords_page_id_blog_posts_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seo_analytics" ADD CONSTRAINT "seo_analytics_page_id_blog_posts_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seo_experiments" ADD CONSTRAINT "seo_experiments_variant_a_page_id_blog_posts_id_fk" FOREIGN KEY ("variant_a_page_id") REFERENCES "public"."blog_posts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seo_experiments" ADD CONSTRAINT "seo_experiments_variant_b_page_id_blog_posts_id_fk" FOREIGN KEY ("variant_b_page_id") REFERENCES "public"."blog_posts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "seo_settings" ADD CONSTRAINT "seo_settings_page_id_blog_posts_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;