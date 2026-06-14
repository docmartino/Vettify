import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core"
import { users } from "./users"

export const userProfiles = pgTable("user_profiles", {
  userId:      uuid("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  firstName:   varchar("first_name",   { length: 255 }),
  lastName:    varchar("last_name",    { length: 255 }),
  email:       varchar("email",        { length: 255 }).notNull().unique(),
  avatarUrl:   text("avatar_url"),
  language:    varchar("language",     { length: 10 }),
  address:     text("address"),
  phoneNumber: varchar("phone_number", { length: 50 }),
  createdAt:   timestamp("created_at").notNull().defaultNow(),
  createdBy:   uuid("created_by"),
  updatedAt:   timestamp("updated_at").notNull().defaultNow(),
  updatedBy:   uuid("updated_by"),
  deletedAt:   timestamp("deleted_at"),
  deletedBy:   uuid("deleted_by"),
})
