import Link from "next/link";
import type { DemoPersona } from "./constants";
import { DEMO_PERSONAS } from "./constants";

interface PersonaSwitcherProps {
  persona: DemoPersona;
  basePath: string;
}

export function PersonaSwitcher({ persona, basePath }: PersonaSwitcherProps) {
  const options: DemoPersona[] = ["building", "submitted"];

  return (
    <div
      className="verity-light verity-card-lift flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-5"
      role="group"
      aria-label="Demo persona preview"
    >
      <span className="verity-tag">Preview</span>
      <div className="flex flex-wrap items-center gap-1.5">
        {options.map((option, index) => {
          const active = persona === option;
          const href = `${basePath}?persona=${option}`;
          return (
            <span key={option} className="flex items-center gap-1.5">
              {index > 0 ? (
                <span className="font-ui text-[0.8125rem] text-[var(--verity-muted)]" aria-hidden>
                  |
                </span>
              ) : null}
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-1 font-ui text-[0.8125rem] font-medium transition ${
                  active
                    ? "bg-[var(--verity-coral)] text-[var(--verity-dark)] shadow-[0_6px_20px_rgba(255,107,91,0.35)]"
                    : "text-[var(--verity-muted)] hover:bg-[var(--verity-pill)] hover:text-[var(--verity-dark)]"
                }`}
              >
                {DEMO_PERSONAS[option].label}
              </Link>
            </span>
          );
        })}
      </div>
      <span className="font-mono-ui text-[0.6875rem] text-[var(--verity-muted)]">
        {DEMO_PERSONAS[persona].name}
      </span>
    </div>
  );
}
