import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core"

export const tags = pgTable("tags", {
  id:        uuid("id").primaryKey().defaultRandom(),
  name:      varchar("name", { length: 100 }).notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  createdBy: uuid("created_by"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  updatedBy: uuid("updated_by"),
  deletedAt: timestamp("deleted_at"),
  deletedBy: uuid("deleted_by"),
})
