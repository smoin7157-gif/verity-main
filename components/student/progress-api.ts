import type { DemoPersona } from "./constants";
import { DEMO_PERSONAS } from "./constants";

export const PROGRESS_COHORT_ID = "cohort-demo";

export function studentIdForPersona(persona: DemoPersona): string {
  return DEMO_PERSONAS[persona].studentId;
}

export type JoinResponse = {
  enrollmentId: string;
  cohortId: string;
  studentId: string;
  joinedAt?: string;
  token?: string;
};

export type MineCommit = {
  id: string;
  sha: string;
  message: string;
  files: unknown;
  receivedAt: string;
  score: {
    score: number;
    payload: unknown;
    createdAt?: string;
  } | null;
};

export type DailyScoreRow = {
  scoreDate: string;
  score: number;
  commitCount: number;
};

function studentHeaders(studentId: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    "X-Student-Id": studentId,
  };
}

export async function joinEnrollment(studentId: string): Promise<JoinResponse> {
  const res = await fetch("/api/enrollments/join", {
    method: "POST",
    headers: studentHeaders(studentId),
    body: JSON.stringify({ cohortId: PROGRESS_COHORT_ID }),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Join failed (${res.status})`);
  }
  return (await res.json()) as JoinResponse;
}

export async function fetchMyCommits(studentId: string): Promise<MineCommit[]> {
  const res = await fetch(
    `/api/commits/mine?cohortId=${encodeURIComponent(PROGRESS_COHORT_ID)}`,
    { headers: { "X-Student-Id": studentId } },
  );
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Commits failed (${res.status})`);
  }
  const data = (await res.json()) as { commits: MineCommit[] };
  return data.commits ?? [];
}

export async function fetchDailyScores(studentId: string): Promise<DailyScoreRow[]> {
  const res = await fetch(
    `/api/scores/daily?cohortId=${encodeURIComponent(PROGRESS_COHORT_ID)}&last=14`,
    { headers: { "X-Student-Id": studentId } },
  );
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Daily scores failed (${res.status})`);
  }
  const data = (await res.json()) as { daily: DailyScoreRow[] };
  return data.daily ?? [];
}

export function formatScoreLabel(commit: MineCommit): string {
  if (commit.score && typeof commit.score.score === "number") {
    return String(commit.score.score);
  }
  // No score row yet — either still scoring or skipped when no AI key is configured.
  return "Scoring…";
}

export function messageFirstLine(message: string): string {
  return message.split("\n")[0]?.trim() || "(no message)";
}

export function shortSha(sha: string): string {
  return sha.slice(0, 7);
}
