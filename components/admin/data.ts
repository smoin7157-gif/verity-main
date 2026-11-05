import { getSeed } from "@/lib/seed";
import type {
  Commit,
  ProgressLog,
  Review,
  Submission,
  User,
} from "@/types/verity";

export type ReviewStatus = "pending" | "reviewed" | "shortlisted" | "rejected";

export type RubricScores = {
  specFit: number;
  workingDemo: number;
  codeWalkthrough: number;
  judgment: number;
};

export type EnrichedSubmission = {
  submission: Submission;
  student: User;
  review: Review | null;
  progressLogs: ProgressLog[];
  commits: Commit[];
  status: ReviewStatus;
  rubric: RubricScores | null;
};

export function reviewStatus(review: Review | null): ReviewStatus {
  if (!review) return "pending";
  if (review.shortlisted) return "shortlisted";
  return "rejected";
}

/** Map overall seed score (0–100) to four 1–5 rubric dimensions for display. */
export function scoreToRubric(score: number, rank: number): RubricScores {
  const anchor = Math.max(1, Math.min(5, Math.round(score / 20)));
  const tweak = (n: number) => Math.max(1, Math.min(5, n));
  return {
    specFit: tweak(anchor + (rank === 1 ? 0 : -1)),
    workingDemo: tweak(anchor),
    codeWalkthrough: tweak(anchor + (score >= 85 ? 0 : -1)),
    judgment: tweak(anchor + (rank <= 2 ? 1 : 0)),
  };
}

export function getEnrichedSubmissions(): EnrichedSubmission[] {
  const seed = getSeed();

  return seed.submissions
    .map((submission) => {
      const enrollment = seed.enrollments.find(
        (e) => e.id === submission.enrollmentId,
      );
      const student = enrollment
        ? seed.users.find((u) => u.id === enrollment.studentId)
        : undefined;
      if (!enrollment || !student) {
        throw new Error(`Missing enrollment or student for ${submission.id}`);
      }

      const review =
        seed.reviews.find((r) => r.submissionId === submission.id) ?? null;
      const progressLogs = seed.progressLogs.filter(
        (l) => l.enrollmentId === enrollment.id,
      );
      const commits = seed.commits.filter(
        (c) =>
          c.studentId === enrollment.studentId &&
          c.cohortId === enrollment.cohortId,
      );

      return {
        submission,
        student,
        review,
        progressLogs,
        commits,
        status: reviewStatus(review),
        rubric: review ? scoreToRubric(review.score, review.rank) : null,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.submission.submittedAt).getTime() -
        new Date(a.submission.submittedAt).getTime(),
    );
}

export type ShortlistEntry = EnrichedSubmission & { review: Review };

export function getShortlistEntries(): ShortlistEntry[] {
  return getEnrichedSubmissions()
    .filter(
      (row): row is ShortlistEntry =>
        row.review !== null && row.review.shortlisted,
    )
    .sort((a, b) => a.review.rank - b.review.rank);
}
