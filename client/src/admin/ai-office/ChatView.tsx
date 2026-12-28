import { ArrowLeft, ClipboardList, Send, UserRound } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Agent, ChatMessage, OfficeState, Task } from "@shared/ai-office";
import type { Desk } from "../desk/useDesk";
import { AgentFigure } from "./AgentSprite";
import Requests, { REQUESTS, requestsOf } from "./Requests";
import { ON_REQUEST, nextRun } from "./schedule";
import { alpha } from "./theme";

// The office's chat: one conversation per agent. In live mode the server answers within
// seconds as that agent (a Claude model that knows the office records); work Sia asks for
// lands on the agent's list for its next scheduled run and shows here as a note in the thread.

const WHEN = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
const DAY = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
const SHORT_DAY = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

const STATUS: Record<Agent["status"], { text: string; dot: string }> = {
  working: { text: "Working", dot: "#22c55e" },
  thinking: { text: "Thinking", dot: "#0ea5e9" },
  idle: { text: "Free", dot: "#94a3b8" },
  meeting: { text: "In a meeting", dot: "#3b76f6" },
  awaiting_approval: { text: "Needs approval", dot: "#f97316" },
  error: { text: "Error", dot: "#ef4444" },
  offline: { text: "Between runs", dot: "#64748b" },
};
const TASK_STATE: Record<Task["status"], string> = {
  queued: "waiting for the next run",
  in_progress: "in progress",
  awaiting_approval: "waiting for your OK",
  done: "done",
  failed: "failed",
};
const STARTERS = ["What did you do this week?", "What's on your list right now?", "What do you need from me?"];

const dayOf = (iso: string) => new Date(iso).toDateString();
function dayLabel(iso: string) {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date(today.getTime() - 86_400_000);
  return d.toDateString() === today.toDateString() ? "Today" : d.toDateString() === yesterday.toDateString() ? "Yesterday" : DAY.format(d);
}
function listTime(iso: string) {
  const d = new Date(iso);
  return d.toDateString() === new Date().toDateString() ? TIME.format(d) : SHORT_DAY.format(d);
}

/** The agent's office character, head and shoulders. */
function Portrait({ agent, color, size }: { agent: Agent; color: string; size: number }) {
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full" style={{ width: size, height: size, background: alpha(color, 0.18) }} aria-hidden>
      <svg viewBox="-14 -51 28 28" width={size} height={size}>
        <AgentFigure avatar={agent.avatar} shirt={color} pose="sit" status="idle" />
      </svg>
    </span>
  );
}

type Item = { kind: "message"; at: string; message: ChatMessage } | { kind: "task"; at: string; task: Task };

export default function ChatView({
  state,
  desk,
  filter,
  agentId,
  seen,
  onAgent,
  onSeen,
  onSend,
  onOpenDesk,
}: {
  state: OfficeState;
  /** Live mode: what the agents want from Sia. */
  desk?: Desk;
  filter: string;
  agentId?: string;
  /** Per agent, the time of the newest message Sia has seen. */
  seen: Record<string, string>;
  onAgent: (agentId?: string) => void;
  onSeen: (agentId: string, at: string) => void;
  onSend: (agentId: string, text: string) => void;
  onOpenDesk: (agentId: string) => void;
}) {
  const colorOf = (a: Agent) => state.departments.find((d) => d.id === a.departmentId)?.color ?? "#64748b";
  const last = (id: string) => state.chats[id]?.[state.chats[id].length - 1];

  // People you talked to most recently first, then the rest in office order.
  const people = useMemo(() => {
    const hired = Object.values(state.agents).filter((a) => a.hired && (filter === "all" || a.departmentId === filter));
    return hired
      .map((a, i) => ({ a, i, at: last(a.id)?.at ?? "" }))
      .sort((x, y) => (x.at || y.at ? y.at.localeCompare(x.at) : 0) || x.i - y.i)
      .map((x) => x.a);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.agents, state.chats, filter]);

  const agent = agentId ? state.agents[agentId] : undefined;
  const requests = desk?.data ? requestsOf(desk.data) : undefined;
  const [from, setFrom] = useState<string>(); // Requests of one agent only
  const showRequests = (id?: string) => {
    setFrom(id);
    onAgent(REQUESTS);
  };
  const onRequests = agentId === REQUESTS;

  return (
    <div className="flex h-full min-h-[380px]">
      <nav className={`w-full shrink-0 overflow-y-auto border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 md:block md:w-72 md:border-r ${agent || (desk && onRequests) ? "hidden" : ""}`} aria-label="Conversations">
        <h2 className="px-4 pb-1 pt-4 text-sm font-semibold text-slate-900 dark:text-white">Chat</h2>
        <p className="px-4 pb-3 text-xs text-slate-500 dark:text-slate-400">Talk to an agent directly.</p>
        <ul>
          {desk && (
            <li>
              <button type="button" onClick={() => showRequests()} aria-current={onRequests || !agent ? "true" : undefined} className={`flex min-h-11 w-full items-center gap-3 px-4 py-2.5 text-left ${onRequests || !agent ? "bg-slate-100 dark:bg-slate-800" : ""} hover:bg-slate-50 dark:hover:bg-slate-800/60`}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300" aria-hidden><ClipboardList className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">Requests</span>
                  <span className="block truncate text-xs text-slate-500 dark:text-slate-400">Waiting for your answer</span>
                </span>
                {!!requests?.total && <Count n={requests.total} />}
              </button>
            </li>
          )}
          {people.map((a) => {
            const m = last(a.id);
            const unread = !!m && m.from === "agent" && m.at > (seen[a.id] ?? "") && a.id !== agentId;
            const on = a.id === agentId;
            return (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => onAgent(a.id)}
                  aria-current={on ? "true" : undefined}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left ${on ? "bg-slate-100 dark:bg-slate-800" : "hover:bg-slate-50 dark:hover:bg-slate-800/60"}`}
                >
                  <Portrait agent={a} color={colorOf(a)} size={40} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className={`truncate text-sm text-slate-900 dark:text-white ${unread ? "font-bold" : "font-semibold"}`}>{a.name}</span>
                      {m && <span className="ml-auto shrink-0 text-[11px] tabular-nums text-slate-500 dark:text-slate-400">{listTime(m.at)}</span>}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className={`truncate text-xs ${unread ? "font-medium text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>
                        {state.chatBusy?.includes(a.id) ? "Writing…" : m ? `${m.from === "human" ? "You: " : ""}${m.text}` : state.departments.find((d) => d.id === a.departmentId)?.name}
                      </span>
                      {unread && <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-blue-600" aria-label="New reply" />}
                    </span>
                  </span>
                  {!!requests?.byAgent.get(a.id) && <Count n={requests.byAgent.get(a.id)!} />}
                </button>
              </li>
            );
          })}
          {people.length === 0 && <li className="px-4 py-6 text-sm text-slate-500">No agents at a desk here yet.</li>}
        </ul>
      </nav>

      {agent ? (
        <Thread key={agent.id} agent={agent} requests={requests?.byAgent.get(agent.id) ?? 0} onRequests={() => showRequests(agent.id)} color={colorOf(agent)} state={state} onBack={() => onAgent(undefined)} onSeen={onSeen} onSend={onSend} onOpenDesk={onOpenDesk} />
      ) : desk ? (
        <div className={`min-w-0 flex-1 ${onRequests ? "flex" : "hidden md:flex"}`}>
          <Requests desk={desk} agentId={from} onAgent={setFrom} onBack={() => onAgent(undefined)} />
        </div>
      ) : (
        <div className="hidden flex-1 place-items-center p-8 text-center md:grid">
          <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">Pick an agent on the left to ask about their work or to give them something to do.</p>
        </div>
      )}
    </div>
  );
}

const Count = ({ n }: { n: number }) => (
  <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-[#c2410c] px-1.5 text-[11px] font-bold tabular-nums text-white">{n}<span className="sr-only"> waiting for you</span></span>
);

function Thread({
  agent,
  requests,
  onRequests,
  color,
  state,
  onBack,
  onSeen,
  onSend,
  onOpenDesk,
}: {
  agent: Agent;
  /** How many things this agent wants from Sia. */
  requests: number;
  onRequests: () => void;
  color: string;
  state: OfficeState;
  onBack: () => void;
  onSeen: (agentId: string, at: string) => void;
  onSend: (agentId: string, text: string) => void;
  onOpenDesk: (agentId: string) => void;
}) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const messages = state.chats[agent.id] ?? [];
  const busy = !!state.chatBusy?.includes(agent.id);
  const note = state.chatNote?.[agent.id];
  const next = state.demo ? undefined : nextRun(agent.id);
  const status = STATUS[agent.paused ? "idle" : agent.status];

  // Messages, plus the work the agent put on its list from this chat, in time order.
  const items = useMemo<Item[]>(() => {
    const tasks = Object.values(state.tasks).filter((t) => t.source === "chat" && t.agentIds.includes(agent.id));
    return [
      ...messages.map((message) => ({ kind: "message" as const, at: message.at, message })),
      ...tasks.map((task) => ({ kind: "task" as const, at: task.createdAt, task })),
    ].sort((a, b) => a.at.localeCompare(b.at));
  }, [messages, state.tasks, agent.id]);

  const newest = messages[messages.length - 1]?.at;
  useEffect(() => {
    if (newest) onSeen(agent.id, newest);
    endRef.current?.scrollIntoView({ block: "end" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newest, busy, items.length]);
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) inputRef.current?.focus();
  }, []);

  const send = () => {
    const t = text.trim();
    if (!t || busy) return;
    onSend(agent.id, t);
    setText("");
    if (inputRef.current) inputRef.current.style.height = "";
  };

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-slate-50 dark:bg-slate-950" aria-label={`Chat with ${agent.name}`}>
      <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900 sm:px-4">
        <button type="button" onClick={onBack} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden" aria-label="All conversations">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <Portrait agent={agent} color={color} size={40} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-white">{agent.name}</h2>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">{agent.role}</p>
        </div>
        <div className="hidden shrink-0 text-right text-[11px] leading-snug text-slate-500 dark:text-slate-400 sm:block">
          <p className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: agent.paused ? "#f97316" : status.dot }} aria-hidden />
            {agent.paused ? "Paused" : status.text}
          </p>
          {next ? <p>Next run {WHEN.format(next)}</p> : !state.demo && ON_REQUEST.includes(agent.id) ? <p>Starts when you press Run now in the Claude app</p> : null}
        </div>
        <button type="button" onClick={() => onOpenDesk(agent.id)} className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
          <UserRound className="h-3.5 w-3.5" /> Desk
        </button>
      </header>

      {requests > 0 && (
        <button type="button" onClick={onRequests} className="flex min-h-11 items-center justify-center gap-2 border-b border-orange-200 bg-orange-50 px-4 text-sm font-semibold text-orange-900 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-200">
          <ClipboardList className="h-4 w-4" aria-hidden /> {requests === 1 ? `${agent.name} has 1 request for you` : `${agent.name} has ${requests} requests for you`}
        </button>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6" aria-live="polite">
        <div className="mx-auto flex max-w-2xl flex-col gap-1.5">
          {items.length === 0 && !busy && (
            <div className="py-10 text-center">
              <div className="mx-auto w-fit"><Portrait agent={agent} color={color} size={72} /></div>
              <p className="mt-3 text-base font-semibold text-slate-900 dark:text-white">Talk to {agent.name}</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">Ask about their work, think something through together, or hand them a job for the next run.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setText(s);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[13px] text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {items.map((it, i) => {
            const newDay = i === 0 || dayOf(items[i - 1].at) !== dayOf(it.at);
            const key = it.kind === "message" ? it.message.id : `task-${it.task.id}`;
            return (
              <div key={key} className="contents">
                {newDay && <p className="my-2 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">{dayLabel(it.at)}</p>}
                {it.kind === "task" ? (
                  <button
                    type="button"
                    onClick={() => onOpenDesk(agent.id)}
                    className="my-1 flex items-start gap-2 self-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <ClipboardList className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color }} />
                    <span>
                      <span className="font-semibold text-slate-900 dark:text-white">On {agent.name}'s list: {it.task.title}</span>
                      <span className="block">
                        {TASK_STATE[it.task.status]}
                        {it.task.status === "queued" && next ? ` (${WHEN.format(next)})` : ""}
                      </span>
                    </span>
                  </button>
                ) : it.message.from === "human" ? (
                  <div className="max-w-[85%] self-end">
                    <p className="whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-slate-900 px-3.5 py-2 text-sm leading-relaxed text-white dark:bg-white dark:text-slate-900">{it.message.text}</p>
                    <p className="mt-0.5 text-right text-[10px] tabular-nums text-slate-400">{TIME.format(new Date(it.at))}</p>
                  </div>
                ) : (
                  <div className="flex max-w-[85%] items-end gap-2 self-start">
                    <Portrait agent={agent} color={color} size={28} />
                    <div className="min-w-0">
                      <p className="whitespace-pre-wrap break-words rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3.5 py-2 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">{it.message.text}</p>
                      <p className="mt-0.5 text-[10px] tabular-nums text-slate-400">{TIME.format(new Date(it.at))}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {busy && messages[messages.length - 1]?.from !== "agent" && (
            <div className="flex items-end gap-2 self-start" role="status" aria-label={`${agent.name} is writing`}>
              <Portrait agent={agent} color={color} size={28} />
              <p className="flex gap-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3.5 py-3 dark:border-slate-800 dark:bg-slate-900">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />
                ))}
              </p>
            </div>
          )}
          {note && !busy && <p role="status" className="my-1 self-center rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">{note}</p>}
          <div ref={endRef} />
        </div>
      </div>

      <form
        className="border-t border-slate-200 bg-white px-3 py-3 dark:border-slate-800 dark:bg-slate-900 sm:px-6"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <div className="mx-auto max-w-2xl">
          <div className="flex items-end gap-2 rounded-3xl border border-slate-300 bg-white py-1.5 pl-4 pr-1.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950">
            <label className="sr-only" htmlFor="ao-chat-box">Message to {agent.name}</label>
            <textarea
              id="ao-chat-box"
              ref={inputRef}
              rows={1}
              maxLength={1000}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                e.target.style.height = "";
                e.target.style.height = `${Math.min(e.target.scrollHeight, 132)}px`;
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder={`Message ${agent.name}`}
              className="max-h-[132px] min-w-0 flex-1 resize-none bg-transparent py-1.5 text-sm leading-relaxed text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />
            <button type="submit" disabled={!text.trim() || busy} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-900 text-white disabled:opacity-30 dark:bg-white dark:text-slate-900" aria-label="Send">
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 px-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
            {state.demo
              ? "Demo data: these replies are simulated."
              : `Replies come at once, written by Claude as ${agent.name} from the office records. Work is done at ${agent.name}'s next run, and anything public still waits for your OK.`}
          </p>
        </div>
      </form>
    </section>
  );
}
