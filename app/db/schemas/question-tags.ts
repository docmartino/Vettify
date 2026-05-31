import { pgTable, uuid } from "drizzle-orm/pg-core"
import { questions } from "./questions"
import { tags } from "./tags"

export const questionTags = pgTable("question_tags", {
  questionId: uuid("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  tagId:      uuid("tag_id").notNull().references(() => tags.id,           { onDelete: "cascade" }),
})
