"use client";

import { useState } from "react";
import type { RubricScores } from "@/components/admin/data";
import type { Review } from "@/types/verity";
import {
  verityCard,
  verityEyebrow,
  verityInput,
  veritySubheading,
} from "@/components/admin/verity-styles";

const RUBRIC_LABELS: { key: keyof RubricScores; label: string; hint: string }[] =
  [
    { key: "specFit", label: "Spec fit", hint: "Matches company brief & skills" },
    { key: "workingDemo", label: "Working demo", hint: "Runs, edge cases, polish" },
    {
      key: "codeWalkthrough",
      label: "Code walkthrough",
      hint: "Structure, readability, tradeoffs",
    },
    { key: "judgment", label: "Judgment", hint: "Product and UX decisions" },
  ];

type ReviewRubricFormProps = {
  review: Review | null;
  initialRubric: RubricScores | null;
  demoStatus: "reviewed" | "shortlisted" | "rejected";
  onDemoStatusChange: (s: "reviewed" | "shortlisted" | "rejected") => void;
};

const defaultRubric: RubricScores = {
  specFit: 3,
  workingDemo: 3,
  codeWalkthrough: 3,
  judgment: 3,
};

export function ReviewRubricForm({
  review,
  initialRubric,
  demoStatus,
  onDemoStatusChange,
}: ReviewRubricFormProps) {
  const [rubric, setRubric] = useState<RubricScores>(
    initialRubric ?? defaultRubric,
  );
  const [notes, setNotes] = useState(review?.notes ?? "");
  const [rank, setRank] = useState(review?.rank ?? 5);

  return (
    <div className={`${verityCard} p-5 sm:p-6`}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className={veritySubheading}>Review rubric</h3>
          <p className="mt-1 font-ui text-[0.75rem] text-[var(--verity-muted)]">
            From seed data · slider edits are demo-only
          </p>
        </div>
        {review && (
          <p className="font-ui text-[0.875rem] text-[var(--verity-ink-soft)]">
            Overall{" "}
            <span className="font-semibold text-[var(--verity-ink)]">
              {review.score}/100
            </span>
          </p>
        )}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {RUBRIC_LABELS.map(({ key, label, hint }) => (
          <label key={key} className="block">
            <span className="flex items-baseline justify-between gap-2">
              <span className="font-ui text-[0.8125rem] font-medium text-[var(--verity-ink)]">
                {label}
              </span>
              <span className="font-ui text-lg font-semibold tabular-nums text-[var(--verity-ink)]">
                {rubric[key]}
              </span>
            </span>
            <span className="font-ui text-[0.75rem] text-[var(--verity-muted)]">
              {hint}
            </span>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={rubric[key]}
              onChange={(e) =>
                setRubric((prev) => ({
                  ...prev,
                  [key]: Number(e.target.value),
                }))
              }
              className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--verity-line)] accent-[var(--verity-ink)]"
            />
            <div className="mt-1 flex justify-between font-ui text-[0.625rem] text-[var(--verity-muted)]">
              <span>1</span>
              <span>5</span>
            </div>
          </label>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={verityEyebrow}>Rank</span>
          <select
            value={rank}
            onChange={(e) => setRank(Number(e.target.value))}
            className={verityInput}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                #{n}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={verityEyebrow}>Status</span>
          <select
            value={demoStatus}
            onChange={(e) =>
              onDemoStatusChange(
                e.target.value as "reviewed" | "shortlisted" | "rejected",
              )
            }
            className={verityInput}
          >
            <option value="reviewed">Reviewed</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
          </select>
        </label>
      </div>

      <label className="mt-4 block">
        <span className={verityEyebrow}>Reviewer notes</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className={`${verityInput} resize-y`}
        />
      </label>

      <p className="mt-3 font-ui text-[0.75rem] text-[var(--verity-muted)]">
        Demo mode: changes stay in this browser session only.
      </p>
    </div>
  );
}
