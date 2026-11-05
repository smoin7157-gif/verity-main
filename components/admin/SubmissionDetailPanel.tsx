"use client";

import { useState } from "react";
import type { EnrichedSubmission } from "@/components/admin/data";
import { formatDate, formatDateTime } from "@/components/admin/format";
import { ReviewRubricForm } from "@/components/admin/ReviewRubricForm";
import {
  verityBodyInk,
  verityCard,
  verityEyebrow,
  verityPrimaryBtn,
  veritySecondaryBtn,
  veritySubheading,
} from "@/components/admin/verity-styles";

type SubmissionDetailPanelProps = {
  row: EnrichedSubmission;
};

function externalLink(href: string, label: string, primary?: boolean) {
  const className = primary ? verityPrimaryBtn : veritySecondaryBtn;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
      <span className="ml-1 opacity-60" aria-hidden>
        ↗
      </span>
    </a>
  );
}

export function SubmissionDetailPanel({ row }: SubmissionDetailPanelProps) {
  const { submission, student, review, progressLogs, commits, rubric, status } =
    row;

  const [demoStatus, setDemoStatus] = useState<
    "reviewed" | "shortlisted" | "rejected"
  >(
    status === "pending"
      ? "reviewed"
      : status === "shortlisted"
        ? "shortlisted"
        : status === "rejected"
          ? "rejected"
          : "reviewed",
  );

  return (
    <div className="space-y-5">
      <div className={`${verityCard} p-5 sm:p-6`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="font-display text-[1.375rem] tracking-[-0.02em] text-[var(--verity-ink)]">
              {student.name}
            </h2>
            <p className="mt-1 font-ui text-[0.8125rem] text-[var(--verity-muted)]">
              {student.email}
            </p>
            <p className="mt-2 font-ui text-[0.75rem] text-[var(--verity-muted)]">
              Submitted {formatDateTime(submission.submittedAt)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {externalLink(submission.demoUrl, "Live demo", true)}
            {externalLink(submission.repoUrl, "Repository")}
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-[var(--verity-line)] bg-[#f3f3f1]/80 p-4">
          <p className={verityEyebrow}>Student write-up</p>
          <p className={`${verityBodyInk} mt-2`}>{submission.notes}</p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className={`${verityCard} p-5 sm:p-6`}>
          <h3 className={veritySubheading}>Progress logs</h3>
          <p className="mt-1 font-ui text-[0.75rem] text-[var(--verity-muted)]">
            Daily work during the cohort
          </p>
          <ul className="mt-4 space-y-3">
            {progressLogs.length === 0 ? (
              <li className="font-ui text-[0.8125rem] text-[var(--verity-muted)]">
                No logs in seed.
              </li>
            ) : (
              progressLogs.map((log) => (
                <li
                  key={log.id}
                  className="border-l border-[var(--verity-ink-soft)] pl-3"
                >
                  <time className="font-ui text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-[var(--verity-muted)]">
                    {formatDate(log.date)}
                  </time>
                  <p className="mt-1 font-ui text-[0.8125rem] text-[var(--verity-ink-soft)]">
                    {log.summary}
                  </p>
                  <p className="font-ui text-[0.75rem] text-[var(--verity-muted)]">
                    {log.hours}h logged
                  </p>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className={`${verityCard} p-5 sm:p-6`}>
          <h3 className={veritySubheading}>Commit timeline</h3>
          <p className="mt-1 font-ui text-[0.75rem] text-[var(--verity-muted)]">
            Timeline only — not used for scoring
          </p>
          <ul className="mt-4 space-y-2 font-mono text-[0.6875rem]">
            {commits.length === 0 ? (
              <li className="font-ui text-[0.8125rem] text-[var(--verity-muted)]">
                No commits in seed.
              </li>
            ) : (
              commits
                .sort(
                  (a, b) =>
                    new Date(b.committedAt).getTime() -
                    new Date(a.committedAt).getTime(),
                )
                .map((c) => (
                  <li
                    key={c.id}
                    className="rounded-lg border border-[var(--verity-line)] bg-white/60 px-3 py-2"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[var(--verity-muted)]">
                      <span>{c.sha.slice(0, 7)}</span>
                      <span className="font-sans">·</span>
                      <span className="font-sans">
                        {formatDateTime(c.committedAt)}
                      </span>
                    </div>
                    <p className="mt-1 font-ui text-[0.8125rem] text-[var(--verity-ink-soft)]">
                      {c.message}
                    </p>
                  </li>
                ))
            )}
          </ul>
        </div>
      </div>

      <ReviewRubricForm
        review={review}
        initialRubric={rubric}
        demoStatus={demoStatus}
        onDemoStatusChange={setDemoStatus}
      />
    </div>
  );
}
