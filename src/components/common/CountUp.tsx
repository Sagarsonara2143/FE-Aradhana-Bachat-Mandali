"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  value: number;
  format?: (n: number) => string;
  durationMs?: number;
};

// Animates a number from its previous value up to `value` (easeOutCubic).
// Respects prefers-reduced-motion by jumping straight to the final value.
export function CountUp({ value, format = (n) => String(n), durationMs = 900 }: CountUpProps) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const from = fromRef.current;
    if (reduce || from === value) {
      setDisplay(value);
      fromRef.current = value;
      return;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (value - from) * eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        fromRef.current = value;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, durationMs]);

  return <>{format(Math.round(display))}</>;
}
