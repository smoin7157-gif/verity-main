import { and, eq } from "drizzle-orm";
import { findSeedCohort } from "@/lib/api/cohort-seed";
import { jsonError } from "@/lib/api/http";
import { requireStudentId } from "@/lib/api/student-header";
import { getDb } from "@/lib/db/client";
import { apiTokens, cohortEnrollments } from "@/lib/db/schema";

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

  const [enrollment] = await getDb()
    .select()
    .from(cohortEnrollments)
    .where(
      and(
        eq(cohortEnrollments.studentId, studentId),
        eq(cohortEnrollments.cohortId, cohortId),
      ),
    )
    .limit(1);

  if (!enrollment) {
    return jsonError(404, "Enrollment not found");
  }

  const [tokenRow] = await getDb()
    .select({ revokedAt: apiTokens.revokedAt })
    .from(apiTokens)
    .where(eq(apiTokens.enrollmentId, enrollment.id))
    .limit(1);

  const hasToken = Boolean(tokenRow && tokenRow.revokedAt === null);

  return Response.json({
    enrollmentId: enrollment.id,
    cohortId: enrollment.cohortId,
    studentId: enrollment.studentId,
    hasToken,
  });
}
