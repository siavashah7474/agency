// AI Office data model. Shared by the admin page and (later) the events API in api/index.ts,
// so an event posted by n8n or a webhook is checked against the same shape the office draws.

/** What an agent is doing right now. Each state has its own animation in the office. */
export type AgentStatus =
  | "working" // typing, screen glowing
  | "thinking" // thought bubble with "…"
  | "idle" // stretching, sipping coffee
  | "meeting" // in the Meeting Room
  | "awaiting_approval" // hand raised, orange "!" badge
  | "error" // grey with a red dot
  | "offline";

/** Props that can be placed in a department. Each one is an original SVG drawing. */
export type PropId =
  | "drafts" // stack of drafts on the desk
  | "bookshelf"
  | "chartScreen" // wall screen with charts
  | "magnifier"
  | "whiteboard" // whiteboard with campaign posters
  | "phoneStand"
  | "ringLight"
  | "contentCalendar"
  | "postPreviews" // Instagram-style post grid on a wall screen
  | "stickyNotes"
  | "beanbag"
  | "headset"
  | "dealBoard"
  | "serverRack"
  | "shield"
  | "multiMonitor"
  | "calculator"
  | "invoices"
  | "cashFlowScreen"
  | "plant"
  | "meetingTable"
  | "coffeeBar"
  | "receptionDesk"
  | "inboxTray"
  | "sofa";

export interface Department {
  id: string;
  name: string;
  /** "desk" holds one agent; "meeting" | "coffee" | "reception" are shared spaces; "ceo" is Sia's own office. */
  kind: "desk" | "meeting" | "coffee" | "reception" | "ceo";
  /** Accent colour for the sign, floor tint and the agent's shirt (hex). */
  color: string;
  props: PropId[];
  /** Room width in floor slots (the Meeting Room uses 2). Default 1. */
  span?: 1 | 2;
  /** Short line shown on the empty desk of a role that is not hired yet. */
  comingSoon?: string;
  /** "warm" furnishes the room as a private office: wood, panelled walls, blinds, a lamp. */
  style?: "warm";
}

/** Original character look. All values are plain colours; nothing is a copied sprite. */
export interface AvatarSpec {
  skin: string;
  hair: string;
  hairStyle: "short" | "long" | "bun" | "curly" | "bald" | "quiff";
  shirt?: string; // defaults to the department colour
  /** A dark suit: white shirt front, black tie and matching trousers (the shirt colour is the jacket). */
  suit?: boolean;
  /** A short beard along the jaw, in the hair colour. */
  beard?: boolean;
}

export interface Agent {
  id: string;
  departmentId: string;
  /** Which desk in the room (rooms with span 2 have three desks). Default 0. */
  desk?: number;
  name: string;
  role: string;
  avatar: AvatarSpec;
  /** false shows an empty desk with "Hire this agent". */
  hired: boolean;
  /** true for agents that run in production and report real events (the Instagram agent). */
  live: boolean;
  /** Real events are arriving for this agent. Until then a live agent shows demo activity. */
  connected?: boolean;
  model?: string;
  tools?: string[];
  status: AgentStatus;
  paused?: boolean;
  currentTaskId?: string;
  tasksDoneToday: number;
  lastActivityAt: string; // ISO time
}

export type TaskStatus = "queued" | "in_progress" | "awaiting_approval" | "done" | "failed";

export interface TaskOutput {
  label: string;
  url?: string;
  preview?: string;
}

export interface Task {
  id: string;
  title: string;
  brief?: string;
  agentIds: string[];
  priority: "low" | "normal" | "high";
  deadline?: string;
  status: TaskStatus;
  progress: number; // 0..1
  outputs?: TaskOutput[];
  /** IT & Cyber has checked this task's output. */
  securityChecked?: boolean;
  createdAt: string;
  doneAt?: string;
  /** Who created it: an agent flow, a handoff, a person through "Assign task", or the agent itself when asked in the chat. */
  source: "flow" | "handoff" | "human" | "chat";
  /** Set when the approval happens somewhere else (e.g. "Reply publish in the Claude app run"). */
  approvalNote?: string;
}

export interface Handoff {
  id: string;
  fromAgentId: string;
  toAgentId: string;
  taskId: string;
  /** How the work travels: a flying item, or the agent walks over. */
  mode: "document" | "envelope" | "chart" | "walk";
  at: string;
}

export type EventType =
  | "task_started"
  | "task_progress"
  | "task_done"
  | "handoff"
  | "needs_approval"
  | "approved"
  | "meeting_started"
  | "meeting_ended"
  | "security_check"
  | "error"
  | "recovered"
  | "paused"
  | "resumed"
  | "hired"
  | "chat"
  // Instagram agent events (sent by the real agent once connected)
  | "post_drafted"
  | "post_scheduled"
  | "post_published"
  | "comment_received"
  | "dm_received"
  | "reply_sent";

export interface ActivityEvent {
  id: string;
  agentId: string;
  type: EventType;
  taskId?: string;
  message: string;
  status?: AgentStatus;
  at: string; // ISO time
}

/** Where an agent is standing. The office draws the walk between locations. */
export type AgentLocation =
  | { kind: "desk" }
  | { kind: "meeting"; seat: number }
  | { kind: "coffee"; seat: number }
  | { kind: "visit"; departmentId: string }
  | { kind: "entrance" };

export interface Meeting {
  id: string;
  goal: string;
  agentIds: string[];
  progress: number; // 0..1
  taskId?: string;
  startedAt: string;
}

/** Instagram desk figures. Demo values until the real agent sends events. */
export interface SocialStats {
  postsScheduled: number;
  publishedThisWeek: number;
  latestCaption: string;
  likesThisWeek: number;
  commentsThisWeek: number;
  followersTrend: number[]; // last 7 days
  waitingReplies: number;
}

export interface ChatMessage {
  id: string;
  agentId: string;
  from: "human" | "agent";
  text: string;
  at: string;
}

export interface OfficeState {
  departments: Department[];
  agents: Record<string, Agent>;
  tasks: Record<string, Task>;
  events: ActivityEvent[]; // newest first
  handoffs: Handoff[]; // in flight, removed when the animation ends
  meeting?: Meeting;
  locations: Record<string, AgentLocation>;
  social: SocialStats;
  chats: Record<string, ChatMessage[]>;
  /** Agents that are writing a chat reply right now. */
  chatBusy?: string[];
  /** Per agent: why the last chat message got no instant reply. */
  chatNote?: Record<string, string>;
  /** Live mode: finished drafts waiting for Sia's OK on the desk, per agent; what is due today comes first. */
  drafts?: { agentId: string; waiting: number; today: number }[];
  /** true while any shown activity is simulated. */
  demo: boolean;
  /** Live mode: the server has an OFFICE_REPORT_TOKEN, so agents can report. */
  reporting?: boolean;
  /** Live mode: a problem loading or saving, shown at the top of the page. */
  notice?: string;
  /** Live mode: the first load hasn't finished yet. */
  loading?: boolean;
}
