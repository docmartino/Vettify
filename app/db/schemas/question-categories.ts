import { pgTable, uuid } from "drizzle-orm/pg-core"
import { questions } from "./questions"
import { categories } from "./categories"

export const questionCategories = pgTable("question_categories", {
  questionId: uuid("question_id").notNull().references(() => questions.id,  { onDelete: "cascade" }),
  categoryId: uuid("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
})
