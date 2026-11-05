import { Suspense } from "react";
import { PersonaSwitcher } from "@/components/student/PersonaSwitcher";
import { ProgressPageContent } from "@/components/student/ProgressPageContent";
import { StudentPageShell } from "@/components/student/StudentPageShell";
import { getDemoStudentContext, parsePersona } from "@/components/student/student-context";

type SearchParams = Promise<{ persona?: string | string[] }>;

function ProgressFallback() {
  return (
    <div className="mx-auto max-w-[820px] px-6 py-10 font-ui text-[0.875rem] text-[var(--verity-muted)]">
      Loading progress…
    </div>
  );
}

async function StudentProgressInner({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const persona = parsePersona(params.persona);
  const { student } = getDemoStudentContext(persona);
  const homeHref = `/s?persona=${persona}`;

  return (
    <StudentPageShell
      studentName={student.name}
      persona={persona}
      title="Progress & git"
      subtitle="Join for a hook token, push commits from the starter template, and track daily scores."
      backHref={{ href: homeHref, label: "Student home" }}
    >
      <PersonaSwitcher persona={persona} basePath="/s/progress" />
      <ProgressPageContent persona={persona} />
    </StudentPageShell>
  );
}

export default function StudentProgressPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<ProgressFallback />}>
      <StudentProgressInner searchParams={searchParams} />
    </Suspense>
  );
}
