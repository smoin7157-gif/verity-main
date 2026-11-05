import { eq } from "drizzle-orm";
import { after } from "next/server";
import { z } from "zod";
import { jsonError, parseBearerToken } from "@/lib/api/http";
import { sanitizeDiff } from "@/lib/commits/sanitize-diff";
import { getDb } from "@/lib/db/client";
import { isUniqueViolation } from "@/lib/db/pg-errors";
import { apiTokens, cohortEnrollments, commits } from "@/lib/db/schema";
import { hashToken } from "@/lib/db/token-crypto";
import { scoreCommitById } from "@/lib/scoring/score-commit";

const commitBodySchema = z.object({
  sha: z.string().min(7).max(64),
  message: z.string().min(1).max(500),
  files: z.array(z.string().min(1)).min(1),
  diff: z.string().min(1),
});

export async function POST(request: Request) {
  const plaintext = parseBearerToken(request);
  if (!plaintext) {
    return jsonError(401, "Missing or invalid Authorization Bearer token");
  }

  const tokenHash = hashToken(plaintext);
  const [authRow] = await getDb()
    .select({
      revokedAt: apiTokens.revokedAt,
      studentId: cohortEnrollments.studentId,
      cohortId: cohortEnrollments.cohortId,
    })
    .from(apiTokens)
    .innerJoin(cohortEnrollments, eq(apiTokens.enrollmentId, cohortEnrollments.id))
    .where(eq(apiTokens.tokenHash, tokenHash))
    .limit(1);

  if (!authRow) {
    return jsonError(401, "Invalid API token");
  }

  if (authRow.revokedAt) {
    return jsonError(401, "API token has been revoked");
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid JSON body");
  }

  const parsed = commitBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(400, "Invalid commit payload");
  }

  const { sha, message, files, diff } = parsed.data;
  const receivedAt = new Date();
  const sanitizedDiff = sanitizeDiff(diff);

  try {
    const [created] = await getDb()
      .insert(commits)
      .values({
        sha,
        message,
        files,
        diff: sanitizedDiff,
        studentId: authRow.studentId,
        cohortId: authRow.cohortId,
        receivedAt,
      })
      .returning({
        id: commits.id,
        sha: commits.sha,
        receivedAt: commits.receivedAt,
      });

    after(async () => {
      try {
        await scoreCommitById(created.id);
      } catch (error) {
        console.error(`verity scoring: unexpected error for ${created.id}`, error);
      }
    });

    return Response.json(
      {
        id: created.id,
        sha: created.sha,
        receivedAt: created.receivedAt.toISOString(),
      },
      { status: 201 },
    );
  } catch (error) {
    if (isUniqueViolation(error)) {
      return jsonError(409, "Commit sha already exists");
    }
    throw error;
  }
}
