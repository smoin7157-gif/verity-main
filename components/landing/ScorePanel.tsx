"use client";

import { useEffect, useRef, useState } from "react";

const bars = [
  { label: "Substance", value: 90, tone: "cream" as const },
  { label: "Relevance to brief", value: 84, tone: "cream" as const },
  { label: "Code quality", value: 79, tone: "coral" as const },
];

const TARGETS = bars.map((b) => b.value);

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function ScorePanel() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(false);
  const [score, setScore] = useState(0);
  const [widths, setWidths] = useState([0, 0, 0]);
  const [shown, setShown] = useState([0, 0, 0]);
  const [hovering, setHovering] = useState(false);
  const widthsRef = useRef([0, 0, 0]);
  const scoreRef = useRef(0);
  const barRaf = useRef<number | null>(null);
  const scoreRaf = useRef<number | null>(null);
  const busy = useRef(false);

  const animateBars = (from: number[], to: number[], duration: number) =>
    new Promise<void>((resolve) => {
      if (barRaf.current) cancelAnimationFrame(barRaf.current);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        widthsRef.current = to;
        setWidths(to);
        setShown(to.map((v) => Math.round(v)));
        resolve();
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const e = easeOutCubic(t);
        const next = to.map((v, i) => from[i]! + (v - from[i]!) * e);
        widthsRef.current = next;
        setWidths(next);
        setShown(next.map((v) => Math.round(v)));
        if (t < 1) barRaf.current = requestAnimationFrame(tick);
        else resolve();
      };
      barRaf.current = requestAnimationFrame(tick);
    });

  const animateScore = (from: number, to: number, duration: number) =>
    new Promise<void>((resolve) => {
      if (scoreRaf.current) cancelAnimationFrame(scoreRaf.current);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        scoreRef.current = to;
        setScore(to);
        resolve();
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const next = Math.round(from + (to - from) * easeOutCubic(t));
        scoreRef.current = next;
        setScore(next);
        if (t < 1) scoreRaf.current = requestAnimationFrame(tick);
        else resolve();
      };
      scoreRaf.current = requestAnimationFrame(tick);
    });

  const playIntro = async () => {
    await Promise.all([
      animateBars([0, 0, 0], TARGETS, 1000),
      animateScore(0, 86, 1000),
    ]);
  };

  const recalibrate = async () => {
    if (!on || busy.current) return;
    busy.current = true;
    setHovering(true);
    const dipped = TARGETS.map((v) => Math.max(12, v - (10 + Math.random() * 12)));
    await animateBars(widthsRef.current, dipped, 240);
    await Promise.all([
      animateBars(dipped, TARGETS, 780),
      animateScore(scoreRef.current, 86, 780),
    ]);
    busy.current = false;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setOn(true);
        void playIntro();
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (barRaf.current) cancelAnimationFrame(barRaf.current);
      if (scoreRaf.current) cancelAnimationFrame(scoreRaf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      className={`verity-glass verity-score-panel p-8 ${on ? "is-on" : ""} ${hovering ? "is-hover" : ""}`}
      onMouseEnter={() => {
        void recalibrate();
      }}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="flex items-end justify-between">
        <span className="font-mono-ui text-[12px] text-[var(--verity-mono-label)]">
          YOUR SCORE TODAY
        </span>
        <span className="verity-h verity-score-live text-[64px] tabular-nums">{score}</span>
      </div>
      <div className="mt-[22px] flex flex-col gap-4">
        {bars.map((bar, i) => (
          <div key={bar.label} className="verity-metric-row">
            <div className="flex justify-between text-[15px]">
              <span>{bar.label}</span>
              <span className="font-mono-ui tabular-nums">{shown[i]}</span>
            </div>
            <div className="verity-bar-track mt-[7px]">
              <div
                className={`verity-bar-fill h-full rounded-full ${
                  bar.tone === "coral" ? "is-coral" : "is-cream"
                }`}
                style={{ width: `${widths[i]}%` }}
              >
                <span className="verity-bar-sheen" aria-hidden />
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mb-0 mt-[22px] text-[15px] text-[var(--verity-text-dim)]">
        Tip: add input validation to your API route to lift quality.
      </p>
    </div>
  );
}
