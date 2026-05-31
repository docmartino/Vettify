import { pgTable, uuid, text, integer, timestamp } from "drizzle-orm/pg-core"
import { attempts } from "./attempts"
import { questionParts } from "./question-parts"

export const answers = pgTable("answers", {
  id:             uuid("id").primaryKey().defaultRandom(),
  attemptId:      uuid("attempt_id").notNull().references(() => attempts.id,          { onDelete: "cascade" }),
  questionPartId: uuid("question_part_id").notNull().references(() => questionParts.id, { onDelete: "restrict" }),

  textContent:       text("text_content"),
  codeContent:       text("code_content"),
  selectedOptionIds: uuid("selected_option_ids").array(),

  timeSpentSeconds: integer("time_spent_seconds").notNull().default(0),

  score:         integer("score"),
  recruiterNote: text("recruiter_note"),

  answeredAt: timestamp("answered_at").notNull().defaultNow(),
  createdAt:  timestamp("created_at").notNull().defaultNow(),
  createdBy:  uuid("created_by"),
  updatedAt:  timestamp("updated_at").notNull().defaultNow(),
  updatedBy:  uuid("updated_by"),
  deletedAt:  timestamp("deleted_at"),
  deletedBy:  uuid("deleted_by"),
})
