import { Check } from "lucide-react";
import type { ActivityEvent, OfficeState, Task } from "@shared/ai-office";

// Approvals waiting for a person, then the live activity log (newest first).

export function timeAgo(iso: string, now = Date.now()): string {
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (s < 5) return "now";
  if (s < 60) return `${s}s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const d = new Date(iso);
  if (s < 20 * 3600) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString([], { day: "numeric", month: "short" });
}

const TYPE_LABEL: Partial<Record<ActivityEvent["type"], string>> = {
  handoff: "Handoff",
  needs_approval: "Approval",
  meeting_started: "Meeting",
  meeting_ended: "Meeting",
  error: "Error",
  recovered: "Fixed",
  security_check: "Security",
  post_published: "Social",
  post_scheduled: "Social",
  comment_received: "Social",
  dm_received: "Social",
  reply_sent: "Social",
  hired: "Hired",
};

export function Approvals({ state, onApprove, onSelect }: { state: OfficeState; onApprove?: (taskId: string) => void; onSelect: (agentId: string) => void }) {
  const waiting = Object.values(state.tasks).filter((t) => t.status === "awaiting_approval");
  if (!waiting.length) return null;
  return (
    <section aria-labelledby="ao-approvals" className="border-b border-slate-200 p-4 dark:border-slate-800">
      <h2 id="ao-approvals" className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-orange-500 px-1.5 text-[11px] font-bold text-white">{waiting.length}</span>
        Waiting for your approval
      </h2>
      <ul className="mt-3 space-y-2">
        {waiting.map((t) => (
          <ApprovalRow key={t.id} task={t} state={state} onApprove={onApprove} onSelect={onSelect} />
        ))}
      </ul>
    </section>
  );
}

function ApprovalRow({ task, state, onApprove, onSelect }: { task: Task; state: OfficeState; onApprove?: (id: string) => void; onSelect: (id: string) => void }) {
  const agent = state.agents[task.agentIds[0]];
  return (
    <li className="flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 p-2.5 dark:border-orange-500/30 dark:bg-orange-500/10">
      <button type="button" className="min-w-0 flex-1 text-left" onClick={() => agent && onSelect(agent.id)}>
        <span className="block truncate text-[13px] font-medium text-slate-900 dark:text-white">{task.title}</span>
        <span className="block text-xs text-slate-500 dark:text-slate-400">{agent?.name ?? "Agent"} · {state.departments.find((d) => d.id === agent?.departmentId)?.name}</span>
      </button>
      {task.approvalNote ? (
        <span className="max-w-[9rem] shrink-0 text-right text-[11px] leading-snug text-orange-900 dark:text-orange-200">{task.approvalNote}</span>
      ) : onApprove && (
        <button
          type="button"
          onClick={() => onApprove(task.id)}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900"
        >
          <Check className="h-3.5 w-3.5" /> Approve
        </button>
      )}
    </li>
  );
}

export function ActivityFeed({ state, onSelect, limit = 60 }: { state: OfficeState; onSelect: (agentId: string) => void; limit?: number }) {
  const now = Date.now();
  return (
    <section aria-labelledby="ao-feed" className="flex min-h-0 flex-1 flex-col">
      <h2 id="ao-feed" className="px-4 pb-2 pt-4 text-sm font-semibold text-slate-900 dark:text-white">
        Activity
      </h2>
      <ol className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-2 pb-4" aria-live="polite" aria-relevant="additions">
        {state.events.slice(0, limit).map((e) => {
          const agent = state.agents[e.agentId];
          const dept = state.departments.find((d) => d.id === agent?.departmentId);
          const tag = TYPE_LABEL[e.type];
          return (
            <li key={e.id} className="ao-new">
              <button
                type="button"
                onClick={() => agent && onSelect(agent.id)}
                className="flex w-full gap-2.5 rounded-lg px-2 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800/70"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: e.type === "error" ? "#ef4444" : dept?.color ?? "#94a3b8" }} aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] leading-snug text-slate-800 dark:text-slate-200">{e.message}</span>
                  <span className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <time dateTime={e.at}>{timeAgo(e.at, now)}</time>
                    {tag && <span className="rounded-full bg-slate-100 px-1.5 py-px text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tag}</span>}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
