import {
  date,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import type { ScorePayload } from "@/lib/scoring/types";

export const cohortEnrollments = pgTable(
  "cohort_enrollments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    studentId: text("student_id").notNull(),
    cohortId: text("cohort_id").notNull(),
    joinedAt: timestamp("joined_at", { withTimezone: true }).notNull(),
  },
  (table) => [unique("cohort_enrollments_student_id_cohort_id_unique").on(table.studentId, table.cohortId)],
);

export const apiTokens = pgTable("api_tokens", {
  id: uuid("id").defaultRandom().primaryKey(),
  enrollmentId: uuid("enrollment_id")
    .notNull()
    .unique()
    .references(() => cohortEnrollments.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
});

export const commits = pgTable("commits", {
  id: uuid("id").defaultRandom().primaryKey(),
  sha: text("sha").notNull().unique(),
  studentId: text("student_id").notNull(),
  cohortId: text("cohort_id").notNull(),
  message: text("message").notNull(),
  files: jsonb("files").$type<string[]>().notNull(),
  diff: text("diff").notNull(),
  receivedAt: timestamp("received_at", { withTimezone: true }).notNull(),
});

export const scores = pgTable("scores", {
  id: uuid("id").defaultRandom().primaryKey(),
  commitId: uuid("commit_id")
    .notNull()
    .unique()
    .references(() => commits.id, { onDelete: "cascade" }),
  studentId: text("student_id").notNull(),
  cohortId: text("cohort_id").notNull(),
  score: integer("score").notNull(),
  payload: jsonb("payload").$type<ScorePayload>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const dailyScores = pgTable(
  "daily_scores",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    studentId: text("student_id").notNull(),
    cohortId: text("cohort_id").notNull(),
    scoreDate: date("score_date").notNull(),
    score: integer("score").notNull(),
    commitCount: integer("commit_count").notNull(),
  },
  (table) => [
    unique("daily_scores_student_id_cohort_id_score_date_unique").on(
      table.studentId,
      table.cohortId,
      table.scoreDate,
    ),
  ],
);
