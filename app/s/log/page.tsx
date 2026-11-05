import { Suspense } from "react";
import { PersonaSwitcher } from "@/components/student/PersonaSwitcher";
import { ProgressLogPageContent } from "@/components/student/ProgressLogPageContent";
import { StudentPageShell } from "@/components/student/StudentPageShell";
import { getDemoStudentContext, parsePersona } from "@/components/student/student-context";

type SearchParams = Promise<{ persona?: string | string[] }>;

function LogFallback() {
  return (
    <div className="mx-auto max-w-[820px] px-6 py-10 font-ui text-[0.875rem] text-[var(--verity-muted)]">
      Loading progress log…
    </div>
  );
}

async function StudentLogInner({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const persona = parsePersona(params.persona);
  const { student, enrollment, progressLogs } = getDemoStudentContext(persona);
  const homeHref = `/s?persona=${persona}`;

  return (
    <StudentPageShell
      studentName={student.name}
      persona={persona}
      title="Daily progress"
      subtitle="Log what you shipped today. Consistent updates help reviewers understand your trajectory."
      backHref={{ href: homeHref, label: "Student home" }}
    >
      <PersonaSwitcher persona={persona} basePath="/s/log" />
      <ProgressLogPageContent enrollmentId={enrollment.id} seedLogs={progressLogs} />
    </StudentPageShell>
  );
}

export default function StudentLogPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<LogFallback />}>
      <StudentLogInner searchParams={searchParams} />
    </Suspense>
  );
}
