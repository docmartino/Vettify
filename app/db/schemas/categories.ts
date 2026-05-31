import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core"

export const categories = pgTable("categories", {
  id:          uuid("id").primaryKey().defaultRandom(),
  name:        varchar("name", { length: 255 }).notNull().unique(),
  description: text("description"),
  createdAt:   timestamp("created_at").notNull().defaultNow(),
  createdBy:   uuid("created_by"),
  updatedAt:   timestamp("updated_at").notNull().defaultNow(),
  updatedBy:   uuid("updated_by"),
  deletedAt:   timestamp("deleted_at"),
  deletedBy:   uuid("deleted_by"),
})
