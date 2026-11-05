"use client";

import { useEffect, useState } from "react";
import { joinEnrollment, type JoinResponse } from "./progress-api";
import { StudentCard } from "./StudentCard";
import { demoNoteClass } from "./styles";

interface ProgressGitSetupProps {
  studentId: string;
}

export function ProgressGitSetup({ studentId }: ProgressGitSetupProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [join, setJoin] = useState<JoinResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setError(null);

    joinEnrollment(studentId)
      .then((data) => {
        if (cancelled) return;
        setJoin(data);
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Could not join cohort");
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [studentId]);

  const token = join?.token;

  async function copyToken() {
    if (!token) return;
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <StudentCard
      title="Git setup"
      description="Join the demo cohort for API tokens, then point your template repo hooks at Verity."
    >
      {status === "loading" ? (
        <p className="font-ui text-[0.875rem] text-[var(--verity-muted)]">Joining cohort…</p>
      ) : null}

      {status === "error" ? (
        <p className="font-ui text-[0.875rem] text-[#8b2e2e]" role="alert">
          {error}
        </p>
      ) : null}

      {status === "ready" && token ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--verity-line)] bg-[var(--verity-header)] px-4 py-3">
            <p className="font-ui text-[0.8125rem] font-medium text-[var(--verity-ink)]">
              Save this token — it is shown only on first join.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <code className="break-all font-mono text-[0.75rem] text-[var(--verity-ink-soft)]">
                {token}
              </code>
              <button
                type="button"
                onClick={copyToken}
                className="rounded-lg border border-[var(--verity-ink)] px-3 py-1.5 font-ui text-[0.75rem] font-medium text-[var(--verity-ink)] transition hover:bg-[var(--verity-ink)] hover:text-white"
              >
                {copied ? "Copied" : "Copy token"}
              </button>
            </div>
          </div>
          <div>
            <p className="font-ui text-[0.8125rem] text-[var(--verity-muted)]">Setup commands</p>
            <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--verity-line)] bg-white/80 p-4 font-mono text-[0.75rem] leading-relaxed text-[var(--verity-ink-soft)]">
              {`git config core.hooksPath .githooks
git config verity.token ${token}`}
            </pre>
          </div>
        </div>
      ) : null}

      {status === "ready" && !token ? (
        <div className="space-y-4">
          <p className="font-ui text-[0.875rem] text-[var(--verity-ink-soft)]">
            Already enrolled for this student. Use the token you saved on first join, or re-join via
            the docs in <code className="font-mono text-[0.8125rem]">docs/phase1-api.md</code>.
          </p>
          <div>
            <p className="font-ui text-[0.8125rem] text-[var(--verity-muted)]">Setup commands</p>
            <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--verity-line)] bg-white/80 p-4 font-mono text-[0.75rem] leading-relaxed text-[var(--verity-ink-soft)]">
              {`git config core.hooksPath .githooks
git config verity.token <your-saved-token>`}
            </pre>
          </div>
        </div>
      ) : null}

      <p className={`mt-5 ${demoNoteClass}`}>
        Full hook walkthrough:{" "}
        <span className="font-mono text-[var(--verity-ink-soft)]">
          templates/cohort-starter/README.md
        </span>{" "}
        in the repo (init that folder, set hooks path + token, then commit).
      </p>
    </StudentCard>
  );
}
