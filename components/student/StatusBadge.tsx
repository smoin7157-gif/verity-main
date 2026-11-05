type ProjectStatus = "building" | "submitted";

const styles: Record<ProjectStatus, string> = {
  building: "verity-pill text-[var(--verity-ink-soft)]",
  submitted: "verity-score-chip !text-[0.6875rem] !py-1 !px-3 uppercase tracking-[0.06em]",
};

const labels: Record<ProjectStatus, string> = {
  building: "Building",
  submitted: "Submitted",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center font-ui text-[0.6875rem] font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
