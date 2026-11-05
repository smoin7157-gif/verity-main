"use client";

import { useEffect, useState } from "react";
import { formatShortDate } from "./format";
import { tableHeadClass } from "./styles";
import { fetchDailyScores, type DailyScoreRow } from "./progress-api";
import { StudentCard } from "./StudentCard";

interface ProgressDailyScoresProps {
  studentId: string;
}

export function ProgressDailyScores({ studentId }: ProgressDailyScoresProps) {
  const [rows, setRows] = useState<DailyScoreRow[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    fetchDailyScores(studentId)
      .then((daily) => {
        if (cancelled) return;
        setRows(daily);
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not load daily scores");
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [studentId]);

  return (
    <StudentCard title="Daily scores" description="Last 14 days of aggregated commit scores.">
      {status === "loading" ? (
        <p className="font-ui text-[0.875rem] text-[var(--verity-muted)]">Loading daily scores…</p>
      ) : null}

      {status === "error" ? (
        <p className="font-ui text-[0.875rem] text-[#8b2e2e]" role="alert">
          {error}
        </p>
      ) : null}

      {status === "ready" && rows.length === 0 ? (
        <p className="font-ui text-[0.875rem] text-[var(--verity-muted)]">
          No daily scores yet — scored commits will roll up here.
        </p>
      ) : null}

      {status === "ready" && rows.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-[var(--verity-line)]">
          <table className="w-full min-w-[320px] border-collapse font-ui text-[0.8125rem]">
            <thead>
              <tr className={tableHeadClass}>
                <th className="px-4 py-3 text-left font-medium">Date</th>
                <th className="px-4 py-3 text-right font-medium">Daily score</th>
                <th className="px-4 py-3 text-right font-medium">Commits</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.scoreDate}
                  className="border-b border-[var(--verity-line)] last:border-0"
                >
                  <td className="px-4 py-3 text-[var(--verity-ink)]">
                    <time dateTime={row.scoreDate}>{formatShortDate(row.scoreDate)}</time>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-[var(--verity-ink)]">
                    {row.score}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-[var(--verity-muted)]">
                    {row.commitCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </StudentCard>
  );
}
