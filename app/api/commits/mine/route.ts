import { and, desc, eq } from "drizzle-orm";
import { findSeedCohort } from "@/lib/api/cohort-seed";
import { jsonError } from "@/lib/api/http";
import { requireStudentId } from "@/lib/api/student-header";
import { getDb } from "@/lib/db/client";
import { commits, scores } from "@/lib/db/schema";

export async function GET(request: Request) {
  const studentOrError = requireStudentId(request);
  if (studentOrError instanceof Response) return studentOrError;
  const studentId = studentOrError;

  const cohortId = new URL(request.url).searchParams.get("cohortId")?.trim();
  if (!cohortId) {
    return jsonError(400, "cohortId query parameter is required");
  }

  if (!findSeedCohort(cohortId)) {
    return jsonError(404, "Cohort not found");
  }

  const rows = await getDb()
    .select({
      id: commits.id,
      sha: commits.sha,
      message: commits.message,
      files: commits.files,
      receivedAt: commits.receivedAt,
      scoreId: scores.id,
      scoreValue: scores.score,
      scorePayload: scores.payload,
      scoreCreatedAt: scores.createdAt,
    })
    .from(commits)
    .leftJoin(scores, eq(scores.commitId, commits.id))
    .where(and(eq(commits.studentId, studentId), eq(commits.cohortId, cohortId)))
    .orderBy(desc(commits.receivedAt));

  return Response.json({
    commits: rows.map((row) => ({
      id: row.id,
      sha: row.sha,
      message: row.message,
      files: row.files,
      receivedAt: row.receivedAt.toISOString(),
      score: row.scoreId
        ? {
            score: row.scoreValue,
            payload: row.scorePayload,
            createdAt: row.scoreCreatedAt?.toISOString(),
          }
        : null,
    })),
  });
}
