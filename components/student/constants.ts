export type DemoPersona = "building" | "submitted";

export const DEMO_PERSONAS: Record<
  DemoPersona,
  { studentId: string; enrollmentId: string; label: string; name: string }
> = {
  submitted: {
    studentId: "user-student-1",
    enrollmentId: "enroll-1",
    label: "Submitted",
    name: "Maya Chen",
  },
  building: {
    studentId: "user-student-2",
    enrollmentId: "enroll-2",
    label: "Building",
    name: "Sam Okonkwo",
  },
};

export function parsePersona(value: string | string[] | undefined | null): DemoPersona {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "building" || raw === "submitted") return raw;
  return "submitted";
}

/** @deprecated Prefer DEMO_PERSONAS — kept for fallbacks */
export const DEMO_STUDENT_ID = DEMO_PERSONAS.submitted.studentId;
export const DEMO_ENROLLMENT_ID = DEMO_PERSONAS.submitted.enrollmentId;

export const JOIN_STORAGE_KEY = "verity-demo-active-join";
export const PERSONA_STORAGE_KEY = "verity-demo-persona";

export function logsStorageKey(enrollmentId: string): string {
  return `verity-demo-logs:${enrollmentId}`;
}

export function submissionStorageKey(enrollmentId: string): string {
  return `verity-demo-submission:${enrollmentId}`;
}

/** Legacy keys (Maya-only); migrated on read when needed */
export const LOCAL_LOGS_STORAGE_KEY = "verity-demo-logs-enroll-1";
export const LOCAL_SUBMISSION_STORAGE_KEY = "verity-demo-submission-enroll-1";
