"use client";

import { useEffect, useState } from "react";
import { formatDateTime } from "./format";
import { tableHeadClass } from "./styles";
import {
  fetchMyCommits,
  formatScoreLabel,
  messageFirstLine,
  shortSha,
  type MineCommit,
} from "./progress-api";
import { StudentCard } from "./StudentCard";

interface ProgressCommitFeedProps {
  studentId: string;
}

export function ProgressCommitFeed({ studentId }: ProgressCommitFeedProps) {
  const [commits, setCommits] = useState<MineCommit[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    fetchMyCommits(studentId)
      .then((rows) => {
        if (cancelled) return;
        setCommits(rows);
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load commits");
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [studentId]);

  return (
    <StudentCard
      title="Commit feed"
      description="Hooks post commits here. Scores appear after AI scoring runs (or stay pending if no API key)."
    >
      {status === "loading" ? (
        <p className="font-ui text-[0.875rem] text-[var(--verity-muted)]">Loading commits…</p>
      ) : null}

      {status === "error" ? (
        <p className="font-ui text-[0.875rem] text-[#8b2e2e]" role="alert">
          {error}
        </p>
      ) : null}

      {status === "ready" && commits.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--verity-line)] bg-[var(--verity-bg)] px-5 py-8 text-center">
          <p className="font-ui text-[0.875rem] font-medium text-[var(--verity-ink)]">
            Make a commit in your template repo
          </p>
          <p className="mt-2 font-ui text-[0.8125rem] text-[var(--verity-muted)]">
            Use <code className="font-mono">templates/cohort-starter</code> with hooks configured.
          </p>
        </div>
      ) : null}

      {status === "ready" && commits.length > 0 ? (
        <>
          <ul className="divide-y divide-[var(--verity-line)] sm:hidden">
            {commits.map((commit) => (
              <li key={commit.id} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <code className="font-mono text-[0.75rem] text-[var(--verity-muted)]">
                    {shortSha(commit.sha)}
                  </code>
                  <span className="font-ui text-[0.8125rem] tabular-nums text-[var(--verity-ink)]">
                    {formatScoreLabel(commit)}
                  </span>
                </div>
                <p className="mt-1 font-ui text-[0.875rem] text-[var(--verity-ink-soft)]">
                  {messageFirstLine(commit.message)}
                </p>
                <time
                  className="mt-1 block font-ui text-[0.75rem] text-[var(--verity-muted)]"
                  dateTime={commit.receivedAt}
                >
                  {formatDateTime(commit.receivedAt)}
                </time>
                {!commit.score ? (
                  <p className="mt-1 font-ui text-[0.6875rem] text-[var(--verity-muted)]">
                    Pending · or Skipped (no API key)
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="hidden overflow-x-auto rounded-xl border border-[var(--verity-line)] sm:block">
            <table className="w-full min-w-[560px] border-collapse font-ui text-[0.8125rem]">
              <thead>
                <tr className={tableHeadClass}>
                  <th className="px-4 py-3 text-left font-medium">SHA</th>
                  <th className="px-4 py-3 text-left font-medium">Message</th>
                  <th className="px-4 py-3 text-left font-medium">Received</th>
                  <th className="px-4 py-3 text-right font-medium">Score</th>
                </tr>
              </thead>
              <tbody>
                {commits.map((commit) => (
                  <tr key={commit.id} className="border-b border-[var(--verity-line)] last:border-0">
                    <td className="px-4 py-3 font-mono text-[0.75rem] text-[var(--verity-muted)]">
                      {shortSha(commit.sha)}
                    </td>
                    <td className="max-w-xs px-4 py-3 text-[var(--verity-ink-soft)]">
                      {messageFirstLine(commit.message)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[var(--verity-muted)]">
                      <time dateTime={commit.receivedAt}>{formatDateTime(commit.receivedAt)}</time>
                    </td>
                    <td
                      className="px-4 py-3 text-right tabular-nums text-[var(--verity-ink)]"
                      title={
                        commit.score
                          ? undefined
                          : "Score pending, or skipped when OPENAI_API_KEY / AI_API_KEY is missing"
                      }
                    >
                      {formatScoreLabel(commit)}
                      {!commit.score ? (
                        <span className="mt-0.5 block text-[0.6875rem] font-normal text-[var(--verity-muted)]">
                          or Skipped (no API key)
                        </span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </StudentCard>
  );
}
