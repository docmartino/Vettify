import { pgEnum } from "drizzle-orm/pg-core"

export const questionTypeEnum = pgEnum("question_type", [
  "qcm",
  "code",
  "logic",
  "practical",
])

export const difficultyEnum = pgEnum("difficulty", [
  "easy",
  "medium",
  "hard",
])

export const invitationStatusEnum = pgEnum("invitation_status", [
  "pending",
  "opened",
  "completed",
  "expired",
])

export const attemptStatusEnum = pgEnum("attempt_status", [
  "in_progress",
  "submitted",
  "evaluated",
])
