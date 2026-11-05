import { Suspense } from "react";
import { PersonaSwitcher } from "@/components/student/PersonaSwitcher";
import { SubmissionPageContent } from "@/components/student/SubmissionPageContent";
import { StudentPageShell } from "@/components/student/StudentPageShell";
import { getDemoStudentContext, parsePersona } from "@/components/student/student-context";

type SearchParams = Promise<{ persona?: string | string[] }>;

function SubmitFallback() {
  return (
    <div className="mx-auto max-w-[820px] px-6 py-10 font-ui text-[0.875rem] text-[var(--verity-muted)]">
      Loading submission…
    </div>
  );
}

async function StudentSubmitInner({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const persona = parsePersona(params.persona);
  const { student, enrollment, submission } = getDemoStudentContext(persona);
  const personaQuery = `?persona=${persona}`;
  const homeHref = `/s${personaQuery}`;

  return (
    <StudentPageShell
      studentName={student.name}
      persona={persona}
      title="Submit project"
      subtitle="Share your repository, live demo, and a concise write-up when you are ready for review."
      backHref={{ href: homeHref, label: "Student home" }}
    >
      <PersonaSwitcher persona={persona} basePath="/s/submit" />
      <SubmissionPageContent
        seedSubmission={submission}
        enrollmentId={enrollment.id}
        persona={persona}
        personaQuery={personaQuery}
      />
    </StudentPageShell>
  );
}

export default function StudentSubmitPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<SubmitFallback />}>
      <StudentSubmitInner searchParams={searchParams} />
    </Suspense>
  );
}
