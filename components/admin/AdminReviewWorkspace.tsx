"use client";

import { useMemo, useState } from "react";
import type { EnrichedSubmission } from "@/components/admin/data";
import { formatDate } from "@/components/admin/format";
import { SubmissionDetailPanel } from "@/components/admin/SubmissionDetailPanel";
import {
  verityCard,
  verityChip,
  verityChipActive,
  verityEyebrow,
} from "@/components/admin/verity-styles";

const statusStyles: Record<
  EnrichedSubmission["status"],
  { label: string; className: string }
> = {
  pending: { label: "Pending", className: verityChip },
  reviewed: { label: "Reviewed", className: verityChip },
  shortlisted: { label: "Shortlisted", className: verityChipActive },
  rejected: {
    label: "Rejected",
    className:
      "rounded-full border border-[var(--verity-line)] bg-[#ececea] px-2.5 py-0.5 font-ui text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-[var(--verity-muted)] line-through decoration-[var(--verity-muted)]/40",
  },
};

type AdminReviewWorkspaceProps = {
  submissions: EnrichedSubmission[];
};

export function AdminReviewWorkspace({ submissions }: AdminReviewWorkspaceProps) {
  const [selectedId, setSelectedId] = useState(submissions[0]?.submission.id ?? "");

  const selected = useMemo(
    () => submissions.find((s) => s.submission.id === selectedId) ?? submissions[0],
    [submissions, selectedId],
  );

  return (
    <div className="mt-8 flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(280px,360px)_1fr] lg:items-start">
      <section className={`${verityCard} overflow-hidden`} aria-label="Submission queue">
        <div className="border-b border-[var(--verity-line)] bg-[#ececea]/80 px-4 py-3 sm:px-5">
          <h2 className={verityEyebrow}>Submissions</h2>
        </div>
        <ul className="max-h-[560px] divide-y divide-[var(--verity-line)] overflow-y-auto">
          {submissions.map((row) => {
            const active = row.submission.id === selected?.submission.id;
            const badge = statusStyles[row.status];
            return (
              <li key={row.submission.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(row.submission.id)}
                  className={`flex w-full flex-col gap-1.5 px-4 py-3.5 text-left transition sm:px-5 ${
                    active
                      ? "bg-[#f3f3f1] ring-1 ring-inset ring-[var(--verity-line)]"
                      : "hover:bg-[#f3f3f1]/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-ui text-[0.875rem] font-medium text-[var(--verity-ink)]">
                      {row.student.name}
                    </span>
                    <span className={`shrink-0 ${badge.className}`}>{badge.label}</span>
                  </div>
                  <span className="font-ui text-[0.75rem] text-[var(--verity-muted)]">
                    Submitted {formatDate(row.submission.submittedAt)}
                  </span>
                  {row.review?.shortlisted && (
                    <span className="font-ui text-[0.75rem] font-medium text-[var(--verity-ink-soft)]">
                      Shortlist rank #{row.review.rank}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="min-w-0">
        {selected ? (
          <SubmissionDetailPanel key={selected.submission.id} row={selected} />
        ) : (
          <div
            className={`${verityCard} p-8 text-center font-ui text-[0.8125rem] text-[var(--verity-muted)]`}
          >
            Select a submission to review.
          </div>
        )}
      </section>
    </div>
  );
}
