import { ArrowLeft, ChevronDown, Copy, ExternalLink, Plus, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type Client, CLIENT_STATUSES, type ClientStatus, type DeskData, type PlannedEmail } from "@shared/desk";
import { btn, dayLabel, field, GROUPS, type GroupId, inGroup, type MarketId, marketOf, MARKETS, Problem, shortDate, statusLabel, StatusTag } from "./parts";
import { type Desk, useAction } from "./useDesk";

// Clients: the CRM. Atlas and Sia both write in it. A list on phones that opens one client at a
// time; list and client side by side on computers.

const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const line = (c: Client) => (c.nextFollowUp ? `Follow up ${shortDate(c.nextFollowUp)}` : c.lastContact ? `Last email ${shortDate(c.lastContact)}` : "Not contacted yet");
const place = (c: Client) => [c.sector, c.city || c.country].filter(Boolean).join(", ");

export default function Clients({ data, desk, group, onGroup, openId, onOpen }: { data: DeskData; desk: Desk; group: GroupId; onGroup: (g: GroupId) => void; openId?: string; onOpen: (id?: string) => void }) {
  const { clients, enquiries } = data;
  const [q, setQ] = useState("");
  const [market, setMarket] = useState<MarketId>("all");
  const [adding, setAdding] = useState(false);
  const today = localToday();

  const needle = q.trim().toLocaleLowerCase("en");
  const found = clients.filter((c) => !needle || `${c.business} ${c.city ?? ""} ${c.country ?? ""} ${c.sector ?? ""} ${c.email ?? ""}`.toLocaleLowerCase("en").includes(needle));
  const inMarket = (c: Client, m: MarketId) => m === "all" || (marketOf(c.country) ?? "other") === m;
  const mine = found.filter((c) => inMarket(c, market));
  const others = clients.some((c) => inMarket(c, "other"));
  const shown = mine
    .filter((c) => inGroup(c.status, group))
    .sort((a, b) => (a.nextFollowUp ?? "9").localeCompare(b.nextFollowUp ?? "9") || b.fit - a.fit || a.business.localeCompare(b.business));
  const forms = enquiries.filter((e) => !needle || `${e.name} ${e.email} ${e.message ?? ""}`.toLocaleLowerCase("en").includes(needle));
  const open = clients.find((c) => c.id === openId);

  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabs.current;
    const on = row?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (row && on) row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  }, [group, openId]);

  const tab = (id: GroupId, label: string, n: number) => (
    <button key={id} type="button" aria-pressed={group === id} onClick={() => onGroup(id)} className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm font-medium ${group === id ? "bg-[#14213d] text-white" : "text-[#3b4761] hover:bg-white"}`}>
      {label} <span className={`tabular-nums ${group === id ? "text-white/75" : "text-[#6b7790]"}`}>{n}</span>
    </button>
  );

  return (
    <div className="lg:grid lg:h-dvh lg:grid-cols-[minmax(0,1fr)_420px]">
      <div className={`${open || adding ? "hidden lg:block" : ""} lg:overflow-y-auto`}>
        <div className="px-4 pt-6 sm:px-6 lg:pt-10">
          <div className="flex items-center justify-between gap-3">
            <h1 className="font-['Poppins'] text-[26px] font-semibold leading-tight tracking-[-0.01em] sm:text-3xl">Clients</h1>
            <button type="button" onClick={() => { onOpen(undefined); setAdding(true); }} className={`${btn.quiet} gap-1.5 px-3`}><Plus className="h-4 w-4" aria-hidden /> Add client</button>
          </div>
          <label className="relative mt-4 block">
            <span className="sr-only">Search clients</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#56627a]" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Name, city, country or type" className={`${field} h-11 pl-9 placeholder:text-[#6b7790]`} />
          </label>
        </div>

        {group !== "enquiries" && (
          <div className="mt-3 flex gap-5 overflow-x-auto border-b border-[#d5dded] px-4 [scrollbar-width:none] sm:px-6" role="group" aria-label="Market">
            {MARKETS.filter((m) => m.id !== "other" || others).map((m) => (
              <button key={m.id} type="button" aria-pressed={market === m.id} onClick={() => setMarket(m.id)} className={`-mb-px inline-flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 text-sm font-medium ${market === m.id ? "border-[#2459d6] text-[#2459d6]" : "border-transparent text-[#3b4761] hover:text-[#14213d]"}`}>
                {m.label} <span className="tabular-nums text-[#6b7790]">{found.filter((c) => inMarket(c, m.id)).length}</span>
              </button>
            ))}
          </div>
        )}

        <div className="sticky top-0 z-10 mt-1.5 bg-[#f1f4fa]">
          <div ref={tabs} className="relative flex gap-1 overflow-x-auto px-4 py-1.5 [scrollbar-width:none] sm:px-6" role="group" aria-label="Show">
            {GROUPS.map((g) => tab(g.id, g.id === "waiting" ? "Waiting" : g.label, mine.filter((c) => inGroup(c.status, g.id)).length))}
            {tab("enquiries", "From website", forms.length)}
          </div>
        </div>

        {group === "enquiries" ? (
          forms.length === 0 ? (
            <Empty>{needle ? "No message matches. Clear the search." : "Messages from the forms on webimot.com show up here."}</Empty>
          ) : (
            <ul className="mx-4 mb-10 mt-2 divide-y divide-[#e3e9f3] overflow-hidden rounded-2xl bg-white sm:mx-6">
              {forms.map((e) => (
                <li key={e.key} className="px-4 py-3.5 text-sm leading-relaxed">
                  <p className="flex items-baseline justify-between gap-3"><span className="min-w-0 truncate text-[15px] font-semibold">{e.name}</span><span className="shrink-0 text-[13px] text-[#56627a]">{e.done ? "Done, " : ""}{dayLabel(e.at)}</span></p>
                  {(e.topic || e.message) && <p className="mt-1 whitespace-pre-wrap break-words text-[#3b4761]">{[e.topic, e.message].filter(Boolean).join("\n")}</p>}
                  <p className="mt-1.5 flex flex-wrap gap-x-4">
                    <a href={`mailto:${encodeURIComponent(e.email)}`} className="inline-flex min-h-11 items-center break-all font-semibold text-[#2459d6]">{e.email}</a>
                    {e.phone && <a href={`tel:${e.phone.replace(/[^+\d]/g, "")}`} className="inline-flex min-h-11 items-center font-semibold text-[#2459d6]">{e.phone}</a>}
                  </p>
                </li>
              ))}
            </ul>
          )
        ) : shown.length === 0 ? (
          <Empty>{needle ? "No client matches. Clear the search or choose All." : clients.length === 0 ? "No clients yet. They appear after Atlas syncs his list, or add one yourself." : market !== "all" && !clients.some((c) => inMarket(c, market)) ? "No clients in this market yet." : group === "interested" ? "Nobody has said yes so far. When a client replies with interest, they show up here." : "No clients here right now."}</Empty>
        ) : (
          <ul className="mx-4 mb-10 mt-2 divide-y divide-[#e3e9f3] overflow-hidden rounded-2xl bg-white sm:mx-6">
            {shown.map((c) => {
              const late = c.status === "Sent" && !!c.nextFollowUp && c.nextFollowUp < today;
              return (
                <li key={c.id}>
                  <button type="button" onClick={() => { setAdding(false); onOpen(c.id); }} aria-current={openId === c.id || undefined} className={`w-full px-4 py-3 text-left hover:bg-[#f6f8fc] ${openId === c.id ? "lg:bg-[#e8effe]" : ""}`}>
                    <span className="flex items-center gap-3">
                      <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{c.business}</span>
                      <StatusTag status={c.status} />
                    </span>
                    <span className="mt-1 flex items-baseline gap-3 text-sm text-[#56627a]">
                      <span className="min-w-0 flex-1 truncate">{place(c)}</span>
                      <span className={`shrink-0 text-[13px] ${late ? "font-medium text-[#a12020]" : ""}`}>{late ? `Late since ${shortDate(c.nextFollowUp!)}` : line(c)}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <aside className={`${open || adding ? "" : "hidden lg:block"} bg-white lg:overflow-y-auto lg:border-l lg:border-[#dde4f0]`} aria-label="Client details">
        {adding ? (
          <NewClient desk={desk} onClose={(id) => { setAdding(false); if (id) { onGroup("all"); onOpen(id); } }} />
        ) : open ? (
          <ClientCard key={open.id} client={open} desk={desk} onBack={() => onOpen(undefined)} />
        ) : (
          <p className="px-8 py-16 text-[15px] leading-relaxed text-[#56627a]">Choose a client to see their history, emails and next step.</p>
        )}
      </aside>
    </div>
  );
}

const Empty = ({ children }: { children: string }) => <p className="px-4 py-10 text-[15px] leading-relaxed text-[#3b4761] sm:px-6">{children}</p>;

function Back({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="-ml-2 inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-[#2459d6] lg:hidden">
      <ArrowLeft className="h-4 w-4" aria-hidden /> Clients
    </button>
  );
}

function ClientCard({ client: c, desk, onBack }: { client: Client; desk: Desk; onBack: () => void }) {
  const [copied, setCopied] = useState(false);
  const [emails, setEmails] = useState<PlannedEmail[]>();
  const [emailError, setEmailError] = useState<string>();
  const [openEmail, setOpenEmail] = useState<string>();
  const [note, setNote] = useState(c.siaNote ?? "");
  const { busy, error, run } = useAction();
  const top = useRef<HTMLHeadingElement>(null);
  const save = (name: string, patch: Partial<Client>) => run(name, () => desk.act("/api/admin/desk/client", { id: c.id, patch }));

  useEffect(() => {
    if (window.matchMedia("(max-width: 1023px)").matches) window.scrollTo(0, 0);
    top.current?.focus({ preventScroll: true });
  }, []);
  const { get } = desk;
  useEffect(() => {
    let live = true;
    get<{ emails: PlannedEmail[] }>(`/api/admin/desk/emails?client=${encodeURIComponent(c.id)}`)
      .then((r) => live && setEmails(r.emails))
      .catch((e) => live && setEmailError((e as Error).message));
    return () => {
      live = false;
    };
  }, [get, c.id]);

  const history = [
    c.status === "Closed – said no" && { date: c.lastContact, text: "They said no. Never email again" },
    c.status === "Bounced" && { date: c.lastContact, text: "The email came back undelivered" },
    c.followUps > 0 && { date: c.lastContact, text: "Follow-up sent" },
    c.firstContact && { date: c.firstContact, text: "First email sent" },
  ].filter((h): h is { date: string | null; text: string } => !!h);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.email!);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* the address is on screen to copy by hand */
    }
  };
  const site = c.website && /^https?:\/\//.test(c.website) ? c.website : c.website && /^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(c.website) ? `https://${c.website}` : undefined;
  const facts = [
    ["Seen on their website", c.seen],
    ["What we offer them", c.pitch],
    ["How well they fit", ["Not rated", "Low", "Good", "Strong"][c.fit] ?? "Not rated"],
    ["Notes from Atlas", c.notes],
  ].filter(([, v]) => v);

  return (
    <div className="min-h-dvh px-4 pb-10 pt-3 sm:px-6 lg:min-h-0 lg:pt-10">
      <Back onClick={onBack} />
      <h2 ref={top} tabIndex={-1} className="mt-1 break-words font-['Poppins'] text-2xl font-semibold leading-tight outline-none">{c.business}</h2>
      <p className="mt-1 text-[15px] text-[#56627a]">{[c.sector, c.city, c.country].filter(Boolean).join(", ")}</p>

      {(site || c.email) && (
        <div className="mt-5 flex gap-2">
          {site && <a href={site} target="_blank" rel="noreferrer" className={`${btn.quiet} flex-1 gap-2`}><ExternalLink className="h-4 w-4" aria-hidden /> Website</a>}
          {c.email && <button type="button" onClick={copy} className={`${btn.quiet} flex-1 gap-2`}><Copy className="h-4 w-4" aria-hidden /> {copied ? "Copied" : "Copy email"}</button>}
        </div>
      )}
      {c.email && <p className="mt-2 break-all text-sm text-[#56627a]">{c.email}</p>}

      <div className="mt-6 rounded-2xl bg-[#f1f4fa] p-4">
        <label htmlFor="status" className="text-sm font-semibold">Where they are</label>
        <select id="status" value={c.status} disabled={!!busy} onChange={(e) => save("status", { status: e.target.value as ClientStatus })} className={`${field} mt-1.5 h-11`}>
          {CLIENT_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
        </select>
        <label htmlFor="follow" className="mt-4 block text-sm font-semibold">Follow up on</label>
        <input id="follow" type="date" value={c.nextFollowUp ?? ""} disabled={!!busy} onChange={(e) => save("date", { nextFollowUp: e.target.value || null })} className={`${field} mt-1.5 h-11`} />
        {c.nextStep && (
          <>
            <p className="mt-4 text-sm font-semibold">Next step</p>
            <p className="mt-0.5 text-sm leading-relaxed text-[#3b4761]">{c.nextStep}</p>
          </>
        )}
        <label htmlFor="note" className="mt-4 block text-sm font-semibold">Your note</label>
        <textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={4000} placeholder="Atlas reads this too" className={`${field} mt-1.5 py-2.5 placeholder:text-[#6b7790]`} />
        {note !== (c.siaNote ?? "") && (
          <button type="button" disabled={!!busy} onClick={() => save("note", { siaNote: note })} className={`${btn.main} mt-2 w-full`}>{busy === "note" ? "Saving…" : "Save note"}</button>
        )}
        {busy && busy !== "note" && <p className="mt-2 text-[13px] text-[#56627a]" role="status">Saving…</p>}
        <Problem>{error}</Problem>
      </div>

      <h3 className="mt-7 font-['Poppins'] text-base font-semibold">History</h3>
      {history.length ? (
        <ol className="mt-2 space-y-2">
          {history.map((h) => (
            <li key={h.text} className="flex gap-4 text-sm"><span className="w-14 shrink-0 tabular-nums text-[#56627a]">{h.date ? shortDate(h.date) : ""}</span>{h.text}</li>
          ))}
        </ol>
      ) : (
        <p className="mt-1 text-sm text-[#3b4761]">Not contacted yet.</p>
      )}

      <h3 className="mt-7 font-['Poppins'] text-base font-semibold">Emails</h3>
      <Problem>{emailError}</Problem>
      {emails?.length ? (
        <ul className="mt-2 space-y-2">
          {emails.map((e) => (
            <li key={e.id} className="rounded-xl bg-[#f1f4fa]">
              <button type="button" aria-expanded={openEmail === e.id} onClick={() => setOpenEmail(openEmail === e.id ? undefined : e.id)} className="flex min-h-11 w-full items-center gap-3 px-3 py-2.5 text-left text-sm">
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{e.subject ?? "Not written yet"}</span>
                  <span className="block text-[13px] text-[#56627a]">{e.kind === "followup" ? "Follow-up" : "First email"}, {{ planned: "planned for", waiting_ok: "waits for your OK, planned for", scheduled: "approved, planned for", sent: "sent", skipped: "not sent, was planned for", cancelled: "cancelled, was planned for" }[e.status]} {shortDate(e.sendAt)}</span>
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-[#56627a] ${openEmail === e.id ? "rotate-180" : ""}`} aria-hidden />
              </button>
              {openEmail === e.id && <p className="whitespace-pre-wrap break-words px-3 pb-3 text-sm leading-relaxed" lang={e.language ?? undefined}>{e.body ?? "The text isn't written yet."}</p>}
            </li>
          ))}
        </ul>
      ) : (
        !emailError && <p className="mt-1 text-sm leading-relaxed text-[#3b4761]">{!emails ? "Loading…" : c.subject ? `Subject used: “${c.subject}”. The full text isn't stored here.` : "No emails yet."}</p>
      )}

      {facts.length > 0 && (
        <>
          <h3 className="mt-7 font-['Poppins'] text-base font-semibold">What we know</h3>
          <dl className="mt-2 space-y-3 text-sm leading-relaxed">
            {facts.map(([k, v]) => <div key={k}><dt className="text-[#56627a]">{k}</dt><dd className="break-words">{v}</dd></div>)}
          </dl>
        </>
      )}
    </div>
  );
}

function NewClient({ desk, onClose }: { desk: Desk; onClose: (id?: string) => void }) {
  const [v, setV] = useState<Record<string, string>>({});
  const { busy, error, run } = useAction();
  const inputs: [string, string, string?][] = [["business", "Name"], ["sector", "Type of business"], ["city", "City"], ["country", "Country"], ["email", "Email", "email"], ["website", "Website", "url"]];
  return (
    <form
      noValidate
      className="min-h-dvh px-4 pb-10 pt-3 sm:px-6 lg:min-h-0 lg:pt-10"
      onSubmit={(e) => {
        e.preventDefault();
        void run("save", async () => {
          const r = await desk.act<{ id: string }>("/api/admin/desk/new-client", { client: v });
          onClose(r.id);
        });
      }}
    >
      <Back onClick={() => onClose()} />
      <h2 className="mt-1 font-['Poppins'] text-2xl font-semibold leading-tight">Add client</h2>
      <div className="mt-5 space-y-4">
        {inputs.map(([key, label, type]) => (
          <div key={key}>
            <label htmlFor={`new-${key}`} className="text-sm font-medium">{label}</label>
            <input id={`new-${key}`} type={type ?? "text"} value={v[key] ?? ""} onChange={(e) => setV({ ...v, [key]: e.target.value })} className={`${field} mt-1.5 h-11`} />
          </div>
        ))}
        <div>
          <label htmlFor="new-note" className="text-sm font-medium">Your note</label>
          <textarea id="new-note" rows={3} value={v.siaNote ?? ""} onChange={(e) => setV({ ...v, siaNote: e.target.value })} className={`${field} mt-1.5 py-2.5`} />
        </div>
      </div>
      <Problem>{error}</Problem>
      <div className="mt-5 flex gap-2">
        <button type="submit" disabled={!!busy || !v.business?.trim()} className={`${btn.main} flex-1`}>{busy ? "Saving…" : "Add client"}</button>
        <button type="button" onClick={() => onClose()} className={`${btn.quiet} flex-1`}>Cancel</button>
      </div>
    </form>
  );
}
