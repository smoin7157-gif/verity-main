export type UserRole = "student" | "admin" | "company";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  githubUsername?: string;
}

export interface Company {
  id: string;
  name: string;
  tagline: string;
  website: string;
}

export interface Cohort {
  id: string;
  slug: string;
  companyId: string;
  title: string;
  brief: string;
  skills: string[];
  deadline: string;
  capacity: number;
}

export interface Enrollment {
  id: string;
  cohortId: string;
  studentId: string;
  joinedAt: string;
}

export interface ProgressLog {
  id: string;
  enrollmentId: string;
  date: string;
  summary: string;
  hours: number;
}

export interface Commit {
  id: string;
  studentId: string;
  cohortId: string;
  sha: string;
  message: string;
  repo: string;
  committedAt: string;
}

export interface Submission {
  id: string;
  enrollmentId: string;
  demoUrl: string;
  repoUrl: string;
  notes: string;
  submittedAt: string;
}

export interface Review {
  id: string;
  submissionId: string;
  reviewerId: string;
  rank: number;
  score: number;
  notes: string;
  shortlisted: boolean;
  reviewedAt: string;
}

export interface SeedData {
  users: User[];
  companies: Company[];
  cohorts: Cohort[];
  enrollments: Enrollment[];
  progressLogs: ProgressLog[];
  commits: Commit[];
  submissions: Submission[];
  reviews: Review[];
}
