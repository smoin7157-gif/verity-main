import type { Commit } from "@/types/verity";
import { formatDateTime } from "./format";
import { tableHeadClass } from "./styles";

interface CommitTimelineProps {
  commits: Commit[];
}

export function CommitTimeline({ commits }: CommitTimelineProps) {
  if (commits.length === 0) {
    return (
      <p className="font-ui text-[0.875rem] text-[var(--verity-muted)]">
        No Git activity in seed data yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--verity-line)] bg-white/40">
      <table className="hidden w-full min-w-[520px] border-collapse font-ui text-[0.8125rem] sm:table">
        <caption className="sr-only">Git commits for context only</caption>
        <thead>
          <tr className={tableHeadClass}>
            <th scope="col" className="px-4 py-3 text-left font-medium">
              Date
            </th>
            <th scope="col" className="px-4 py-3 text-left font-medium">
              Message
            </th>
            <th scope="col" className="px-4 py-3 text-left font-medium">
              Repo
            </th>
          </tr>
        </thead>
        <tbody>
          {commits.map((commit) => (
            <tr key={commit.id} className="border-b border-[var(--verity-line)] last:border-0">
              <td className="whitespace-nowrap px-4 py-3 text-[var(--verity-ink)]">
                <time dateTime={commit.committedAt}>{formatDateTime(commit.committedAt)}</time>
              </td>
              <td className="max-w-xs px-4 py-3">
                <span className="font-mono text-[0.6875rem] text-[var(--verity-muted)]">{commit.sha}</span>
                <span className="mt-0.5 block text-[var(--verity-ink-soft)]">{commit.message}</span>
              </td>
              <td className="px-4 py-3 font-mono text-[0.6875rem] text-[var(--verity-muted)]">
                {commit.repo}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="divide-y divide-[var(--verity-line)] sm:hidden">
        {commits.map((commit) => (
          <li key={`mobile-${commit.id}`} className="p-4">
            <time
              className="font-ui text-[0.75rem] font-medium text-[var(--verity-ink)]"
              dateTime={commit.committedAt}
            >
              {formatDateTime(commit.committedAt)}
            </time>
            <p className="mt-1 font-ui text-[0.875rem] text-[var(--verity-ink-soft)]">{commit.message}</p>
            <p className="mt-1 font-mono text-[0.6875rem] text-[var(--verity-muted)]">{commit.repo}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
