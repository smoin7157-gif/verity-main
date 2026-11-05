export function formatShortDate(isoOrDate: string): string {
  const d = isoOrDate.includes("T") ? new Date(isoOrDate) : new Date(`${isoOrDate}T12:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

/** Client-only helper — never call during SSR / useState initializers. */
export function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Static server-safe deadline label (no "now" / countdown). */
export function formatDeadlineDue(deadlineIso: string): string {
  return `Due ${formatShortDate(deadlineIso)}`;
}
