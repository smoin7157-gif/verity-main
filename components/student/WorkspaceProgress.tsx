"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ProgressLog, Submission } from "@/types/verity";
import type { DemoPersona } from "./constants";
import { cardClass } from "./styles";
import { loadLocalProgressLogs, loadLocalSubmission } from "./storage";

interface WorkspaceProgressProps {
  persona: DemoPersona;
  enrollmentId: string;
  seedLogs: ProgressLog[];
  seedSubmission: Submission | undefined;
}

type StepState = {
  done: boolean;
  label: string;
  detail: string;
  href?: string;
};

export function WorkspaceProgress({
  persona,
  enrollmentId,
  seedLogs,
  seedSubmission,
}: WorkspaceProgressProps) {
  const [hasLocalLogs, setHasLocalLogs] = useState(false);
  const [hasLocalSubmission, setHasLocalSubmission] = useState(false);

  useEffect(() => {
    setHasLocalLogs(loadLocalProgressLogs(enrollmentId).length > 0);
    setHasLocalSubmission(Boolean(loadLocalSubmission(enrollmentId)));
  }, [enrollmentId]);

  const hasLogs = seedLogs.length > 0 || hasLocalLogs;
  const hasSubmission = Boolean(seedSubmission) || hasLocalSubmission;
  const q = `?persona=${persona}`;

  const steps: StepState[] = [
    {
      done: hasLogs,
      label: "Log daily progress",
      detail: hasLogs ? "You have progress entries" : "Capture what you shipped",
      href: `/s/log${q}`,
    },
    {
      done: hasSubmission,
      label: "Submit project",
      detail: hasSubmission ? "Packet ready for review" : "Repo, demo, and write-up",
      href: `/s/submit${q}`,
    },
    {
      done: hasSubmission,
      label: "Wait for review",
      detail: hasSubmission
        ? "Admins review on /admin — ranking is on quality, not commit counts"
        : "Available after you submit",
    },
  ];

  return (
    <section className={cardClass} aria-labelledby="workspace-progress-heading">
      <h3 id="workspace-progress-heading" className="verity-tag">
        Your path
      </h3>
      <ol className="mt-6 space-y-2">
        {steps.map((step, index) => {
          const number = index + 1;
          const inner = (
            <>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-ui text-[0.75rem] font-medium transition ${
                  step.done
                    ? "bg-[var(--verity-coral)] text-[var(--verity-dark)] shadow-[0_4px_16px_rgba(255,107,91,0.35)]"
                    : "border border-[var(--verity-card-border)] bg-[rgba(255,255,255,0.6)] text-[var(--verity-muted)]"
                }`}
                aria-hidden
              >
                {step.done ? "✓" : number}
              </span>
              <span className="min-w-0 flex-1 pt-0.5">
                <span className="block font-ui text-[0.875rem] font-medium text-[var(--verity-dark)]">
                  Step {number} · {step.label}
                </span>
                <span className="mt-0.5 block font-ui text-[0.8125rem] text-[var(--verity-muted)]">
                  {step.detail}
                </span>
              </span>
            </>
          );

          return (
            <li key={step.label} className="verity-step">
              <span className="verity-step-rule" aria-hidden>
                <span
                  className="verity-step-rule-fill"
                  style={{ transform: step.done ? "scaleX(1)" : undefined }}
                />
              </span>
              <div className="pt-3">
                {step.href ? (
                  <Link
                    href={step.href}
                    className="flex gap-3 rounded-[14px] px-1 py-1 outline-offset-2 transition hover:bg-[rgba(234,224,203,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--verity-coral)]"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex gap-3 px-1 py-1">{inner}</div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-6">
        <a
          href="/admin"
          target="_blank"
          rel="noopener noreferrer"
          className="font-ui text-[0.8125rem] font-medium text-[var(--verity-dark)] underline-offset-2 transition hover:text-[var(--verity-coral)] hover:underline"
        >
          What reviewers see →
        </a>
      </p>
    </section>
  );
}
