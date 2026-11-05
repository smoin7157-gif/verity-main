CREATE TABLE IF NOT EXISTS "scores" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"commit_id" uuid NOT NULL,
	"student_id" text NOT NULL,
	"cohort_id" text NOT NULL,
	"score" integer NOT NULL,
	"payload" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "scores_commit_id_unique" UNIQUE("commit_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "daily_scores" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_id" text NOT NULL,
	"cohort_id" text NOT NULL,
	"score_date" date NOT NULL,
	"score" integer NOT NULL,
	"commit_count" integer NOT NULL,
	CONSTRAINT "daily_scores_student_id_cohort_id_score_date_unique" UNIQUE("student_id","cohort_id","score_date")
);
--> statement-breakpoint
ALTER TABLE "scores" ADD CONSTRAINT "scores_commit_id_commits_id_fk" FOREIGN KEY ("commit_id") REFERENCES "public"."commits"("id") ON DELETE cascade ON UPDATE no action;
