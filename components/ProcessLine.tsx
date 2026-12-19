"use client";
// The site's own moment: a line that draws with the scroll and joins the three steps,
// a coin dot lighting up at each station. Reduced motion: the line is drawn and all dots are on.
import { useEffect, useRef } from "react";

type Step = { title: string; text: string };

export default function ProcessLine({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the list's top reaches 85% of the screen, 1 when its bottom reaches 55%
      const start = vh * 0.85, end = vh * 0.55;
      const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
      el.style.setProperty("--p", p.toFixed(3));
      el.querySelectorAll<HTMLElement>("[data-at]").forEach((s) => s.classList.toggle("is-on", p >= Number(s.dataset.at)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <ol ref={ref} className="process" style={{ ["--p" as string]: 0 }}>
      <span className="process-track" aria-hidden="true"><span className="process-fill" /></span>
      {steps.map((s, i) => (
        <li key={s.title} className="process-step" data-at={(i / (steps.length - 1)) * 0.92}>
          <span className="process-dot" aria-hidden="true" />
          <span className="process-n num" aria-hidden="true">{i + 1}</span>
          <h3 className="h-sub">{s.title}</h3>
          <p className="muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
