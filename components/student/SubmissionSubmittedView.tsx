import type { Submission } from "@/types/verity";
import { SecondaryLink } from "./buttons";
import { formatDateTime } from "./format";
import { StatusBadge } from "./StatusBadge";
import { StudentCard } from "./StudentCard";
import { cardTitleClass, textLinkClass } from "./styles";

interface SubmissionSubmittedViewProps {
  submission: Submission;
  personaQuery?: string;
}

export function SubmissionSubmittedView({
  submission,
  personaQuery = "",
}: SubmissionSubmittedViewProps) {
  return (
    <StudentCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={`${cardTitleClass} normal-case tracking-normal`}>Project submitted</h2>
        <StatusBadge status="submitted" />
      </div>
      <p className="mt-3 font-ui text-[0.875rem] text-[var(--verity-muted)]">
        Submitted {formatDateTime(submission.submittedAt)}. Reviewers can open your links below.
      </p>
      <dl className="mt-8 space-y-5">
        <div>
          <dt className={cardTitleClass}>Repository</dt>
          <dd className="mt-1.5">
            <a
              href={submission.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={textLinkClass}
            >
              {submission.repoUrl}
            </a>
          </dd>
        </div>
        <div>
          <dt className={cardTitleClass}>Live demo</dt>
          <dd className="mt-1.5">
            <a
              href={submission.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={textLinkClass}
            >
              {submission.demoUrl}
            </a>
          </dd>
        </div>
        <div>
          <dt className={cardTitleClass}>Write-up</dt>
          <dd className="mt-1.5 font-ui text-[0.9375rem] leading-relaxed text-[var(--verity-ink-soft)]">
            {submission.notes}
          </dd>
        </div>
      </dl>
      <div className="mt-8 flex flex-wrap gap-3">
        <SecondaryLink href={`/s${personaQuery}`}>Back to home</SecondaryLink>
        <a
          href="/admin"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl border border-[var(--verity-line)] px-6 py-3 font-ui text-[0.875rem] font-medium text-[var(--verity-ink)] transition hover:bg-[var(--verity-header)]"
        >
          What reviewers see
        </a>
      </div>
    </StudentCard>
  );
}
