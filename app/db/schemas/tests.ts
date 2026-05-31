import { pgTable, uuid, varchar, integer, timestamp } from "drizzle-orm/pg-core"
import { users } from "./users"

export const tests = pgTable("tests", {
  id:        uuid("id").primaryKey().defaultRandom(),
  title:     varchar("title", { length: 255 }).notNull(),
  duration:  integer("duration").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  updatedBy: uuid("updated_by"),
  deletedAt: timestamp("deleted_at"),
  deletedBy: uuid("deleted_by"),
})
