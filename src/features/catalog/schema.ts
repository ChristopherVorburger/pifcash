import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const wines = pgTable("wines", {
  id: uuid().defaultRandom().primaryKey(),
  organizationId: text().notNull(),
  name: text().notNull(),
  priceCents: integer().notNull(),
  stock: integer().notNull(),
  createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
});

export type Wine = typeof wines.$inferSelect;
export type NewWine = typeof wines.$inferInsert;
