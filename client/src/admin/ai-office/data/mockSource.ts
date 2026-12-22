import type {
  ActivityEvent,
  Agent,
  AgentLocation,
  AgentStatus,
  Department,
  EventType,
  Handoff,
  OfficeState,
  Task,
} from "@shared/ai-office";
import {
  AGENTS,
  ALWAYS_UNHIRED_IN_DEMO,
  DEMO_HIRE_ALL,
  DEPARTMENTS,
  FLOWS,
  IT_ROUTINE,
  MEETING_GOALS,
  type Flow,
} from "../office.config";
import type { AssignTaskInput, HireInput, OfficeDataSource } from "./OfficeDataSource";

// ─────────────────────────────────────────────────────────────────────────────
// Demo simulation. Every agent runs a small state machine (thinking → working → maybe
// waiting for approval → done → short break) and finished work moves along the flows in
// office.config.ts as handoffs. A scheduler adds meetings, coffee breaks, security checks,
// an occasional error and social media activity. Everything shown is invented and the page
// labels it "Demo data".
//
// The first minute is scripted so a visitor always sees a handoff within ~5 seconds,
// an approval request within ~15 seconds and a meeting at ~20 seconds.
// ─────────────────────────────────────────────────────────────────────────────

const TICK_MS = 400;
const HIRES_KEY = "ai-office-hires-v1";

type Phase = "idle" | "thinking" | "working" | "approval" | "done";

interface Job {
  taskId?: string;
  phase: Phase;
  phaseStart: number;
  phaseEnd: number;
  /** Flow position of the current task, so the next step knows where to send it. */
  flowId?: string;
  step?: number;
  topic?: string;
  /** Queue of tasks waiting for this agent. */
  queue: string[];
  /** Remaining ms of the phase when frozen by a pause or a meeting. */
  frozen?: number;
  /** When the agent gave up waiting for an approval and moved on. */
  waitedApproval?: boolean;
}

interface PendingFlow {
  flowId: string;
  step: number;
  topic: string;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];
const iso = (t = Date.now()) => new Date(t).toISOString();
let idCounter = 0;
const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(idCounter++).toString(36)}`;
const short = (text: string, max = 34) => (text.length > max ? text.slice(0, max - 1) + "…" : text);

interface StoredHires {
  hired: string[];
  departments: Department[];
  agents: Agent[];
}

function loadHires(): StoredHires {
  try {
    const raw = localStorage.getItem(HIRES_KEY);
    if (raw) return { hired: [], departments: [], agents: [], ...JSON.parse(raw) };
  } catch {
    /* private mode or bad JSON: start fresh */
  }
  return { hired: [], departments: [], agents: [] };
}

export function createMockSource(): OfficeDataSource {
  const listeners = new Set<() => void>();
  const jobs: Record<string, Job> = {};
  const taskFlow: Record<string, PendingFlow> = {};
  const approvalNext: Record<string, PendingFlow | undefined> = {};
  const timers = new Set<number>();
  let interval: number | undefined;
  let startedAt = Date.now();
  let nextFlowAt = 0;
  let nextMeetingAt = 0;
  let nextErrorAt = 0;
  let nextSocialAt = 0;
  let meetingGoalIndex = 0;
  let meetingEndsAt = 0;
  let errorAgent: { id: string; until: number } | null = null;
  const stored = loadHires();

  // ── initial state ──────────────────────────────────────────────────────────
  const departments: Department[] = [...DEPARTMENTS, ...stored.departments];
  const agents: Record<string, Agent> = {};
  for (const seed of [...AGENTS, ...stored.agents]) {
    const hired =
      seed.hired || stored.hired.includes(seed.id) || (DEMO_HIRE_ALL && !ALWAYS_UNHIRED_IN_DEMO.includes(seed.id));
    agents[seed.id] = {
      ...seed,
      hired,
      status: "idle",
      tasksDoneToday: hired ? Math.floor(rand(2, 9)) : 0,
      lastActivityAt: iso(Date.now() - rand(10, 300) * 1000),
    };
  }
  const locations: Record<string, AgentLocation> = {};
  for (const id of Object.keys(agents)) locations[id] = { kind: "desk" };

  let state: OfficeState = {
    departments,
    agents,
    tasks: {},
    events: [],
    handoffs: [],
    meeting: undefined,
    locations,
    social: {
      postsScheduled: 6,
      publishedThisWeek: 4,
      latestCaption: "Your reputation. On autopilot. Swipe to see how Webimot Reputation helps you answer every review. Free AI audit: webimot.com",
      likesThisWeek: 318,
      commentsThisWeek: 27,
      followersTrend: [1204, 1209, 1211, 1218, 1226, 1231, 1240],
      waitingReplies: 3,
    },
    chats: {},
    demo: true,
  };

  // ── state helpers (every change makes a new object so React re-renders) ────
  const emit = () => listeners.forEach((l) => l());
  const set = (patch: Partial<OfficeState>) => {
    state = { ...state, ...patch };
  };
  const patchAgent = (id: string, patch: Partial<Agent>) => {
    set({ agents: { ...state.agents, [id]: { ...state.agents[id], ...patch } } });
  };
  const patchTask = (id: string, patch: Partial<Task>) => {
    if (!state.tasks[id]) return;
    set({ tasks: { ...state.tasks, [id]: { ...state.tasks[id], ...patch } } });
  };
  const setLocation = (id: string, loc: AgentLocation) => {
    set({ locations: { ...state.locations, [id]: loc } });
  };
  const log = (agentId: string, type: EventType, message: string, taskId?: string, status?: AgentStatus) => {
    const event: ActivityEvent = { id: uid("ev"), agentId, type, message, taskId, status, at: iso() };
    set({ events: [event, ...state.events].slice(0, 120) });
    if (state.agents[agentId]) patchAgent(agentId, { lastActivityAt: event.at });
  };
  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(() => {
      timers.delete(t);
      fn();
      emit();
    }, ms);
    timers.add(t);
  };

  const hiredIds = () => Object.values(state.agents).filter((a) => a.hired).map((a) => a.id);
  const nameOf = (id: string) => state.agents[id]?.name ?? id;
  const deptOf = (id: string) => state.departments.find((d) => d.id === state.agents[id]?.departmentId);
  const deptName = (id: string) => deptOf(id)?.name ?? nameOf(id);
  const available = (id: string) => {
    const a = state.agents[id];
    return !!a && a.hired && !a.paused && a.status !== "error" && a.status !== "meeting";
  };

  const createTask = (input: Omit<Task, "id" | "createdAt" | "status" | "progress">): Task => {
    const task: Task = { ...input, id: uid("task"), createdAt: iso(), status: "queued", progress: 0 };
    set({ tasks: { ...state.tasks, [task.id]: task } });
    return task;
  };

  const job = (id: string): Job => (jobs[id] ??= { phase: "idle", phaseStart: Date.now(), phaseEnd: Date.now() + rand(1000, 3000), queue: [] });

  const enterPhase = (agentId: string, phase: Phase, duration: number) => {
    const j = job(agentId);
    j.phase = phase;
    j.phaseStart = Date.now();
    j.phaseEnd = Date.now() + duration;
    const status: AgentStatus =
      phase === "thinking" ? "thinking" : phase === "working" ? "working" : phase === "approval" ? "awaiting_approval" : "idle";
    patchAgent(agentId, { status, currentTaskId: phase === "idle" ? undefined : j.taskId });
  };

  /** Puts a task in an agent's queue; the agent starts it when free. */
  const enqueue = (agentId: string, taskId: string, front = false) => {
    const j = job(agentId);
    if (front) j.queue.unshift(taskId);
    else j.queue.push(taskId);
  };

  const startTask = (agentId: string, taskId: string, thinkMs = rand(2200, 3800)) => {
    const j = job(agentId);
    const flow = taskFlow[taskId];
    j.taskId = taskId;
    j.flowId = flow?.flowId;
    j.step = flow?.step;
    j.topic = flow?.topic;
    j.waitedApproval = false;
    patchTask(taskId, { status: "in_progress" });
    enterPhase(agentId, "thinking", thinkMs);
    log(agentId, "task_started", `${nameOf(agentId)} started “${short(state.tasks[taskId].title, 48)}”`, taskId, "thinking");
  };

  /** A flow step for an agent: title from the step's verb and the topic. */
  const flowTask = (flow: Flow, step: number, topic: string, source: Task["source"]) => {
    const s = flow.steps[step];
    const task = createTask({
      title: s.verb.replace("{topic}", topic),
      agentIds: [s.agentId],
      priority: "normal",
      source,
    });
    taskFlow[task.id] = { flowId: flow.id, step, topic };
    return task;
  };

  // ── finishing work and handing it on ───────────────────────────────────────
  const finishTask = (agentId: string) => {
    const j = job(agentId);
    const taskId = j.taskId;
    if (!taskId) return;
    const task = state.tasks[taskId];
    const outputs = [{ label: `Output: ${short(task.title, 40)}`, preview: previewFor(agentId, task.title) }];
    patchTask(taskId, { status: "done", progress: 1, doneAt: iso(), outputs });
    patchAgent(agentId, { tasksDoneToday: state.agents[agentId].tasksDoneToday + 1 });
    if (agentId === "social") socialDone(task.title);

    const flow = taskFlow[taskId];
    const f = flow && FLOWS.find((x) => x.id === flow.flowId);
    const next = f && f.steps[flow.step + 1];
    if (f && next && state.agents[next.agentId]?.hired) {
      handOff(agentId, next.agentId, f, flow.step, flow.topic, taskId);
    } else {
      log(agentId, "task_done", `${nameOf(agentId)} finished “${short(task.title, 48)}”`, taskId);
    }
    // IT & Security looks at most finished work.
    if (agentId !== "it" && state.agents.it?.hired && Math.random() < 0.6) {
      later(rand(1500, 4000), () => securityCheck(taskId));
    }
    j.taskId = undefined;
    enterPhase(agentId, "idle", rand(2500, 6000));
    maybeCoffee(agentId);
  };

  const handOff = (fromId: string, toId: string, flow: Flow, step: number, topic: string, taskId: string) => {
    const s = flow.steps[step];
    const mode = s.handoff ?? "document";
    const nextTask = flowTask(flow, step + 1, topic, "handoff");
    const h: Handoff = { id: uid("handoff"), fromAgentId: fromId, toAgentId: toId, taskId: nextTask.id, mode, at: iso() };
    log(
      fromId,
      "handoff",
      `${deptName(fromId)} finished “${short(topic, 30)}” → sent to ${deptName(toId)}`,
      taskId,
    );
    if (mode === "walk") {
      // The agent carries it over: walk to the other desk, wait, walk back.
      setLocation(fromId, { kind: "visit", departmentId: state.agents[toId].departmentId });
      // Long enough to walk over in the 3D office and stand at the desk for a moment.
      later(12000, () => {
        enqueue(toId, nextTask.id);
        setLocation(fromId, { kind: "desk" });
      });
    } else {
      set({ handoffs: [...state.handoffs, h] });
      // Safety net in case the animation never reports back (tab in background).
      later(6000, () => arrive(h.id));
    }
  };

  const arrive = (handoffId: string) => {
    const h = state.handoffs.find((x) => x.id === handoffId);
    if (!h) return;
    set({ handoffs: state.handoffs.filter((x) => x.id !== handoffId) });
    enqueue(h.toAgentId, h.taskId);
  };

  const securityCheck = (taskId: string) => {
    if (!state.tasks[taskId] || !state.agents.it?.hired) return;
    patchTask(taskId, { securityChecked: true });
    log("it", "security_check", `IT & Security checked “${short(state.tasks[taskId].title, 40)}”: no issues`, taskId);
  };

  const maybeCoffee = (agentId: string) => {
    if (Math.random() > 0.18 || state.locations[agentId]?.kind !== "desk") return;
    const taken = Object.values(state.locations).filter((l) => l.kind === "coffee").map((l) => (l as { seat: number }).seat);
    const seat = [0, 1, 2].find((s) => !taken.includes(s));
    if (seat === undefined) return;
    setLocation(agentId, { kind: "coffee", seat });
    job(agentId).phaseEnd = Date.now() + 21000;
    later(20000, () => {
      if (state.locations[agentId]?.kind === "coffee") setLocation(agentId, { kind: "desk" });
    });
  };

  // ── meetings ───────────────────────────────────────────────────────────────
  const startMeeting = (goal: string, ids: string[], taskId?: string, duration = 30000) => {
    const team = ids.filter(available).slice(0, 6);
    if (team.length < 3 || state.meeting) return false;
    const meeting = { id: uid("meeting"), goal, agentIds: team, progress: 0, taskId, startedAt: iso() };
    set({ meeting });
    meetingEndsAt = Date.now() + duration;
    team.forEach((id, seat) => {
      const j = job(id);
      j.frozen = Math.max(0, j.phaseEnd - Date.now());
      setLocation(id, { kind: "meeting", seat });
      patchAgent(id, { status: "meeting" });
    });
    if (taskId) patchTask(taskId, { status: "in_progress" });
    log(team[0], "meeting_started", `Meeting started: “${goal}” with ${team.map(nameOf).join(", ")}`, taskId, "meeting");
    return true;
  };

  const endMeeting = () => {
    const m = state.meeting;
    if (!m) return;
    set({ meeting: undefined });
    if (m.taskId) {
      patchTask(m.taskId, { status: "done", progress: 1, doneAt: iso(), outputs: [{ label: "Meeting notes", preview: `Agreed plan for: ${m.goal}` }] });
    }
    m.agentIds.forEach((id) => {
      setLocation(id, { kind: "desk" });
      const j = job(id);
      j.phaseEnd = Date.now() + (j.frozen ?? 1500) + 1800; // time to walk back
      j.phaseStart = Date.now();
      j.frozen = undefined;
      const status: AgentStatus =
        j.phase === "thinking" ? "thinking" : j.phase === "working" ? "working" : j.phase === "approval" ? "awaiting_approval" : "idle";
      patchAgent(id, { status });
    });
    log(m.agentIds[0], "meeting_ended", `Meeting done: “${m.goal}”. Everyone is back at their desk.`, m.taskId);
  };

  // ── Social media desk (demo until your real agent sends events) ───────────────
  const socialDone = (title: string) => {
    const s = state.social;
    if (/carousel|reel|post/i.test(title)) {
      set({ social: { ...s, postsScheduled: s.postsScheduled + 1, latestCaption: captionFor(title) } });
      log("social", "post_scheduled", `Social Media scheduled a post: “${short(title, 40)}”`);
    }
  };

  const socialActivity = () => {
    if (!state.agents.social?.hired || state.agents.social.paused) return;
    const s = state.social;
    const roll = Math.random();
    if (roll < 0.25) {
      set({ social: { ...s, waitingReplies: s.waitingReplies + 1, commentsThisWeek: s.commentsThisWeek + 1, likesThisWeek: s.likesThisWeek + Math.floor(rand(3, 14)) } });
      log("social", "comment_received", Math.random() < 0.5 ? "New comment on Instagram: “Does Webimot Reputation work with Google reviews?”" : "New comment on Facebook: “Can this work with our booking system?”");
    } else if (roll < 0.45 && s.waitingReplies > 0) {
      const n = Math.min(s.waitingReplies, Math.floor(rand(2, 6)));
      set({ social: { ...s, waitingReplies: s.waitingReplies - n } });
      log("social", "reply_sent", `Jack: 15-minute engagement session, ${n} reply drafts ready for your approval`);
    } else if (roll < 0.62 && s.postsScheduled > 0) {
      const trend = [...s.followersTrend.slice(1), s.followersTrend[6] + Math.floor(rand(1, 6))];
      set({ social: { ...s, postsScheduled: s.postsScheduled - 1, publishedThisWeek: s.publishedThisWeek + 1, followersTrend: trend } });
      log("social", "post_published", "Jack published an approved post to Instagram through Windsor.ai");
    } else if (roll < 0.76) {
      log("social", "post_scheduled", `Jack: Bloom used ${pick([40, 60, 80, 120])} credits for a Reel, logged in the expense tracker`);
    } else if (roll < 0.88) {
      log("social", "post_scheduled", "Jack: 3 new stories from webimot.com are ready. Waiting for your OK");
    } else {
      set({ social: { ...s, waitingReplies: s.waitingReplies + 1 } });
      log("social", "dm_received", "New DM on Instagram: a clinic asks how missed-call text-back works. Possible lead.");
    }
  };

  // ── the clock ──────────────────────────────────────────────────────────────
  const tick = () => {
    const now = Date.now();
    const elapsed = now - startedAt;

    for (const id of hiredIds()) {
      const a = state.agents[id];
      const j = job(id);
      if (a.paused || a.status === "meeting" || a.status === "error") continue;
      if (state.locations[id]?.kind === "coffee" || state.locations[id]?.kind === "visit") continue;

      if (j.phase === "working" && j.taskId) {
        const p = Math.min(1, (now - j.phaseStart) / (j.phaseEnd - j.phaseStart));
        const task = state.tasks[j.taskId];
        if (task && Math.abs(task.progress - p) > 0.04) patchTask(j.taskId, { progress: p });
      }
      if (now < j.phaseEnd) continue;

      switch (j.phase) {
        case "thinking":
          enterPhase(id, "working", rand(7000, 13000));
          break;
        case "working": {
          const flow = j.taskId ? taskFlow[j.taskId] : undefined;
          const f = flow && FLOWS.find((x) => x.id === flow.flowId);
          if (f && f.steps[flow.step].needsApproval && j.taskId) {
            patchTask(j.taskId, { status: "awaiting_approval", progress: 1 });
            enterPhase(id, "approval", 22000);
            log(id, "needs_approval", `${nameOf(id)} needs your approval: “${short(state.tasks[j.taskId].title, 44)}”`, j.taskId, "awaiting_approval");
          } else {
            finishTask(id);
          }
          break;
        }
        case "approval":
          // Nobody approved yet: the task keeps waiting in the approvals list and the agent
          // carries on with other work. Approving later sends it on.
          if (j.taskId) approvalNext[j.taskId] = taskFlow[j.taskId];
          j.taskId = undefined;
          j.waitedApproval = true;
          enterPhase(id, "idle", rand(1500, 3000));
          break;
        case "idle":
        case "done": {
          const nextTask = j.queue.shift();
          if (nextTask && state.tasks[nextTask]) startTask(id, nextTask);
          else if (id === "it") {
            const t = createTask({ title: pick(IT_ROUTINE), agentIds: ["it"], priority: "low", source: "flow" });
            startTask(id, t.id, 1500);
          } else enterPhase(id, "idle", rand(2500, 5000));
          break;
        }
      }
    }

    // New work enters the office through the flows.
    if (now >= nextFlowAt) {
      const candidates = FLOWS.filter((f) => {
        const first = f.steps[0].agentId;
        return available(first) && job(first).queue.length === 0 && f.steps.every((s) => state.agents[s.agentId]?.hired);
      });
      if (candidates.length) {
        const f = pick(candidates);
        const t = flowTask(f, 0, pick(f.topics), "flow");
        enqueue(f.steps[0].agentId, t.id);
      }
      nextFlowAt = now + rand(5000, 9000);
    }

    if (state.meeting) {
      const total = meetingEndsAt - new Date(state.meeting.startedAt).getTime();
      const progress = Math.min(1, 1 - (meetingEndsAt - now) / total);
      if (progress - state.meeting.progress > 0.03) set({ meeting: { ...state.meeting, progress } });
      if (state.meeting.taskId) patchTask(state.meeting.taskId, { progress });
      if (now >= meetingEndsAt) endMeeting();
    } else if (now >= nextMeetingAt) {
      const goal = MEETING_GOALS[meetingGoalIndex++ % MEETING_GOALS.length];
      startMeeting(goal.goal, goal.agentIds);
      nextMeetingAt = now + rand(60000, 80000);
    }

    if (errorAgent && now >= errorAgent.until) {
      const id = errorAgent.id;
      errorAgent = null;
      const j = job(id);
      j.phaseEnd = now + (j.frozen ?? 2000);
      j.frozen = undefined;
      patchAgent(id, { status: j.phase === "working" ? "working" : "idle" });
      log(id, "recovered", `${nameOf(id)} is back online: the connection was restored`, undefined, "working");
    } else if (!errorAgent && now >= nextErrorAt && elapsed > 30000) {
      const id = state.agents.leads?.hired && available("leads") ? "leads" : pick(hiredIds().filter(available));
      if (id) {
        const j = job(id);
        j.frozen = Math.max(0, j.phaseEnd - now);
        errorAgent = { id, until: now + 12000 };
        patchAgent(id, { status: "error" });
        log(id, "error", `${nameOf(id)}: ${id === "leads" ? "Search Console did not respond. Retrying" : "a tool did not respond. Retrying"}`, undefined, "error");
      }
      nextErrorAt = now + rand(150000, 210000);
    }

    if (now >= nextSocialAt) {
      socialActivity();
      nextSocialAt = now + rand(9000, 16000);
    }

    emit();
  };

  // ── scripted opening so the first minute shows every kind of activity ──────
  const seedOpening = () => {
    const now = Date.now();
    const content = FLOWS.find((f) => f.id === "content")!;
    const busy = (id: string, title: string, phase: "thinking" | "working", remaining: number, progress = 0.5, flow?: PendingFlow) => {
      if (!state.agents[id]?.hired) return;
      const t = createTask({ title, agentIds: [id], priority: "normal", source: "flow" });
      if (flow) taskFlow[t.id] = flow;
      const j = job(id);
      j.taskId = t.id;
      patchTask(t.id, { status: "in_progress", progress: phase === "working" ? progress : 0 });
      const total = remaining / Math.max(0.05, 1 - progress);
      j.phase = phase;
      j.phaseStart = now - (total - remaining);
      j.phaseEnd = now + remaining;
      patchAgent(id, { status: phase, currentTaskId: t.id });
    };
    // A handoff within ~4 s: Research → Blog.
    busy("research", "Researching: 5 tips for dentists in Amsterdam", "working", 3500, 0.8, { flowId: "content", step: 0, topic: content.topics[0] });
    // An approval request within ~12 s: Blog's draft needs a person.
    busy("blog", "Summarizing: Missed calls cost more than you think", "working", 4500, 0.7, { flowId: "blog-to-social", step: 0, topic: "Missed calls cost more than you think" });
    busy("social", "Reel (under 30 s, Clara voice-over): Your reputation. On autopilot.", "working", 9000, 0.55, { flowId: "jack-reels", step: 1, topic: "Your reputation. On autopilot." });
    busy("leads", "Finding leads: physiotherapists in Amsterdam West", "working", 7000, 0.4, { flowId: "lead-finding", step: 0, topic: "physiotherapists in Amsterdam West" });
    busy("marketing", "Weekly ideas: what to improve on the website", "thinking", 11000, 0);
    busy("it", IT_ROUTINE[0], "working", 6000, 0.5);
    nextFlowAt = now + 6000;
    nextMeetingAt = now + 20000;
    nextErrorAt = now + 45000;
    nextSocialAt = now + 7000;
    log("social", "post_published", "Jack published an approved carousel to Instagram through Windsor.ai");
    log("it", "security_check", "IT & Security: daily check done. Site up, contact form working, no security issues");
  };

  // ── public API ────────────────────────────────────────────────────────────
  const source: OfficeDataSource = {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    start() {
      if (interval) return;
      startedAt = Date.now();
      seedOpening();
      emit();
      interval = window.setInterval(tick, TICK_MS);
    },
    stop() {
      window.clearInterval(interval);
      interval = undefined;
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    },
    assignTask(input) {
      const ids = input.agentIds.filter((id) => state.agents[id]?.hired);
      const task = createTask({ title: input.title, brief: input.brief, agentIds: ids, priority: input.priority, deadline: input.deadline, source: "human" });
      if (ids.length >= 3) {
        // A team task: everyone meets in the Meeting Room.
        if (state.meeting) endMeeting();
        if (!startMeeting(input.title, ids, task.id, 34000)) ids.forEach((id) => enqueue(id, task.id, true));
        log(ids[0], "task_started", `New team task from you: “${short(input.title, 44)}”`, task.id);
      } else {
        for (const id of ids) {
          const j = job(id);
          // The agent drops what it is doing (it goes back in the queue) and starts now.
          if (j.taskId && (j.phase === "thinking" || j.phase === "working")) {
            patchTask(j.taskId, { status: "queued" });
            enqueue(id, j.taskId, true);
          }
          if (state.locations[id]?.kind !== "desk" && state.locations[id]?.kind !== "meeting") setLocation(id, { kind: "desk" });
          if (!state.agents[id].paused && state.agents[id].status !== "meeting") startTask(id, task.id, 1800);
          else enqueue(id, task.id, true);
        }
      }
      emit();
      return task.id;
    },
    approve(taskId) {
      const task = state.tasks[taskId];
      if (!task || task.status !== "awaiting_approval") return;
      const agentId = task.agentIds[0];
      log(agentId, "approved", `You approved “${short(task.title, 44)}”`, taskId);
      const j = job(agentId);
      if (j.taskId === taskId && j.phase === "approval") {
        finishTask(agentId);
      } else {
        // The agent had moved on; finish the task and send it to the next step anyway.
        const flow = approvalNext[taskId] ?? taskFlow[taskId];
        patchTask(taskId, { status: "done", doneAt: iso() });
        patchAgent(agentId, { tasksDoneToday: state.agents[agentId].tasksDoneToday + 1 });
        const f = flow && FLOWS.find((x) => x.id === flow.flowId);
        const next = f && f.steps[flow.step + 1];
        if (f && next && state.agents[next.agentId]?.hired) handOff(agentId, next.agentId, f, flow.step, flow.topic, taskId);
      }
      emit();
    },
    setPaused(agentId, paused) {
      const a = state.agents[agentId];
      if (!a) return;
      const j = job(agentId);
      if (paused) {
        j.frozen = Math.max(0, j.phaseEnd - Date.now());
        patchAgent(agentId, { paused: true });
        log(agentId, "paused", `You paused ${a.name}`);
      } else {
        j.phaseEnd = Date.now() + (j.frozen ?? 1000);
        j.frozen = undefined;
        patchAgent(agentId, { paused: false });
        log(agentId, "resumed", `You resumed ${a.name}`);
      }
      emit();
    },
    hire(input) {
      let agentId: string | undefined;
      if (input.departmentId) {
        agentId = (Object.values(state.agents).find((a) => a.departmentId === input.departmentId && !a.hired) ?? Object.values(state.agents).find((a) => a.departmentId === input.departmentId))?.id;
        if (!agentId) return;
        stored.hired = Array.from(new Set([...stored.hired, agentId]));
        patchAgent(agentId, { hired: true, status: "idle", tasksDoneToday: 0 });
      } else if (input.newDepartment) {
        const nd = input.newDepartment;
        let id = nd.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "dept";
        while (state.departments.some((d) => d.id === id)) id += "-2";
        const dept: Department = { id, name: nd.name, kind: "desk", color: nd.color, props: nd.props };
        const agent: Agent = {
          id,
          departmentId: id,
          name: nd.agentName,
          role: nd.role,
          avatar: { skin: pick(["#f1c27d", "#e0ac69", "#c68642", "#8d5524", "#ffdbac"]), hair: pick(["#111827", "#2b1b12", "#7c2d12", "#a16207"]), hairStyle: pick(["short", "long", "bun", "curly"]) },
          hired: true,
          live: false,
          model: "LLM (demo)",
          status: "idle",
          tasksDoneToday: 0,
          lastActivityAt: iso(),
        };
        stored.departments = [...stored.departments, dept];
        stored.agents = [...stored.agents, { ...agent }];
        set({ departments: [...state.departments, dept], agents: { ...state.agents, [id]: agent } });
        agentId = id;
      }
      if (!agentId) return;
      try {
        localStorage.setItem(HIRES_KEY, JSON.stringify(stored));
      } catch {
        /* storage full or blocked: the hire still works until reload */
      }
      // Entrance: the new agent walks in from Reception to the desk.
      setLocation(agentId, { kind: "entrance" });
      later(400, () => setLocation(agentId!, { kind: "desk" }));
      jobs[agentId] = { phase: "idle", phaseStart: Date.now(), phaseEnd: Date.now() + 5000, queue: [] };
      log(agentId, "hired", `${state.agents[agentId].name} joined the office as ${state.agents[agentId].role}`);
      emit();
    },
    sendChat(agentId, text) {
      const a = state.agents[agentId];
      if (!a) return;
      const mine = { id: uid("chat"), agentId, from: "human" as const, text, at: iso() };
      set({ chats: { ...state.chats, [agentId]: [...(state.chats[agentId] ?? []), mine] }, chatBusy: [...(state.chatBusy ?? []), agentId] });
      emit();
      later(1100, () => {
        const busy = [...(state.chatBusy ?? [])];
        busy.splice(busy.indexOf(agentId), 1);
        set({ chatBusy: busy });
        const current = a.currentTaskId && state.tasks[a.currentTaskId];
        const reply = current
          ? `Got it. I'm finishing “${short(current.title, 40)}” first, then I'll pick this up.`
          : "Got it. I'm free right now, so I'll start on this next.";
        const msg = { id: uid("chat"), agentId, from: "agent" as const, text: reply, at: iso() };
        set({ chats: { ...state.chats, [agentId]: [...(state.chats[agentId] ?? []), msg] } });
      });
    },
    handoffArrived(handoffId) {
      arrive(handoffId);
      emit();
    },
  };
  return source;
}

// ── small text helpers for demo outputs ─────────────────────────────────────
function previewFor(agentId: string, title: string): string {
  const topic = title.replace(/^[^:]+:\s*/, "");
  switch (agentId) {
    case "research":
      return `Research note: 6 findings and 3 sources on “${topic}”, saved to the research log.`;
    case "blog":
      return /seo/i.test(title) && !/writing/i.test(title)
        ? `Title tags, meta descriptions and 6 internal links suggested for “${topic}”.`
        : `Draft (1,150 words): “${topic}”. Intro, 5 sections, call to action for the free audit, plus title tag and meta description.`;
    case "leads":
      return /lead|reply/i.test(title)
        ? `12 businesses with public contact details and a drafted first message for ${topic}. You send it.`
        : `Traffic report for ${topic}: visits, top pages and search terms, sent to Blog & SEO.`;
    case "social":
      if (/reel/i.test(title)) return `Reel, 24 s: hook in the first 2 s, motion graphics, Clara voice-over, CTA “Get your free AI audit at webimot.com”. Topic: “${topic}”.`;
      if (/stor/i.test(title)) return `3 stories based on webimot.com (${topic}), each ending with the free AI audit link.`;
      if (/boost/i.test(title)) return `Boost proposal: EUR 5/day for 3 days on “${topic}”. Nothing is spent without your OK.`;
      return `Carousel: 6 saveable slides, caption with keywords and 4 niche hashtags, CTA to the free AI audit. Topic: “${topic}”.`;
    case "marketing":
      return `5 ideas for “${topic}”, ranked by effort and expected impact.`;
    case "it":
      return `Daily check: all green for “${topic}”.`;
    case "dev":
      return /build|fix/i.test(title)
        ? `Change ready as a pull request with a preview link: “${topic}”. Waiting for your approval.`
        : `Site review: 5 improvements for “${topic}”, with effort and expected impact.`;
    case "product":
      return `Working prototype of “${topic}” on test data, with a one-page record of what it does and what it needs. Nothing is live. Waiting for your approval.`;
    default:
      return `Result for “${topic}”.`;
  }
}

function captionFor(title: string): string {
  const topic = title.replace(/^[^:]+:\s*/, "");
  return `${topic.charAt(0).toUpperCase() + topic.slice(1)}: swipe through the 5 slides and save this for later. 💡`;
}
