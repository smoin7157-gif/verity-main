"use client";

import { useEffect, useState } from "react";
import type { ProgressLog } from "@/types/verity";
import { formatShortDate } from "./format";
import { loadLocalProgressLogs, mergeProgressLogs, type LocalProgressLog } from "./storage";

interface ProgressLogListProps {
  seedLogs: ProgressLog[];
  enrollmentId: string;
  limit?: number;
  emptyMessage?: string;
}

function LogRow({ log }: { log: LocalProgressLog }) {
  const isLocal = log.id.startsWith("local-");
  return (
    <li className="border-b border-[var(--verity-line)] py-4 last:border-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <time
          className="font-ui text-[0.875rem] font-medium text-[var(--verity-ink)]"
          dateTime={log.date}
        >
          {formatShortDate(log.date)}
        </time>
        {log.hours > 0 ? (
          <span className="font-ui text-[0.8125rem] tabular-nums text-[var(--verity-muted)]">
            {log.hours}h
          </span>
        ) : null}
      </div>
      <p className="mt-1.5 font-ui text-[0.875rem] leading-relaxed text-[var(--verity-ink-soft)]">
        {log.summary}
      </p>
      {log.blockers ? (
        <p className="mt-2 font-ui text-[0.8125rem] text-[var(--verity-muted)]">
          <span className="font-medium text-[var(--verity-ink-soft)]">Blockers:</span> {log.blockers}
        </p>
      ) : null}
      {isLocal ? (
        <p className="mt-2 font-ui text-[0.6875rem] uppercase tracking-[0.06em] text-[var(--verity-muted)]">
          Added this session
        </p>
      ) : null}
    </li>
  );
}

export function ProgressLogList({
  seedLogs,
  enrollmentId,
  limit,
  emptyMessage,
}: ProgressLogListProps) {
  const [logs, setLogs] = useState<LocalProgressLog[]>(() => mergeProgressLogs(seedLogs, []));

  useEffect(() => {
    setLogs(mergeProgressLogs(seedLogs, loadLocalProgressLogs(enrollmentId)));
  }, [seedLogs, enrollmentId]);

  const visible = limit ? logs.slice(0, limit) : logs;

  if (visible.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--verity-line)] bg-[var(--verity-bg)] px-5 py-8 text-center">
        <p className="font-ui text-[0.875rem] font-medium text-[var(--verity-ink)]">No logs yet</p>
        <p className="mt-2 font-ui text-[0.8125rem] text-[var(--verity-muted)]">
          {emptyMessage ?? "Add your first daily update above to start a track record."}
        </p>
      </div>
    );
  }

  return (
    <ul>
      {visible.map((log) => (
        <LogRow key={log.id} log={log} />
      ))}
    </ul>
  );
}
