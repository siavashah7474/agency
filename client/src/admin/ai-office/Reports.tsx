import { useMemo, useState } from "react";
import type { Agent, OfficeState, Task } from "@shared/ai-office";
import { timeAgo } from "./ActivityFeed";

// Reports: a calm, phone-first summary of what the agents did. One sentence on top, then what
// needs you, then the week day by day, then each agent, then what they made.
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

export default function Reports({ state, onApprove, onSelect }: { state: OfficeState; onApprove: (taskId: string) => void; onSelect: (agentId: string) => void }) {
  const [period, setPeriod] = useState<Period>("7d");
  const [agentId, setAgentId] = useState<string>();
  const days = PERIODS.find((p) => p.id === period)!.days;
  const openAgent = (id?: string) => {
    setAgentId(id);
    document.querySelector("main")?.scrollTo({ top: 0 });
  };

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
      .slice(0, 6);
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

  return (
    <div className="ao-reports mx-auto max-w-xl px-4 pb-10 pt-5 text-stone-900 dark:text-stone-100">
      <PeriodSwitch period={period} onChange={setPeriod} />

      {/* the one sentence */}
      <p className="mt-7 text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.01em]">
        {when} your team finished <Num>{r.total}</Num> {r.total === 1 ? "task" : "tasks"}
        {r.published ? <>, including <Num>{r.published}</Num> published {r.published === 1 ? "post" : "posts"}</> : null}.{" "}
        {r.waiting.length ? (
          <span className="text-orange-700 dark:text-orange-400">
            {r.waiting.length} {r.waiting.length === 1 ? "needs" : "need"} your OK.
          </span>
        ) : (
          <span className="text-stone-500 dark:text-stone-400">Nothing is waiting for you.</span>
        )}
      </p>
      <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
        {period !== "today" && r.donePrev > 0 && (trend === 0 ? "Same as the period before. " : `${Math.abs(trend)} ${trend > 0 ? "more" : "fewer"} than the period before. `)}
        {r.inProgress} in progress{r.failed ? `, ${r.failed} failed` : ""}.
      </p>

      {/* needs you */}
      {r.waiting.length > 0 && (
        <Section title="Needs you">
          <ul className="divide-y divide-stone-200 dark:divide-stone-800">
            {r.waiting.map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-3">
                <button type="button" onClick={() => onSelect(t.agentIds[0])} className="min-w-0 flex-1 text-left">
                  <span className="block truncate text-[15px] font-medium">{t.title}</span>
                  <span className="block text-xs text-stone-500 dark:text-stone-400">
                    {t.agentIds.map(nameOf).join(", ")} · {timeAgo(t.createdAt)}
                  </span>
                </button>
                {t.approvalNote ? (
                  <span className="max-w-[9rem] text-right text-xs text-stone-500 dark:text-stone-400">{t.approvalNote}</span>
                ) : (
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

      {/* day by day */}
      <Section title="Finished, day by day" note="Last 7 days">
        <DayBars week={r.week} />
      </Section>

      {state.agents.social?.hired && <SocialSection state={state} />}

      {/* agents */}
      <Section title="Agents" note={r.empty ? `${r.empty} empty ${r.empty === 1 ? "desk" : "desks"}` : undefined}>
        <ul className="divide-y divide-stone-200 dark:divide-stone-800">
          {r.agents.map(({ a, done }) => {
            const d = dept(a);
            const task = a.currentTaskId ? state.tasks[a.currentTaskId] : undefined;
            const never = !(Date.parse(a.lastActivityAt) > 0);
            const now = a.paused ? "Paused" : task && a.status !== "idle" ? task.title : never ? "No reports yet" : `Last active ${timeAgo(a.lastActivityAt)}`;
            return (
              <li key={a.id}>
                <button type="button" onClick={() => openAgent(a.id)} className="flex w-full items-center gap-3 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: d?.color ?? "#78716c" }} aria-hidden>
                    {a.name[0]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[15px] font-medium">
                        {a.name} <span className="font-normal text-stone-500 dark:text-stone-400">{d?.name}</span>
                      </span>
                      <span className="shrink-0 text-[15px] font-semibold tabular-nums">{done}</span>
                    </span>
                    <span className="mt-1.5 block h-1.5 rounded-full bg-stone-200 dark:bg-stone-800">
                      <span className="block h-full rounded-full" style={{ width: `${(done / maxAgent) * 100}%`, background: d?.color ?? "#78716c" }} />
                    </span>
                    <span className={`mt-1 block truncate text-xs ${a.status === "awaiting_approval" ? "text-orange-700 dark:text-orange-400" : a.status === "error" ? "text-red-600" : "text-stone-500 dark:text-stone-400"}`}>{now}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* what they made */}
      <Section title="What they made">
        {r.made.length ? (
          <ul className="space-y-3">
            {r.made.map((t) => (
              <li key={t.id} className="text-[15px]">
                <span className="block font-medium">{t.title}</span>
                <span className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-stone-500 dark:text-stone-400">
                  <span>
                    {t.agentIds.map(nameOf).join(", ")} · {timeAgo(t.doneAt!)}
                  </span>
                  {t.outputs!.map((o, i) =>
                    o.url ? (
                      <a key={i} href={o.url} target="_blank" rel="noreferrer" className="font-medium text-stone-800 underline underline-offset-2 dark:text-stone-200">
                        {o.label}
                      </a>
                    ) : (
                      <span key={i}>{o.label}</span>
                    ),
                  )}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-stone-500 dark:text-stone-400">Finished work with a link (a post, a draft, a report) shows up here.</p>
        )}
      </Section>

      <p className="mt-8 text-xs text-stone-500 dark:text-stone-400">{state.demo ? "Demo data: the simulation, not your real agents." : "From what your agents reported. Updates every 15 seconds."}</p>
    </div>
  );
}

function Num({ children }: { children: React.ReactNode }) {
  return <span className="tabular-nums underline decoration-orange-500/60 decoration-[3px] underline-offset-[5px]">{children}</span>;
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
    <div className="flex rounded-full bg-stone-200/70 p-1 dark:bg-stone-800" role="group" aria-label="Period">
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

/** A row of plain numbers with labels underneath, no boxes. */
function Figures({ items }: { items: { label: string; value: string | number; tone?: "warn" | "bad" }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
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
  onApprove: (taskId: string) => void;
  onSelect: (agentId: string) => void;
}) {
  const days = PERIODS.find((p) => p.id === period)!.days;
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
    const events = state.events.filter((e) => e.agentId === a.id && Date.parse(e.at) >= since);
    return {
      total: done.length + extra,
      done,
      waiting: mine.filter((t) => t.status === "awaiting_approval"),
      inProgress: mine.filter((t) => t.status === "in_progress" || t.status === "queued"),
      failed: mine.filter((t) => t.status === "failed" && Date.parse(t.doneAt ?? t.createdAt) >= since).length,
      avg: durations.length ? durations.reduce((x, y) => x + y, 0) / durations.length : undefined,
      handoffs: events.filter((e) => e.type === "handoff").length,
      week,
      recent: events.slice(0, 8),
    };
  }, [a, state, days]);
  const when = period === "today" ? "Today" : period === "7d" ? "This week" : "In the last 30 days";
  const never = !(Date.parse(a.lastActivityAt) > 0);

  return (
    <div className="ao-reports mx-auto max-w-xl px-4 pb-10 pt-4 text-stone-900 dark:text-stone-100">
      <button type="button" onClick={onBack} className="-ml-2 mb-3 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-medium text-stone-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900 dark:text-stone-300">
        <span aria-hidden>‹</span> All agents
      </button>
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-semibold text-white" style={{ background: color }} aria-hidden>
          {a.name[0]}
        </span>
        <div className="min-w-0">
          <h2 className="text-xl font-semibold leading-tight">{a.name}</h2>
          <p className="text-sm text-stone-500 dark:text-stone-400">{a.role}</p>
        </div>
      </div>

      <div className="mt-5">
        <PeriodSwitch period={period} onChange={onPeriod} />
      </div>

      <p className="mt-6 text-[1.45rem] font-semibold leading-[1.25]">
        {when} {a.name} finished <Num>{r.total}</Num> {r.total === 1 ? "task" : "tasks"}
        {r.avg !== undefined ? <>, usually in about {minutes(r.avg)}</> : null}.{" "}
        {r.waiting.length ? <span className="text-orange-700 dark:text-orange-400">{r.waiting.length} waiting for your OK.</span> : null}
      </p>
      <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
        {a.paused ? "Paused. " : ""}
        {never ? "No reports yet." : `Last active ${timeAgo(a.lastActivityAt)}.`}
        {a.live ? " Live agent." : ""}
      </p>

      <Section title="In numbers">
        <Figures
          items={[
            { label: "Finished", value: r.total },
            { label: "In progress", value: r.inProgress.length },
            { label: "Failed", value: r.failed, tone: r.failed ? "bad" : undefined },
            { label: "Passed on to others", value: r.handoffs },
          ]}
        />
      </Section>

      {r.waiting.length > 0 && (
        <Section title="Needs you">
          <ul className="divide-y divide-stone-200 dark:divide-stone-800">
            {r.waiting.map((t) => (
              <li key={t.id} className="flex items-center gap-3 py-3">
                <span className="min-w-0 flex-1 text-[15px] font-medium">{t.title}</span>
                {t.approvalNote ? (
                  <span className="max-w-[9rem] text-right text-xs text-stone-500 dark:text-stone-400">{t.approvalNote}</span>
                ) : (
                  <button type="button" onClick={() => onApprove(t.id)} className="min-h-11 shrink-0 rounded-full bg-stone-900 px-4 text-sm font-semibold text-white dark:bg-stone-100 dark:text-stone-900">
                    Approve
                  </button>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Finished, day by day" note="Last 7 days">
        <DayBars week={r.week} color={color} />
      </Section>

      {a.id === "social" && <SocialSection state={state} />}

      <Section title="Finished work">
        {r.done.length ? (
          <ul className="space-y-3">
            {r.done.slice(0, 20).map((t) => (
              <li key={t.id} className="text-[15px]">
                <span className="block font-medium">{t.title}</span>
                <span className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-stone-500 dark:text-stone-400">
                  <span>{timeAgo(t.doneAt!)}</span>
                  {t.outputs?.map((o, i) =>
                    o.url ? (
                      <a key={i} href={o.url} target="_blank" rel="noreferrer" className="font-medium text-stone-800 underline underline-offset-2 dark:text-stone-200">
                        {o.label}
                      </a>
                    ) : null,
                  )}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-stone-500 dark:text-stone-400">{r.total ? "No details kept for this work." : "Nothing finished in this period."}</p>
        )}
      </Section>

      {r.recent.length > 0 && (
        <Section title="Latest reports">
          <ul className="space-y-2.5">
            {r.recent.map((e) => (
              <li key={e.id} className="flex gap-3 text-sm">
                <span className="w-16 shrink-0 text-xs text-stone-500 dark:text-stone-400">{timeAgo(e.at)}</span>
                <span className="min-w-0 flex-1">{e.message}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <button
        type="button"
        onClick={() => onSelect(a.id)}
        className="mt-9 min-h-12 w-full rounded-full border border-stone-400 text-sm font-semibold text-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:border-stone-600 dark:text-stone-100"
      >
        Give a task, pause or chat with {a.name}
      </button>
    </div>
  );
}
