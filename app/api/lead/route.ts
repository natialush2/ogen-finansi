// POST /api/lead - receives a lead from lib/lead.ts.
// [OPEN DECISION] Where leads are stored is not decided yet (Supabase, Google Sheets, Vibe or email).
// Until then: with LEAD_WEBHOOK_URL set, the lead is forwarded there; in development it is printed to the console;
// in production without a destination it answers 503, so the browser keeps the lead in its outbox and offers WhatsApp.
// Never echo personal data back, and never log it in production.

const MAX = 20_000;

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > MAX) return Response.json({ ok: false }, { status: 413 });
  let lead: { id?: unknown; phone?: unknown; fields?: Record<string, unknown> };
  try {
    lead = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (typeof lead.id !== "string" || !/^[0-9a-f-]{36}$/i.test(lead.id)) return Response.json({ ok: false }, { status: 400 });
  if (typeof lead.phone !== "string" || !/^0\d{8,9}$/.test(lead.phone)) return Response.json({ ok: false }, { status: 422 });

  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: raw }).catch(() => null);
    return res && res.ok ? Response.json({ ok: true }) : Response.json({ ok: false }, { status: 502 });
  }
  if (process.env.NODE_ENV !== "production") {
    return Response.json({ ok: true, dev: true });
  }
  return Response.json({ ok: false }, { status: 503 });
}
