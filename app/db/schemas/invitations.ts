import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core"
import { tests } from "./tests"
import { invitationStatusEnum } from "./enums"

export const invitations = pgTable("invitations", {
  id:             uuid("id").primaryKey().defaultRandom(),
  testId:         uuid("test_id").notNull().references(() => tests.id, { onDelete: "cascade" }),
  candidateEmail: varchar("candidate_email", { length: 255 }).notNull(),
  candidateName:  varchar("candidate_name",  { length: 255 }).notNull(),
  token:          varchar("token", { length: 128 }).notNull().unique(),
  status:         invitationStatusEnum("status").notNull().default("pending"),
  expiresAt:      timestamp("expires_at").notNull(),
  createdAt:      timestamp("created_at").notNull().defaultNow(),
  createdBy:      uuid("created_by"),
  updatedAt:      timestamp("updated_at").notNull().defaultNow(),
  updatedBy:      uuid("updated_by"),
  deletedAt:      timestamp("deleted_at"),
  deletedBy:      uuid("deleted_by"),
})
