import {
  verityCard,
  verityEyebrow,
  verityPrimaryBtn,
  veritySecondaryBtn,
} from "@/components/admin/verity-styles";

type HiringPacketCardProps = {
  rank: number;
  name: string;
  demoUrl: string;
  repoUrl: string;
  score: number;
  bullets: string[];
};

export function HiringPacketCard({
  rank,
  name,
  demoUrl,
  repoUrl,
  score,
  bullets,
}: HiringPacketCardProps) {
  return (
    <article
      className={`${verityCard} p-6 transition hover:bg-white/80 sm:p-7`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--verity-ink)] font-ui text-[0.875rem] font-semibold text-[var(--verity-ink)]"
            aria-label={`Rank ${rank}`}
          >
            {rank}
          </div>
          <div>
            <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-[var(--verity-ink)]">
              {name}
            </h2>
            <p className="mt-1 font-ui text-[0.8125rem] text-[var(--verity-muted)]">
              Verity score{" "}
              <span className="font-semibold text-[var(--verity-ink)]">
                {score}/100
              </span>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={verityPrimaryBtn}
          >
            View demo
          </a>
          <a href={repoUrl} target="_blank" rel="noopener noreferrer" className={veritySecondaryBtn}>
            Repository
          </a>
        </div>
      </div>

      <div className="mt-6 border-t border-[var(--verity-line)] pt-5">
        <p className={verityEyebrow}>Reviewer summary</p>
        <ul className="mt-3 space-y-2.5">
          {bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex gap-3 font-ui text-[0.8125rem] leading-relaxed text-[var(--verity-ink-soft)]"
            >
              <span
                className="mt-2 h-px w-3 shrink-0 bg-[var(--verity-ink-soft)]"
                aria-hidden
              />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
