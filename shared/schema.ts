import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const poems = pgTable("poems", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  epigraph: text("epigraph"),
  collection: text("collection"),
  dateWritten: text("date_written"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const insertPoemSchema = createInsertSchema(poems).omit({
  id: true,
});

export type InsertPoem = z.infer<typeof insertPoemSchema>;
export type Poem = typeof poems.$inferSelect;

export const writings = pgTable("writings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  type: text("type").notNull(),
  epigraph: text("epigraph"),
  dateWritten: text("date_written"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const insertWritingSchema = createInsertSchema(writings).omit({
  id: true,
});

export type InsertWriting = z.infer<typeof insertWritingSchema>;
export type Writing = typeof writings.$inferSelect;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
