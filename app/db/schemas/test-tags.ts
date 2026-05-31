import { pgTable, uuid } from "drizzle-orm/pg-core"
import { tests } from "./tests"
import { tags } from "./tags"

export const testTags = pgTable("test_tags", {
  testId: uuid("test_id").notNull().references(() => tests.id, { onDelete: "cascade" }),
  tagId:  uuid("tag_id").notNull().references(() => tags.id,   { onDelete: "cascade" }),
})
