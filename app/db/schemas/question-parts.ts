import { pgTable, uuid, varchar, text, integer, timestamp } from "drizzle-orm/pg-core"
import { questions } from "./questions"
import { questionTypeEnum, difficultyEnum } from "./enums"

export const questionParts = pgTable("question_parts", {
  id:         uuid("id").primaryKey().defaultRandom(),
  questionId: uuid("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  order:      integer("order").notNull(),
  type:       questionTypeEnum("type").notNull(),
  title:      varchar("title", { length: 255 }),
  content:    text("content").notNull(),
  hint:       text("hint"),
  difficulty: difficultyEnum("difficulty").notNull(),
  createdAt:  timestamp("created_at").notNull().defaultNow(),
  createdBy:  uuid("created_by"),
  updatedAt:  timestamp("updated_at").notNull().defaultNow(),
  updatedBy:  uuid("updated_by"),
  deletedAt:  timestamp("deleted_at"),
  deletedBy:  uuid("deleted_by"),
})
