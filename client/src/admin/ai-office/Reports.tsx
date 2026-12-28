import { useEffect, useMemo, useState } from "react";
import type { ActivityEvent, Agent, OfficeState, Task } from "@shared/ai-office";
import { timeAgo } from "./ActivityFeed";
import { draftsHref, waitingDrafts } from "./DraftsBar";

// Reports: a calm summary of what the agents did. One sentence and four figures on top; below
// that, what needs you, the team and what they made, with the week's chart beside them on a
// wide screen (underneath on a phone). Lists are grouped by day.
// Works the same on live data and on the demo.

type Period = "today" | "7d" | "30d";
const PERIODS: { id: Period; label: string; days: number }[] = [
  { id: "today", label: "Today", days: 1 },
  { id: "7d", label: "7 days", days: 7 },
  { id: "30d", label: "30 days", days: 30 },
];

const startOfDay = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
const DAY = 86_400_000;
const doneAt = (t: Task) => (t.status === "done" && t.doneAt ? Date.parse(t.doneAt) : NaN);
const timeOf = (ts: number) => new Date(ts).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
const dayLabel = (ts: number) => {
  const back = Math.round((startOfDay() - startOfDay(new Date(ts))) / DAY);
  return back === 0 ? "Today" : back === 1 ? "Yesterday" : new Date(ts).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
};
/** Splits a newest-first list into days, each with its heading. */
function byDay<T>(items: T[], at: (item: T) => number): { day: number; label: string; items: T[] }[] {
  const groups: { day: number; label: string; items: T[] }[] = [];
  for (const item of items) {
    const day = startOfDay(new Date(at(item)));
    const last = groups[groups.length - 1];
    if (last?.day === day) last.items.push(item);
    else groups.push({ day, label: dayLabel(day), items: [item] });
  }
  return groups;
}

export default function Reports({ state, onApprove, onSelect }: { state: OfficeState; onApprove?: (taskId: string) => void; onSelect: (agentId: string) => void }) {
  const [period, setPeriod] = useState<Period>("7d");
  const [agentId, setAgentId] = useState<string>();
  const days = PERIODS.find((p) => p.id === period)!.days;
  const openAgent = (id?: string) => setAgentId(id);
  // A report opens at its top: the page scrolls on a phone, the report's own box on a computer.
  useEffect(() => {
    document.querySelector("main")?.scrollTo({ top: 0 });
    document.querySelector(".ao-reports")?.parentElement?.scrollTo({ top: 0 });
  }, [agentId]);

  const r = useMemo(() => {
    const today = startOfDay();
    const since = today - (days - 1) * DAY;
    const before = since - days * DAY;
    const tasks = Object.values(state.tasks);
    const done = tasks.filter((t) => doneAt(t) >= since);
    // Agents also keep their own count for today (the demo keeps only recent tasks), so today's
    // total never shows less than the header's "Done today".
    const doneToday = (id?: string) => tasks.filter((t) => doneAt(t) >= today && (!id || t.agentIds.includes(id))).length;
    const extraFor = (a: Agent) => Math.max(0, a.tasksDoneToday - doneToday(a.id));
    const extra = Object.values(state.agents).reduce((n, a) => n + extraFor(a), 0);
    const donePrev = tasks.filter((t) => doneAt(t) >= before && doneAt(t) < since).length;
    const failed = tasks.filter((t) => t.status === "failed" && Date.parse(t.doneAt ?? t.createdAt) >= since).length;
    const waiting = tasks.filter((t) => t.status === "awaiting_approval");
    const inProgress = tasks.filter((t) => t.status === "in_progress" || t.status === "queued").length;
    const week = Array.from({ length: 7 }, (_, i) => {
      const from = today - (6 - i) * DAY;
      return { from, count: tasks.filter((t) => doneAt(t) >= from && doneAt(t) < from + DAY).length + (i === 6 ? extra : 0) };
    });
    const hired = Object.values(state.agents).filter((a) => a.hired);
    const agents = hired
      .map((a) => ({ a, done: done.filter((t) => t.agentIds.includes(a.id)).length + extraFor(a) }))
      .sort((x, y) => y.done - x.done || x.a.name.localeCompare(y.a.name));
    const made = done
      .filter((t) => t.outputs?.length)
      .sort((x, y) => doneAt(y) - doneAt(x))
      .slice(0, 12);
    const published = state.events.filter((e) => e.type === "post_published" && Date.parse(e.at) >= since).length;
    return { total: done.length + extra, donePrev, failed, waiting, inProgress, week, agents, made, published, empty: Object.values(state.agents).length - hired.length };
  }, [state, days]);

  const opened = agentId ? state.agents[agentId] : undefined;
  if (opened) return <AgentReport agent={opened} state={state} period={period} onPeriod={setPeriod} onBack={() => openAgent(undefined)} onApprove={onApprove} onSelect={onSelect} />;

  const dept = (a: Agent) => state.departments.find((d) => d.id === a.departmentId);
  const nameOf = (id: string) => state.agents[id]?.name ?? "Agent";
  const when = period === "today" ? "Today" : period === "7d" ? "This week" : "In the last 30 days";
  const maxAgent = Math.max(1, ...r.agents.map((x) => x.done));
  const trend = r.total - r.donePrev;
  const needsYou = r.waiting.length + waitingDrafts(state);

  return (
    <div className="ao-reports mx-auto max-w-5xl px-4 pb-12 pt-5 text-stone-900 dark:text-stone-100 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Reports</h2>
        <PeriodSwitch period={period} onChange={setPeriod} />
      </div>

      {/* the one sentence */}
      <p className="mt-6 max-w-3xl text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.01em]">
        {when} your team finished <Num>{r.total}</Num> {r.total === 1 ? "task" : "tasks"}
        {r.published ? <>, including <Num>{r.published}</Num> published {r.published === 1 ? "post" : "posts"}</> : null}.{" "}
        {needsYou ? (
          <span className="text-orange-700 dark:text-orange-400">
            {needsYou} {needsYou === 1 ? "needs" : "need"} your OK.
          </span>
        ) : (
          <span className="text-stone-500 dark:text-stone-400">Nothing is waiting for you.</span>
        )}
      </p>
      {period !== "today" && r.donePrev > 0 && (
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">{trend === 0 ? "Same as the period before." : `${Math.abs(trend)} ${trend > 0 ? "more" : "fewer"} than the period before.`}</p>
      )}

      <Card className="mt-6">
        <Figures
          items={[
            { label: "Finished", value: r.total },
            { label: "In progress", value: r.inProgress },
            { label: "Waiting for your OK", value: needsYou, tone: needsYou ? "warn" : undefined },
            { label: "Failed", value: r.failed, tone: r.failed ? "bad" : undefined },
          ]}
        />
      </Card>

      <div className="grid gap-x-10 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0">
          {/* needs you */}
          {r.waiting.length > 0 && (
            <Section title="Needs you" note={`${r.waiting.length} waiting`}>
              <ul className="divide-y divide-stone-200 dark:divide-stone-800">
                {r.waiting.map((t) => (
                  <li key={t.id} className="flex items-center gap-3 py-3">
                    <button type="button" onClick={() => onSelect(t.agentIds[0])} className="min-w-0 flex-1 text-left">
                      <span className="block text-[15px] font-medium">{t.title}</span>
                      <span className="block text-xs text-stone-500 dark:text-stone-400">
                        {t.agentIds.map(nameOf).join(", ")}, {timeAgo(t.createdAt)}
                      </span>
                    </button>
                    {t.approvalNote ? (
                      <span className="max-w-[11rem] text-right text-xs text-stone-500 dark:text-stone-400">{t.approvalNote}</span>
                    ) : onApprove && (
                      <button
                        type="button"
                        onClick={() => onApprove(t.id)}
                        className="min-h-11 shrink-0 rounded-full bg-stone-900 px-4 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:bg-stone-100 dark:text-stone-900"
                      >
                        Approve
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* the team */}
          <Section title="Team" note={r.empty ? `${r.empty} empty ${r.empty === 1 ? "desk" : "desks"}` : `Finished ${period === "today" ? "today" : `in ${days} days`}`}>
            <ul className="divide-y divide-stone-200 dark:divide-stone-800">
              {r.agents.map(({ a, done }) => {
                const d = dept(a);
                const task = a.currentTaskId ? state.tasks[a.currentTaskId] : undefined;
                const never = !(Date.parse(a.lastActivityAt) > 0);
                const now = a.paused ? "Paused" : task && a.status !== "idle" ? task.title : never ? "No reports yet" : `Last active ${timeAgo(a.lastActivityAt)}`;
                return (
                  <li key={a.id}>
                    <button type="button" onClick={() => openAgent(a.id)} className="grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900">
                      <span className="grid h-10 w-10 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: d?.color ?? "#78716c" }} aria-hidden>
                        {a.name[0]}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[15px] font-medium">
                          {a.name} <span className="font-normal text-stone-500 dark:text-stone-400">{d?.name}</span>
                        </span>
                        <span className={`block truncate text-xs ${a.status === "awaiting_approval" ? "text-orange-700 dark:text-orange-400" : a.status === "error" ? "text-red-600" : "text-stone-500 dark:text-stone-400"}`}>{now}</span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="hidden h-1.5 w-24 rounded-full bg-stone-200 dark:bg-stone-800 sm:block" aria-hidden>
                          <span className="block h-full rounded-full" style={{ width: `${(done / maxAgent) * 100}%`, background: d?.color ?? "#78716c" }} />
                        </span>
                        <span className="w-7 text-right text-[15px] font-semibold tabular-nums">{done}</span>
                        <span className="text-stone-400" aria-hidden>›</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Section>

          {/* what they made */}
          <Section title="What they made" note={r.made.length ? "Newest first" : undefined}>
            {r.made.length ? (
              <DayGroups groups={byDay(r.made, doneAt)}>
                {(t) => <WorkRow key={t.id} task={t} who={t.agentIds.map(nameOf).join(", ")} />}
              </DayGroups>
            ) : (
              <p className="text-sm text-stone-500 dark:text-stone-400">Finished work with a link (a post, a draft, a report) shows up here.</p>
            )}
          </Section>
        </div>

        <div className="min-w-0">
          {/* day by day */}
          <Section title="Finished, day by day" note="Last 7 days">
            <DayBars week={r.week} />
          </Section>

          {state.agents.social?.hired && <SocialSection state={state} />}
        </div>
      </div>

      <p className="mt-10 text-xs text-stone-500 dark:text-stone-400">{state.demo ? "Demo data: the simulation, not your real agents." : "From what your agents reported. Updates every 15 seconds."}</p>
    </div>
  );
}

function Num({ children }: { children: React.ReactNode }) {
  return <span className="tabular-nums underline decoration-orange-500/60 decoration-[3px] underline-offset-[5px]">{children}</span>;
}

function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-2xl border border-stone-200 bg-white/70 px-5 py-4 dark:border-stone-800 dark:bg-stone-900/40 ${className}`}>{children}</div>;
}

/** A list split into days: a small day heading, then that day's rows. */
function DayGroups<T>({ groups, children }: { groups: { day: number; label: string; items: T[] }[]; children: (item: T) => React.ReactNode }) {
  return (
    <div className="space-y-5">
      {groups.map((g) => (
        <div key={g.day}>
          <h3 className="mb-1 text-xs font-semibold text-stone-500 dark:text-stone-400">{g.label}</h3>
          <ul className="divide-y divide-stone-200/70 dark:divide-stone-800">{g.items.map(children)}</ul>
        </div>
      ))}
    </div>
  );
}

/** One finished piece of work: the time, what it was, who did it, and its links. */
function WorkRow({ task: t, who }: { task: Task; who?: string }) {
  const links = (t.outputs ?? []).filter((o) => o.url);
  const plain = (t.outputs ?? []).filter((o) => !o.url);
  return (
    <li className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3 py-2.5 text-[15px]">
      <span className="pt-0.5 text-xs tabular-nums text-stone-500 dark:text-stone-400">{timeOf(doneAt(t))}</span>
      <span className="min-w-0">
        <span className="block font-medium">{t.title}</span>
        {(who || links.length > 0 || plain.length > 0) && (
          <span className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-stone-500 dark:text-stone-400">
            {who && <span>{who}</span>}
            {links.map((o, i) => (
              <a key={i} href={o.url} target="_blank" rel="noreferrer" className="font-medium text-stone-800 underline underline-offset-2 dark:text-stone-200">
                {o.label}
              </a>
            ))}
            {plain.map((o, i) => (
              <span key={`p${i}`}>{o.label}</span>
            ))}
          </span>
        )}
      </span>
    </li>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="mt-9">
      <div className="mb-3 flex items-baseline justify-between border-b border-stone-300 pb-2 dark:border-stone-700">
        <h2 className="text-base font-semibold">{title}</h2>
        {note && <span className="text-xs text-stone-500 dark:text-stone-400">{note}</span>}
      </div>
      {children}
    </section>
  );
}

function PeriodSwitch({ period, onChange }: { period: Period; onChange: (p: Period) => void }) {
  return (
    <div className="flex w-full rounded-full bg-stone-200/70 p-1 dark:bg-stone-800 sm:w-72" role="group" aria-label="Period">
      {PERIODS.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={period === p.id}
          onClick={() => onChange(p.id)}
          className={`min-h-10 flex-1 rounded-full text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${period === p.id ? "bg-white text-stone-900 shadow-sm dark:bg-stone-100" : "text-stone-600 dark:text-stone-300"}`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

function DayBars({ week, color }: { week: { from: number; count: number }[]; color?: string }) {
  const max = Math.max(1, ...week.map((d) => d.count));
  return (
    <ol className="flex h-36 items-end gap-2" aria-label="Tasks finished per day, last 7 days">
      {week.map((d, i) => {
        const label = new Date(d.from).toLocaleDateString("en-GB", { weekday: "short" });
        const isMax = d.count === max && d.count > 0;
        const today = i === week.length - 1;
        return (
          <li key={d.from} className="group relative flex h-full flex-1 flex-col items-center justify-end" title={`${label}: ${d.count} finished`}>
            <span className={`mb-1 text-xs tabular-nums ${isMax || today ? "text-stone-700 dark:text-stone-200" : "invisible text-stone-500 group-hover:visible"}`}>{d.count}</span>
            <span
              className={`w-full max-w-7 rounded-t ${today && !color ? "bg-orange-600 dark:bg-orange-500" : "bg-stone-400 dark:bg-stone-500"}`}
              style={{ height: `${Math.max(d.count ? 6 : 2, (d.count / max) * 100)}%`, ...(color && today ? { background: color } : {}) }}
            />
            <span className={`mt-1.5 text-[11px] ${today ? "font-semibold text-stone-800 dark:text-stone-100" : "text-stone-500 dark:text-stone-400"}`}>{today ? "Today" : label}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** A row of plain numbers with labels underneath. */
function Figures({ items, narrow }: { items: { label: string; value: string | number; tone?: "warn" | "bad" }[]; narrow?: boolean }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-4 ${narrow ? "" : "sm:grid-cols-4"}`}>
      {items.map((f) => (
        <div key={f.label} className="flex flex-col-reverse">
          <dt className="text-xs text-stone-500 dark:text-stone-400">{f.label}</dt>
          <dd className={`text-2xl font-semibold tabular-nums ${f.tone === "bad" ? "text-red-700 dark:text-red-400" : f.tone === "warn" ? "text-orange-700 dark:text-orange-400" : ""}`}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SocialSection({ state }: { state: OfficeState }) {
  const s = state.social;
  return (
    <Section title="Instagram + Facebook" note={state.demo ? "Demo" : "Last 7 days, from Jack's reports"}>
      <Figures
        narrow
        items={[
          { label: "Published", value: s.publishedThisWeek },
          { label: "Scheduled", value: s.postsScheduled },
          { label: "Comments + DMs in", value: s.commentsThisWeek },
          { label: "Still to answer", value: s.waitingReplies, tone: s.waitingReplies ? "warn" : undefined },
        ]}
      />
      {s.latestCaption && <p className="mt-4 border-l-2 border-pink-500 pl-3 text-sm text-stone-600 dark:text-stone-300">Latest: {s.latestCaption}</p>}
    </Section>
  );
}

const minutes = (n?: number) => (n === undefined ? "—" : n < 1 ? "<1 min" : n < 90 ? `${Math.round(n)} min` : `${(n / 60).toFixed(1)} h`);

function AgentReport({
  agent: a,
  state,
  period,
  onPeriod,
  onBack,
  onApprove,
  onSelect,
}: {
  agent: Agent;
  state: OfficeState;
  period: Period;
  onPeriod: (p: Period) => void;
  onBack: () => void;
  onApprove?: (taskId: string) => void;
  onSelect: (agentId: string) => void;
}) {
  const days = PERIODS.find((p) => p.id === period)!.days;
  const [allWork, setAllWork] = useState(false);
  const [allNotes, setAllNotes] = useState(false);
  const d = state.departments.find((x) => x.id === a.departmentId);
  const color = d?.color ?? "#78716c";
  const r = useMemo(() => {
    const today = startOfDay();
    const since = today - (days - 1) * DAY;
    const mine = Object.values(state.tasks).filter((t) => t.agentIds.includes(a.id));
    const done = mine.filter((t) => doneAt(t) >= since).sort((x, y) => doneAt(y) - doneAt(x));
    const todayCounted = mine.filter((t) => doneAt(t) >= today).length;
    const extra = Math.max(0, a.tasksDoneToday - todayCounted);
    const durations = done.map((t) => (doneAt(t) - Date.parse(t.createdAt)) / 60000).filter((n) => n >= 0);
    const week = Array.from({ length: 7 }, (_, i) => {
      const from = today - (6 - i) * DAY;
      return { from, count: mine.filter((t) => doneAt(t) >= from && doneAt(t) < from + DAY).length + (i === 6 ? extra : 0) };
    });
    const events = state.events.filter((e) => e.agentId === a.id && Date.parse(e.at) >= since).sort((x, y) => Date.parse(y.at) - Date.parse(x.at));
    return {
      total: done.length + extra,
      done,
      waiting: mine.filter((t) => t.status === "awaiting_approval"),
      inProgress: mine.filter((t) => t.status === "in_progress" || t.status === "queued"),
      failed: mine.filter((t) => t.status === "failed" && Date.parse(t.doneAt ?? t.createdAt) >= since).length,
      avg: durations.length ? durations.reduce((x, y) => x + y, 0) / durations.length : undefined,
      handoffs: events.filter((e) => e.type === "handoff").length,
      week,
      events,
    };
  }, [a, state, days]);
  const when = period === "today" ? "Today" : period === "7d" ? "This week" : "In the last 30 days";
  const never = !(Date.parse(a.lastActivityAt) > 0);
  const drafts = waitingDrafts(state, a.id);
  const needsYou = r.waiting.length + drafts;

  const task = a.currentTaskId ? state.tasks[a.currentTaskId] : undefined;
  const status = a.paused
    ? { text: "Paused", tone: "bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300" }
    : a.status === "error"
      ? { text: "Has a problem", tone: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300" }
      : a.status === "awaiting_approval"
        ? { text: "Waiting for your OK", tone: "bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300" }
        : task && a.status !== "idle"
          ? { text: "Working", tone: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300" }
          : { text: "Free", tone: "bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300" };
  const work = allWork ? r.done : r.done.slice(0, 10);
  const notes = allNotes ? r.events : r.events.slice(0, 10);
  const more = "mt-3 min-h-10 rounded-full border border-stone-300 px-4 text-sm font-medium text-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900 dark:border-stone-700 dark:text-stone-200";

  return (
    <div className="ao-reports mx-auto max-w-5xl px-4 pb-12 pt-4 text-stone-900 dark:text-stone-100 sm:px-6">
      <button type="button" onClick={onBack} className="-ml-2 mb-2 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-medium text-stone-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900 dark:text-stone-300">
        <span aria-hidden>‹</span> All reports
      </button>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-semibold text-white" style={{ background: color }} aria-hidden>
            {a.name[0]}
          </span>
          <div className="min-w-0">
            <h2 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xl font-semibold leading-tight">
              {a.name}
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${status.tone}`}>{status.text}</span>
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              {a.role}
              {d ? `, ${d.name}` : ""}
            </p>
          </div>
        </div>
        <PeriodSwitch period={period} onChange={onPeriod} />
      </div>

      <p className="mt-6 max-w-3xl text-[1.45rem] font-semibold leading-[1.25]">
        {when} {a.name} finished <Num>{r.total}</Num> {r.total === 1 ? "task" : "tasks"}
        {r.avg !== undefined ? r.avg < 1 ? <>, usually in under a minute</> : <>, usually in about {minutes(r.avg)}</> : null}.{" "}
        {needsYou ? <span className="text-orange-700 dark:text-orange-400">{needsYou} waiting for your OK.</span> : null}
      </p>
      <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
        {task && a.status !== "idle" && !a.paused ? `Now: ${task.title}. ` : ""}
        {never ? "No reports yet." : `Last active ${timeAgo(a.lastActivityAt)}.`}
        {a.live ? " Live agent." : ""}
      </p>
      {drafts > 0 && (
        <a href={draftsHref(a.id)} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-stone-900 px-4 text-sm font-semibold text-white dark:bg-stone-100 dark:text-stone-900">
          {drafts === 1 ? "Look at 1 draft" : `Look at ${drafts} drafts`}
        </a>
      )}

      <Card className="mt-6">
        <Figures
          items={[
            { label: "Finished", value: r.total },
            { label: "In progress", value: r.inProgress.length },
            { label: "Failed", value: r.failed, tone: r.failed ? "bad" : undefined },
            { label: "Passed on to others", value: r.handoffs },
          ]}
        />
      </Card>

      <div className="grid gap-x-10 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0">
          {r.waiting.length > 0 && (
            <Section title="Needs you" note={`${r.waiting.length} waiting`}>
              <ul className="divide-y divide-stone-200 dark:divide-stone-800">
                {r.waiting.map((t) => (
                  <li key={t.id} className="flex items-center gap-3 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-medium">{t.title}</span>
                      <span className="block text-xs text-stone-500 dark:text-stone-400">Asked {timeAgo(t.createdAt)}</span>
                    </span>
                    {t.approvalNote ? (
                      <span className="max-w-[11rem] text-right text-xs text-stone-500 dark:text-stone-400">{t.approvalNote}</span>
                    ) : onApprove && (
                      <button type="button" onClick={() => onApprove(t.id)} className="min-h-11 shrink-0 rounded-full bg-stone-900 px-4 text-sm font-semibold text-white dark:bg-stone-100 dark:text-stone-900">
                        Approve
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {r.inProgress.length > 0 && (
            <Section title="Working on" note={`${r.inProgress.length} open`}>
              <ul className="divide-y divide-stone-200/70 dark:divide-stone-800">
                {r.inProgress.map((t) => (
                  <li key={t.id} className="flex items-baseline justify-between gap-3 py-2.5 text-[15px]">
                    <span className="min-w-0 font-medium">{t.title}</span>
                    <span className="shrink-0 text-xs text-stone-500 dark:text-stone-400">{t.status === "queued" ? "Not started" : "In progress"}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title="Finished work" note={r.done.length ? `${r.done.length} in this period` : undefined}>
            {r.done.length ? (
              <>
                <DayGroups groups={byDay(work, doneAt)}>{(t) => <WorkRow key={t.id} task={t} />}</DayGroups>
                {r.done.length > 10 && (
                  <button type="button" onClick={() => setAllWork((v) => !v)} className={more}>
                    {allWork ? "Show fewer" : `Show all ${r.done.length}`}
                  </button>
                )}
              </>
            ) : (
              <p className="text-sm text-stone-500 dark:text-stone-400">{r.total ? "No details kept for this work." : "Nothing finished in this period."}</p>
            )}
          </Section>

          {r.events.length > 0 && (
            <Section title="What they reported" note={`${r.events.length} ${r.events.length === 1 ? "note" : "notes"}`}>
              <DayGroups groups={byDay(notes, (e) => Date.parse(e.at))}>
                {(e) => {
                  const kind = EVENT_KIND[e.type];
                  return (
                    <li key={e.id} className="grid grid-cols-[3rem_0.5rem_minmax(0,1fr)] items-baseline gap-x-3 py-2 text-sm">
                      <span className="text-xs tabular-nums text-stone-500 dark:text-stone-400">{timeOf(Date.parse(e.at))}</span>
                      <span className={`h-2 w-2 self-center rounded-full ${kind?.dot ?? "bg-stone-300 dark:bg-stone-600"}`} aria-hidden />
                      <span className="min-w-0">
                        {kind && <span className="sr-only">{kind.label}: </span>}
                        {e.message}
                      </span>
                    </li>
                  );
                }}
              </DayGroups>
              {r.events.length > 10 && (
                <button type="button" onClick={() => setAllNotes((v) => !v)} className={more}>
                  {allNotes ? "Show fewer" : `Show all ${r.events.length}`}
                </button>
              )}
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                <Legend dot="bg-emerald-500" label="Finished" />
                <Legend dot="bg-orange-500" label="Needs your OK" />
                <Legend dot="bg-red-500" label="Problem" />
                <Legend dot="bg-stone-300 dark:bg-stone-600" label="Other" />
              </p>
            </Section>
          )}
        </div>

        <div className="min-w-0">
          <Section title="Finished, day by day" note="Last 7 days">
            <DayBars week={r.week} color={color} />
          </Section>

          {a.id === "social" && <SocialSection state={state} />}

          <button
            type="button"
            onClick={() => onSelect(a.id)}
            className="mt-9 min-h-12 w-full rounded-full border border-stone-400 px-4 text-sm font-semibold text-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:border-stone-600 dark:text-stone-100"
          >
            Give a task, pause or chat with {a.name}
          </button>
        </div>
      </div>
    </div>
  );
}

// The colour of the dot beside a note, by what kind of note it is.
const EVENT_KIND: Partial<Record<ActivityEvent["type"], { label: string; dot: string }>> = {
  task_done: { label: "Finished", dot: "bg-emerald-500" },
  approved: { label: "Finished", dot: "bg-emerald-500" },
  recovered: { label: "Finished", dot: "bg-emerald-500" },
  post_published: { label: "Finished", dot: "bg-emerald-500" },
  reply_sent: { label: "Finished", dot: "bg-emerald-500" },
  needs_approval: { label: "Needs your OK", dot: "bg-orange-500" },
  error: { label: "Problem", dot: "bg-red-500" },
};

function Legend({ dot, label }: { dot: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden /> {label}
    </span>
  );
}
