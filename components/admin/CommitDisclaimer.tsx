import { verityCard, verityEyebrow } from "@/components/admin/verity-styles";

export function CommitDisclaimer() {
  return (
    <div
      className={`${verityCard} px-5 py-4 sm:px-6 sm:py-5`}
      role="note"
      aria-label="Scoring policy"
    >
      <p className={verityEyebrow}>How we rank</p>
      <p className="mt-2 font-display text-[1.125rem] leading-snug tracking-[-0.01em] text-[var(--verity-ink)] sm:text-[1.25rem]">
        Commits are timeline context only —{" "}
        <span className="text-[var(--verity-ink-soft)]">not the score.</span>
      </p>
      <p className="mt-2 font-ui text-[0.8125rem] leading-relaxed text-[var(--verity-muted)]">
        Rank on demo quality, spec fit, and judgment vs the company brief. Commit
        history helps you see steady work over time; it does not replace the rubric.
      </p>
    </div>
  );
}
