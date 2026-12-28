import { ArrowLeft, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { DeskData, DraftItem } from "@shared/desk";
import { Decided, Draft, KIND } from "../desk/Drafts";
import { Face, nameOf, shortDate } from "../desk/parts";
import { AskCard, TaskCard } from "../desk/Today";
import type { Desk } from "../desk/useDesk";

// The chat's Requests: everything the agents want from Sia, in one list. A line opens the same card as on
// /admin/drafts, so an Approve here is the real one: same request to the server, same check of the version seen.

export const REQUESTS = "requests";

const amsterdamDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" });
const late = (i: DraftItem, today: string) => i.kind === "story" && !!i.due && i.due < today;

/** What waits for Sia, per agent: questions, finished drafts and tasks that stopped for an OK. */
export function requestsOf(data: DeskData) {
  const asks = data.asks.filter((a) => !a.answer);
  const tasks = data.tasks.filter((t) => t.status === "awaiting_approval");
  const items = data.items.filter((i) => i.status === "waiting");
  const byAgent = new Map<string, number>();
  for (const id of [...items.map((i) => i.agentId), ...asks.map((a) => a.agentId), ...tasks.map((t) => t.agentIds[0])]) byAgent.set(id, (byAgent.get(id) ?? 0) + 1);
  return { asks, tasks, items, byAgent, total: asks.length + tasks.length + items.length };
}

export default function Requests({ desk, agentId, onAgent, onBack }: { desk: Desk; agentId?: string; onAgent: (agentId?: string) => void; onBack: () => void }) {
  const { data, error } = desk;
  const [openId, setOpenId] = useState<string>();
  const today = amsterdamDay.format(new Date());

  const body = () => {
    if (!data) return <p className="py-10 text-center text-sm text-[#3b4761]" role="status">{error ?? "Opening…"}</p>;
    const all = requestsOf(data);
    const mine = (id: string) => !agentId || id === agentId;
    const items = all.items.filter((i) => mine(i.agentId));
    const asks = all.asks.filter((a) => mine(a.agentId));
    const tasks = all.tasks.filter((t) => mine(t.agentIds[0]));
    // A post or Reel may still go out after its day, a story can't.
    const now = items.filter((i) => i.due && i.due <= today && !late(i, today));
    const later = items.filter((i) => !i.due || i.due > today);
    const missed = items.filter((i) => late(i, today));
    const decided = data.items.filter((i) => mine(i.agentId) && !i.pickedUp && !!i.decidedAt && ["approved", "changes", "dropped"].includes(i.status) && amsterdamDay.format(new Date(i.decidedAt)) === today);
    const agents = Array.from(all.byAgent).sort((a, b) => b[1] - a[1]);
    const lines = (list: DraftItem[]) => (
      <ul className="space-y-2">
        {list.map((i) => <Line key={i.id} item={i} today={today} open={openId === i.id} onToggle={() => setOpenId(openId === i.id ? undefined : i.id)} desk={desk} />)}
      </ul>
    );
    return (
      <>
        {error && <p role="alert" className="mb-3 rounded-lg bg-[#fde8e8] px-3 py-2 text-sm text-[#a12020]">Showing the last loaded data. {error}</p>}
        <p className="text-base font-semibold leading-snug">
          {all.total === 0 ? "Nothing needs you right now." : all.total === 1 ? "1 request is waiting for you." : `${all.total} requests are waiting for you.`}
        </p>
        {all.total > 0 && <p className="mt-0.5 text-sm text-[#56627a]">Tap one to see all of it. Only what you approve goes out.</p>}
        {agents.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Show requests from">
            {[[undefined, all.total] as const, ...agents].map(([id, n]) => (
              <button key={id ?? "all"} type="button" aria-pressed={agentId === id} onClick={() => onAgent(id)} className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${agentId === id ? "bg-slate-900 text-white" : "border border-[#cbd4e4] bg-white hover:bg-[#eef2f9]"}`}>
                {id ? nameOf(id) : "All"} ({n})
              </button>
            ))}
          </div>
        )}
        <Group title={now.some((i) => i.due! < today) ? "Today and earlier" : "For today"}>{now.length > 0 && lines(now)}</Group>
        <Group title="Questions for you">
          {asks.length + tasks.length > 0 && (
            <ul className="space-y-2">
              {asks.map((a) => <AskCard key={a.id} ask={a} desk={desk} onReview={(id) => window.location.assign(`/admin/review/${encodeURIComponent(id)}`)} />)}
              {tasks.map((t) => <TaskCard key={t.id} task={t} desk={desk} />)}
            </ul>
          )}
        </Group>
        <Group title="Later">{later.length > 0 && lines(later)}</Group>
        <Group title="Too late to publish">{missed.length > 0 && lines(missed)}</Group>
        <Group title="You decided today">{decided.length > 0 && <ul className="space-y-2">{decided.map((i) => <Decided key={i.id} item={i} desk={desk} />)}</ul>}</Group>
      </>
    );
  };

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-[#f1f4fa] text-[#14213d]" aria-label="Requests from your agents">
      <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-3 py-2.5 sm:px-4">
        <button type="button" onClick={onBack} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-100 md:hidden" aria-label="All conversations">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h2 className="text-base font-semibold">Requests</h2>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6"><div className="mx-auto max-w-2xl">{body()}</div></div>
    </section>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  if (!children) return null;
  return (
    <section className="mt-5" aria-label={title}>
      <h3 className="mb-2 text-sm font-semibold">{title}</h3>
      {children}
    </section>
  );
}

/** One draft in a line. Open, it is the full card with Approve, Change and Don't use. */
function Line({ item: i, today, open, onToggle, desk }: { item: DraftItem; today: string; open: boolean; onToggle: () => void; desk: Desk }) {
  const picture = i.files.find((f) => f.type.startsWith("image/"));
  const kind = KIND[i.kind][0].replace(/^./, (c) => c.toUpperCase());
  const when = !i.due ? "" : i.due === today ? ", today" : `, ${shortDate(i.due)}`;
  return (
    <li>
      <button type="button" aria-expanded={open} onClick={onToggle} className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left hover:bg-[#eef2f9]">
        <Face id={i.agentId} size={36} />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] text-[#56627a]">{nameOf(i.agentId)}: {kind}{when}</span>
          <span className="block break-words text-[15px] font-semibold leading-snug">{i.title}</span>
        </span>
        {picture && !open && <img src={`/api/files/${picture.id}`} alt="" loading="lazy" className="h-14 w-10 shrink-0 rounded-md object-cover" />}
        <ChevronDown className={`h-4 w-4 shrink-0 text-[#56627a] ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && <ul className="mt-2"><Draft item={i} desk={desk} /></ul>}
    </li>
  );
}
