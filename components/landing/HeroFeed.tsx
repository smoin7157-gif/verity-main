"use client";

import { useEffect, useState } from "react";

const feedRows = [
  {
    mark: "01",
    title: "Join a real role cohort",
    detail: "Build the project a hiring startup actually needs",
  },
  {
    mark: "02",
    title: "Show proof, not a résumé",
    detail: "Ship work, share a demo, walk through your choices",
  },
  {
    mark: "03",
    title: "Get seen by the company",
    detail: "Top builders shortlist for interviews — quality over noise",
  },
];

export function HeroFeed() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [showCta, setShowCta] = useState(false);
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisibleCount(feedRows.length);
      setPulse(100);
      setShowCta(true);
      return;
    }

    const timers: number[] = [];
    feedRows.forEach((_, i) => {
      timers.push(window.setTimeout(() => setVisibleCount(i + 1), 340 + i * 260));
    });
    timers.push(
      window.setTimeout(() => {
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - t) ** 3;
          setPulse(Math.round(100 * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, 1000),
    );
    timers.push(window.setTimeout(() => setShowCta(true), 1600));

    const cycle = window.setInterval(() => {
      setActiveRow((r) => (r + 1) % feedRows.length);
    }, 2800);
    timers.push(cycle);

    return () => timers.forEach((id) => clearTimeout(id));
  }, []);

  return (
    <div className="verity-glass verity-hero-card verity-opportunity-card p-7">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="verity-tag verity-tag-coral mb-1.5">Why Verity</p>
          <p className="text-[17px] font-medium leading-snug text-[var(--verity-cream)]">
            Build skills. Prove them. Open doors.
          </p>
        </div>
        <span className="verity-pill-dark verity-pulse-soft shrink-0">Always on</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {feedRows.map((row, i) => (
          <div
            key={row.mark}
            className={`verity-feed-row verity-feed-row-live verity-opp-row ${
              i < visibleCount ? "is-in" : ""
            } ${i === activeRow && i < visibleCount ? "is-hot" : ""}`}
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="verity-opp-avatar" aria-hidden>
                {row.mark}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium text-[var(--verity-cream)]">
                  {row.title}
                </p>
                <p className="truncate text-[12px] text-[var(--verity-text-dim)]">{row.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[22px] flex items-end justify-between border-t border-white/18 pt-[18px]">
        <div>
          <p className="text-[12px] uppercase tracking-[0.1em] text-[var(--verity-mono-label)]">
            Your edge
          </p>
          <p className="mt-1 max-w-[200px] text-[14px] text-[var(--verity-text-dim)]">
            Ranked on real work — not keywords on a PDF
          </p>
        </div>
        <span className="verity-h verity-score-number text-[48px] tabular-nums leading-none">
          {pulse}
          <span className="text-[22px] text-[var(--verity-coral-soft)]">%</span>
        </span>
      </div>

      <div
        className={`verity-feed-row verity-rank-row mt-3.5 font-medium ${showCta ? "is-in" : ""}`}
        style={{ background: "var(--verity-coral)", color: "var(--verity-dark)" }}
      >
        <span>Path forward</span>
        <span>Learn → build → get hired</span>
      </div>
    </div>
  );
}
