import { pgTable, uuid, text, boolean, integer, timestamp } from "drizzle-orm/pg-core"
import { questionParts } from "./question-parts"

export const questionOptions = pgTable("question_options", {
  id:             uuid("id").primaryKey().defaultRandom(),
  questionPartId: uuid("question_part_id").notNull().references(() => questionParts.id, { onDelete: "cascade" }),
  label:          text("label").notNull(),
  isCorrect:      boolean("is_correct").notNull().default(false),
  order:          integer("order").notNull(),
  createdAt:      timestamp("created_at").notNull().defaultNow(),
  createdBy:      uuid("created_by"),
  updatedAt:      timestamp("updated_at").notNull().defaultNow(),
  updatedBy:      uuid("updated_by"),
  deletedAt:      timestamp("deleted_at"),
  deletedBy:      uuid("deleted_by"),
})
