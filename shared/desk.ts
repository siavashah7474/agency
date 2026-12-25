// The desk: Sia's day-to-day view of the team (Today, Clients, Team). These are the shapes
// GET /api/admin/desk answers with (api/index.ts, "The desk").

export const CLIENT_STATUSES = [
  "New",
  "Drafted",
  "Sent",
  "Followed up",
  "Replied – interested",
  "Replied – not now",
  "Closed – no reply",
  "Closed – said no",
  "Bounced",
] as const;
export type ClientStatus = (typeof CLIENT_STATUSES)[number];

export interface Client {
  id: string; // the ID in Atlas's CRM, e.g. "TR-001"
  business: string;
  segment: string | null;
  sector: string | null;
  country: string | null;
  city: string | null;
  language: string | null;
  website: string | null;
  email: string | null;
  fit: number; // 1 to 3, 0 = not rated
  seen: string | null; // what Atlas saw on their site
  pitch: string | null;
  status: ClientStatus;
  firstContact: string | null; // YYYY-MM-DD
  lastContact: string | null;
  followUps: number;
  nextStep: string | null;
  nextFollowUp: string | null;
  subject: string | null;
  notes: string | null;
  siaNote: string | null;
  updatedAt: string;
}

/** A question an agent asked. `emails` is how many emails it wants to send (0 for a plain question). */
export interface Ask {
  id: string;
  agentId: string;
  title: string;
  detail: string | null;
  options: string[];
  emails: number;
  createdAt: string;
  answer: string | null;
  answeredAt: string | null;
  pickedUp: boolean;
  approvedCount: number | null;
  version: string | null;
}

export interface PlannedEmail {
  id: string;
  clientId: string | null;
  sendAt: string;
  kind: "new" | "followup";
  business: string;
  country: string | null;
  email: string | null;
  language: string | null;
  subject: string | null;
  note: string | null;
  body: string | null;
  status: "planned" | "waiting_ok" | "scheduled" | "sent" | "skipped" | "cancelled";
}

/** Someone who filled in a form on webimot.com. */
export interface Enquiry {
  key: string;
  name: string;
  email: string;
  phone: string | null;
  topic: string | null;
  message: string | null;
  at: string;
  done: boolean;
}

export interface DeskTask {
  id: string;
  title: string;
  agentIds: string[];
  status: "queued" | "in_progress" | "awaiting_approval" | "done" | "failed";
  outputs: { label: string; url?: string }[] | null;
  approvalNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DeskEvent {
  id: string;
  agentId: string;
  type: string;
  taskId: string | null;
  message: string;
  at: string;
}

/** A finished draft (story, post, blog …) with its pictures, waiting for Sia's OK or decided. */
export interface DraftItem {
  id: string;
  agentId: string;
  kind: "story" | "post" | "carousel" | "reel" | "reply" | "blog" | "design" | "release" | "email";
  title: string;
  due: string | null; // YYYY-MM-DD in Amsterdam
  body: string; // the exact text that goes out; the first 4000 characters when `more`
  more: boolean;
  detail: string | null; // the agent's note to Sia; never published
  link: string | null;
  files: { id: string; type: string; sha256: string; alt: string }[];
  /** For an email: which of our addresses sends it, who gets it, and the message it answers. */
  mail: { from?: string; to: string; name: string; original: { at: string; text: string } } | null;
  status: "waiting" | "changes" | "approved" | "dropped" | "done" | "failed";
  siaNote: string | null;
  decidedAt: string | null;
  pickedUp: boolean;
  closedAt: string | null;
  result: string | null;
  version: string;
}

export interface DeskData {
  now: string;
  clients: Client[];
  asks: Ask[];
  enquiries: Enquiry[];
  agents: { agentId: string; paused: boolean; lastReportAt: string | null }[];
  tasks: DeskTask[];
  events: DeskEvent[];
  items: DraftItem[];
}
