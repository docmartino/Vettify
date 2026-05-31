import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core"
import { users } from "./users"

export const questions = pgTable("questions", {
  id:        uuid("id").primaryKey().defaultRandom(),
  title:     varchar("title", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  updatedBy: uuid("updated_by"),
  deletedAt: timestamp("deleted_at"),
  deletedBy: uuid("deleted_by"),
})
