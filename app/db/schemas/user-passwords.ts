import { pgTable, uuid, text } from "drizzle-orm/pg-core"
import { users } from "./users"

export const userPasswords = pgTable("user_passwords", {
  userId: uuid("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  hash:   text("hash").notNull(),
})
