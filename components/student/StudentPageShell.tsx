import Link from "next/link";
import type { ReactNode } from "react";
import type { DemoPersona } from "./constants";
import { StudentSubNav } from "./StudentSubNav";
import { pageTitleClass } from "./styles";

interface StudentPageShellProps {
  studentName: string;
  title: string;
  subtitle: string;
  persona?: DemoPersona;
  backHref?: { href: string; label: string };
  children: ReactNode;
}

export function StudentPageShell({
  studentName,
  title,
  subtitle,
  persona,
  backHref,
  children,
}: StudentPageShellProps) {
  return (
    <div className="mx-auto max-w-[820px] px-6 py-8 sm:max-w-[var(--verity-max)] sm:py-10">
      <StudentSubNav personaHint={persona} />
      <p className="verity-tag mt-6">
        Student · <span className="text-[var(--verity-dark)]">{studentName}</span>
      </p>
      {backHref ? (
        <Link
          href={backHref.href}
          className="verity-nav-pill mt-4 inline-flex font-ui text-[0.8125rem] text-[var(--verity-muted)] transition hover:text-[var(--verity-coral)]"
        >
          ← {backHref.label}
        </Link>
      ) : null}
      <h1 className={`${pageTitleClass} ${backHref ? "mt-4" : "mt-5"}`}>{title}</h1>
      <p className="mt-3 max-w-xl font-ui text-[0.9375rem] leading-relaxed text-[var(--verity-muted)]">
        {subtitle}
      </p>
      <div className="mt-10 space-y-8">{children}</div>
    </div>
  );
}
