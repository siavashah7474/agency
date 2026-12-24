import { ArrowLeft, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { Ask, PlannedEmail } from "@shared/desk";
import { btn, nameOf, Problem } from "./parts";
import { type Desk, useAction } from "./useDesk";

// Reading the emails behind one question, leaving some out, and approving the rest. The OK is
// tied to the text shown here: if an email changes meanwhile, the server refuses it.

export default function Review({ ask, askId, desk, onBack }: { ask?: Ask; askId: string; desk: Desk; onBack: () => void }) {
  const [emails, setEmails] = useState<PlannedEmail[]>();
  const [version, setVersion] = useState<string>();
  const [skip, setSkip] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<string>();
  const [loadError, setLoadError] = useState<string>();
  const { busy, error, run } = useAction();

  const { get } = desk;
  const load = useCallback(() => {
    setLoadError(undefined);
    get<{ emails: PlannedEmail[]; version: string }>(`/api/admin/desk/emails?ask=${encodeURIComponent(askId)}`)
      .then((r) => {
        setEmails(r.emails);
        setVersion(r.version);
        setOpen((o) => o ?? r.emails[0]?.id);
      })
      .catch((e) => setLoadError((e as Error).message));
  }, [get, askId]);
  useEffect(load, [load]);

  const chosen = (emails ?? []).filter((e) => !skip.has(e.id));
  const answer = async (value: "Approve" | "Don't send") => {
    const ok = await run(value, () => desk.act("/api/admin/desk/answer", { askId, answer: value, version, emailIds: chosen.map((e) => e.id) }));
    if (ok) onBack();
    else load();
  };
  const toggle = (id: string) =>
    setSkip((s) => {
      const next = new Set(s);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  const closed = !ask || !!ask.answer;
  return (
    <div className="mx-auto max-w-2xl px-4 pb-32 pt-3 sm:px-6 lg:pt-9">
      <button type="button" onClick={onBack} className="-ml-2 inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-[#2459d6]">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Today
      </button>
      <h1 className="mt-1 break-words font-['Poppins'] text-2xl font-semibold leading-tight">{ask?.title ?? "Emails"}</h1>
      {ask?.detail && <p className="mt-1.5 text-[15px] leading-relaxed text-[#56627a]">{ask.detail}</p>}
      <Problem>{loadError}</Problem>
      {!emails && !loadError && <p className="mt-6 text-sm text-[#56627a]" role="status">Loading the emails…</p>}

      <ul className="mt-5 space-y-2">
        {emails?.map((e) => {
          const out = skip.has(e.id);
          return (
            <li key={e.id} className="overflow-hidden rounded-2xl bg-white">
              <div className="flex items-center gap-1 pl-4 pr-2">
                {!closed && <input type="checkbox" checked={!out} onChange={() => toggle(e.id)} aria-label={`Send to ${e.business}`} className="h-5 w-5 shrink-0 accent-[#2459d6]" />}
                <button type="button" onClick={() => setOpen(open === e.id ? undefined : e.id)} aria-expanded={open === e.id} className="flex min-h-14 min-w-0 flex-1 items-center gap-3 py-2.5 pl-2 text-left">
                  <span className={`min-w-0 flex-1 ${out ? "opacity-50" : ""}`}>
                    <span className="block truncate text-[15px] font-semibold">{e.business}</span>
                    <span className="block truncate text-sm text-[#56627a]">{e.kind === "followup" ? "Follow-up: " : ""}{e.subject}</span>
                  </span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[#56627a] ${open === e.id ? "rotate-180" : ""}`} aria-hidden />
                </button>
              </div>
              {open === e.id && (
                <div className="border-t border-[#e3e9f3] px-4 py-4 text-sm leading-relaxed">
                  <p className="break-all text-[#56627a]">To {e.email}</p>
                  <p className="mt-1 font-semibold">{e.subject}</p>
                  <p className="mt-3 whitespace-pre-wrap break-words" lang={e.language ?? undefined}>{e.body}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {emails && (
        <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-20 border-t border-[#dde4f0] bg-white px-4 py-3 lg:bottom-0 lg:left-52">
          <div className="mx-auto max-w-2xl">
            {closed ? (
              <p className="text-sm">{ask?.answer ? `Already answered: ${ask.answer}.` : "This question is closed."}</p>
            ) : (
              <>
                <Problem>{error}</Problem>
                <div className={`flex gap-2 ${error ? "mt-3" : ""}`}>
                  <button type="button" disabled={!!busy || !chosen.length} onClick={() => answer("Approve")} className={`${btn.main} flex-[2]`}>
                    {busy === "Approve" ? "Saving…" : `Approve ${chosen.length} ${chosen.length === 1 ? "email" : "emails"}`}
                  </button>
                  <button type="button" disabled={!!busy} onClick={() => answer("Don't send")} className={`${btn.quiet} flex-1`}>Don't send</button>
                </div>
                <p className="mt-2 text-[13px] text-[#56627a]">{nameOf(ask.agentId)} sends them at the next run. You can undo until then.</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
