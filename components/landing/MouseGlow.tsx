"use client";

import { useEffect, useRef } from "react";

const SPARK_COUNT = 10;

export function MouseGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const pos = useRef({ x: -400, y: -400 });
  const target = useRef({ x: -400, y: -400 });
  const raf = useRef<number | null>(null);
  const visible = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !finePointer) return;

    const glow = glowRef.current;
    const layer = layerRef.current;
    if (!glow || !layer) return;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!visible.current) {
        visible.current = true;
        glow.style.opacity = "1";
        pos.current.x = e.clientX;
        pos.current.y = e.clientY;
      }
    };

    const onLeave = () => {
      visible.current = false;
      glow.style.opacity = "0";
    };

    const spawnSparks = (x: number, y: number) => {
      const burst = document.createElement("div");
      burst.className = "verity-spark-burst";
      burst.style.left = `${x}px`;
      burst.style.top = `${y}px`;

      const flash = document.createElement("span");
      flash.className = "verity-spark-flash";
      burst.appendChild(flash);

      for (let i = 0; i < SPARK_COUNT; i++) {
        const spark = document.createElement("span");
        const angle = (Math.PI * 2 * i) / SPARK_COUNT + (Math.random() - 0.5) * 0.45;
        const distance = 28 + Math.random() * 42;
        const size = 2.5 + Math.random() * 3.5;
        const duration = 620 + Math.random() * 320;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const rotate = Math.random() * 180 - 90;

        spark.className = "verity-spark";
        spark.style.setProperty("--sx", `${dx.toFixed(1)}px`);
        spark.style.setProperty("--sy", `${dy.toFixed(1)}px`);
        spark.style.setProperty("--sr", `${rotate.toFixed(1)}deg`);
        spark.style.setProperty("--sd", `${duration}ms`);
        spark.style.width = `${size}px`;
        spark.style.height = `${size * (1.4 + Math.random())}px`;
        if (Math.random() > 0.55) spark.classList.add("is-dot");
        burst.appendChild(spark);
      }

      layer.appendChild(burst);
      window.setTimeout(() => burst.remove(), 1100);
    };

    const onClick = (e: MouseEvent) => {
      // Ignore non-primary button
      if (e.button !== 0) return;
      spawnSparks(e.clientX, e.clientY);
    };

    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;
      glow.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onClick);
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onClick);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="verity-mouse-glow" aria-hidden />
      <div ref={layerRef} className="verity-spark-layer" aria-hidden />
    </>
  );
}
