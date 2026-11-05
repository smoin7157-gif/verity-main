import { getSeed } from "@/lib/seed";
import { getShortlistEntries } from "@/components/admin/data";

export function notesToBullets(reviewNotes: string, submissionNotes: string): string[] {
  const fromReview = reviewNotes
    .split(/[.;]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const bullets: string[] = [];
  if (fromReview[0]) bullets.push(fromReview[0]);
  if (submissionNotes.trim()) bullets.push(submissionNotes.trim());
  if (fromReview[1]) bullets.push(fromReview[1]);
  while (bullets.length < 3 && fromReview[bullets.length]) {
    bullets.push(fromReview[bullets.length]);
  }
  return bullets.slice(0, 3);
}

export function getCompanyShortlistPageData() {
  const seed = getSeed();
  const cohort = seed.cohorts.find((c) => c.slug === "demo");
  const company = cohort
    ? seed.companies.find((co) => co.id === cohort.companyId)
    : undefined;

  if (!cohort || !company) {
    throw new Error("Demo cohort or company missing from seed");
  }

  const packets = getShortlistEntries().map((entry) => ({
    id: entry.submission.id,
    rank: entry.review.rank,
    name: entry.student.name,
    demoUrl: entry.submission.demoUrl,
    repoUrl: entry.submission.repoUrl,
    score: entry.review.score,
    bullets: notesToBullets(entry.review.notes, entry.submission.notes),
  }));

  return {
    roleTitle: cohort.title,
    companyName: company.name,
    companyTagline: company.tagline,
    packets,
  };
}
