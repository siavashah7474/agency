import type { Agent, Department } from "@shared/ai-office";

// ─────────────────────────────────────────────────────────────────────────────
// AI Office configuration. Edit this file to add, rename or remove departments and agents:
// the office places every department in the next free spot on the floor, so a new entry
// here becomes a new room with a desk without any other code change.
//
// Departments are laid out left to right, top to bottom, FLOOR_COLUMNS per row.
// An agent belongs to a department through departmentId. Set hired: false to show
// an empty desk with "Hire this agent".
// ─────────────────────────────────────────────────────────────────────────────

/** Rooms per row on the floor. */
export const FLOOR_COLUMNS = 5;

/**
 * Demo switch: true shows every role in the config as hired, so the office is busy.
 * Set to false to show only agents whose own `hired` is true (the social media agent today).
 */
export const DEMO_HIRE_ALL = true;

// The team agreed on 2026-12-13 (see docs/plans/2026-12-12-ai-office-live-agents-plan.md):
// R&D (research), Blog & SEO in one room (2 posts a week), leads & traffic, your own social
// media agent, marketing team, a daily IT & security check and website & app development.
export const DEPARTMENTS: Department[] = [
  // Five rooms a row. Row 1: four desk rooms and Social Media; row 2: the CEO office, the
  // meeting room and the coffee room; row 3: Marketing & Design, IT, Web & App Dev and the
  // Product & Automation workshop (added 2026-12-22), which fills the row.
  { id: "research", name: "R&D", kind: "desk", color: "#f59e0b", props: ["stickyNotes", "bookshelf", "plant"] },
  { id: "blog", name: "Blog & SEO", kind: "desk", color: "#8b5cf6", props: ["drafts", "magnifier", "bookshelf"] },
  { id: "leads", name: "Leads & Traffic", kind: "desk", color: "#10b981", props: ["chartScreen", "dealBoard", "headset"] },
  // Sia's own assistant gets a private office (the sample of the warmer room style).
  { id: "assistant", name: "Personal Assistant", kind: "desk", color: "#0f766e", props: ["plant"], style: "warm" },
  { id: "social", name: "Social Media", kind: "desk", color: "#ec4899", props: ["postPreviews", "contentCalendar", "phoneStand", "ringLight"] },
  // Sia's own office (double width), in place of the old Reception & Inbox room (2026-12-14).
  { id: "ceo", name: "CEO Office", kind: "ceo", color: "#a17a2f", props: ["plant"], span: 2 },
  { id: "meeting", name: "Meeting Room", kind: "meeting", color: "#3b76f6", props: ["meetingTable"], span: 2 },
  { id: "coffee", name: "Coffee & Break", kind: "coffee", color: "#a16207", props: ["coffeeBar", "sofa", "plant"] },
  // A wide room: the marketing lead, a designer and a UX/UI designer work side by side.
  { id: "marketing", name: "Marketing & Design", kind: "desk", color: "#f97316", props: ["whiteboard", "stickyNotes", "plant"], span: 2 },
  { id: "it", name: "IT & Security", kind: "desk", color: "#0ea5e9", props: ["serverRack", "shield", "multiMonitor"] },
  { id: "dev", name: "Web & App Dev", kind: "desk", color: "#6366f1", props: ["multiMonitor", "whiteboard", "plant"] },
  // The workshop where the business's own products get built: automations and AI products.
  { id: "product", name: "Product & Automation", kind: "desk", color: "#65a30d", props: ["serverRack", "whiteboard", "stickyNotes"] },
];

type AgentSeed = Omit<Agent, "status" | "tasksDoneToday" | "lastActivityAt">;

export const AGENTS: AgentSeed[] = [
  {
    id: "social",
    departmentId: "social",
    name: "Jack",
    role: "AI Social Media Director (your own Claude agent)",
    avatar: { skin: "#f1c27d", hair: "#2b1b12", hairStyle: "long" },
    hired: true,
    live: true, // your own social media agent, already running
    connected: false, // flips to true when its first real event arrives
    model: "Your own Claude agent (Jack)",
    tools: ["Bloom", "Windsor.ai", "Instagram", "Facebook", "Expense tracker"],
  },
  {
    id: "research",
    departmentId: "research",
    name: "Nova",
    role: "R&D Agent (daily research for new data and ideas)",
    avatar: { skin: "#e0ac69", hair: "#b45309", hairStyle: "curly" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["Web search", "Research log"],
  },
  {
    id: "blog",
    departmentId: "blog",
    name: "Quill",
    role: "Blog & SEO Agent (2 posts a week, search optimisation)",
    avatar: { skin: "#c68642", hair: "#111827", hairStyle: "short" },
    hired: true,
    live: true, // the "Blog & SEO" scheduled task in the Claude app, Monday and Thursday 09:00
    connected: false,
    model: "Claude scheduled task (Mon & Thu 09:00)",
    tools: ["Git drafts", "Gmail", "Bloom images", "Vercel"],
  },
  {
    id: "leads",
    departmentId: "leads",
    name: "Atlas",
    role: "Leads & Traffic Agent",
    avatar: { skin: "#ffdbac", hair: "#6b7280", hairStyle: "bald" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["Business listings", "Traffic data", "Outreach drafts"],
  },
  {
    id: "marketing",
    departmentId: "marketing",
    name: "Echo",
    role: "Marketing Team (weekly ideas and improvements)",
    avatar: { skin: "#8d5524", hair: "#111827", hairStyle: "bun" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["Research log", "Traffic data", "Idea board"],
  },
  {
    id: "designer",
    departmentId: "marketing",
    desk: 1,
    name: "Iris",
    role: "Designer (social graphics, ad visuals, brand look)",
    avatar: { skin: "#ffdbac", hair: "#7c2d12", hairStyle: "long" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["Canva", "Bloom images", "Brand kit"],
  },
  {
    id: "uxui",
    departmentId: "marketing",
    desk: 2,
    name: "Milo",
    role: "UX/UI Designer (website and app screens)",
    avatar: { skin: "#e0ac69", hair: "#111827", hairStyle: "short" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["Figma", "Lighthouse", "Vercel previews"],
  },
  {
    id: "assistant",
    departmentId: "assistant",
    name: "Ava",
    role: "Personal Assistant (your inbox, calendar and reminders)",
    avatar: { skin: "#c68642", hair: "#2b1b12", hairStyle: "bun" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["Gmail", "Google Calendar", "Reminders"],
  },
  {
    id: "it",
    departmentId: "it",
    name: "Byte",
    role: "IT & Security Agent (daily check)",
    avatar: { skin: "#e0ac69", hair: "#1f2937", hairStyle: "curly" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["Uptime check", "Security scan", "Vercel logs"],
  },
  {
    id: "dev",
    departmentId: "dev",
    name: "Kai",
    role: "Website & App Developer (weekly improvement ideas)",
    avatar: { skin: "#c68642", hair: "#3f2a14", hairStyle: "short" },
    hired: false,
    live: false,
    model: "Claude (demo)",
    tools: ["GitHub", "Lighthouse", "Vercel previews"],
  },
  {
    id: "product",
    departmentId: "product",
    name: "Otto",
    role: "Product Builder (automation and AI products, built on request)",
    avatar: { skin: "#e0ac69", hair: "#3f2a14", hairStyle: "quiff", beard: true },
    hired: true,
    live: true, // the "Otto" task in the Claude app: no fixed time, started with "Run now" when a product is wanted
    connected: false,
    model: "Claude task (started on request)",
    tools: ["Claude API", "WhatsApp", "Workflows", "Supabase", "Vercel"],
  },
];

/** Roles that stay unhired even in the busy demo, to show the "Hire this agent" desk. */
export const ALWAYS_UNHIRED_IN_DEMO: string[] = [];

// ─────────────────────────────────────────────────────────────────────────────
// Collaboration flows used by the demo simulation. Each step hands its work to the next.
// ─────────────────────────────────────────────────────────────────────────────

export interface FlowStep {
  agentId: string;
  /** What the agent does with the topic, e.g. "Writing: {topic}". */
  verb: string;
  /** How the work travels to the next step. */
  handoff?: "document" | "envelope" | "chart" | "walk";
  /** This step pauses for a person to approve before it hands on. */
  needsApproval?: boolean;
}

export interface Flow {
  id: string;
  name: string;
  steps: FlowStep[];
  topics: string[];
}

export const FLOWS: Flow[] = [
  {
    id: "product-build",
    name: "Product build",
    steps: [
      { agentId: "research", verb: "Product research: {topic}", handoff: "document" },
      { agentId: "product", verb: "Building prototype: {topic}", handoff: "document", needsApproval: true },
      { agentId: "it", verb: "Security check: {topic}" },
    ],
    topics: ["Missed-call text-back", "Review request automation", "Weekly report automation", "Appointment reminders"],
  },
  {
    id: "content",
    name: "Blog pipeline",
    steps: [
      { agentId: "research", verb: "Researching: {topic}", handoff: "document" },
      { agentId: "blog", verb: "Writing + SEO: {topic}", handoff: "document", needsApproval: true },
      { agentId: "marketing", verb: "Promoting: {topic}" },
    ],
    topics: [
      "5 tips for dentists in Amsterdam",
      "How clinics lose patients to slow replies",
      "Google reviews: a 10-minute weekly routine",
      "Missed calls cost more than you think",
      "WhatsApp for estate agents: quick replies that work",
    ],
  },
  {
    id: "blog-to-social",
    name: "Blog to social",
    steps: [
      { agentId: "blog", verb: "Summarizing: {topic}", handoff: "document" },
      { agentId: "social", verb: "Carousel: {topic}", needsApproval: true },
    ],
    topics: ["5 tips for dentists in Amsterdam", "Missed calls cost more than you think"],
  },
  {
    id: "jack-reels",
    name: "Reels for new followers",
    steps: [
      { agentId: "research", verb: "Trend check: {topic}", handoff: "document" },
      { agentId: "social", verb: "Reel (under 30 s, Clara voice-over): {topic}", needsApproval: true },
    ],
    topics: ["Your reputation. On autopilot.", "3 signs your Google reviews are costing you customers", "What happens to the call you didn't answer"],
  },
  {
    id: "jack-stories",
    name: "3 stories every 3 days",
    steps: [
      { agentId: "blog", verb: "Picking site content for stories: {topic}", handoff: "document" },
      { agentId: "social", verb: "3 stories from webimot.com: {topic}", needsApproval: true },
    ],
    topics: ["the free AI audit", "the newest blog post", "Webimot Reputation features"],
  },
  {
    id: "jack-launch",
    name: "Webimot Reputation launch",
    steps: [
      { agentId: "marketing", verb: "Launch plan: {topic}", handoff: "document" },
      { agentId: "social", verb: "Launch carousel: {topic}", needsApproval: true },
      { agentId: "leads", verb: "Tracking launch traffic: {topic}" },
    ],
    topics: ["Webimot Reputation is live"],
  },
  {
    id: "jack-boost",
    name: "Paid boost request",
    steps: [
      { agentId: "social", verb: "Boost request (EUR 5/day, needs your OK): {topic}", handoff: "chart", needsApproval: true },
      { agentId: "marketing", verb: "Tracking boost results: {topic}" },
    ],
    topics: ["best Reel this week", "free AI audit carousel"],
  },
  {
    id: "jack-collab",
    name: "Collab post",
    steps: [
      { agentId: "marketing", verb: "Partner idea (with consent): {topic}", handoff: "envelope" },
      { agentId: "social", verb: "Collab post draft: {topic}", needsApproval: true },
    ],
    topics: ["an Amsterdam business partner", "a software partner"],
  },
  {
    id: "research-to-marketing",
    name: "Research to ideas",
    steps: [
      { agentId: "research", verb: "New data: {topic}", handoff: "chart" },
      { agentId: "marketing", verb: "Ideas from: {topic}", handoff: "document" },
      { agentId: "blog", verb: "Outline: {topic}" },
    ],
    topics: ["Google Business Profile changes", "how Amsterdam clinics take bookings", "WhatsApp Business updates"],
  },
  {
    id: "social-report",
    name: "Weekly engagement report",
    steps: [
      { agentId: "social", verb: "Engagement report: {topic}", handoff: "chart" },
      { agentId: "marketing", verb: "Reviewing best posts: {topic}" },
    ],
    topics: ["this week", "last 7 days"],
  },
  {
    id: "social-to-leads",
    name: "DM to lead",
    steps: [
      { agentId: "social", verb: "Answering DM: {topic}", handoff: "envelope" },
      { agentId: "leads", verb: "Reply draft: {topic}", needsApproval: true },
    ],
    topics: ["a clinic asking how missed-call text-back works", "a real estate office asking for a demo"],
  },
  {
    id: "lead-finding",
    name: "Finding leads",
    steps: [
      { agentId: "leads", verb: "Finding leads: {topic}", handoff: "envelope" },
      { agentId: "marketing", verb: "Outreach angle: {topic}", needsApproval: true },
    ],
    topics: ["physiotherapists in Amsterdam West", "estate agents in De Pijp", "dental clinics in Amsterdam Zuid"],
  },
  {
    id: "site-review",
    name: "Site review to improvements",
    steps: [
      { agentId: "dev", verb: "Site review: {topic}", handoff: "document" },
      { agentId: "marketing", verb: "Prioritising: {topic}", handoff: "document" },
      { agentId: "dev", verb: "Building: {topic}", needsApproval: true },
    ],
    topics: ["faster mobile home page", "clearer contact form", "booking demo app idea"],
  },
  {
    id: "design-to-social",
    name: "Design to social",
    steps: [
      { agentId: "marketing", verb: "Brief: {topic}", handoff: "document" },
      { agentId: "designer", verb: "Designing: {topic}", handoff: "document", needsApproval: true },
      { agentId: "social", verb: "Scheduling: {topic}" },
    ],
    topics: ["free AI audit carousel", "missed-call text-back explainer", "Webimot Reputation visuals"],
  },
  {
    id: "ux-review",
    name: "UX review to build",
    steps: [
      { agentId: "uxui", verb: "UX review: {topic}", handoff: "document" },
      { agentId: "designer", verb: "Visual polish: {topic}", handoff: "document" },
      { agentId: "dev", verb: "Building: {topic}", needsApproval: true },
    ],
    topics: ["contact form on mobile", "services page layout", "booking demo screens"],
  },
  {
    id: "assistant-day",
    name: "Your day",
    steps: [
      { agentId: "assistant", verb: "Morning brief: {topic}", handoff: "envelope" },
      { agentId: "leads", verb: "Following up: {topic}", needsApproval: true },
    ],
    topics: ["today's calendar and inbox", "replies waiting on you"],
  },
  {
    id: "it-to-dev",
    name: "Bug to fix",
    steps: [
      { agentId: "it", verb: "Found: {topic}", handoff: "envelope" },
      { agentId: "dev", verb: "Fixing: {topic}", needsApproval: true },
    ],
    topics: ["a broken link on the blog", "a slow image on the services page"],
  },
  {
    id: "traffic-report",
    name: "Traffic to SEO fixes",
    steps: [
      { agentId: "leads", verb: "Traffic report: {topic}", handoff: "chart" },
      { agentId: "blog", verb: "SEO fixes: {topic}", handoff: "document", needsApproval: true },
      { agentId: "marketing", verb: "Improvement ideas: {topic}" },
    ],
    topics: ["this week", "the services page"],
  },
];

/** IT & Security's daily check, one item at a time between security reviews. */
export const IT_ROUTINE = [
  "Daily check: site up and contact form working",
  "Scanning for broken links",
  "Checking SSL certificate and security headers",
  "Checking dependencies for vulnerabilities",
  "Reviewing Vercel error logs",
];

/** Team goals for meetings in the demo. */
export const MEETING_GOALS: { goal: string; agentIds: string[] }[] = [
  { goal: "Plan next week's content", agentIds: ["research", "blog", "social", "marketing"] },
  { goal: "Webimot Reputation launch", agentIds: ["social", "marketing", "dev", "blog"] },
  { goal: "Next product: what to build first", agentIds: ["product", "research", "dev", "marketing"] },
  { goal: "Weekly ideas: what to improve", agentIds: ["marketing", "research", "leads", "dev"] },
  { goal: "Monday review: traffic, SEO and leads", agentIds: ["leads", "blog", "marketing"] },
];
