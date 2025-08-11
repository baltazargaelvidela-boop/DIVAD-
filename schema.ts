import { sql } from "drizzle-orm";
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  serial,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),

  // Anonymous profile fields
  anonymousName: varchar("anonymous_name"),
  bio: text("bio"),
  age: integer("age"),
  location: varchar("location"),
  personalityData: jsonb("personality_data"), // Store quiz results
  interests: text("interests").array(), // Array of interest tags
  isProfileComplete: boolean("is_profile_complete").default(false),
});

export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  userId1: varchar("user_id_1")
    .notNull()
    .references(() => users.id),
  userId2: varchar("user_id_2")
    .notNull()
    .references(() => users.id),
  compatibilityScore: integer("compatibility_score"),
  isLiked1: boolean("is_liked_1").default(false), // user1 liked user2
  isLiked2: boolean("is_liked_2").default(false), // user2 liked user1
  isMatched: boolean("is_matched").default(false), // mutual like
  photosRevealedBy1: boolean("photos_revealed_by_1").default(false),
  photosRevealedBy2: boolean("photos_revealed_by_2").default(false),
  mutualPhotosRevealed: boolean("mutual_photos_revealed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  matchId: integer("match_id")
    .notNull()
    .references(() => matches.id),
  senderId: varchar("sender_id")
    .notNull()
    .references(() => users.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  reporterId: varchar("reporter_id")
    .notNull()
    .references(() => users.id),
  reportedId: varchar("reported_id")
    .notNull()
    .references(() => users.id),
  reason: varchar("reason").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const blocks = pgTable("blocks", {
  id: serial("id").primaryKey(),
  blockerId: varchar("blocker_id")
    .notNull()
    .references(() => users.id),
  blockedId: varchar("blocked_id")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  sentMatches: many(matches, { relationName: "user1_matches" }),
  receivedMatches: many(matches, { relationName: "user2_matches" }),
  messages: many(messages),
  reports: many(reports, { relationName: "reporter" }),
  reportedBy: many(reports, { relationName: "reported" }),
  blockedUsers: many(blocks, { relationName: "blocker" }),
  blockedBy: many(blocks, { relationName: "blocked" }),
}));

export const matchesRelations = relations(matches, ({ one, many }) => ({
  user1: one(users, {
    fields: [matches.userId1],
    references: [users.id],
    relationName: "user1_matches",
  }),
  user2: one(users, {
    fields: [matches.userId2],
    references: [users.id],
    relationName: "user2_matches",
  }),
  messages: many(messages),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  match: one(matches, {
    fields: [messages.matchId],
    references: [matches.id],
  }),
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
  }),
}));

// Schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
  anonymousName: true,
  bio: true,
  age: true,
  location: true,
  personalityData: true,
  interests: true,
});

export const upsertUserSchema = insertUserSchema.extend({
  id: z.string(),
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
  createdAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
});

export const insertBlockSchema = createInsertSchema(blocks).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;
export type Match = typeof matches.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Report = typeof reports.$inferSelect;
export type Block = typeof blocks.$inferSelect;
export type InsertMatch = z.infer<typeof insertMatchSchema>;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type InsertBlock = z.infer<typeof insertBlockSchema>;
