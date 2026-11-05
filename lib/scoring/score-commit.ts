import { and, eq, sql } from "drizzle-orm";
import { findSeedCohort } from "@/lib/api/cohort-seed";
import { getDb } from "@/lib/db/client";
import { commits, dailyScores, scores } from "@/lib/db/schema";
import { chatCompletionJson, hasScoringApiKey } from "@/lib/scoring/llm";
import { parseAiScoreJson } from "@/lib/scoring/parse-score";
import { buildScoringPrompt } from "@/lib/scoring/prompt";
import type { ScorePayload } from "@/lib/scoring/types";

function utcDateString(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export async function recomputeDailyScore(
  studentId: string,
  cohortId: string,
  scoreDate: string,
): Promise<void> {
  const [row] = await getDb()
    .select({
      avgScore: sql<number>`coalesce(round(avg(${scores.score}))::int, 0)`,
      commitCount: sql<number>`count(${scores.id})::int`,
    })
    .from(scores)
    .innerJoin(commits, eq(scores.commitId, commits.id))
    .where(
      and(
        eq(scores.studentId, studentId),
        eq(scores.cohortId, cohortId),
        sql`(${commits.receivedAt} at time zone 'UTC')::date = ${scoreDate}::date`,
      ),
    );

  if (!row || row.commitCount === 0) {
    return;
  }

  await getDb()
    .insert(dailyScores)
    .values({
      studentId,
      cohortId,
      scoreDate,
      score: row.avgScore,
      commitCount: row.commitCount,
    })
    .onConflictDoUpdate({
      target: [
        dailyScores.studentId,
        dailyScores.cohortId,
        dailyScores.scoreDate,
      ],
      set: {
        score: row.avgScore,
        commitCount: row.commitCount,
      },
    });
}

export async function scoreCommitById(commitId: string): Promise<void> {
  const db = getDb();

  const [existingScore] = await db
    .select({ id: scores.id })
    .from(scores)
    .where(eq(scores.commitId, commitId))
    .limit(1);

  if (existingScore) {
    return;
  }

  const [commit] = await db
    .select()
    .from(commits)
    .where(eq(commits.id, commitId))
    .limit(1);

  if (!commit) {
    console.error(`verity scoring: commit not found ${commitId}`);
    return;
  }

  if (!hasScoringApiKey()) {
    console.info(
      `verity scoring: skipped commit ${commitId} (no OPENAI_API_KEY / AI_API_KEY)`,
    );
    return;
  }

  const cohort = findSeedCohort(commit.cohortId);
  if (!cohort) {
    console.error(`verity scoring: unknown cohort ${commit.cohortId}`);
    return;
  }

  const { system, user } = buildScoringPrompt({
    cohort,
    message: commit.message,
    diff: commit.diff,
    files: commit.files,
  });

  let parsed;
  try {
    const raw = await chatCompletionJson({ system, user });
    parsed = parseAiScoreJson(raw);
  } catch (error) {
    console.error(`verity scoring: LLM failed for commit ${commitId}`, error);
    return;
  }

  const payload: ScorePayload = {
    substance: parsed.substance,
    relevance: parsed.relevance,
    quality: parsed.quality,
    summary: parsed.summary,
    skills_demonstrated: parsed.skills_demonstrated,
    flags: parsed.flags,
  };

  try {
    await db.insert(scores).values({
      commitId: commit.id,
      studentId: commit.studentId,
      cohortId: commit.cohortId,
      score: parsed.score,
      payload,
    });
  } catch (error) {
    console.error(`verity scoring: insert failed for commit ${commitId}`, error);
    return;
  }

  const scoreDate = utcDateString(commit.receivedAt);
  try {
    await recomputeDailyScore(commit.studentId, commit.cohortId, scoreDate);
  } catch (error) {
    console.error(
      `verity scoring: daily recompute failed for ${commit.studentId} ${scoreDate}`,
      error,
    );
  }
}
