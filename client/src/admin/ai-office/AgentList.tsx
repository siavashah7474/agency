import type { Agent, OfficeState } from "@shared/ai-office";

// The office as a plain list: the main view on phones, and the text alternative to the map.

const STATUS_TEXT: Record<Agent["status"], string> = {
  working: "Working",
  thinking: "Thinking",
  idle: "Free",
  meeting: "In a meeting",
  awaiting_approval: "Needs approval",
  error: "Error",
  offline: "Offline",
};
const STATUS_DOT: Record<Agent["status"], string> = {
  working: "#22c55e",
  thinking: "#0ea5e9",
  idle: "#94a3b8",
  meeting: "#3b76f6",
  awaiting_approval: "#f97316",
  error: "#ef4444",
  offline: "#64748b",
};

export default function AgentList({ state, filter, selectedId, onSelect, onHire }: { state: OfficeState; filter: string; selectedId?: string; onSelect: (id: string) => void; onHire: (departmentId?: string) => void }) {
  const desks = state.departments.filter((d) => d.kind === "desk" && (filter === "all" || d.id === filter));
  return (
    <ul className="space-y-2 p-3" aria-label="Agents">
      {desks.map((dept) => {
        const a = Object.values(state.agents).find((x) => x.departmentId === dept.id);
        if (!a) return null;
        if (!a.hired) {
          return (
            <li key={dept.id} className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-300 p-3 dark:border-slate-700">
              <span className="h-9 w-9 shrink-0 rounded-full opacity-40" style={{ background: dept.color }} aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-slate-500">{dept.name}</span>
                <span className="block text-xs text-slate-400">Coming soon{dept.comingSoon ? `: ${dept.comingSoon}` : ""}</span>
              </span>
              <button type="button" onClick={() => onHire(dept.id)} className="shrink-0 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
                Hire this agent
              </button>
            </li>
          );
        }
        const task = a.currentTaskId ? state.tasks[a.currentTaskId] : undefined;
        const loc = state.locations[a.id];
        const status = a.paused ? "Paused" : loc?.kind === "coffee" ? "Coffee break" : STATUS_TEXT[a.status];
        return (
          <li key={dept.id}>
            <button
              type="button"
              onClick={() => onSelect(a.id)}
              aria-pressed={selectedId === a.id}
              className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left ${selectedId === a.id ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10" : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"}`}
            >
              <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: dept.color }} aria-hidden>
                {a.name[0]}
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white dark:border-slate-900" style={{ background: a.paused ? "#64748b" : STATUS_DOT[a.status] }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white">
                  {a.name} <span className="font-normal text-slate-500">{dept.name}</span>
                  {a.live && <span className="rounded-full bg-pink-100 px-1.5 text-[10px] font-semibold text-pink-800 dark:bg-pink-500/15 dark:text-pink-300">LIVE</span>}
                </span>
                <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                  {status}
                  {task && !a.paused && a.status !== "meeting" ? `: ${task.title}` : ""}
                </span>
                {task && a.status === "working" && !a.paused && (
                  <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <span className="block h-full rounded-full" style={{ width: `${Math.round(task.progress * 100)}%`, background: dept.color }} />
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
