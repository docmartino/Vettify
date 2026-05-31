import { pgTable, uuid, integer } from "drizzle-orm/pg-core"
import { tests } from "./tests"
import { questions } from "./questions"

export const testQuestions = pgTable("test_questions", {
  id:         uuid("id").primaryKey().defaultRandom(),
  testId:     uuid("test_id").notNull().references(() => tests.id,         { onDelete: "cascade" }),
  questionId: uuid("question_id").notNull().references(() => questions.id, { onDelete: "restrict" }),
  order:      integer("order").notNull(),
  points:     integer("points").notNull().default(1),
})
