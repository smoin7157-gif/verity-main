CREATE TABLE IF NOT EXISTS "cohort_enrollments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_id" text NOT NULL,
	"cohort_id" text NOT NULL,
	"joined_at" timestamp with time zone NOT NULL,
	CONSTRAINT "cohort_enrollments_student_id_cohort_id_unique" UNIQUE("student_id","cohort_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "api_tokens" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"enrollment_id" uuid NOT NULL,
	"token_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "api_tokens_enrollment_id_unique" UNIQUE("enrollment_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "commits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sha" text NOT NULL,
	"student_id" text NOT NULL,
	"cohort_id" text NOT NULL,
	"message" text NOT NULL,
	"files" jsonb NOT NULL,
	"diff" text NOT NULL,
	"received_at" timestamp with time zone NOT NULL,
	CONSTRAINT "commits_sha_unique" UNIQUE("sha")
);
--> statement-breakpoint
ALTER TABLE "api_tokens" ADD CONSTRAINT "api_tokens_enrollment_id_cohort_enrollments_id_fk" FOREIGN KEY ("enrollment_id") REFERENCES "public"."cohort_enrollments"("id") ON DELETE cascade ON UPDATE no action;
