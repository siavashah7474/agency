import { ArrowLeft, Check, ClipboardList, MessageSquare, Pause, Play, Send, ShieldCheck, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Agent, OfficeState } from "@shared/ai-office";
import { timeAgo } from "./ActivityFeed";

// Details of one agent, with its controls. Opens when an agent is clicked.

const STATUS_LABEL: Record<Agent["status"], { text: string; tone: string }> = {
  working: { text: "Working", tone: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300" },
  thinking: { text: "Thinking", tone: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300" },
  idle: { text: "Idle", tone: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
  meeting: { text: "In a meeting", tone: "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300" },
  awaiting_approval: { text: "Waiting for approval", tone: "bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300" },
  error: { text: "Error", tone: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-300" },
  offline: { text: "Offline", tone: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400" },
};

interface Props {
  agent: Agent;
  state: OfficeState;
  onClose: () => void;
  onPause: (paused: boolean) => void;
  onAssign: () => void;
  onApprove: (taskId: string) => void;
  onChat: (text: string) => void;
}

export default function AgentPanel({ agent, state, onClose, onPause, onAssign, onApprove, onChat }: Props) {
  const dept = state.departments.find((d) => d.id === agent.departmentId);
  const task = agent.currentTaskId ? state.tasks[agent.currentTaskId] : undefined;
  const recent = Object.values(state.tasks)
    .filter((t) => t.agentIds.includes(agent.id) && t.status === "done")
    .sort((a, b) => (b.doneAt ?? "").localeCompare(a.doneAt ?? ""))
    .slice(0, 4);
  const waiting = Object.values(state.tasks).filter((t) => t.agentIds.includes(agent.id) && t.status === "awaiting_approval" && !t.approvalNote);
  const status = agent.paused ? { text: "Paused", tone: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300" } : STATUS_LABEL[agent.status];
  const [chatOpen, setChatOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
    setChatOpen(false);
  }, [agent.id]);

  return (
    <section aria-labelledby="ao-agent-name" className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-start gap-3 border-b border-slate-200 p-4 dark:border-slate-800">
        <button type="button" onClick={onClose} className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Back to activity">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h2 id="ao-agent-name" ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-slate-900 outline-none dark:text-white">
            {agent.name}
          </h2>
          <p className="text-[13px] text-slate-600 dark:text-slate-400">{agent.role}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${status.tone}`}>{status.text}</span>
            <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-white" style={{ background: dept?.color }}>
              {dept?.name}
            </span>
            {agent.live && <span className="rounded-full bg-pink-100 px-2 py-0.5 text-[11px] font-semibold text-pink-800 dark:bg-pink-500/15 dark:text-pink-300">Live agent</span>}
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4">
        {!agent.connected && (agent.live || !state.demo) && (
          <p className="rounded-xl border border-pink-200 bg-pink-50 p-3 text-[13px] leading-relaxed text-pink-900 dark:border-pink-500/30 dark:bg-pink-500/10 dark:text-pink-200">
            {state.demo
              ? "This agent runs in production. It is not connected to the office yet, so the activity and figures here are demo data."
              : `${agent.name} hasn't reported to the office yet. Its status and work show here from its first report.`}
          </p>
        )}

        {/* controls */}
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => onPause(!agent.paused)} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
            {agent.paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {agent.paused ? "Resume" : "Pause"}
          </button>
          <button type="button" onClick={onAssign} className="inline-flex items-center justify-center gap-1.5 rounded-full bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
            <ClipboardList className="h-4 w-4" /> Assign task
          </button>
          <button type="button" onClick={() => setChatOpen((v) => !v)} aria-expanded={chatOpen} className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
            <MessageSquare className="h-4 w-4" /> Chat
          </button>
          <button
            type="button"
            disabled={!waiting.length}
            onClick={() => waiting[0] && onApprove(waiting[0].id)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-orange-300 px-3 py-2 text-sm font-medium text-orange-800 hover:bg-orange-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400 dark:border-orange-500/40 dark:text-orange-300 dark:hover:bg-orange-500/10 dark:disabled:border-slate-800 dark:disabled:text-slate-600"
          >
            <Check className="h-4 w-4" /> Approve{waiting.length > 1 ? ` (${waiting.length})` : ""}
          </button>
        </div>

        {chatOpen && <Chat agent={agent} state={state} onSend={onChat} onClose={() => setChatOpen(false)} />}

        <Block title="Current task">
          {task ? (
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{task.title}</p>
              {task.brief && <p className="mt-1 text-[13px] text-slate-600 dark:text-slate-400">{task.brief}</p>}
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800" role="progressbar" aria-valuenow={Math.round(task.progress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Task progress">
                <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${Math.round(task.progress * 100)}%`, background: dept?.color }} />
              </div>
              <p className="mt-1 text-xs text-slate-500">{Math.round(task.progress * 100)}% · {task.priority} priority{task.source === "human" ? " · assigned by you" : ""}</p>
            </div>
          ) : (
            <p className="text-[13px] text-slate-500">No task right now.</p>
          )}
        </Block>

        {agent.id === "social" && <SocialStats state={state} />}

        <Block title="Recent output">
          {recent.length ? (
            <ul className="space-y-2">
              {recent.map((t) => (
                <li key={t.id} className="rounded-lg border border-slate-200 p-2.5 dark:border-slate-800">
                  <p className="flex items-start justify-between gap-2 text-[13px] font-medium text-slate-900 dark:text-white">
                    <span>{t.title}</span>
                    {t.securityChecked && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-sky-700 dark:text-sky-300" title="Checked by IT & Security">
                        <ShieldCheck className="h-3.5 w-3.5" /> Checked
                      </span>
                    )}
                  </p>
                  {t.outputs?.[0]?.preview && <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{t.outputs[0].preview}</p>}
                  {t.doneAt && <p className="mt-1 text-[11px] text-slate-400">{timeAgo(t.doneAt)}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-slate-500">Nothing finished yet in this session.</p>
          )}
        </Block>

        <Block title="Details">
          <dl className="grid grid-cols-[auto,1fr] gap-x-4 gap-y-1.5 text-[13px]">
            <dt className="text-slate-500">Tasks done today</dt>
            <dd className="font-medium text-slate-900 dark:text-white">{agent.tasksDoneToday}</dd>
            <dt className="text-slate-500">Last activity</dt>
            <dd className="text-slate-900 dark:text-white">{Date.parse(agent.lastActivityAt) > 0 ? timeAgo(agent.lastActivityAt) : "Never"}</dd>
            {agent.model && (
              <>
                <dt className="text-slate-500">Model</dt>
                <dd className="text-slate-900 dark:text-white">{agent.model}</dd>
              </>
            )}
            {agent.tools?.length ? (
              <>
                <dt className="text-slate-500">Tools</dt>
                <dd className="text-slate-900 dark:text-white">{agent.tools.join(", ")}</dd>
              </>
            ) : null}
          </dl>
        </Block>
      </div>
    </section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">{title}</h3>
      {children}
    </div>
  );
}

function SocialStats({ state }: { state: OfficeState }) {
  const s = state.social;
  if (!state.demo) {
    const live: [string, number][] = [
      ["Published", s.publishedThisWeek],
      ["Scheduled", s.postsScheduled],
      ["Comments + DMs in", s.commentsThisWeek],
      ["Still to answer", s.waitingReplies],
    ];
    return (
      <Block title="Instagram + Facebook, last 7 days (from Jack's reports)">
        <div className="grid grid-cols-2 gap-2">
          {live.map(([label, value]) => (
            <div key={label} className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/60">
              <p className="text-lg font-semibold tabular-nums text-slate-900 dark:text-white">{value}</p>
              <p className="text-[11px] text-slate-500">{label}</p>
            </div>
          ))}
        </div>
        {s.latestCaption && (
          <p className="mt-2 rounded-lg border border-slate-200 p-2.5 text-[13px] text-slate-700 dark:border-slate-800 dark:text-slate-300">
            <span className="block text-[11px] font-medium text-slate-500">Latest post</span>
            {s.latestCaption}
          </p>
        )}
      </Block>
    );
  }
  const trend = s.followersTrend;
  const min = Math.min(...trend);
  const max = Math.max(...trend);
  const line = trend.map((v, i) => `${(i / (trend.length - 1)) * 100},${28 - ((v - min) / Math.max(1, max - min)) * 24}`).join(" ");
  const stats: [string, number][] = [
    ["Posts scheduled", s.postsScheduled],
    ["Published this week", s.publishedThisWeek],
    ["Likes this week", s.likesThisWeek],
    ["Comments this week", s.commentsThisWeek],
    ["Replies waiting", s.waitingReplies],
  ];
  return (
    <Block title="Instagram + Facebook (demo figures)">
      <div className="grid grid-cols-2 gap-2">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/60">
            <p className="text-lg font-semibold tabular-nums text-slate-900 dark:text-white">{value}</p>
            <p className="text-[11px] text-slate-500">{label}</p>
          </div>
        ))}
        <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800/60">
          <svg viewBox="0 0 100 30" className="h-7 w-full" aria-hidden>
            <polyline points={line} fill="none" stroke="#ec4899" strokeWidth={2} vectorEffect="non-scaling-stroke" />
          </svg>
          <p className="text-[11px] text-slate-500">Followers, 7 days</p>
        </div>
      </div>
      <p className="mt-2 rounded-lg border border-slate-200 p-2.5 text-[13px] text-slate-700 dark:border-slate-800 dark:text-slate-300">
        <span className="block text-[11px] font-medium text-slate-500">Latest caption</span>
        {s.latestCaption}
      </p>
    </Block>
  );
}

function Chat({ agent, state, onSend, onClose }: { agent: Agent; state: OfficeState; onSend: (text: string) => void; onClose: () => void }) {
  const [text, setText] = useState("");
  const messages = state.chats[agent.id] ?? [];
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages.length]);
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2 dark:border-slate-800">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Chat with {agent.name} {state.demo ? "(demo replies)" : "(it reads this on its next run)"}
        </p>
        <button type="button" onClick={onClose} className="grid h-6 w-6 place-items-center rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Close chat">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <ol ref={listRef} className="max-h-48 space-y-2 overflow-y-auto p-3" aria-live="polite">
        {messages.length === 0 && <li className="text-xs text-slate-500">Ask {agent.name} about its work or give a quick instruction.</li>}
        {messages.map((m) => (
          <li key={m.id} className={`max-w-[85%] rounded-2xl px-3 py-1.5 text-[13px] ${m.from === "human" ? "ml-auto bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200"}`}>
            {m.text}
          </li>
        ))}
      </ol>
      <form
        className="flex gap-2 border-t border-slate-200 p-2 dark:border-slate-800"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          onSend(text.trim());
          setText("");
        }}
      >
        <label className="sr-only" htmlFor="ao-chat-input">Message to {agent.name}</label>
        <input
          id="ao-chat-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Message ${agent.name}`}
          className="min-w-0 flex-1 rounded-full border border-slate-300 bg-transparent px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:text-white"
        />
        <button type="submit" className="grid h-8 w-8 place-items-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900" aria-label="Send">
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
