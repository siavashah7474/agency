import type { ActivityEvent, Agent, AgentLocation, AgentStatus, ChatMessage, OfficeState, SocialStats, Task } from "@shared/ai-office";
import { blogPosts } from "@/data/blog";
import { AGENTS, DEPARTMENTS } from "../office.config";
import { nextRun } from "../schedule";
import type { AssignTaskInput, HireInput, OfficeDataSource } from "./OfficeDataSource";

// ─────────────────────────────────────────────────────────────────────────────
// Live office: everything comes from Supabase through /api/admin/office (admin login).
// Agents write there with POST /api/office/report; this page polls every 15 seconds.
// Nothing is simulated: an agent that hasn't reported yet shows as offline with no activity.
// Besides the reports, published blog posts (from the site's own post list) show on Quill's desk.
// Chat: the server answers a message within seconds as that agent (see /api/admin/office/chat).
// When it can't, the message waits in the agent's inbox for its next run.
// ─────────────────────────────────────────────────────────────────────────────

const POLL_MS = 15_000;
const BLOG_RECENT_DAYS = 14;

interface Row {
  [key: string]: any;
}
interface OfficeResponse {
  agents: Row[];
  tasks: Row[];
  events: Row[];
  chats: Row[];
  drafts?: OfficeState["drafts"];
  reporting: boolean;
}

// Why a chat message got no instant reply, by the server's reason code.
const NO_REPLY: Record<string, string> = {
  off: "Instant replies aren't switched on for this site yet.",
  limit: "Today's instant replies are used up.",
  "no-answer": "No instant reply came back this time.",
};

const iso = (v: unknown) => (v ? new Date(v as string).toISOString() : undefined);
const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

function blogEvents(): ActivityEvent[] {
  const since = Date.now() - BLOG_RECENT_DAYS * 86_400_000;
  return blogPosts.flatMap((p) => {
    const t = Date.parse(p.date);
    if (!Number.isFinite(t) || t < since) return [];
    // Posts carry a date only; show them at 09:00, when the blog task runs.
    const at = new Date(t + 9 * 3600_000).toISOString();
    return [{ id: `blog-${p.slug}`, agentId: "blog", type: "post_published", message: `Published on the blog: ${p.title}`, at }];
  });
}

function socialFrom(events: ActivityEvent[]): SocialStats {
  const week = Date.now() - 7 * 86_400_000;
  const mine = events.filter((e) => e.agentId === "social" && Date.parse(e.at) >= week);
  const count = (type: ActivityEvent["type"]) => mine.filter((e) => e.type === type).length;
  const received = count("comment_received") + count("dm_received");
  const latest = mine.find((e) => e.type === "post_published" || e.type === "post_scheduled" || e.type === "post_drafted");
  return {
    postsScheduled: count("post_scheduled"),
    publishedThisWeek: count("post_published"),
    latestCaption: latest?.message ?? "",
    likesThisWeek: 0,
    commentsThisWeek: received,
    followersTrend: [],
    waitingReplies: Math.max(0, received - count("reply_sent")),
  };
}

function build(data: OfficeResponse | undefined, previous: OfficeState): OfficeState {
  const rows = new Map((data?.agents ?? []).map((r) => [r.agent_id as string, r]));
  const tasks: Record<string, Task> = {};
  for (const r of data?.tasks ?? []) {
    tasks[r.id] = {
      id: r.id,
      title: r.title,
      brief: r.brief ?? undefined,
      agentIds: r.agent_ids ?? [],
      priority: r.priority ?? "normal",
      deadline: r.deadline ?? undefined,
      status: r.status,
      progress: Number(r.progress) || 0,
      outputs: Array.isArray(r.outputs) && r.outputs.length ? r.outputs : undefined,
      createdAt: iso(r.created_at)!,
      doneAt: iso(r.done_at),
      source: r.source ?? "flow",
      approvalNote: r.approval_note ?? undefined,
    };
  }
  const events: ActivityEvent[] = [
    ...(data?.events ?? []).map((r) => ({
      id: `ev-${r.id}`,
      agentId: r.agent_id,
      type: r.type,
      taskId: r.task_id ?? undefined,
      message: r.message,
      status: (r.status ?? undefined) as AgentStatus | undefined,
      at: iso(r.at)!,
    })),
    ...blogEvents().filter((b) => !(data?.events ?? []).some((r) => r.agent_id === "blog" && r.type === "post_published" && b.message.endsWith(r.message.replace(/^Published:\s*/, "")))),
  ].sort((a, b) => b.at.localeCompare(a.at));

  const today = startOfToday();
  const agents: Record<string, Agent> = {};
  for (const seed of AGENTS) {
    const row = rows.get(seed.id);
    const connected = !!row?.last_report_at;
    const lastEvent = events.find((e) => e.agentId === seed.id);
    const doneToday = Object.values(tasks).filter(
      (t) => t.agentIds.includes(seed.id) && t.status === "done" && t.doneAt && Date.parse(t.doneAt) >= today,
    ).length;
    agents[seed.id] = {
      ...seed,
      hired: row?.hired ?? seed.hired,
      connected,
      paused: !!row?.paused,
      status: connected ? ((row?.status as AgentStatus) ?? "idle") : "offline",
      currentTaskId: row?.current_task_id ?? undefined,
      tasksDoneToday: doneToday,
      lastActivityAt: lastEvent?.at ?? iso(row?.last_report_at) ?? new Date(0).toISOString(),
    };
  }

  const chats: Record<string, ChatMessage[]> = {};
  for (const r of data?.chats ?? []) {
    (chats[r.agent_id] ??= []).push({ id: `chat-${r.id}`, agentId: r.agent_id, from: r.sender === "agent" ? "agent" : "human", text: r.text, at: iso(r.at)! });
  }

  const locations: Record<string, AgentLocation> = {};
  for (const id of Object.keys(agents)) locations[id] = { kind: "desk" };

  return {
    ...previous,
    departments: DEPARTMENTS,
    agents,
    tasks,
    events,
    handoffs: [],
    meeting: undefined,
    locations,
    social: socialFrom(events),
    chats,
    drafts: data?.drafts ?? previous.drafts,
    demo: false,
    reporting: data?.reporting ?? previous.reporting,
    loading: false,
  };
}

export function createLiveSource(token: string): OfficeDataSource {
  const listeners = new Set<() => void>();
  let timer: number | undefined;
  let alive = false;
  let state: OfficeState = { ...build(undefined, {} as OfficeState), loading: true };

  // Chat messages the office list doesn't hold yet: ones on their way to the server, and the reply that just came
  // back with the send. Shown at once, dropped when the server's list has them.
  let sending: ChatMessage[] = [];
  const withSending = (s: OfficeState): OfficeState => {
    const extra = sending.filter((m) => {
      const have = s.chats[m.agentId] ?? [];
      return m.id.startsWith("sending-")
        ? !have.some((c) => c.from === "human" && c.text === m.text && c.at >= m.at.slice(0, 16))
        : !have.some((c) => c.id === m.id);
    });
    sending = extra;
    if (!extra.length) return s;
    const chats = { ...s.chats };
    for (const m of extra) chats[m.agentId] = [...(chats[m.agentId] ?? []), m];
    return { ...s, chats };
  };

  const emit = () => listeners.forEach((l) => l());
  const setNotice = (notice?: string) => {
    state = { ...state, notice };
    emit();
  };

  const call = async (path: string, body?: unknown) => {
    const r = await fetch(path, {
      method: body ? "POST" : "GET",
      headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
    const json = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(json.message || `The server answered ${r.status}.`);
    return json;
  };

  const refresh = async () => {
    try {
      const data = (await call("/api/admin/office")) as OfficeResponse;
      state = withSending({ ...build(data, state), notice: undefined });
    } catch (e) {
      state = { ...state, loading: false, notice: `Couldn't load the office: ${(e as Error).message}` };
    }
    emit();
  };

  const act = (path: string, body: unknown) => {
    call(path, body)
      .then(refresh)
      .catch((e) => setNotice((e as Error).message));
  };

  const onVisible = () => {
    if (document.visibilityState === "visible") void refresh();
  };

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    start() {
      if (alive) return;
      alive = true;
      void refresh();
      timer = window.setInterval(() => document.visibilityState === "visible" && void refresh(), POLL_MS);
      document.addEventListener("visibilitychange", onVisible);
    },
    stop() {
      alive = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    },
    assignTask(input: AssignTaskInput) {
      act("/api/admin/office/task", input);
      return "";
    },
    approve(taskId) {
      act("/api/admin/office/approve", { taskId });
    },
    setPaused(agentId, paused) {
      act("/api/admin/office/pause", { agentId, paused });
    },
    hire(input: HireInput) {
      const agent = input.departmentId && (AGENTS.find((a) => a.departmentId === input.departmentId && !state.agents[a.id]?.hired) ?? AGENTS.find((a) => a.departmentId === input.departmentId));
      if (!agent) return setNotice("New departments are added in office.config.ts for now. Ask Claude to add one.");
      act("/api/admin/office/hire", { agentId: agent.id });
    },
    sendChat(agentId, text) {
      const mine: ChatMessage = { id: `sending-${Date.now()}`, agentId, from: "human", text, at: new Date().toISOString() };
      sending.push(mine);
      const { [agentId]: _cleared, ...notes } = state.chatNote ?? {};
      state = withSending({ ...state, chatBusy: [...(state.chatBusy ?? []), agentId], chatNote: notes });
      emit();
      const name = AGENTS.find((a) => a.id === agentId)?.name ?? "The agent";
      let note: string | undefined;
      // The answer comes back with the send, so it is shown straight away; the office list catches up in the background.
      const settle = (r?: { sent?: { id: string; at: string }; reply?: { id: string; at: string; text: string } }) => {
        const arrived: ChatMessage[] = [];
        if (r?.sent) arrived.push({ ...mine, id: `chat-${r.sent.id}`, at: iso(r.sent.at) ?? mine.at });
        if (r?.reply) arrived.push({ id: `chat-${r.reply.id}`, agentId, from: "agent", text: r.reply.text, at: iso(r.reply.at) ?? new Date().toISOString() });
        // A failed send leaves nothing to show; a sent one swaps its placeholder for the stored message.
        sending = [...sending.filter((m) => m !== mine), ...arrived];
        const chats = { ...state.chats, [agentId]: (state.chats[agentId] ?? []).filter((m) => m !== mine && !arrived.some((a) => a.id === m.id)) };
        const busy = [...(state.chatBusy ?? [])];
        busy.splice(busy.indexOf(agentId), 1);
        state = withSending({ ...state, chats, chatBusy: busy, chatNote: note ? { ...state.chatNote, [agentId]: note } : state.chatNote });
        emit();
        void refresh();
      };
      call("/api/admin/office/chat", { agentId, text, nextRun: nextRun(agentId)?.toISOString() })
        .then((r) => {
          if (!r.live) note = `${NO_REPLY[r.reason] ?? NO_REPLY["no-answer"]} ${name} reads your message at the next run.`;
          settle(r);
        })
        .catch((e) => {
          note = `Your message wasn't sent: ${(e as Error).message}`;
          settle();
        });
    },
    handoffArrived() {
      /* live mode draws no handoff animations yet */
    },
  };
}
