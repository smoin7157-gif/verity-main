"use client";

import type { DemoPersona } from "./constants";
import { GhostLink } from "./buttons";
import { ProgressCommitFeed } from "./ProgressCommitFeed";
import { ProgressDailyScores } from "./ProgressDailyScores";
import { ProgressGitSetup } from "./ProgressGitSetup";
import { StudentReveal } from "./StudentReveal";
import { studentIdForPersona } from "./progress-api";

interface ProgressPageContentProps {
  persona: DemoPersona;
}

export function ProgressPageContent({ persona }: ProgressPageContentProps) {
  const studentId = studentIdForPersona(persona);

  return (
    <div className="space-y-8">
      <StudentReveal>
        <ProgressGitSetup studentId={studentId} />
      </StudentReveal>
      <StudentReveal delayMs={80}>
        <ProgressCommitFeed studentId={studentId} />
      </StudentReveal>
      <StudentReveal delayMs={120}>
        <ProgressDailyScores studentId={studentId} />
      </StudentReveal>
      <StudentReveal delayMs={160}>
        <p>
          <GhostLink href={`/s/log?persona=${persona}`}>Manual log (if hook fails) →</GhostLink>
        </p>
      </StudentReveal>
    </div>
  );
}
