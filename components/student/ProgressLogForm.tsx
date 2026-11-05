"use client";

import { useEffect, useId, useState } from "react";
import { SubmitButton } from "./buttons";
import { todayIsoDate } from "./format";
import { appendLocalProgressLog } from "./storage";
import { StudentCard } from "./StudentCard";
import { demoNoteClass, errorClass, inputClass, labelClass } from "./styles";

interface ProgressLogFormProps {
  enrollmentId: string;
  onAdded?: () => void;
}

export function ProgressLogForm({ enrollmentId, onAdded }: ProgressLogFormProps) {
  const formId = useId();
  const [date, setDate] = useState("");
  const [summary, setSummary] = useState("");
  const [hours, setHours] = useState("");
  const [blockers, setBlockers] = useState("");
  const [errors, setErrors] = useState<{ date?: string; summary?: string; hours?: string }>({});
  const [success, setSuccess] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    setDate(todayIsoDate());
  }, []);

  function validate() {
    const nextErrors: { date?: string; summary?: string; hours?: string } = {};
    if (!date) {
      nextErrors.date = "Choose a date for this update.";
    }
    if (!summary.trim()) {
      nextErrors.summary = "Add a short summary of what you shipped.";
    } else if (summary.trim().length < 8) {
      nextErrors.summary = "Give a bit more detail (at least a short sentence).";
    }
    if (hours.trim()) {
      const parsedHours = Number(hours);
      if (Number.isNaN(parsedHours) || parsedHours < 0 || parsedHours > 24) {
        nextErrors.hours = "Hours must be between 0 and 24.";
      }
    }
    return nextErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const parsedHours = hours.trim() ? Number(hours) : 0;
    appendLocalProgressLog({
      enrollmentId,
      date,
      summary: summary.trim(),
      hours: parsedHours,
      blockers: blockers.trim() || undefined,
    });
    onAdded?.();
    setSummary("");
    setHours("");
    setBlockers("");
    setTouched(false);
    setErrors({});
    setSuccess("Progress logged — saved for this browser session.");
    window.setTimeout(() => setSuccess(null), 6000);
  }

  const summaryInvalid = Boolean(errors.summary);
  const hoursInvalid = Boolean(errors.hours);
  const dateInvalid = Boolean(errors.date);

  return (
    <StudentCard
      title="Add today's update"
      description="Short entries beat long essays. Be specific about what shipped."
    >
      {success ? (
        <p
          className="mb-5 rounded-[14px] border border-[var(--verity-card-border)] bg-[var(--verity-pill)] px-4 py-3 font-ui text-[0.875rem] font-medium text-[var(--verity-dark)]"
          role="status"
          aria-live="polite"
        >
          {success}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate aria-describedby={`${formId}-hint`}>
        <div>
          <label htmlFor="log-date" className={labelClass}>
            Date
          </label>
          <input
            id="log-date"
            name="date"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (touched) setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            aria-invalid={dateInvalid}
            aria-describedby={dateInvalid ? "log-date-error" : undefined}
            className={`${inputClass} max-w-xs ${dateInvalid ? "border-[#8b2e2e]" : ""}`}
            required
          />
          {dateInvalid ? (
            <p id="log-date-error" className={errorClass} role="alert">
              {errors.date}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="log-summary" className={labelClass}>
            Summary <span className="text-[var(--verity-muted)]">*</span>
          </label>
          <input
            id="log-summary"
            name="summary"
            type="text"
            value={summary}
            onChange={(e) => {
              setSummary(e.target.value);
              if (touched) setErrors((prev) => ({ ...prev, summary: undefined }));
            }}
            aria-invalid={summaryInvalid}
            aria-describedby={summaryInvalid ? "log-summary-error" : undefined}
            className={`${inputClass} ${summaryInvalid ? "border-[#8b2e2e]" : ""}`}
            placeholder="What did you ship or learn today?"
          />
          {summaryInvalid ? (
            <p id="log-summary-error" className={errorClass} role="alert">
              {errors.summary}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="log-hours" className={labelClass}>
            Hours <span className="font-normal text-[var(--verity-muted)]">(optional)</span>
          </label>
          <input
            id="log-hours"
            name="hours"
            type="number"
            min={0}
            max={24}
            step={0.5}
            value={hours}
            onChange={(e) => {
              setHours(e.target.value);
              if (touched) setErrors((prev) => ({ ...prev, hours: undefined }));
            }}
            aria-invalid={hoursInvalid}
            aria-describedby={hoursInvalid ? "log-hours-error" : undefined}
            className={`${inputClass} max-w-[8rem] ${hoursInvalid ? "border-[#8b2e2e]" : ""}`}
          />
          {hoursInvalid ? (
            <p id="log-hours-error" className={errorClass} role="alert">
              {errors.hours}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="log-blockers" className={labelClass}>
            Blockers <span className="font-normal text-[var(--verity-muted)]">(optional)</span>
          </label>
          <textarea
            id="log-blockers"
            name="blockers"
            rows={3}
            value={blockers}
            onChange={(e) => setBlockers(e.target.value)}
            className={inputClass}
            placeholder="Anything slowing you down?"
          />
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <SubmitButton>Add log entry</SubmitButton>
        </div>
      </form>
      <p id={`${formId}-hint`} className={`mt-5 ${demoNoteClass}`}>
        Demo mode — new logs live in sessionStorage until you close the browser tab.
      </p>
    </StudentCard>
  );
}
