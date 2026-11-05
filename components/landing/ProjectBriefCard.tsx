type ProjectBriefCardProps = {
  brief: string;
  /** Optional override for submit checklist (defaults to Verity standard) */
  submitItems?: string[];
  note?: string;
};

const DEFAULT_SUBMIT = [
  "GitHub repo link for the build",
  "Working demo URL reviewers can open",
  "Short write-up: decisions, tradeoffs, next steps",
];

const DEFAULT_NOTE =
  "Daily scores and commit feed show progress over time. Ranking for the company shortlist is reviewed quality against this brief — not raw commit volume.";

export function ProjectBriefCard({
  brief,
  submitItems = DEFAULT_SUBMIT,
  note = DEFAULT_NOTE,
}: ProjectBriefCardProps) {
  return (
    <article className="verity-brief">
      <span className="verity-brief-accent" aria-hidden />
      <span className="verity-brief-sheen" aria-hidden />

      <div className="verity-brief-inner">
        <div className="verity-brief-label">
          <span className="verity-brief-label-dot" aria-hidden />
          Project brief
        </div>

        <p className="verity-brief-copy">{brief}</p>

        <div className="verity-brief-label verity-brief-label-late">What you submit</div>
        <ul className="verity-brief-list">
          {submitItems.map((item, i) => (
            <li key={item} className="verity-brief-item" style={{ ["--i" as string]: i }}>
              <span className="verity-brief-num font-mono-ui">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="verity-brief-note">{note}</p>
      </div>
    </article>
  );
}
