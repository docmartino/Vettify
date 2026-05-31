import { pgTable, uuid, boolean, text, integer, timestamp } from "drizzle-orm/pg-core"
import { answers } from "./answers"
import { questionAssertions } from "./question-assertions"

export const answerAssertionResults = pgTable("answer_assertion_results", {
  id:                  uuid("id").primaryKey().defaultRandom(),
  answerId:            uuid("answer_id").notNull().references(() => answers.id,                        { onDelete: "cascade" }),
  questionAssertionId: uuid("question_assertion_id").notNull().references(() => questionAssertions.id, { onDelete: "restrict" }),
  passed:              boolean("passed").notNull(),
  actualOutput:        text("actual_output"),
  executionTimeMs:     integer("execution_time_ms"),
  createdAt:           timestamp("created_at").notNull().defaultNow(),
  createdBy:           uuid("created_by"),
  updatedAt:           timestamp("updated_at").notNull().defaultNow(),
  updatedBy:           uuid("updated_by"),
  deletedAt:           timestamp("deleted_at"),
  deletedBy:           uuid("deleted_by"),
})
