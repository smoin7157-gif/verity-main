"use client";

import { useEffect, useRef, type ReactNode } from "react";

type StudentRevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

export function StudentReveal({ children, className = "", delayMs = 0 }: StudentRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (delayMs > 0) {
      el.style.transitionDelay = `${delayMs}ms`;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs]);

  return (
    <div ref={ref} className={`verity-reveal ${className}`}>
      {children}
    </div>
  );
}
