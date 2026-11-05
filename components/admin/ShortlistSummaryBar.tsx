import Link from "next/link";
import type { ShortlistEntry } from "@/components/admin/data";
import { verityCard, verityEyebrow } from "@/components/admin/verity-styles";

type ShortlistSummaryBarProps = {
  entries: ShortlistEntry[];
};

export function ShortlistSummaryBar({ entries }: ShortlistSummaryBarProps) {
  return (
    <div className={`${verityCard} mt-6 px-5 py-4 sm:px-6 sm:py-5`}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className={verityEyebrow}>Shortlist for company</h2>
          <p className="mt-1 font-ui text-[0.875rem] text-[var(--verity-ink)]">
            Top {entries.length} candidates · sent to Northpeak
          </p>
        </div>
        <ol className="flex flex-wrap gap-2">
          {entries.map((entry) => (
            <li
              key={entry.submission.id}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--verity-line)] bg-white/80 px-3 py-1.5 font-ui text-[0.75rem] text-[var(--verity-ink-soft)]"
            >
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--verity-ink)] font-ui text-[0.625rem] font-semibold text-[var(--verity-ink)]"
                aria-hidden
              >
                {entry.review.rank}
              </span>
              <span className="font-medium text-[var(--verity-ink)]">
                {entry.student.name}
              </span>
              <span className="text-[var(--verity-muted)]">{entry.review.score}/100</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-4 font-ui text-[0.75rem] text-[var(--verity-muted)]">
        This is what the founder sees on{" "}
        <Link href="/c" className="text-[var(--verity-ink)] underline-offset-2 hover:underline">
          /c
        </Link>{" "}
        — hiring packets only, no full cohort.
      </p>
    </div>
  );
}
