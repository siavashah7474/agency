import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import type { OfficeState, Task } from "@shared/ai-office";
import { emailsOn, OutreachBadge, OutreachList, useOutreach } from "./OutreachPlan";
import { AGENT_RUNS, dayKey, runsOn, runsPerWeek } from "./schedule";

// Calendar: a week of the agents' scheduled runs, with the tasks you gave them on their dates.
// Click a day's + to give an agent a task for that day; click a run to open the agent.

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = new Intl.DateTimeFormat("en-GB", { month: "long" });

// The calendar shows 7 days starting today, so the coming runs are always in view.
const startOfDay = (d: Date) => {
  const s = new Date(d);
  s.setHours(0, 0, 0, 0);
  return s;
};

const STATUS: Record<Task["status"], { label: string; cls: string }> = {
  queued: { label: "Waiting for its next run", cls: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  in_progress: { label: "Working on it", cls: "bg-blue-50 text-blue-800 dark:bg-blue-500/15 dark:text-blue-200" },
  awaiting_approval: { label: "Needs your OK", cls: "bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200" },
  done: { label: "Done", cls: "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200" },
  failed: { label: "Couldn't finish", cls: "bg-red-50 text-red-800 dark:bg-red-500/15 dark:text-red-200" },
};

export default function CalendarView({
  state,
  filter,
  onSelect,
  onAddTask,
  token,
}: {
  state: OfficeState;
  filter: string;
  onSelect: (agentId: string) => void;
  onAddTask: (day?: string) => void;
  token?: string;
}) {
  const [weekStart, setWeekStart] = useState(() => startOfDay(new Date()));
  const now = new Date();
  const todayKey = dayKey(now);
  const { emails, error: emailError } = useOutreach(token);
  const [pickedDay, setPickedDay] = useState<string>();

  const days = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date(weekStart);
        d.setDate(weekStart.getDate() + i);
        return d;
      }),
    [weekStart],
  );

  const shown = (agentId: string) => {
    const a = state.agents[agentId];
    return !!a && (filter === "all" || a.departmentId === filter);
  };
  const color = (agentId: string) => state.departments.find((d) => d.id === state.agents[agentId]?.departmentId)?.color ?? "#94a3b8";

  // Which agents reported something on which day, to tick off runs that happened.
  const reported = useMemo(() => new Set(state.events.map((e) => `${e.agentId}|${dayKey(new Date(e.at))}`)), [state.events]);

  const tasks = Object.values(state.tasks).filter((t) => t.agentIds.some(shown));
  const tasksOn = (key: string) => tasks.filter((t) => t.deadline?.slice(0, 10) === key);
  const undated = tasks.filter((t) => !t.deadline && t.status !== "done" && t.status !== "failed");

  // The list under the header: the day you picked, else the first day in view that has emails.
  const listDay = pickedDay && days.some((d) => dayKey(d) === pickedDay) ? pickedDay : days.map(dayKey).find((k) => emailsOn(emails, k).length);
  const listDate = days.find((d) => dayKey(d) === listDay);

  const weekRuns = days.reduce((n, d) => n + runsOn(d).filter((r) => shown(r.agentId)).length, 0);
  const weekAsks = days.reduce((n, d) => n + runsOn(d).filter((r) => shown(r.agentId) && r.needsYou).length, 0);
  const last = days[6];
  const range =
    weekStart.getMonth() === last.getMonth()
      ? `${weekStart.getDate()}–${last.getDate()} ${MONTH.format(last)}`
      : `${weekStart.getDate()} ${MONTH.format(weekStart)} – ${last.getDate()} ${MONTH.format(last)}`;
  const thisWeek = dayKey(weekStart) === todayKey;

  const move = (weeks: number) =>
    setWeekStart((w) => {
      const n = new Date(w);
      n.setDate(w.getDate() + weeks * 7);
      return n;
    });

  const TaskCard = ({ t }: { t: Task }) => (
    <button
      type="button"
      onClick={() => onSelect(t.agentIds[0])}
      className="w-full rounded-lg border border-slate-200 bg-white p-2 text-left hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-500"
    >
      <span className="block text-[13px] font-medium leading-snug text-slate-900 dark:text-white">{t.title}</span>
      <span className="mt-1 flex flex-wrap items-center gap-1">
        {t.agentIds.map((id) => (
          <span key={id} className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: color(id) }} aria-hidden />
            {state.agents[id]?.name ?? id}
          </span>
        ))}
        <span className={`ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-medium ${STATUS[t.status].cls}`}>{STATUS[t.status].label}</span>
      </span>
    </button>
  );

  return (
    <div className="mx-auto max-w-[1400px] p-4 lg:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="mr-auto">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{range}</h2>
          <p className="text-[13px] text-slate-500 dark:text-slate-400">
            {weekRuns} runs in these 7 days{weekAsks ? `, ${weekAsks} of them wait for your reply` : ""}. Tasks you add are picked up at the agent's next run.
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => move(-1)} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" aria-label="Previous 7 days">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" disabled={thisWeek} onClick={() => setWeekStart(startOfDay(new Date()))} className="h-9 rounded-full border border-slate-300 px-3 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
            Today
          </button>
          <button type="button" onClick={() => move(1)} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" aria-label="Next 7 days">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <button type="button" onClick={() => onAddTask()} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
          <Plus className="h-4 w-4" /> Add task
        </button>
      </div>

      {emailError && <p className="mb-3 text-[13px] text-red-700 dark:text-red-300">Couldn't load the email plan: {emailError}</p>}
      {listDay && listDate && (
        <OutreachList title={`Emails on ${DAY_NAMES[listDate.getDay()]} ${listDate.getDate()} ${MONTH.format(listDate)}`} emails={emailsOn(emails, listDay)} />
      )}

      <ol className="grid gap-3 lg:grid-cols-7">
        {days.map((d) => {
          const key = dayKey(d);
          const isToday = key === todayKey;
          const past = key < todayKey;
          const runs = runsOn(d).filter((r) => shown(r.agentId));
          const due = tasksOn(key);
          return (
            <li key={key} className={`flex flex-col rounded-2xl border p-2.5 ${isToday ? "border-blue-400 bg-blue-50/40 dark:border-blue-500/60 dark:bg-blue-500/5" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"} ${past ? "opacity-70" : ""}`}>
              <div className="mb-2 flex items-center gap-2 px-0.5">
                <span className="text-[13px] font-semibold text-slate-900 dark:text-white">
                  {DAY_NAMES[d.getDay()]} {d.getDate()}
                </span>
                {isToday && <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">Today</span>}
                <span className="ml-auto text-[11px] text-slate-500">{runs.length} runs</span>
                {!past && (
                  <button type="button" onClick={() => onAddTask(key)} className="grid h-6 w-6 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white" aria-label={`Add a task for ${DAY_NAMES[d.getDay()]} ${d.getDate()}`}>
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <OutreachBadge emails={emailsOn(emails, key)} open={listDay === key} onOpen={() => setPickedDay(key)} />

              {due.length > 0 && (
                <div className="mb-2 space-y-1.5">
                  {due.map((t) => (
                    <TaskCard key={t.id} t={t} />
                  ))}
                </div>
              )}

              <ul className="space-y-1">
                {runs.map((r) => {
                  const a = state.agents[r.agentId];
                  const happened = reported.has(`${r.agentId}|${key}`);
                  const [h, m] = r.time.split(":").map(Number);
                  const overdue = isToday && !happened && now.getHours() * 60 + now.getMinutes() > h * 60 + m + 30;
                  return (
                    <li key={r.agentId + r.time}>
                      <button type="button" onClick={() => onSelect(r.agentId)} className="flex w-full items-start gap-2 rounded-lg px-1.5 py-1 text-left hover:bg-slate-100 dark:hover:bg-slate-800">
                        <span className="w-9 shrink-0 pt-px font-mono text-[11px] tabular-nums text-slate-500">{r.time}</span>
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: color(r.agentId) }} aria-hidden />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[12px] font-medium leading-tight text-slate-900 dark:text-slate-100">
                            {a.name}
                            {(past || isToday) && happened && <Check className="ml-1 inline h-3 w-3 text-emerald-600" aria-label="reported" />}
                          </span>
                          <span className="block text-[11px] leading-snug text-slate-500 dark:text-slate-400">{r.job}</span>
                          {r.needsYou && !past && <span className="mt-0.5 inline-block rounded-full bg-amber-50 px-1.5 text-[10px] font-medium text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">{r.needsYou}</span>}
                          {overdue && <span className="mt-0.5 block text-[10px] text-slate-400">No report yet</span>}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>

      <section className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Open tasks without a date</h3>
        {undated.length ? (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {undated.map((t) => (
              <TaskCard key={t.id} t={t} />
            ))}
          </div>
        ) : (
          <p className="text-[13px] text-slate-500 dark:text-slate-400">None. Use + on a day to give an agent something to do by then.</p>
        )}
      </section>

      <section className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Runs a week</h3>
        <div className="flex flex-wrap gap-2">
          {Array.from(new Set(AGENT_RUNS.map((r) => r.agentId)))
            .filter(shown)
            .map((id) => (
              <button key={id} type="button" onClick={() => onSelect(id)} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-2.5 py-1 text-[12px] text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                <span className="h-2 w-2 rounded-full" style={{ background: color(id) }} aria-hidden />
                {state.agents[id]?.name} <span className="text-slate-400">{runsPerWeek(id)}×</span>
              </button>
            ))}
        </div>
      </section>
    </div>
  );
}
