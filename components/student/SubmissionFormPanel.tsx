"use client";

import { useEffect, useState } from "react";
import { SecondaryLink, SubmitButton } from "./buttons";
import { formatDateTime } from "./format";
import { StatusBadge } from "./StatusBadge";
import { StudentCard } from "./StudentCard";
import {
  isValidHttpUrl,
  loadLocalSubmission,
  saveLocalSubmission,
  type DemoSubmission,
} from "./storage";
import { cardTitleClass, demoNoteClass, errorClass, inputClass, labelClass, textLinkClass } from "./styles";

interface SubmissionFormPanelProps {
  enrollmentId: string;
  personaQuery?: string;
}

export function SubmissionFormPanel({
  enrollmentId,
  personaQuery = "",
}: SubmissionFormPanelProps) {
  const [repoUrl, setRepoUrl] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ repoUrl?: string; demoUrl?: string; notes?: string }>({});
  const [confirmed, setConfirmed] = useState<DemoSubmission | null>(null);

  useEffect(() => {
    setConfirmed(loadLocalSubmission(enrollmentId));
  }, [enrollmentId]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!repoUrl.trim()) {
      next.repoUrl = "Repository URL is required.";
    } else if (!isValidHttpUrl(repoUrl)) {
      next.repoUrl = "Enter a valid http(s) repository URL.";
    }
    if (!demoUrl.trim()) {
      next.demoUrl = "Demo URL is required.";
    } else if (!isValidHttpUrl(demoUrl)) {
      next.demoUrl = "Enter a valid http(s) demo URL.";
    }
    if (!notes.trim()) {
      next.notes = "Write-up is required — a few sentences on decisions and tradeoffs.";
    } else if (notes.trim().length < 20) {
      next.notes = "Add a bit more context for reviewers (about 20+ characters).";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload: DemoSubmission = {
      repoUrl: repoUrl.trim(),
      demoUrl: demoUrl.trim(),
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };
    saveLocalSubmission(enrollmentId, payload);
    setConfirmed(payload);
  }

  if (confirmed) {
    return (
      <StudentCard>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className={`${cardTitleClass} normal-case tracking-normal`}>Submission received</h2>
          <StatusBadge status="submitted" />
        </div>
        <p
          className="mt-3 rounded-xl border border-[var(--verity-line)] bg-[var(--verity-header)] px-4 py-3 font-ui text-[0.875rem] font-medium text-[var(--verity-ink)]"
          role="status"
        >
          Packet saved for this browser session ({formatDateTime(confirmed.submittedAt)}). Next: wait for
          review.
        </p>
        <dl className="mt-8 space-y-5">
          <div>
            <dt className={cardTitleClass}>Repository</dt>
            <dd className="mt-1.5">
              <a href={confirmed.repoUrl} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                {confirmed.repoUrl}
              </a>
            </dd>
          </div>
          <div>
            <dt className={cardTitleClass}>Live demo</dt>
            <dd className="mt-1.5">
              <a href={confirmed.demoUrl} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                {confirmed.demoUrl}
              </a>
            </dd>
          </div>
          <div>
            <dt className={cardTitleClass}>Write-up</dt>
            <dd className="mt-1.5 font-ui text-[0.9375rem] text-[var(--verity-ink-soft)]">{confirmed.notes}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <SecondaryLink href={`/s${personaQuery}`}>Back to home</SecondaryLink>
          <a
            href="/admin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--verity-line)] px-6 py-3 font-ui text-[0.875rem] font-medium text-[var(--verity-ink)] transition hover:bg-[var(--verity-header)]"
          >
            What reviewers see
          </a>
        </div>
      </StudentCard>
    );
  }

  return (
    <StudentCard
      title="Final submission"
      description="Share repo, demo, and a short narrative of your approach."
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="repo-url" className={labelClass}>
            Repository URL
          </label>
          <input
            id="repo-url"
            name="repoUrl"
            type="url"
            inputMode="url"
            autoComplete="url"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            aria-invalid={Boolean(errors.repoUrl)}
            aria-describedby={errors.repoUrl ? "repo-url-error" : undefined}
            className={`${inputClass} ${errors.repoUrl ? "border-[#8b2e2e]" : ""}`}
            placeholder="https://github.com/you/project"
          />
          {errors.repoUrl ? (
            <p id="repo-url-error" className={errorClass} role="alert">
              {errors.repoUrl}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="demo-url" className={labelClass}>
            Demo URL
          </label>
          <input
            id="demo-url"
            name="demoUrl"
            type="url"
            inputMode="url"
            autoComplete="url"
            value={demoUrl}
            onChange={(e) => setDemoUrl(e.target.value)}
            aria-invalid={Boolean(errors.demoUrl)}
            aria-describedby={errors.demoUrl ? "demo-url-error" : undefined}
            className={`${inputClass} ${errors.demoUrl ? "border-[#8b2e2e]" : ""}`}
            placeholder="https://your-demo.example"
          />
          {errors.demoUrl ? (
            <p id="demo-url-error" className={errorClass} role="alert">
              {errors.demoUrl}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="submit-notes" className={labelClass}>
            Write-up
          </label>
          <textarea
            id="submit-notes"
            name="notes"
            rows={5}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? "submit-notes-error" : undefined}
            className={`${inputClass} ${errors.notes ? "border-[#8b2e2e]" : ""}`}
            placeholder="What should reviewers know about your implementation?"
          />
          {errors.notes ? (
            <p id="submit-notes-error" className={errorClass} role="alert">
              {errors.notes}
            </p>
          ) : null}
        </div>
        <SubmitButton>Submit project</SubmitButton>
      </form>
      <p className={`mt-5 ${demoNoteClass}`}>
        Demo mode — building persona submissions use sessionStorage for this enrollment.
      </p>
    </StudentCard>
  );
}
