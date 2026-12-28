import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import type { Agent, OfficeState } from "@shared/ai-office";
import { waitingDrafts } from "./DraftsBar";

// Office → Analytics: how each worker is doing. Everything is computed from the office state,
// so it shows demo numbers today and real ones once agents report into Supabase.

const STATUS_TEXT: Record<Agent["status"], string> = {
  working: "Working",
  thinking: "Thinking",
  idle: "Free",
  meeting: "In a meeting",
  awaiting_approval: "Needs approval",
  error: "Error",
  offline: "Offline",
};

type Row = {
  agent: Agent;
  dept: string;
  color: string;
  doneToday: number;
  inProgress: number;
  toApprove: number;
  failed: number;
  avgMinutes?: number;
  handoffs: number;
  lastActive: number;
};
type SortKey = "doneToday" | "inProgress" | "toApprove" | "failed" | "avgMinutes" | "handoffs" | "lastActive";

const ago = (ms: number) => {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`;
};
const mins = (n?: number) => (n === undefined ? "—" : n < 1 ? "<1 min" : `${Math.round(n)} min`);

export default function WorkerAnalytics({ state, filter, onSelect }: { state: OfficeState; filter: string; onSelect: (id: string) => void }) {
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({ key: "doneToday", desc: true });

  const rows: Row[] = useMemo(() => {
    const tasks = Object.values(state.tasks);
    return Object.values(state.agents)
      .filter((a) => a.hired && (filter === "all" || a.departmentId === filter))
      .map((a) => {
        const mine = tasks.filter((t) => t.agentIds.includes(a.id));
        const done = mine.filter((t) => t.status === "done" && t.doneAt);
        const durations = done.map((t) => (Date.parse(t.doneAt!) - Date.parse(t.createdAt)) / 60000).filter((n) => n >= 0);
        const dept = state.departments.find((d) => d.id === a.departmentId);
        return {
          agent: a,
          dept: dept?.name ?? a.departmentId,
          color: dept?.color ?? "#94a3b8",
          doneToday: a.tasksDoneToday,
          inProgress: mine.filter((t) => t.status === "in_progress" || t.status === "queued").length,
          toApprove: mine.filter((t) => t.status === "awaiting_approval").length + waitingDrafts(state, a.id),
          failed: mine.filter((t) => t.status === "failed").length,
          avgMinutes: durations.length ? durations.reduce((x, y) => x + y, 0) / durations.length : undefined,
          handoffs: state.events.filter((e) => e.type === "handoff" && e.agentId === a.id).length,
          lastActive: Date.parse(a.lastActivityAt) || 0,
        };
      })
      .sort((x, y) => {
        const a = x[sort.key] ?? -1, b = y[sort.key] ?? -1;
        return sort.desc ? b - a : a - b;
      });
  }, [state, filter, sort]);

  const maxDone = Math.max(1, ...rows.map((r) => r.doneToday));
  const allDurations = rows.filter((r) => r.avgMinutes !== undefined);
  const tiles = [
    { label: "Tasks done today", value: rows.reduce((n, r) => n + r.doneToday, 0).toLocaleString("en") },
    { label: "Waiting for your approval", value: rows.reduce((n, r) => n + r.toApprove, 0).toLocaleString("en"), warn: rows.some((r) => r.toApprove > 0) },
    { label: "In progress", value: rows.reduce((n, r) => n + r.inProgress, 0).toLocaleString("en") },
    { label: "Average task time", value: mins(allDurations.length ? allDurations.reduce((n, r) => n + r.avgMinutes!, 0) / allDurations.length : undefined) },
    { label: "Failed tasks", value: rows.reduce((n, r) => n + r.failed, 0).toLocaleString("en"), bad: rows.some((r) => r.failed > 0) },
  ];

  const Th = ({ k, label, hint }: { k: SortKey; label: string; hint: string }) => (
    <th scope="col" aria-sort={sort.key === k ? (sort.desc ? "descending" : "ascending") : "none"} className="whitespace-nowrap px-3 py-2.5 text-right font-medium">
      <button type="button" title={hint} onClick={() => setSort((s) => ({ key: k, desc: s.key === k ? !s.desc : true }))} className="inline-flex items-center gap-1 rounded hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b76f6] dark:hover:text-white">
        {label}
        {sort.key === k && (sort.desc ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />)}
      </button>
    </th>
  );

  return (
    <section className="space-y-4 p-4" aria-labelledby="ao-analytics-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="ao-analytics-title" className="text-base font-semibold text-slate-900 dark:text-white">How your workers are doing</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {state.demo ? "Demo numbers, counted since this page opened." : "Counted from what the agents reported to the office (tasks from the last 30 days)."}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {tiles.map((t) => (
          <div key={t.label} className="flex flex-col-reverse rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
            <dt className="text-xs text-slate-500 dark:text-slate-400">{t.label}</dt>
            <dd className={`text-2xl font-semibold tabular-nums ${t.bad ? "text-red-600 dark:text-red-400" : t.warn ? "text-orange-600 dark:text-orange-400" : "text-slate-900 dark:text-white"}`}>{t.value}</dd>
          </div>
        ))}
      </dl>

      {/* phones: one card per worker instead of a wide table */}
      <ul className="space-y-2 md:hidden" aria-label="Workers">
        {rows.map((r) => (
          <li key={r.agent.id}>
            <button type="button" onClick={() => onSelect(r.agent.id)} className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b76f6] dark:border-slate-800 dark:bg-slate-900">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.color }} aria-hidden />
                <span className="min-w-0 flex-1 truncate font-medium text-slate-900 dark:text-white">
                  {r.agent.name}
                  {r.agent.paused ? " (paused)" : ""} <span className="font-normal text-slate-500 dark:text-slate-400">{r.dept}</span>
                </span>
                <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">{STATUS_TEXT[r.agent.status]}</span>
              </span>
              <span className="mt-3 grid grid-cols-4 gap-2 text-center">
                {[
                  ["Done today", r.doneToday, ""],
                  ["In progress", r.inProgress, ""],
                  ["To approve", r.toApprove, r.toApprove ? "text-orange-600 dark:text-orange-400" : ""],
                  ["Avg time", mins(r.avgMinutes), ""],
                ].map(([label, value, tone]) => (
                  <span key={label as string} className="flex flex-col-reverse">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{label}</span>
                    <span className={`text-lg font-semibold tabular-nums text-slate-900 dark:text-white ${tone}`}>{value}</span>
                  </span>
                ))}
              </span>
              <span className="mt-2 block text-xs text-slate-500 dark:text-slate-400">
                {r.failed ? <span className="text-red-600 dark:text-red-400">{r.failed} failed · </span> : null}
                {r.handoffs} handoffs · {r.lastActive ? `last active ${ago(r.lastActive)}` : "no activity yet"}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 md:block">
        <table className="w-full text-sm">
          <caption className="sr-only">Tasks, approvals and activity per worker. Select a worker to give them a task, pause them or chat.</caption>
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
            <tr>
              <th scope="col" className="px-3 py-2.5 text-left font-medium">Worker</th>
              <th scope="col" className="px-3 py-2.5 text-left font-medium">Now</th>
              <Th k="doneToday" label="Done today" hint="Tasks finished today" />
              <Th k="inProgress" label="In progress" hint="Tasks queued or being worked on" />
              <Th k="toApprove" label="To approve" hint="Tasks waiting for your approval" />
              <Th k="failed" label="Failed" hint="Tasks that failed" />
              <Th k="avgMinutes" label="Avg time" hint="Average time from start to done" />
              <Th k="handoffs" label="Handoffs" hint="Work passed on to another worker" />
              <Th k="lastActive" label="Last active" hint="Time of the last activity" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {rows.map((r) => (
              <tr key={r.agent.id} className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50" onClick={() => onSelect(r.agent.id)} data-testid={`analytics-row-${r.agent.id}`}>
                <td className="px-3 py-2.5">
                  <button type="button" onClick={(e) => { e.stopPropagation(); onSelect(r.agent.id); }} className="flex items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b76f6]">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.color }} aria-hidden />
                    <span>
                      <span className="block font-medium text-slate-900 dark:text-white">{r.agent.name}{r.agent.paused ? " (paused)" : ""}</span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400">{r.dept}</span>
                    </span>
                  </button>
                </td>
                <td className="whitespace-nowrap px-3 py-2.5 text-xs text-slate-600 dark:text-slate-300">{STATUS_TEXT[r.agent.status]}</td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center justify-end gap-2" title={`${r.agent.name}: ${r.doneToday} tasks done today`}>
                    <span className="hidden h-2 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 sm:block" aria-hidden>
                      <span className="block h-full rounded-full bg-[#3b76f6] dark:bg-[#60a5fa]" style={{ width: `${(r.doneToday / maxDone) * 100}%` }} />
                    </span>
                    <span className="w-6 text-right tabular-nums">{r.doneToday}</span>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-right tabular-nums">{r.inProgress}</td>
                <td className={`px-3 py-2.5 text-right tabular-nums ${r.toApprove ? "font-semibold text-orange-600 dark:text-orange-400" : ""}`}>{r.toApprove}</td>
                <td className={`px-3 py-2.5 text-right tabular-nums ${r.failed ? "font-semibold text-red-600 dark:text-red-400" : ""}`}>{r.failed}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-right tabular-nums">{mins(r.avgMinutes)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{r.handoffs}</td>
                <td className="whitespace-nowrap px-3 py-2.5 text-right text-xs text-slate-500 dark:text-slate-400">{r.lastActive ? ago(r.lastActive) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">Select a worker to give them a task, pause them, approve their work or chat with them.</p>
    </section>
  );
}
