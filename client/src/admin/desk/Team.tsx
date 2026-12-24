import { useState } from "react";
import type { DeskData } from "@shared/desk";
import { AGENTS } from "../ai-office/office.config";
import { AGENT_RUNS, type AgentRun } from "../ai-office/schedule";
import { btn, clock, dayLabel, Face, field, Problem } from "./parts";
import { type Desk, useAction } from "./useDesk";

// Team: one card per agent. What they do, their last result, what is on their list, and whether
// a planned run went by without a report.

const DOES: Record<string, string> = {
  assistant: "Your brief, reminders and the daily report",
  leads: "Finds clients, writes and sends emails",
  social: "Instagram and Facebook",
  blog: "Writes the blog and looks after Google search",
  marketing: "Trends and marketing ideas",
  research: "New tools, products and AI news",
  it: "Website health and security",
  dev: "Builds and fixes the website",
  uxui: "Reviews one page a week",
  designer: "Designs posts and stories",
  product: "Builds products when you ask",
};
const ORDER = Object.keys(DOES);
const RESULT = new Set(["task_done", "post_published", "post_scheduled", "post_drafted", "security_check", "reply_sent"]);
const DAYS = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
const and = (list: string[]) => (list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`);

function schedule(runs: AgentRun[]) {
  if (!runs.length) return "When you ask";
  const byTime = new Map<string, number[]>();
  for (const r of runs) byTime.set(r.time, [...(byTime.get(r.time) ?? []), ...r.days]);
  const byDays = new Map<string, string[]>();
  byTime.forEach((days, time) => {
    const d = Array.from(new Set(days)).sort();
    const label = d.length === 7 ? "Every day" : d.join() === "1,2,3,4,5" ? "Weekdays" : and(d.map((x) => DAYS[x]));
    byDays.set(label, [...(byDays.get(label) ?? []), time].sort());
  });
  return Array.from(byDays, ([d, t]) => `${d} at ${and(t)}`).join(". ");
}

/** The latest planned run that should have reported by now (a run gets two hours). */
function lastDue(runs: AgentRun[], now: Date): Date | undefined {
  const limit = +now - 2 * 3600_000;
  const times = runs.flatMap((r) =>
    Array.from({ length: 8 }, (_, back) => {
      const d = new Date(now);
      d.setDate(now.getDate() - back);
      const [h, m] = r.time.split(":").map(Number);
      d.setHours(h, m, 0, 0);
      return r.days.includes(d.getDay()) && +d <= limit ? d : undefined;
    }),
  );
  return times.filter((d): d is Date => !!d).sort((a, b) => +b - +a)[0];
}

export default function Team({ data, desk }: { data: DeskData; desk: Desk }) {
  const now = new Date();
  const cards = ORDER.filter((id) => AGENTS.some((a) => a.id === id)).map((id) => {
    const runs = AGENT_RUNS.filter((r) => r.agentId === id);
    const row = data.agents.find((a) => a.agentId === id);
    const due = lastDue(runs, now);
    const missed = due && !row?.paused && (!row?.lastReportAt || Date.parse(row.lastReportAt) < +due) ? due : undefined;
    return { id, runs, row, missed };
  });
  const quiet = cards.filter((c) => c.missed).length;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-6 sm:px-6 lg:pt-10">
      <h1 className="font-['Poppins'] text-[26px] font-semibold leading-tight tracking-[-0.01em] sm:text-3xl">Team</h1>
      <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-[#56627a]">
        {quiet === 0 ? "Everyone reported after their last planned run." : `${quiet} of ${cards.length} agents haven't reported since their last planned run.`} Agents marked “Needs your laptop” only work while it's on; the others always do.
      </p>
      <ul className="mt-5 grid items-start gap-3 md:grid-cols-2">
        {cards.map((c) => <AgentCard key={c.id} {...c} data={data} desk={desk} />)}
      </ul>
    </div>
  );
}

function AgentCard({ id, runs, row, missed, data, desk }: { id: string; runs: AgentRun[]; row?: DeskData["agents"][number]; missed?: Date; data: DeskData; desk: Desk }) {
  const agent = AGENTS.find((a) => a.id === id)!;
  const { busy, error, run } = useAction();
  const [asking, setAsking] = useState(false);
  const [job, setJob] = useState("");
  const last = data.events.find((e) => e.agentId === id && RESULT.has(e.type));
  const list = data.tasks.filter((t) => t.agentIds.includes(id) && (t.status === "queued" || (t.status === "in_progress" && Date.now() - Date.parse(t.updatedAt) < 2 * 86_400_000)));

  const give = async () => {
    const text = job.trim();
    if (!text) return;
    const [first, ...rest] = text.split("\n");
    const title = first.length > 120 ? `${first.slice(0, 117)}…` : first;
    const ok = await run("job", () => desk.act("/api/admin/office/task", { agentIds: [id], title, brief: rest.length || first.length > 120 ? text : undefined }));
    if (ok) {
      setJob("");
      setAsking(false);
    }
  };

  return (
    <li className="rounded-2xl bg-white p-4">
      <div className="flex gap-3">
        <Face id={id} size={48} alert={!!missed} />
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold leading-snug">{agent.name}{row?.paused && <span className="ml-2 rounded-md bg-[#e9edf5] px-2 py-0.5 text-xs font-medium text-[#33415c]">Paused</span>}</h2>
          <p className="text-sm text-[#56627a]">{DOES[id]}</p>
          {missed && <p className="mt-2 rounded-lg bg-[#fff0e0] px-3 py-2 text-sm leading-relaxed text-[#8a3b06]">No report from the {clock(missed.toISOString())} run {dayLabel(missed.toISOString()).replace(/^[TY]/, (x) => x.toLowerCase()).replace(/^(?=\d)/, "on ")}.</p>}
          {last ? (
            <>
              <p className="mt-2.5 break-words text-sm leading-relaxed">{last.message}</p>
              <p className="text-[13px] text-[#56627a]">{dayLabel(last.at)}, {clock(last.at)}</p>
            </>
          ) : (
            <p className="mt-2.5 text-sm text-[#3b4761]">No result reported yet.</p>
          )}
          {list.length > 0 && (
            <div className="mt-3 text-sm">
              <p className="font-semibold">On the list</p>
              <ul className="mt-1 space-y-1">
                {list.slice(0, 4).map((t) => <li key={t.id} className="break-words leading-relaxed text-[#3b4761]">{t.title}{t.status === "in_progress" ? " (working on it)" : ""}</li>)}
                {list.length > 4 && <li className="text-[#56627a]">And {list.length - 4} more</li>}
              </ul>
            </div>
          )}
          <p className="mt-2.5 text-[13px] text-[#56627a]">{schedule(runs)}{runs.every((r) => r.cloud) && runs.length > 0 ? "" : ". Needs your laptop"}</p>
        </div>
      </div>
      {asking && (
        <div className="mt-3">
          <label htmlFor={`job-${id}`} className="text-sm font-medium">What should {agent.name} do?</label>
          <textarea id={`job-${id}`} autoFocus value={job} maxLength={1500} onChange={(e) => setJob(e.target.value)} rows={3} className={`${field} mt-1.5 py-2.5`} />
          <p className="mt-1 text-[13px] text-[#56627a]">{agent.name} reads this at the next run.</p>
        </div>
      )}
      <Problem>{error}</Problem>
      <div className="mt-2 flex justify-end gap-1">
        {asking ? (
          <>
            <button type="button" className={btn.small} onClick={() => setAsking(false)}>Cancel</button>
            <button type="button" disabled={!!busy || !job.trim()} className={btn.main} onClick={give}>{busy === "job" ? "Saving…" : "Add to list"}</button>
          </>
        ) : (
          <>
            <button type="button" disabled={!!busy} className={btn.small} onClick={() => run("pause", () => desk.act("/api/admin/office/pause", { agentId: id, paused: !row?.paused }))}>{row?.paused ? "Resume" : "Pause"}</button>
            <button type="button" className={btn.small} onClick={() => setAsking(true)}>Give a job</button>
          </>
        )}
      </div>
    </li>
  );
}
