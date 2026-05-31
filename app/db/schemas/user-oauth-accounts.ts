import { pgTable, uuid, text, varchar, timestamp } from "drizzle-orm/pg-core"
import { users } from "./users"

export const userOauthAccounts = pgTable("user_oauth_accounts", {
    id:                uuid("id").primaryKey().defaultRandom(),
    userId:            uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    provider:          varchar("provider", { length: 50 }).notNull(), // google, github, ...
    providerAccountId: varchar("provider_account_id", { length: 255 }).notNull(),
    accessToken:       text("access_token"),
    refreshToken:      text("refresh_token"),
    expiresAt:         timestamp("expires_at"),
    createdAt:         timestamp("created_at").notNull().defaultNow(),
    createdBy:         uuid("created_by"),
    updatedAt:         timestamp("updated_at").notNull().defaultNow(),
    updatedBy:         uuid("updated_by"),
    deletedAt:         timestamp("deleted_at"),
    deletedBy:         uuid("deleted_by"),
  })