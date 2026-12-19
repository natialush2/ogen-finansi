"use client";
// doctor-ok: type.preloader - personal-brand service site; branded (the anchor), max 1.2s, once per visit, off with reduced motion and without JS
// Branded loader: the anchor symbol, at most 1.2s, once per visit. Skipped with reduced motion.
// Time-based (setTimeout), so a hidden tab cannot freeze it (bugs.md, loader).
import { useEffect, useState } from "react";
import { Anchor } from "@/lib/brand";

export default function Loader() {
  const [state, setState] = useState<"on" | "out" | "off">("on");
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("ogen-loader") === "1";
      sessionStorage.setItem("ogen-loader", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setState("off");
      return;
    }
    const t1 = setTimeout(() => setState("out"), 850);
    const t2 = setTimeout(() => setState("off"), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (state === "off") return null;
  return (
    <div className={`loader${state === "out" ? " is-out" : ""}`} aria-hidden="true">
      <Anchor size={64} className="loader-mark" />
      <span className="loader-line" />
    </div>
  );
}
