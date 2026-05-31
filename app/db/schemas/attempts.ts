import { pgTable, uuid, integer, timestamp } from "drizzle-orm/pg-core"
import { invitations } from "./invitations"
import { attemptStatusEnum } from "./enums"

export const attempts = pgTable("attempts", {
  id:           uuid("id").primaryKey().defaultRandom(),
  invitationId: uuid("invitation_id").notNull().unique().references(() => invitations.id, { onDelete: "cascade" }),
  startedAt:    timestamp("started_at").notNull().defaultNow(),
  submittedAt:  timestamp("submitted_at"),
  score:        integer("score"),
  status:       attemptStatusEnum("status").notNull().default("in_progress"),
  createdAt:    timestamp("created_at").notNull().defaultNow(),
  createdBy:    uuid("created_by"),
  updatedAt:    timestamp("updated_at").notNull().defaultNow(),
  updatedBy:    uuid("updated_by"),
  deletedAt:    timestamp("deleted_at"),
  deletedBy:    uuid("deleted_by"),
})
