import { getSeed } from "@/lib/seed";
import type { Cohort, Company } from "@/types/verity";

export function getNorthpeakCohort(): {
  company: Company;
  cohort: Cohort;
  enrolledCount: number;
  spotsLeft: number;
} {
  const seed = getSeed();
  const cohort = seed.cohorts.find((c) => c.slug === "demo");
  if (!cohort) {
    throw new Error("cohort-demo missing from seed");
  }
  const company = seed.companies.find((c) => c.id === cohort.companyId);
  if (!company) {
    throw new Error("Northpeak missing from seed");
  }
  const enrolledCount = seed.enrollments.filter((e) => e.cohortId === cohort.id).length;
  return {
    company,
    cohort,
    enrolledCount,
    spotsLeft: Math.max(0, cohort.capacity - enrolledCount),
  };
}

export function formatDeadline(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

/** Extra open-cohort cards from the Figma mock (beyond the live seed cohort). */
export const showcaseCohorts = [
  {
    id: "showcase-ai",
    starts: "Starts Dec 8",
    company: "Atlas Support",
    brief: "Ship an AI support assistant grounded in the company knowledge base.",
    skills: ["Python", "LLM APIs", "FastAPI"],
    meta: "4 weeks · 22 spots left",
    featured: true,
  },
  {
    id: "showcase-booking",
    starts: "Starts Dec 15",
    company: "Harbor",
    brief: "Create a booking platform with availability, payments, and reminders.",
    skills: ["Next.js", "Postgres", "Auth"],
    meta: "8 weeks · 18 spots left",
    featured: false,
  },
] as const;
