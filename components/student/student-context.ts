import { getSeed } from "@/lib/seed";
import type { Commit, Cohort, Company, Enrollment, ProgressLog, Submission, User } from "@/types/verity";
import { DEMO_PERSONAS, parsePersona, type DemoPersona } from "./constants";

export { parsePersona };

export interface DemoStudentContext {
  persona: DemoPersona;
  student: User;
  enrollment: Enrollment;
  cohort: Cohort;
  company: Company;
  submission: Submission | undefined;
  progressLogs: ProgressLog[];
  commits: Commit[];
}

export interface OpenCohortCard {
  cohort: Cohort;
  company: Company;
  enrolledCount: number;
}

export function getDemoStudentContext(persona: DemoPersona = "submitted"): DemoStudentContext {
  const seed = getSeed();
  const demo = DEMO_PERSONAS[persona];
  const student = seed.users.find((u) => u.id === demo.studentId);
  const enrollment = seed.enrollments.find((e) => e.id === demo.enrollmentId);
  if (!student || !enrollment) {
    throw new Error(`Demo student or enrollment missing for persona "${persona}".`);
  }
  const cohort = seed.cohorts.find((c) => c.id === enrollment.cohortId);
  if (!cohort) {
    throw new Error("Demo cohort missing from seed.");
  }
  const company = seed.companies.find((c) => c.id === cohort.companyId);
  if (!company) {
    throw new Error("Demo company missing from seed.");
  }
  // Building persona always previews the pre-submit loop (seed may still list Sam).
  const submission =
    persona === "building"
      ? undefined
      : seed.submissions.find((s) => s.enrollmentId === demo.enrollmentId);
  const progressLogs = seed.progressLogs.filter((l) => l.enrollmentId === demo.enrollmentId);
  const commits = seed.commits
    .filter((c) => c.studentId === demo.studentId && c.cohortId === cohort.id)
    .slice()
    .sort((a, b) => (a.committedAt < b.committedAt ? 1 : a.committedAt > b.committedAt ? -1 : 0));

  return {
    persona,
    student,
    enrollment,
    cohort,
    company,
    submission,
    progressLogs,
    commits,
  };
}

export function getOpenCohorts(): OpenCohortCard[] {
  const seed = getSeed();
  return seed.cohorts.map((cohort) => {
    const company = seed.companies.find((c) => c.id === cohort.companyId);
    if (!company) {
      throw new Error(`Company missing for cohort ${cohort.id}`);
    }
    const enrolledCount = seed.enrollments.filter((e) => e.cohortId === cohort.id).length;
    return { cohort, company, enrolledCount };
  });
}
