import type { Submission } from "@/types/verity";
import type { DemoPersona } from "./constants";
import { SubmissionFormPanel } from "./SubmissionFormPanel";
import { SubmissionSubmittedView } from "./SubmissionSubmittedView";

interface SubmissionPageContentProps {
  seedSubmission: Submission | undefined;
  enrollmentId: string;
  persona: DemoPersona;
  personaQuery: string;
}

export function SubmissionPageContent({
  seedSubmission,
  enrollmentId,
  persona,
  personaQuery,
}: SubmissionPageContentProps) {
  // Submitted persona (Maya): always show read-only seed packet when present.
  if (persona === "submitted" && seedSubmission) {
    return <SubmissionSubmittedView submission={seedSubmission} personaQuery={personaQuery} />;
  }

  // Building persona: form, or local confirmation if they already submitted in-session.
  return (
    <SubmissionFormPanel enrollmentId={enrollmentId} personaQuery={personaQuery} />
  );
}
