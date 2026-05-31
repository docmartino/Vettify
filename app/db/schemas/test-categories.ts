import { pgTable, uuid } from "drizzle-orm/pg-core"
import { tests } from "./tests"
import { categories } from "./categories"

export const testCategories = pgTable("test_categories", {
  testId:     uuid("test_id").notNull().references(() => tests.id,        { onDelete: "cascade" }),
  categoryId: uuid("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
})
