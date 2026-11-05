import { Suspense } from "react";
import { PrimaryLink } from "@/components/student/buttons";
import { PersonaSwitcher } from "@/components/student/PersonaSwitcher";
import { StudentHub } from "@/components/student/StudentHub";
import { StudentPageShell } from "@/components/student/StudentPageShell";
import {
  getDemoStudentContext,
  getOpenCohorts,
  parsePersona,
} from "@/components/student/student-context";

type SearchParams = Promise<{ persona?: string | string[] }>;

function HubFallback() {
  return (
    <div className="rounded-2xl border border-[var(--verity-line)] bg-white/50 p-8 font-ui text-[0.875rem] text-[var(--verity-muted)]">
      Loading student hub…
    </div>
  );
}

async function StudentHomeInner({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const persona = parsePersona(params.persona);
  const context = getDemoStudentContext(persona);
  const cohorts = getOpenCohorts();

  return (
    <StudentPageShell
      studentName={context.student.name}
      persona={persona}
      title="Student hub"
      subtitle="Discover open cohorts, join a run, then log progress and submit — preview Building or Submitted personas."
    >
      <PersonaSwitcher persona={persona} basePath="/s" />
      <PrimaryLink href={`/s/progress?persona=${persona}`}>Progress & git setup</PrimaryLink>
      <StudentHub persona={persona} context={context} cohorts={cohorts} />
    </StudentPageShell>
  );
}

export default function StudentHomePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<HubFallback />}>
      <StudentHomeInner searchParams={searchParams} />
    </Suspense>
  );
}
