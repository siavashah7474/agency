import { useEffect, useState } from "react";
import type { OfficeState, PropId, Task } from "@shared/ai-office";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { AssignTaskInput, HireInput } from "./data/OfficeDataSource";
import { ON_REQUEST, nextRun } from "./schedule";

const input =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";
const label = "mb-1 block text-[13px] font-medium text-slate-700";
const WHEN = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

// ── Assign task ──────────────────────────────────────────────────────────────

export function TaskForm({
  open,
  onOpenChange,
  state,
  presetAgentId,
  presetDeadline,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  state: OfficeState;
  presetAgentId?: string;
  presetDeadline?: string;
  onSubmit: (input: AssignTaskInput) => void;
}) {
  const hired = Object.values(state.agents).filter((a) => a.hired);
  const [title, setTitle] = useState("");
  const [brief, setBrief] = useState("");
  const [agentIds, setAgentIds] = useState<string[]>([]);
  const [priority, setPriority] = useState<Task["priority"]>("normal");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setTitle("");
    setBrief("");
    setAgentIds(presetAgentId ? [presetAgentId] : []);
    setPriority("normal");
    setDeadline(presetDeadline ?? "");
    setError("");
  }, [open, presetAgentId, presetDeadline]);

  const toggle = (id: string) => setAgentIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Assign a task</DialogTitle>
          <DialogDescription>
            {state.demo
              ? "The agent stops what it is doing and starts this right away. With three or more agents, they meet in the Meeting Room first."
              : "The agent reads it at its next run and reports back here. Anything public still waits for your OK."}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return setError("Write a short task title.");
            if (!agentIds.length) return setError("Choose at least one agent.");
            onSubmit({ title: title.trim(), brief: brief.trim() || undefined, agentIds, priority, deadline: deadline || undefined });
            onOpenChange(false);
          }}
        >
          <div>
            <label className={label} htmlFor="ao-task-title">Task</label>
            <input id="ao-task-title" className={input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Write a blog post about missed calls at dental clinics" autoFocus />
          </div>
          <div>
            <label className={label} htmlFor="ao-task-brief">Brief (optional)</label>
            <textarea id="ao-task-brief" className={`${input} min-h-[72px]`} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="Audience, tone, links, anything the agent should know" />
          </div>
          <fieldset>
            <legend className={label}>Agents</legend>
            <div className="flex flex-wrap gap-2">
              {hired.map((a) => {
                const dept = state.departments.find((d) => d.id === a.departmentId);
                const on = agentIds.includes(a.id);
                return (
                  <label key={a.id} className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 text-slate-700 hover:bg-slate-50"}`}>
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(a.id)} />
                    <span className="h-2 w-2 rounded-full" style={{ background: dept?.color }} aria-hidden />
                    {a.name} <span className={on ? "text-slate-300" : "text-slate-400"}>{dept?.name}</span>
                  </label>
                );
              })}
            </div>
            {agentIds.length >= 3 && <p className="mt-2 text-xs text-blue-700">Team task: these {agentIds.length} agents will meet in the Meeting Room.</p>}
            {!state.demo && agentIds.length > 0 && (
              <ul className="mt-2 space-y-0.5 text-xs text-slate-600">
                {agentIds.map((id) => {
                  const next = nextRun(id);
                  const late = next && deadline && next.toISOString().slice(0, 10) > deadline;
                  return (
                    <li key={id} className={late ? "text-amber-700" : undefined}>
                      {state.agents[id]?.name}: {next ? `next run ${WHEN.format(next)}` : ON_REQUEST.includes(id) ? "starts when you press Run now in the Claude app" : "no schedule yet"}
                      {late ? ", after your date" : ""}
                    </li>
                  );
                })}
              </ul>
            )}
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label} htmlFor="ao-task-priority">Priority</label>
              <select id="ao-task-priority" className={input} value={priority} onChange={(e) => setPriority(e.target.value as Task["priority"])}>
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className={label} htmlFor="ao-task-deadline">Do by (optional)</label>
              <input id="ao-task-deadline" type="date" className={input} value={deadline} onChange={(e) => setDeadline(e.target.value)} />
            </div>
          </div>
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={() => onOpenChange(false)} className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Cancel</button>
            <button type="submit" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Assign task</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Hire ─────────────────────────────────────────────────────────────────────

const PROP_CHOICES: { id: PropId; label: string }[] = [
  { id: "headset", label: "Headset" },
  { id: "multiMonitor", label: "Two monitors" },
  { id: "plant", label: "Plant" },
  { id: "drafts", label: "Stack of drafts" },
  { id: "calculator", label: "Calculator" },
  { id: "invoices", label: "Invoices" },
];
const COLORS = ["#06b6d4", "#8b5cf6", "#f43f5e", "#84cc16", "#eab308", "#14b8a6"];

export function HireDialog({
  open,
  onOpenChange,
  state,
  presetDepartmentId,
  onHire,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  state: OfficeState;
  presetDepartmentId?: string;
  onHire: (input: HireInput) => void;
}) {
  const unhired = Object.values(state.agents).filter((a) => !a.hired);
  const [choice, setChoice] = useState<string>("new");
  const [name, setName] = useState("");
  const [agentName, setAgentName] = useState("");
  const [role, setRole] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [props, setProps] = useState<PropId[]>(["multiMonitor", "plant"]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const preset = presetDepartmentId && unhired.find((a) => a.departmentId === presetDepartmentId);
    setChoice(preset ? preset.departmentId : unhired[0]?.departmentId ?? "new");
    setName("");
    setAgentName("");
    setRole("");
    setError("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, presetDepartmentId]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Hire an agent</DialogTitle>
          <DialogDescription>
            {state.demo
              ? "In this demo, hiring only adds the agent to the office on this computer."
              : "This opens the agent's desk. It stays offline until a real agent (for example a scheduled task in the Claude app) reports to the office."}
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (choice !== "new") {
              onHire({ departmentId: choice });
            } else {
              if (!name.trim() || !agentName.trim()) return setError("Give the department and the agent a name.");
              onHire({ newDepartment: { name: name.trim(), color, props, agentName: agentName.trim(), role: role.trim() || `${name.trim()} Agent` } });
            }
            onOpenChange(false);
          }}
        >
          <fieldset className="space-y-2">
            <legend className={label}>Role</legend>
            {unhired.map((a) => {
              const dept = state.departments.find((d) => d.id === a.departmentId);
              return (
                <label key={a.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${choice === a.departmentId ? "border-slate-900 bg-slate-50" : "border-slate-200 hover:bg-slate-50"}`}>
                  <input type="radio" name="ao-hire" className="mt-1" checked={choice === a.departmentId} onChange={() => setChoice(a.departmentId)} />
                  <span>
                    <span className="block text-sm font-medium text-slate-900">{a.role}</span>
                    <span className="block text-xs text-slate-500">{dept?.comingSoon ?? `Desk in ${dept?.name}`}</span>
                  </span>
                </label>
              );
            })}
            <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 ${choice === "new" ? "border-slate-900 bg-slate-50" : "border-slate-200 hover:bg-slate-50"}`}>
              <input type="radio" name="ao-hire" className="mt-1" checked={choice === "new"} onChange={() => setChoice("new")} />
              <span>
                <span className="block text-sm font-medium text-slate-900">New department</span>
                <span className="block text-xs text-slate-500">Opens a new room on the floor with its own desk.</span>
              </span>
            </label>
          </fieldset>

          {choice === "new" && (
            <div className="space-y-3 rounded-xl border border-slate-200 p-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={label} htmlFor="ao-hire-dept">Department</label>
                  <input id="ao-hire-dept" className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Customer Success" />
                </div>
                <div>
                  <label className={label} htmlFor="ao-hire-name">Agent name</label>
                  <input id="ao-hire-name" className={input} value={agentName} onChange={(e) => setAgentName(e.target.value)} placeholder="Robin" />
                </div>
              </div>
              <div>
                <label className={label} htmlFor="ao-hire-role">What it does (optional)</label>
                <input id="ao-hire-role" className={input} value={role} onChange={(e) => setRole(e.target.value)} placeholder="Checks in with new clients after launch" />
              </div>
              <fieldset>
                <legend className={label}>Colour</legend>
                <div className="flex gap-2">
                  {COLORS.map((c) => (
                    <label key={c} className="cursor-pointer">
                      <input type="radio" name="ao-hire-color" className="peer sr-only" checked={color === c} onChange={() => setColor(c)} />
                      <span className="block h-7 w-7 rounded-full ring-offset-2 peer-checked:ring-2 peer-checked:ring-slate-900 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500" style={{ background: c }} />
                      <span className="sr-only">{c}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={label}>Things on the desk</legend>
                <div className="flex flex-wrap gap-2">
                  {PROP_CHOICES.map((pc) => {
                    const on = props.includes(pc.id);
                    return (
                      <label key={pc.id} className={`cursor-pointer rounded-full border px-3 py-1 text-[13px] ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 text-slate-700"}`}>
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => setProps((ps) => (on ? ps.filter((x) => x !== pc.id) : [...ps, pc.id]))} />
                        {pc.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          )}
          {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={() => onOpenChange(false)} className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Cancel</button>
            <button type="submit" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Hire agent</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
