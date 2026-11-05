import type { ProgressLog, Submission } from "@/types/verity";
import {
  JOIN_STORAGE_KEY,
  LOCAL_LOGS_STORAGE_KEY,
  LOCAL_SUBMISSION_STORAGE_KEY,
  logsStorageKey,
  submissionStorageKey,
} from "./constants";

export type LocalProgressLog = ProgressLog & { blockers?: string };

export type DemoJoinState = {
  cohortId: string;
  joinedAt: string;
};

function canUseSessionStorage(): boolean {
  return typeof window !== "undefined" && typeof window.sessionStorage !== "undefined";
}

export function loadJoinState(): DemoJoinState | null {
  if (!canUseSessionStorage()) return null;
  try {
    const raw = sessionStorage.getItem(JOIN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoJoinState;
    if (!parsed?.cohortId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveJoinState(cohortId: string): DemoJoinState {
  const state: DemoJoinState = {
    cohortId,
    joinedAt: new Date().toISOString(),
  };
  if (canUseSessionStorage()) {
    sessionStorage.setItem(JOIN_STORAGE_KEY, JSON.stringify(state));
  }
  return state;
}

export function clearJoinState(): void {
  if (!canUseSessionStorage()) return;
  sessionStorage.removeItem(JOIN_STORAGE_KEY);
}

export function isJoinedToCohort(cohortId: string): boolean {
  const state = loadJoinState();
  return state?.cohortId === cohortId;
}

export function loadLocalProgressLogs(enrollmentId: string): LocalProgressLog[] {
  if (!canUseSessionStorage()) return [];
  try {
    const key = logsStorageKey(enrollmentId);
    let raw = sessionStorage.getItem(key);
    if (!raw && enrollmentId === "enroll-1") {
      raw = sessionStorage.getItem(LOCAL_LOGS_STORAGE_KEY);
    }
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LocalProgressLog[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalProgressLogs(enrollmentId: string, logs: LocalProgressLog[]): void {
  if (!canUseSessionStorage()) return;
  sessionStorage.setItem(logsStorageKey(enrollmentId), JSON.stringify(logs));
}

export function appendLocalProgressLog(
  entry: Omit<LocalProgressLog, "id" | "enrollmentId"> & { enrollmentId: string },
): LocalProgressLog {
  const id = `local-${Date.now()}`;
  const log: LocalProgressLog = { ...entry, id };
  const next = [log, ...loadLocalProgressLogs(entry.enrollmentId)];
  saveLocalProgressLogs(entry.enrollmentId, next);
  return log;
}

export function mergeProgressLogs(
  seedLogs: ProgressLog[],
  localLogs: LocalProgressLog[],
): LocalProgressLog[] {
  return [...seedLogs, ...localLogs].sort((a, b) => {
    const da = a.date.includes("T") ? a.date : `${a.date}T12:00:00`;
    const db = b.date.includes("T") ? b.date : `${b.date}T12:00:00`;
    return db.localeCompare(da);
  });
}

export type DemoSubmission = Pick<Submission, "repoUrl" | "demoUrl" | "notes" | "submittedAt">;

export function loadLocalSubmission(enrollmentId: string): DemoSubmission | null {
  if (!canUseSessionStorage()) return null;
  try {
    const key = submissionStorageKey(enrollmentId);
    let raw = sessionStorage.getItem(key);
    if (!raw && enrollmentId === "enroll-1") {
      raw = sessionStorage.getItem(LOCAL_SUBMISSION_STORAGE_KEY);
    }
    if (!raw) return null;
    return JSON.parse(raw) as DemoSubmission;
  } catch {
    return null;
  }
}

export function saveLocalSubmission(enrollmentId: string, submission: DemoSubmission): void {
  if (!canUseSessionStorage()) return;
  sessionStorage.setItem(submissionStorageKey(enrollmentId), JSON.stringify(submission));
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
