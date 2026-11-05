import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CommitDisclaimer } from "@/components/admin/CommitDisclaimer";
import { AdminReviewWorkspace } from "@/components/admin/AdminReviewWorkspace";
import { ShortlistSummaryBar } from "@/components/admin/ShortlistSummaryBar";
import {
  getEnrichedSubmissions,
  getShortlistEntries,
} from "@/components/admin/data";

export default function AdminPage() {
  const submissions = getEnrichedSubmissions();
  const shortlist = getShortlistEntries();

  return (
    <div className="min-h-full bg-[var(--verity-bg)] text-[var(--verity-ink)]">
      <AdminPageHeader
        submissionCount={submissions.length}
        shortlistCount={shortlist.length}
      />
      <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-6">
        <CommitDisclaimer />
        <ShortlistSummaryBar entries={shortlist} />
        <AdminReviewWorkspace submissions={submissions} />
      </div>
    </div>
  );
}
