import type { OpenCohortCard } from "./student-context";
import { PrimaryButton, PrimaryLink, SecondaryLink } from "./buttons";
import { formatDeadlineDue } from "./format";

interface CohortDiscoveryCardProps {
  item: OpenCohortCard;
  joined: boolean;
  onJoin: (cohortId: string) => void;
  workspaceHref: string;
}

export function CohortDiscoveryCard({
  item,
  joined,
  onJoin,
  workspaceHref,
}: CohortDiscoveryCardProps) {
  const { cohort, company, enrolledCount } = item;
  const skills = cohort.skills.slice(0, 4);
  const briefHref = `/cohorts/${cohort.slug}`;

  return (
    <article className="verity-light verity-card-lift p-6 sm:p-7">
      <p className="verity-tag">{company.name}</p>
      <h3 className="verity-h mt-3 text-[1.375rem] font-light text-[var(--verity-dark)]">
        {cohort.title}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="verity-pill">
            {skill}
          </span>
        ))}
      </div>
      <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-ui text-[0.8125rem]">
        <div>
          <dt className="text-[var(--verity-muted)]">Deadline</dt>
          <dd className="mt-0.5 font-medium text-[var(--verity-dark)]">
            {formatDeadlineDue(cohort.deadline)}
          </dd>
        </div>
        <div>
          <dt className="text-[var(--verity-muted)]">Spots</dt>
          <dd className="mt-0.5 font-medium tabular-nums text-[var(--verity-dark)]">
            {enrolledCount}/{cohort.capacity}
          </dd>
        </div>
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <SecondaryLink href={briefHref}>View brief</SecondaryLink>
        {joined ? (
          <PrimaryLink href={workspaceHref}>Open workspace</PrimaryLink>
        ) : (
          <PrimaryButton type="button" onClick={() => onJoin(cohort.id)}>
            Join cohort
          </PrimaryButton>
        )}
      </div>
    </article>
  );
}
