import { getSeed } from "@/lib/seed";

export function findSeedCohort(cohortId: string) {
  return getSeed().cohorts.find((cohort) => cohort.id === cohortId);
}
