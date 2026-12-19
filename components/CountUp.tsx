"use client";
// A number that counts once when it enters the screen. The real value is in the HTML from the start
// (for search engines, screen readers and reduced motion); only the visible digits animate.
import { useEffect, useRef, useState } from "react";

export default function CountUp({ to, decimals = 0, from = 0, duration = 1100 }: { to: number; decimals?: number; from?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, Math.max(0, now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(from + (to - from) * eased);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      setVal(from);
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, from, duration]);
  const shown = (val ?? to).toFixed(decimals);
  return (
    <span ref={ref} className="num">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{to.toFixed(decimals)}</span>
    </span>
  );
}
