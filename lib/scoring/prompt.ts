import type { Cohort } from "@/types/verity";

export function buildScoringPrompt(input: {
  cohort: Cohort;
  message: string;
  diff: string;
  files: string[];
}): { system: string; user: string } {
  const skillsList = input.cohort.skills.join(", ");

  const system = `You score student git commits for a hiring cohort project.
Respond with JSON only (no markdown). Be fair: reward real progress toward the brief, not line count.
Flag padding, formatting-only, or duplicate work when evident.

JSON shape:
{
  "score": 0-100 overall,
  "substance": 0-100,
  "relevance": 0-100,
  "quality": 0-100,
  "summary": "2-4 sentences",
  "skills_demonstrated": ["skill names from cohort list when evidenced"],
  "flags": [] or subset of "padding", "formatting-only", "duplicate"
}`;

  const user = `Cohort: ${input.cohort.title}
Brief: ${input.cohort.brief}
Expected skills: ${skillsList}

Files touched: ${input.files.join(", ")}

Commit message:
${input.message}

Diff:
${input.diff}`;

  return { system, user };
}
