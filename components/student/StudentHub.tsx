"use client";

import { useEffect, useState } from "react";
import type { DemoPersona } from "./constants";
import { StudentReveal } from "./StudentReveal";
import { CohortDiscoveryCard } from "./CohortDiscoveryCard";
import { StudentHomeOverview } from "./StudentHomeOverview";
import { PrimaryLink } from "./buttons";
import { loadJoinState, saveJoinState, type DemoJoinState } from "./storage";
import { demoNoteClass } from "./styles";
import type { DemoStudentContext, OpenCohortCard } from "./student-context";

interface StudentHubProps {
  persona: DemoPersona;
  context: DemoStudentContext;
  cohorts: OpenCohortCard[];
}

export function StudentHub({ persona, context, cohorts }: StudentHubProps) {
  const [join, setJoin] = useState<DemoJoinState | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setJoin(loadJoinState());
    setReady(true);
  }, []);

  function handleJoin(cohortId: string) {
    setJoin(saveJoinState(cohortId));
  }

  const workspaceHref = `/s?persona=${persona}#workspace`;
  const joinedCohortId = join?.cohortId;
  const activeCohort = cohorts.find((c) => c.cohort.id === joinedCohortId);

  return (
    <div className="space-y-10">
      <StudentReveal>
        <section aria-labelledby="cohorts-in-run-heading">
          <h2 id="cohorts-in-run-heading" className="verity-tag">
            Cohorts in run
          </h2>
          <p className="mt-2 font-ui text-[0.9375rem] text-[var(--verity-muted)]">
            Open pilot cohorts you can join and build in.
          </p>
          <div className="mt-5 space-y-5">
            {cohorts.map((item) => (
              <CohortDiscoveryCard
                key={item.cohort.id}
                item={item}
                joined={ready && joinedCohortId === item.cohort.id}
                onJoin={handleJoin}
                workspaceHref={workspaceHref}
              />
            ))}
          </div>
          <p className={`mt-4 ${demoNoteClass}`}>
            Demo mode — join state saved in this browser only.
          </p>
        </section>
      </StudentReveal>

      {ready && activeCohort ? (
        <StudentReveal delayMs={60}>
          <section
            aria-labelledby="active-cohort-heading"
            className="verity-card-dark verity-card-lift p-6 sm:p-7"
          >
            <h2 id="active-cohort-heading" className="verity-tag verity-tag-coral">
              Active cohort
            </h2>
            <p className="verity-h mt-4 text-[1.25rem] font-light text-[var(--verity-cream)]">
              {activeCohort.cohort.title}
            </p>
            <p className="mt-2 font-ui text-[0.875rem] text-[var(--verity-text-soft)]">
              {activeCohort.company.name} · Previewing as {context.student.name}
            </p>
            <div className="mt-5">
              <PrimaryLink href={workspaceHref}>Open workspace</PrimaryLink>
            </div>
          </section>
        </StudentReveal>
      ) : null}

      {ready && activeCohort ? (
        <section id="workspace" className="scroll-mt-8 space-y-8" aria-label="Student workspace">
          <StudentReveal delayMs={40}>
            <div>
              <h2 className="verity-tag">Workspace</h2>
              <p className="mt-2 font-ui text-[0.9375rem] text-[var(--verity-muted)]">
                Follow the three steps below — log, submit, then wait for review.
              </p>
            </div>
          </StudentReveal>
          <StudentHomeOverview
            cohort={context.cohort}
            company={context.company}
            submission={context.submission}
            progressLogs={context.progressLogs}
            commits={context.commits}
            enrollmentId={context.enrollment.id}
            persona={persona}
          />
        </section>
      ) : null}
    </div>
  );
}
