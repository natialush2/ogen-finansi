"use client";
import { asset } from "@/lib/base";
// Header: where am I, where to go, and the button. Open menu on desktop; a dialog menu on phones.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap header-row">
        <Link href="/" className="header-logo" aria-label="עוגן פיננסי, לדף הבית">
          <Image src={asset("/brand/primary.svg")} alt="עוגן פיננסי" width={190} height={34} preload />
        </Link>
        <nav aria-label="ראשי" className="header-nav">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <a href="#lead-form" className="btn btn-sm header-cta" data-cta="header">לשיחת היכרות</a>
        <button
          ref={btnRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "סגירת התפריט" : "פתיחת התפריט"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
            {open ? (
              <path d="M3 1l14 12M17 1L3 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M1 2h18M1 7h18M1 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`} inert={!open}>
        <nav aria-label="ראשי, טלפון" className="wrap">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
          ))}
          <a href="#lead-form" className="btn" onClick={() => setOpen(false)}>לשיחת היכרות קצרה <span className="ar">←</span></a>
        </nav>
      </div>
    </header>
  );
}
