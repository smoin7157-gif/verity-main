import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { findSeedCohort } from "@/lib/api/cohort-seed";
import { jsonError } from "@/lib/api/http";
import { requireStudentId } from "@/lib/api/student-header";
import { getDb } from "@/lib/db/client";
import { apiTokens, cohortEnrollments } from "@/lib/db/schema";
import { generatePlaintextToken, hashToken } from "@/lib/db/token-crypto";

const joinBodySchema = z.object({
  cohortId: z.string().min(1),
});

export async function POST(request: Request) {
  const studentOrError = requireStudentId(request);
  if (studentOrError instanceof Response) return studentOrError;
  const studentId = studentOrError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid JSON body");
  }

  const parsed = joinBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(400, "cohortId is required");
  }

  const { cohortId } = parsed.data;
  if (!findSeedCohort(cohortId)) {
    return jsonError(404, "Cohort not found");
  }

  const [existing] = await getDb()
    .select()
    .from(cohortEnrollments)
    .where(
      and(
        eq(cohortEnrollments.studentId, studentId),
        eq(cohortEnrollments.cohortId, cohortId),
      ),
    )
    .limit(1);

  if (existing) {
    return Response.json(
      {
        enrollmentId: existing.id,
        cohortId: existing.cohortId,
        studentId: existing.studentId,
        joinedAt: existing.joinedAt.toISOString(),
      },
      { status: 200 },
    );
  }

  const plaintextToken = generatePlaintextToken();
  const tokenHash = hashToken(plaintextToken);
  const joinedAt = new Date();

  const enrollment = await getDb().transaction(async (tx) => {
    const [created] = await tx
      .insert(cohortEnrollments)
      .values({
        studentId,
        cohortId,
        joinedAt,
      })
      .returning();

    await tx.insert(apiTokens).values({
      enrollmentId: created.id,
      tokenHash,
    });

    return created;
  });

  return Response.json(
    {
      enrollmentId: enrollment.id,
      token: plaintextToken,
      cohortId: enrollment.cohortId,
      studentId: enrollment.studentId,
    },
    { status: 201 },
  );
}
