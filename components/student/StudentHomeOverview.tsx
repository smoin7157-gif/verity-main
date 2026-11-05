import type { Cohort, Commit, Company, ProgressLog, Submission } from "@/types/verity";
import type { DemoPersona } from "./constants";
import { GhostLink, PrimaryLink, SecondaryLink } from "./buttons";
import { CommitTimeline } from "./CommitTimeline";
import { formatDeadlineDue } from "./format";
import { ProgressLogList } from "./ProgressLogList";
import { StudentReveal } from "./StudentReveal";
import { StatusBadge } from "./StatusBadge";
import { StudentCard } from "./StudentCard";
import { WorkspaceProgress } from "./WorkspaceProgress";

interface StudentHomeOverviewProps {
  cohort: Cohort;
  company: Company;
  submission: Submission | undefined;
  progressLogs: ProgressLog[];
  commits: Commit[];
  enrollmentId: string;
  persona: DemoPersona;
}

function briefExcerpt(brief: string, max = 160): string {
  if (brief.length <= max) return brief;
  return `${brief.slice(0, max).trim()}…`;
}

export function StudentHomeOverview({
  cohort,
  company,
  submission,
  progressLogs,
  commits,
  enrollmentId,
  persona,
}: StudentHomeOverviewProps) {
  const status = submission ? "submitted" : "building";
  const q = `?persona=${persona}`;

  return (
    <>
      <StudentReveal>
        <WorkspaceProgress
          persona={persona}
          enrollmentId={enrollmentId}
          seedLogs={progressLogs}
          seedSubmission={submission}
        />
      </StudentReveal>

      <StudentReveal delayMs={80}>
        <div className="verity-brief verity-card-lift">
          <span className="verity-brief-accent" aria-hidden />
          <span className="verity-brief-sheen" aria-hidden />
          <div className="verity-brief-inner !py-6 sm:!py-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="verity-brief-label">
                  <span className="verity-brief-label-dot" aria-hidden />
                  {company.name}
                </p>
                <h2 className="verity-h mt-4 text-[clamp(1.5rem,3vw,2rem)] font-light text-[var(--verity-dark)]">
                  {cohort.title}
                </h2>
                <p className="verity-brief-copy !text-[0.9375rem]">{briefExcerpt(cohort.brief)}</p>
              </div>
              <StatusBadge status={status} />
            </div>
            <p className="verity-brief-note !mt-6 !mb-0">
              <span className="font-medium text-[var(--verity-dark)]">{formatDeadlineDue(cohort.deadline)}</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href={`/s/log${q}`}>Log progress</PrimaryLink>
              <SecondaryLink href={`/s/submit${q}`}>Submit project</SecondaryLink>
            </div>
            <p className="mt-5">
              <a
                href="/admin"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ui text-[0.8125rem] text-[var(--verity-muted)] underline-offset-2 transition hover:text-[var(--verity-coral)] hover:underline"
              >
                What reviewers see →
              </a>
            </p>
          </div>
        </div>
      </StudentReveal>

      <StudentReveal delayMs={120}>
        <StudentCard title="Recent progress" description="Your latest daily updates for this cohort.">
          <ProgressLogList
            seedLogs={progressLogs}
            enrollmentId={enrollmentId}
            limit={5}
            emptyMessage="No logs yet — open Log and add your first daily update."
          />
          <p className="mt-5">
            <GhostLink href={`/s/log${q}`}>View all logs →</GhostLink>
          </p>
        </StudentCard>
      </StudentReveal>

      <StudentReveal delayMs={160}>
        <StudentCard
          title="Activity timeline (context only, not your score)"
          description="Git commits shown for transparency — not graded automatically."
        >
          <CommitTimeline commits={commits} />
        </StudentCard>
      </StudentReveal>
    </>
  );
}
