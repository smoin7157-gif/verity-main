import Link from "next/link";
import { verityEyebrow, verityHeading } from "@/components/admin/verity-styles";

type AdminPageHeaderProps = {
  submissionCount: number;
  shortlistCount: number;
};

export function AdminPageHeader({
  submissionCount,
  shortlistCount,
}: AdminPageHeaderProps) {
  return (
    <div className="border-b border-[var(--verity-line)] bg-[var(--verity-bg)]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 sm:flex-row sm:items-end sm:justify-between sm:py-10">
        <div>
          <p className={verityEyebrow}>Admin · review</p>
          <h1 className={`${verityHeading} mt-2`}>
            Review <em className="font-display italic text-[var(--verity-ink-soft)]">queue</em>
          </h1>
          <p className="mt-3 max-w-lg font-ui text-[0.9375rem] text-[var(--verity-muted)]">
            {submissionCount} submissions for this cohort · {shortlistCount} on the
            company shortlist
          </p>
        </div>
        <Link
          href="/c"
          className="inline-flex w-fit items-center justify-center rounded-full border border-[var(--verity-ink)] px-5 py-2 font-ui text-[0.8125rem] text-[var(--verity-ink)] transition hover:bg-[var(--verity-ink)] hover:text-white"
        >
          Open company view
        </Link>
      </div>
    </div>
  );
}
