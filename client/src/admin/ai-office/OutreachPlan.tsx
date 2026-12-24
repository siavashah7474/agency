import { ChevronDown, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { dayKey } from "./schedule";

// Atlas's email plan: who gets what, and when. Read from /api/admin/outreach (admin login).

export interface OutreachEmail {
  id: string;
  send_at: string;
  tz: string | null;
  kind: "new" | "followup";
  business: string;
  country: string | null;
  email: string | null;
  language: string | null;
  subject: string | null;
  note: string | null;
  body: string | null;
  status: "planned" | "waiting_ok" | "scheduled" | "sent" | "skipped" | "cancelled";
}

const STATUS: Record<OutreachEmail["status"], { label: string; cls: string }> = {
  planned: { label: "Planned", cls: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  waiting_ok: { label: "Needs your OK", cls: "bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200" },
  scheduled: { label: "Scheduled", cls: "bg-blue-50 text-blue-800 dark:bg-blue-500/15 dark:text-blue-200" },
  sent: { label: "Sent", cls: "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200" },
  skipped: { label: "Skipped", cls: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400" },
  cancelled: { label: "Cancelled", cls: "bg-red-50 text-red-800 dark:bg-red-500/15 dark:text-red-200" },
};

export function useOutreach(token?: string) {
  const [emails, setEmails] = useState<OutreachEmail[]>([]);
  const [error, setError] = useState<string>();
  useEffect(() => {
    if (!token) return;
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch("/api/admin/outreach", { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
        const json = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(json.message || `The server answered ${r.status}.`);
        if (alive) {
          setEmails(json.emails ?? []);
          setError(undefined);
        }
      } catch (e) {
        if (alive) setError((e as Error).message);
      }
    };
    load();
    const timer = window.setInterval(load, 60_000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [token]);
  return { emails, error };
}

const clock = (iso: string, timeZone?: string) => {
  try {
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date(iso));
  } catch {
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  }
};

export const emailsOn = (emails: OutreachEmail[], key: string) => emails.filter((e) => dayKey(new Date(e.send_at)) === key);

/** The box in a day's column; opens that day's list. */
export function OutreachBadge({ emails, open, onOpen }: { emails: OutreachEmail[]; open: boolean; onOpen: () => void }) {
  if (!emails.length) return null;
  const count = (s: OutreachEmail["status"]) => emails.filter((e) => e.status === s).length;
  const summary = (Object.keys(STATUS) as OutreachEmail["status"][])
    .filter((s) => count(s))
    .map((s) => `${count(s)} ${STATUS[s].label.toLowerCase()}`)
    .join(", ");
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-pressed={open}
      className={`mb-2 w-full rounded-lg border p-2 text-left ${open ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10" : "border-slate-200 bg-slate-50 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800/60"}`}
    >
      <span className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-900 dark:text-white">
        <Mail className="h-3.5 w-3.5" aria-hidden />
        {emails.length} {emails.length === 1 ? "email" : "emails"}
      </span>
      <span className="block text-[11px] leading-snug text-slate-600 dark:text-slate-400">{summary}</span>
    </button>
  );
}

/** Every email of one day: who, what, when. A row opens the full text. */
export function OutreachList({ title, emails }: { title: string; emails: OutreachEmail[] }) {
  const [open, setOpen] = useState<string>();
  return (
    <section className="mb-4 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900" aria-label={title}>
      <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
      <ul className="max-h-[420px] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
        {emails.map((e) => (
          <li key={e.id}>
            <button type="button" onClick={() => setOpen(open === e.id ? undefined : e.id)} aria-expanded={open === e.id} className="flex w-full items-start gap-3 py-2 text-left">
              <span className="w-24 shrink-0 font-mono text-[11px] leading-snug tabular-nums text-slate-500">
                {clock(e.send_at)} yours
                {e.tz && <span className="block">{clock(e.send_at, e.tz)} theirs</span>}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-medium text-slate-900 dark:text-white">
                  {e.business} <span className="font-normal text-slate-500">· {[e.country, e.kind === "new" ? "first email" : "follow-up"].filter(Boolean).join(" · ")}</span>
                </span>
                {(e.note || e.subject) && <span className="block text-[12px] leading-snug text-slate-600 dark:text-slate-400">{e.note || e.subject}</span>}
              </span>
              <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${STATUS[e.status].cls}`}>{STATUS[e.status].label}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 ${open === e.id ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {open === e.id && (
              <div className="mb-3 rounded-lg bg-slate-50 p-3 text-[12px] text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                <p>
                  <strong>To:</strong> {e.email || "not set yet"}
                  {e.language ? ` · ${e.language}` : ""}
                </p>
                <p className="mb-2">
                  <strong>Subject:</strong> {e.subject || "not written yet"}
                </p>
                <p className="whitespace-pre-wrap">{e.body || "The text isn't written yet."}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
