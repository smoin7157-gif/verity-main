"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { parsePersona, type DemoPersona } from "./constants";

const links = [
  { href: "/s", label: "Home", match: (path: string) => path === "/s" },
  { href: "/s/log", label: "Log", match: (path: string) => path.startsWith("/s/log") },
  {
    href: "/s/progress",
    label: "Progress",
    match: (path: string) => path.startsWith("/s/progress"),
  },
  { href: "/s/submit", label: "Submit", match: (path: string) => path.startsWith("/s/submit") },
];

function StudentSubNavInner({ personaHint }: { personaHint?: DemoPersona }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const persona = parsePersona(searchParams.get("persona") ?? personaHint);

  return (
    <nav
      aria-label="Student sections"
      className="student-subnav-bar flex flex-wrap items-center gap-1 px-3 py-2.5 sm:px-4"
    >
      {links.map((link) => {
        const active = link.match(pathname);
        const href = `${link.href}?persona=${persona}`;
        return (
          <Link
            key={link.href}
            href={href}
            aria-current={active ? "page" : undefined}
            className="student-subnav-link"
          >
            {link.label}
          </Link>
        );
      })}
      <Link
        href="/"
        className="student-subnav-link ml-auto !text-[var(--verity-mono-label)] hover:!text-[var(--verity-cream)]"
      >
        verity
      </Link>
    </nav>
  );
}

export function StudentSubNav({ personaHint }: { personaHint?: DemoPersona }) {
  return (
    <Suspense
      fallback={
        <div className="student-subnav-bar h-11 animate-pulse opacity-60" aria-hidden />
      }
    >
      <StudentSubNavInner personaHint={personaHint} />
    </Suspense>
  );
}
