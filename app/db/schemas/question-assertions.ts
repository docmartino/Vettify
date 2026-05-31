import { pgTable, uuid, text, varchar, integer, timestamp } from "drizzle-orm/pg-core"
import { questionParts } from "./question-parts"

export const questionAssertions = pgTable("question_assertions", {
  id:             uuid("id").primaryKey().defaultRandom(),
  questionPartId: uuid("question_part_id").notNull().references(() => questionParts.id, { onDelete: "cascade" }),
  input:          text("input").notNull(),
  expectedOutput: text("expected_output").notNull(),
  description:    varchar("description", { length: 255 }),
  order:          integer("order").notNull(),
  createdAt:      timestamp("created_at").notNull().defaultNow(),
  createdBy:      uuid("created_by"),
  updatedAt:      timestamp("updated_at").notNull().defaultNow(),
  updatedBy:      uuid("updated_by"),
  deletedAt:      timestamp("deleted_at"),
  deletedBy:      uuid("deleted_by"),
})
