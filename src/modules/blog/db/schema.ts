import { pgTable, uuid, text, timestamp, jsonb, varchar, pgEnum } from "drizzle-orm/pg-core";
import { usersTable } from "../../../db/schema";

export const postStatusEnum = pgEnum("post_status", ["draft", "published", "archived"]);

export const blogPostsTable = pgTable("blog_posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  excerpt: text("excerpt"),
  coverImage: text("cover_image"),
  authorId: uuid("author_id").references(() => usersTable.id).notNull(),
  categoryId: uuid("category_id"),
  tags: text("tags").array(),
  status: postStatusEnum("status").default("draft").notNull(),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  metadata: jsonb("metadata").$type<Record<string, any>>(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const blogCategoriesTable = pgTable("blog_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

import { integer, doublePrecision, boolean } from "drizzle-orm/pg-core";

export const redirectTypeEnum = pgEnum("redirect_type", ["TEMPORARY", "PERMANENT"]);
export const experimentStatusEnum = pgEnum("experiment_status", ["ACTIVE", "PAUSED", "COMPLETED"]);

// 1. Core SEO Settings (One-to-One with Page/Post)
export const seoSettingsTable = pgTable("seo_settings", {
  id: uuid("id").primaryKey().defaultRandom(),
  pageId: uuid("page_id").references(() => blogPostsTable.id, { onDelete: "cascade" }).unique().notNull(),
  metaTitle: text("meta_title"),
  metaDescription: varchar("meta_description", { length: 160 }),
  canonicalUrl: text("canonical_url"),
  robotsMeta: varchar("robots_meta", { length: 50 }).default("index, follow").notNull(),
  ogTitle: text("og_title"),
  ogDescription: text("og_description"),
  ogImage: text("og_image"),
  twitterCard: varchar("twitter_card", { length: 50 }).default("summary_large_image").notNull(),
  jsonLdSchema: jsonb("json_ld_schema"), // Structured JSON-LD graph
  hreflangs: jsonb("hreflangs"),         // Language translations mapping
  focusKeyword: varchar("focus_keyword", { length: 100 }),
  seoScore: integer("seo_score").default(0).notNull(),
});

// 2. Keyword Trackers (One-to-Many)
export const keywordsTable = pgTable("seo_keywords", {
  id: uuid("id").primaryKey().defaultRandom(),
  pageId: uuid("page_id").references(() => blogPostsTable.id, { onDelete: "cascade" }).notNull(),
  keyword: varchar("keyword", { length: 100 }).notNull(),
  targetVolume: integer("target_volume"),
  currentRanking: integer("current_ranking"),
  lastChecked: timestamp("last_checked", { withTimezone: true }),
});

// 3. Page Analytics & Web Vitals
export const seoAnalyticsTable = pgTable("seo_analytics", {
  id: uuid("id").primaryKey().defaultRandom(),
  pageId: uuid("page_id").references(() => blogPostsTable.id, { onDelete: "cascade" }).notNull(),
  date: timestamp("date", { withTimezone: true }).defaultNow().notNull(),
  clicks: integer("clicks").default(0).notNull(),
  impressions: integer("impressions").default(0).notNull(),
  ctr: doublePrecision("ctr").default(0.0).notNull(),
  avgPosition: doublePrecision("avg_position").default(0.0).notNull(),
  lcp: integer("lcp"), 
  cls: doublePrecision("cls"), 
  fid: integer("fid"), 
  bounceRate: doublePrecision("bounce_rate").default(0.0).notNull(),
});

// 4. A/B Testing Experiments
export const seoExperimentsTable = pgTable("seo_experiments", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  status: experimentStatusEnum("status").default("ACTIVE").notNull(),
  variantAPageId: uuid("variant_a_page_id").references(() => blogPostsTable.id).notNull(),
  variantBPageId: uuid("variant_b_page_id").references(() => blogPostsTable.id).notNull(),
  trafficSplitRatio: doublePrecision("traffic_split_ratio").default(0.5).notNull(),
  metricGoal: varchar("metric_goal", { length: 50 }).default("ctr").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  endedAt: timestamp("ended_at", { withTimezone: true }),
});

// 5. Internal Link Tracker (Orphan detection)
export const internalLinksTable = pgTable("internal_links", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourcePageId: uuid("source_page_id").references(() => blogPostsTable.id, { onDelete: "cascade" }).notNull(),
  targetPageId: uuid("target_page_id").references(() => blogPostsTable.id, { onDelete: "cascade" }).notNull(),
  anchorText: text("anchor_text").notNull(),
  isOrphanTarget: boolean("is_orphan_target").default(false).notNull(),
});

// 6. Dynamic Redirects Table
export const redirectsTable = pgTable("seo_redirects", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourcePath: text("source_path").unique().notNull(),
  targetPath: text("target_path").notNull(),
  redirectType: redirectTypeEnum("redirect_type").default("TEMPORARY").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
