import type { Ask, DeskData, DeskTask, DraftItem, Enquiry } from "@shared/desk";
import { AGENT_RUNS, runsOn } from "../ai-office/schedule";
import { countOf } from "./Drafts";
import { btn, clock, dayLabel, Face, type GroupId, nameOf, Problem, shortDate } from "./parts";
import { type Desk, useAction } from "./useDesk";

// Today: first what waits for Sia, then what the team did, then what comes next.

const DONE_TYPES = new Set(["task_done", "post_published", "post_scheduled", "post_drafted", "security_check", "reply_sent", "recovered", "error"]);
const localDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function Today({ data, desk, onClients, onReview, onDrafts }: { data: DeskData; desk: Desk; onClients: (g: GroupId) => void; onReview: (askId: string) => void; onDrafts: (agentId: string) => void }) {
  const now = new Date();
  const enquiries = data.enquiries.filter((e) => !e.done);
  const openAsks = data.asks.filter((a) => !a.answer);
  const answered = data.asks.filter((a) => a.answer);
  const waiting = data.tasks.filter((t) => t.status === "awaiting_approval");
  // One card per agent with drafts: first the ones to look at, then the ones already decided.
  const drafts = Array.from(new Set(data.items.map((i) => i.agentId)), (agentId) => ({ agentId, items: data.items.filter((i) => i.agentId === agentId) }));
  const open = drafts.filter((d) => d.items.some((i) => i.status === "waiting"));
  const count = enquiries.length + openAsks.length + waiting.length + open.length;

  const finished = data.events.filter((e) => DONE_TYPES.has(e.type));
  const latest = finished[0]?.at;
  const day = latest ? finished.filter((e) => new Date(e.at).toDateString() === new Date(latest).toDateString()) : [];
  const doneToday = day.length > 0 && dayLabel(latest!) === "Today";

  const today = localDay(now);
  const late = data.clients.filter((c) => c.status === "Sent" && c.nextFollowUp && c.nextFollowUp < today);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-6 sm:px-6 lg:pt-10">
      <h1 className="font-['Poppins'] text-[26px] font-semibold leading-tight tracking-[-0.01em] sm:text-3xl">
        {count === 0 ? "Nothing needs you right now" : count === 1 ? "1 thing needs you" : `${count} things need you`}
      </h1>
      <p className="mt-1 text-[15px] text-[#56627a]">
        {now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.{" "}
        {doneToday ? `The team finished ${day.length} ${day.length === 1 ? "job" : "jobs"} today.` : "No finished jobs reported yet today."}
      </p>

      {(count > 0 || answered.length > 0 || drafts.length > 0) && (
        <ul className="mt-5 grid gap-3 lg:grid-cols-3">
          {enquiries.map((e) => <EnquiryCard key={e.key} enquiry={e} desk={desk} />)}
          {openAsks.map((a) => <AskCard key={a.id} ask={a} desk={desk} onReview={onReview} />)}
          {open.map((d) => <DraftCard key={d.agentId} {...d} onOpen={() => onDrafts(d.agentId)} />)}
          {waiting.map((t) => <TaskCard key={t.id} task={t} desk={desk} />)}
          {answered.map((a) => <AskCard key={a.id} ask={a} desk={desk} onReview={onReview} />)}
          {drafts.filter((d) => !open.includes(d)).map((d) => <DraftCard key={d.agentId} {...d} onOpen={() => onDrafts(d.agentId)} />)}
        </ul>
      )}

      <div className="mt-9 grid gap-9 lg:grid-cols-[1.45fr_1fr]">
        <section aria-labelledby="done">
          <h2 id="done" className="font-['Poppins'] text-lg font-semibold">{!latest ? "Done" : doneToday ? "Done today" : `Done, ${dayLabel(latest).replace(/^Y/, "y")}`}</h2>
          {day.length === 0 && <p className="mt-2 text-sm leading-relaxed text-[#3b4761]">Results show up here as soon as an agent reports one.</p>}
          <ol className="mt-3">
            {day.map((e, i) => {
              const links = (data.tasks.find((t) => t.id === e.taskId)?.outputs ?? []).filter((o) => o.url && /^https?:\/\//.test(o.url)).slice(0, 2);
              return (
                <li key={e.id} className="relative flex gap-3 pb-5 last:pb-0">
                  {i < day.length - 1 && <span className="absolute bottom-0 left-[19px] top-11 w-0.5 rounded bg-[#d5dded]" aria-hidden />}
                  <Face id={e.agentId} alert={e.type === "error"} />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[15px] font-semibold leading-snug">{nameOf(e.agentId)}</h3>
                      <time dateTime={e.at} className="shrink-0 text-[13px] tabular-nums text-[#56627a]">{clock(e.at)}</time>
                    </div>
                    <p className={`mt-0.5 break-words text-sm leading-relaxed ${e.type === "error" ? "text-[#a12020]" : "text-[#3b4761]"}`}>{e.message}</p>
                    {links.map((o) => (
                      <a key={o.url} href={o.url} target="_blank" rel="noreferrer" className="mr-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#2459d6] underline-offset-4 hover:underline">
                        {o.label}
                      </a>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="space-y-9">
          <section aria-labelledby="clients">
            <h2 id="clients" className="font-['Poppins'] text-lg font-semibold">Clients</h2>
            <ClientBar data={data} onOpen={onClients} />
            {late.length > 0 && (
              <p className="mt-3 text-sm leading-relaxed text-[#8a3b06]">
                {late.length === 1 ? "1 follow-up was" : `${late.length} follow-ups were`} due since {shortDate(late.map((c) => c.nextFollowUp!).sort()[0])} and not sent yet.
              </p>
            )}
          </section>
          <Next now={now} />
        </div>
      </div>
    </div>
  );
}

const card = (open: boolean) => `flex flex-col rounded-2xl bg-white p-4 ${open ? "shadow-[inset_0_0_0_1.5px_#f2a56b]" : ""}`;

function DraftCard({ agentId, items, onOpen }: { agentId: string; items: DraftItem[]; onOpen: () => void }) {
  const waiting = items.filter((i) => i.status === "waiting");
  const approved = items.filter((i) => i.status === "approved");
  const failed = items.filter((i) => i.status === "failed");
  const pictures = (waiting.length ? waiting : items).flatMap((i) => i.files.filter((f) => f.type.startsWith("image/")).slice(0, 1)).slice(0, 4);
  const name = nameOf(agentId);
  return (
    <li className={card(waiting.length > 0)}>
      <div className="flex gap-3">
        <Face id={agentId} alert={waiting.length > 0 || failed.length > 0} />
        <div className="min-w-0">
          <p className="text-[13px] text-[#56627a]">{name}</p>
          <h2 className="break-words text-base font-semibold leading-snug">
            {waiting.length === 1 ? waiting[0].title : waiting.length ? `${countOf(waiting)} to look at` : approved.length ? `${countOf(approved)} approved` : failed.length ? `${countOf(failed)} not ${failed.every((i) => i.kind === "email") ? "sent" : "published"}` : "Drafts decided"}
          </h2>
        </div>
      </div>
      {pictures.length > 0 && (
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {pictures.map((f) => <img key={f.id} src={`/api/files/${f.id}`} alt="" loading="lazy" className="h-24 w-[54px] rounded-md object-cover" />)}
        </div>
      )}
      <div className="mt-auto pt-3">
        <button type="button" onClick={onOpen} className={`${waiting.length ? btn.main : btn.quiet} w-full`}>{waiting.length === 1 ? "Look at it" : waiting.length ? "Look at them" : "See them"}</button>
      </div>
    </li>
  );
}

export function AskCard({ ask: a, desk, onReview }: { ask: Ask; desk: Desk; onReview: (id: string) => void }) {
  const { busy, error, run } = useAction();
  const answer = (option: string) => run(option, () => desk.act("/api/admin/desk/answer", { askId: a.id, answer: option, version: a.version ?? undefined }));
  const name = nameOf(a.agentId);
  return (
    <li className={card(!a.answer)}>
      <div className="flex gap-3">
        <Face id={a.agentId} alert={!a.answer} />
        <div className="min-w-0">
          <p className="text-[13px] text-[#56627a]">{name} asks</p>
          <h2 className="break-words text-base font-semibold leading-snug">{a.title}</h2>
        </div>
      </div>
      {a.detail && !a.answer && <p className="mt-2 break-words text-sm leading-relaxed text-[#3b4761]">{a.detail}</p>}
      <Problem>{error}</Problem>
      <div className="mt-auto pt-3">
        {a.answer ? (
          <div className="flex items-center justify-between gap-2 text-sm" role="status">
            <p className="leading-relaxed">
              <span className="font-medium">{a.approvedCount ? `You approved ${a.approvedCount} ${a.approvedCount === 1 ? "email" : "emails"}.` : `You answered: ${a.answer}.`}</span>{" "}
              <span className="text-[#56627a]">{a.pickedUp ? `${name} has it.` : `${name} picks it up at the next run.`}</span>
            </p>
            {!a.pickedUp && (
              <button type="button" disabled={!!busy} className={btn.small} onClick={() => run("undo", () => desk.act("/api/admin/desk/undo", { askId: a.id }))}>Undo</button>
            )}
          </div>
        ) : a.emails > 0 ? (
          <button type="button" onClick={() => onReview(a.id)} className={`${btn.main} w-full`}>
            {a.emails === 1 ? "Read the email" : `Read the ${a.emails} emails`}
          </button>
        ) : (
          <div className="flex gap-2">
            {a.options.map((o, i) => (
              <button key={o} type="button" disabled={!!busy} onClick={() => answer(o)} className={`${i === 0 ? btn.main : btn.quiet} flex-1`}>{busy === o ? "Saving…" : o}</button>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export function TaskCard({ task: t, desk }: { task: DeskTask; desk: Desk }) {
  const { busy, error, run } = useAction();
  const agent = t.agentIds[0];
  return (
    <li className={card(true)}>
      <div className="flex gap-3">
        <Face id={agent} alert />
        <div className="min-w-0">
          <p className="text-[13px] text-[#56627a]">{nameOf(agent)} is waiting, {dayLabel(t.updatedAt).replace(/^[TY]/, (c) => c.toLowerCase())}</p>
          <h2 className="break-words text-base font-semibold leading-snug">{t.title}</h2>
        </div>
      </div>
      {t.approvalNote && <p className="mt-2 break-words text-sm leading-relaxed text-[#3b4761]">{t.approvalNote}</p>}
      <Problem>{error}</Problem>
      <div className="mt-auto flex gap-2 pt-3">
        {!t.approvalNote && (
          <button type="button" disabled={!!busy} onClick={() => run("ok", () => desk.act("/api/admin/office/approve", { taskId: t.id }))} className={`${btn.main} flex-1`}>{busy === "ok" ? "Saving…" : "Approve"}</button>
        )}
        <button type="button" disabled={!!busy} onClick={() => run("clear", () => desk.act("/api/admin/desk/clear-task", { taskId: t.id }))} className={`${btn.quiet} flex-1`}>{busy === "clear" ? "Saving…" : "Already handled"}</button>
      </div>
    </li>
  );
}

function EnquiryCard({ enquiry: e, desk }: { enquiry: Enquiry; desk: Desk }) {
  const { busy, error, run } = useAction();
  return (
    <li className={card(true)}>
      <p className="text-[13px] text-[#56627a]">New from webimot.com, {dayLabel(e.at).replace(/^[TY]/, (c) => c.toLowerCase())}</p>
      <h2 className="break-words text-base font-semibold leading-snug">{e.name}</h2>
      {(e.topic || e.message) && <p className="mt-2 line-clamp-4 break-words text-sm leading-relaxed text-[#3b4761]">{[e.topic, e.message].filter(Boolean).join(": ")}</p>}
      <Problem>{error}</Problem>
      <div className="mt-auto flex gap-2 pt-3">
        <a href={`mailto:${encodeURIComponent(e.email)}`} className={`${btn.main} flex-1`}>Reply by email</a>
        <button type="button" disabled={!!busy} onClick={() => run("done", () => desk.act("/api/admin/desk/enquiry", { key: e.key }))} className={`${btn.quiet} flex-1`}>{busy ? "Saving…" : "Done"}</button>
      </div>
    </li>
  );
}

/** What is still planned today, or tomorrow's plan when today is over. */
function Next({ now }: { now: Date }) {
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const left = runsOn(now).filter((r) => r.time > time);
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const runs = left.length ? left : runsOn(tomorrow);
  if (!AGENT_RUNS.length) return null;
  return (
    <section aria-labelledby="next">
      <h2 id="next" className="font-['Poppins'] text-lg font-semibold">Next</h2>
      <p className="text-sm text-[#56627a]">{left.length ? "Later today" : `Tomorrow, ${tomorrow.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}`}</p>
      <ol className="mt-3 space-y-3">
        {runs.map((r) => (
          <li key={`${r.agentId}${r.time}`} className="flex items-center gap-3 text-sm">
            <time className="w-10 shrink-0 tabular-nums text-[#56627a]">{r.time}</time>
            <Face id={r.agentId} size={28} />
            <span><span className="font-medium">{nameOf(r.agentId)}:</span> <span className="text-[#3b4761]">{r.job}</span></span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ClientBar({ data, onOpen }: { data: DeskData; onOpen: (g: GroupId) => void }) {
  const count = (...s: string[]) => data.clients.filter((c) => s.includes(c.status)).length;
  const parts: { id: GroupId; label: string; n: number; color: string }[] = [
    { id: "new", label: "New", n: count("New"), color: "#a9b6cc" },
    { id: "ready", label: "Email ready", n: count("Drafted"), color: "#f2a56b" },
    { id: "waiting", label: "Waiting for reply", n: count("Sent", "Followed up"), color: "#3b76f6" },
    { id: "interested", label: "Interested", n: count("Replied – interested"), color: "#22a565" },
  ];
  const total = data.clients.length || 1;
  return (
    <>
      <div className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden>
        {parts.filter((p) => p.n).map((p) => <span key={p.id} style={{ width: `${(p.n / total) * 100}%`, background: p.color }} />)}
        <span className="flex-1 bg-[#d5dded]" />
      </div>
      <ul className="mt-2">
        {parts.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => onOpen(p.id)} className="flex min-h-11 w-full items-center gap-2.5 rounded-lg text-left text-sm hover:bg-white">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} aria-hidden />
              <span className="flex-1">{p.label}</span>
              <span className="pr-1 font-semibold tabular-nums">{p.n}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
