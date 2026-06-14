import { relations } from "drizzle-orm"
import { users } from "./users"
import { userSessions } from "./user-sessions"
import { userOauthAccounts } from "./user-oauth-accounts"
import { userPasswords } from "./user-passwords"
import { userProfiles } from "./user-profiles"
import { categories } from "./categories"
import { tags } from "./tags"
import { questions } from "./questions"
import { questionTags } from "./question-tags"
import { questionCategories } from "./question-categories"
import { questionParts } from "./question-parts"
import { questionOptions } from "./question-options"
import { questionAssertions } from "./question-assertions"
import { tests } from "./tests"
import { testTags } from "./test-tags"
import { testCategories } from "./test-categories"
import { testQuestions } from "./test-questions"
import { invitations } from "./invitations"
import { attempts } from "./attempts"
import { answers } from "./answers"
import { answerAssertionResults } from "./answer-assertion-results"

export const usersRelations = relations(users, ({ one, many }) => ({
  password:      one(userPasswords,  { fields: [users.id], references: [userPasswords.userId] }),
  profile:       one(userProfiles,   { fields: [users.id], references: [userProfiles.userId] }),
  questions:     many(questions),
  tests:         many(tests),
  sessions:      many(userSessions),
  oauthAccounts: many(userOauthAccounts),
}))

export const userSessionsRelations = relations(userSessions, ({ one }) => ({
  user: one(users, { fields: [userSessions.userId], references: [users.id] }),
}))

export const userOauthAccountsRelations = relations(userOauthAccounts, ({ one }) => ({
  user: one(users, { fields: [userOauthAccounts.userId], references: [users.id] }),
}))

export const userPasswordsRelations = relations(userPasswords, ({ one }) => ({
  user: one(users, { fields: [userPasswords.userId], references: [users.id] }),
}))

export const userProfilesRelations = relations(userProfiles, ({ one }) => ({
  user: one(users, { fields: [userProfiles.userId], references: [users.id] }),
}))

export const categoriesRelations = relations(categories, ({ many }) => ({
  questionCategories: many(questionCategories),
  testCategories:     many(testCategories),
}))

export const tagsRelations = relations(tags, ({ many }) => ({
  questionTags: many(questionTags),
  testTags:     many(testTags),
}))

export const questionsRelations = relations(questions, ({ one, many }) => ({
  createdBy:          one(users, { fields: [questions.createdBy], references: [users.id] }),
  parts:              many(questionParts),
  questionTags:       many(questionTags),
  questionCategories: many(questionCategories),
  testQuestions:      many(testQuestions),
}))

export const questionTagsRelations = relations(questionTags, ({ one }) => ({
  question: one(questions, { fields: [questionTags.questionId], references: [questions.id] }),
  tag:      one(tags,      { fields: [questionTags.tagId],      references: [tags.id] }),
}))

export const questionCategoriesRelations = relations(questionCategories, ({ one }) => ({
  question: one(questions,  { fields: [questionCategories.questionId], references: [questions.id] }),
  category: one(categories, { fields: [questionCategories.categoryId], references: [categories.id] }),
}))

export const questionPartsRelations = relations(questionParts, ({ one, many }) => ({
  question:   one(questions, { fields: [questionParts.questionId], references: [questions.id] }),
  options:    many(questionOptions),
  assertions: many(questionAssertions),
  answers:    many(answers),
}))

export const questionOptionsRelations = relations(questionOptions, ({ one }) => ({
  part: one(questionParts, { fields: [questionOptions.questionPartId], references: [questionParts.id] }),
}))

export const questionAssertionsRelations = relations(questionAssertions, ({ one, many }) => ({
  part:    one(questionParts, { fields: [questionAssertions.questionPartId], references: [questionParts.id] }),
  results: many(answerAssertionResults),
}))

export const testsRelations = relations(tests, ({ one, many }) => ({
  createdBy:      one(users, { fields: [tests.createdBy], references: [users.id] }),
  testQuestions:  many(testQuestions),
  testTags:       many(testTags),
  testCategories: many(testCategories),
  invitations:    many(invitations),
}))

export const testTagsRelations = relations(testTags, ({ one }) => ({
  test: one(tests, { fields: [testTags.testId], references: [tests.id] }),
  tag:  one(tags,  { fields: [testTags.tagId],  references: [tags.id] }),
}))

export const testCategoriesRelations = relations(testCategories, ({ one }) => ({
  test:     one(tests,      { fields: [testCategories.testId],     references: [tests.id] }),
  category: one(categories, { fields: [testCategories.categoryId], references: [categories.id] }),
}))

export const testQuestionsRelations = relations(testQuestions, ({ one }) => ({
  test:     one(tests,     { fields: [testQuestions.testId],     references: [tests.id] }),
  question: one(questions, { fields: [testQuestions.questionId], references: [questions.id] }),
}))

export const invitationsRelations = relations(invitations, ({ one }) => ({
  test:    one(tests,    { fields: [invitations.testId], references: [tests.id] }),
  attempt: one(attempts, { fields: [invitations.id],    references: [attempts.invitationId] }),
}))

export const attemptsRelations = relations(attempts, ({ one, many }) => ({
  invitation: one(invitations, { fields: [attempts.invitationId], references: [invitations.id] }),
  answers:    many(answers),
}))

export const answersRelations = relations(answers, ({ one, many }) => ({
  attempt:          one(attempts,      { fields: [answers.attemptId],      references: [attempts.id] }),
  questionPart:     one(questionParts, { fields: [answers.questionPartId], references: [questionParts.id] }),
  assertionResults: many(answerAssertionResults),
}))

export const answerAssertionResultsRelations = relations(answerAssertionResults, ({ one }) => ({
  answer:    one(answers,            { fields: [answerAssertionResults.answerId],            references: [answers.id] }),
  assertion: one(questionAssertions, { fields: [answerAssertionResults.questionAssertionId], references: [questionAssertions.id] }),
}))
