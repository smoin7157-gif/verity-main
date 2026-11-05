import { and, desc, eq, gte } from "drizzle-orm";
import { findSeedCohort } from "@/lib/api/cohort-seed";
import { jsonError } from "@/lib/api/http";
import { requireStudentId } from "@/lib/api/student-header";
import { getDb } from "@/lib/db/client";
import { dailyScores } from "@/lib/db/schema";

function utcDateDaysAgo(days: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - days + 1);
  return d.toISOString().slice(0, 10);
}

export async function GET(request: Request) {
  const studentOrError = requireStudentId(request);
  if (studentOrError instanceof Response) return studentOrError;
  const studentId = studentOrError;

  const params = new URL(request.url).searchParams;
  const cohortId = params.get("cohortId")?.trim();
  if (!cohortId) {
    return jsonError(400, "cohortId query parameter is required");
  }

  if (!findSeedCohort(cohortId)) {
    return jsonError(404, "Cohort not found");
  }

  const lastRaw = params.get("last") ?? "14";
  const last = Number.parseInt(lastRaw, 10);
  if (!Number.isFinite(last) || last < 1 || last > 90) {
    return jsonError(400, "last must be an integer between 1 and 90");
  }

  const fromDate = utcDateDaysAgo(last);

  const rows = await getDb()
    .select()
    .from(dailyScores)
    .where(
      and(
        eq(dailyScores.studentId, studentId),
        eq(dailyScores.cohortId, cohortId),
        gte(dailyScores.scoreDate, fromDate),
      ),
    )
    .orderBy(desc(dailyScores.scoreDate));

  return Response.json({
    daily: rows.map((row) => ({
      scoreDate: row.scoreDate,
      score: row.score,
      commitCount: row.commitCount,
    })),
  });
}
