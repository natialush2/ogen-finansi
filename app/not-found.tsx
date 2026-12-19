import Link from "next/link";
import { Anchor } from "@/lib/brand";

export default function NotFound() {
  return (
    <main id="main" className="wrap section" style={{ minHeight: "70svh", display: "grid", alignContent: "center", gap: 20 }}>
      <Anchor size={56} className="accent" />
      <h1 className="h-title">העמוד הזה לא נמצא<span className="dot" aria-hidden="true" /></h1>
      <p className="muted measure">אולי הקישור ישן, או שהעמוד עוד בבנייה. מכאן אפשר לחזור לדף הבית או להשאיר פרטים לשיחת היכרות.</p>
      <p style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <Link href="/" className="btn">לדף הבית <span className="ar" aria-hidden="true">←</span></Link>
        <Link href="/#lead-form" className="btn btn-ghost">לשיחת היכרות</Link>
      </p>
    </main>
  );
}
