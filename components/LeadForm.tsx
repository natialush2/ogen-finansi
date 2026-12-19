"use client";
// The lead form: name, phone, topic (chips, not a select), consent. Save first, then /thanks.
// Errors say how to fix them; the phone accepts any common Israeli format (lib/lead.ts).
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { buildLead, phoneError, submitLead, waLink, waText } from "@/lib/lead";
import { PREVIEW } from "@/lib/base";
import { CONSENT, SITE } from "@/lib/content";

const TOPICS = ["עסק או חברה", "משפחה", "משכנתא ומימון"] as const;

export default function LeadForm({ form = "home" }: { form?: string }) {
  const router = useRouter();
  const id = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState<string>("");
  const [agree, setAgree] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [failMsg, setFailMsg] = useState("");

  function validate() {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "חסר שם, כדי שנדע למי לחזור.";
    const pe = phoneError(phone);
    if (!phone.trim()) e.phone = "חסר מספר טלפון, כדי שנוכל לחזור אליכם.";
    else if (pe) e.phone = pe;
    if (!agree) e.agree = "צריך לסמן את האישור, כדי שנוכל לחזור אליכם.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const lead = buildLead({ form, fields: { name, phone, topic }, consent: CONSENT, trap });
    if (PREVIEW && lead) {
      // static preview has no server: hand the lead over in WhatsApp instead
      window.open(waLink(SITE.whatsapp, waText(lead)), "_blank", "noopener,noreferrer");
      setStatus("failed");
      setFailMsg("בגרסת התצוגה הטופס לא שומר פניות, ולכן הן נשלחות בוואטסאפ.");
      return;
    }
    const res = await submitLead(lead);
    if (res.ok) {
      setStatus("done");
      setTimeout(() => router.push(`/thanks?src=form&ref=${res.id.replace(/-/g, "").slice(0, 8)}`), 500);
    } else {
      setStatus("failed");
      setFailMsg(res.message);
    }
  }

  const err = (k: string) => (errors[k] ? <span id={`${id}-${k}-err`} className="field-msg">{errors[k]}</span> : null);

  return (
    <form className="lead-form" noValidate onSubmit={onSubmit} aria-describedby={`${id}-note`}>
      <div className="field-row">
        <label className="field" htmlFor={`${id}-name`}>
          <span>שם מלא</span>
          <input id={`${id}-name`} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
          {err("name")}
        </label>
        <label className="field" htmlFor={`${id}-phone`}>
          <span>טלפון</span>
          <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={phone}
            onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined} />
          {err("phone")}
        </label>
      </div>

      <fieldset className="chips-set">
        <legend>על מה נדבר? <span className="muted">(לא חובה)</span></legend>
        <div className="chips">
          {TOPICS.map((t) => (
            <label key={t} className="chip">
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* honeypot: hidden from people and from assistive tech */}
      <div className="hp" aria-hidden="true">
        <label>חברה<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
      </div>

      <label className="consent" htmlFor={`${id}-agree`}>
        <input id={`${id}-agree`} type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)}
          aria-invalid={!!errors.agree} aria-describedby={errors.agree ? `${id}-agree-err` : undefined} />
        <span>קראתי את <Link href="/privacy">מדיניות הפרטיות</Link> ומסכים/ה שיחזרו אליי</span>
      </label>
      {err("agree")}

      <button type="submit" className="btn submit" disabled={status === "sending" || status === "done"}>
        {status === "idle" || status === "failed" ? <>לחזרה טלפונית <span className="ar">←</span></> : null}
        {status === "sending" ? <><StatusMark state="wait" /> שולחים…</> : null}
        {status === "done" ? <><StatusMark state="ok" /> קיבלנו</> : null}
      </button>

      <p id={`${id}-note`} className="form-note">שיחת ההיכרות ללא עלות וללא התחייבות.</p>
      <div role="status" aria-live="polite" className="form-status">
        {status === "failed" && (
          <p>
            {failMsg}{" "}
            <a href={waLink(SITE.whatsapp, `היי נתנאל, ניסיתי להשאיר פרטים באתר. שמי ${name}`)} target="_blank" rel="noopener noreferrer">לכתוב בוואטסאפ</a>
          </p>
        )}
      </div>
    </form>
  );
}

/** A waiting mark that turns into a check (motion map: form). */
function StatusMark({ state }: { state: "wait" | "ok" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className={`status-mark is-${state}`}>
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" className="sm-ring" />
      <path d="M6 10.5l2.6 2.6L14 7.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="sm-check" />
    </svg>
  );
}
