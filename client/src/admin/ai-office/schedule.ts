// When each real agent runs. These match the scheduled tasks in the Claude app on Sia's Mac
// (Scheduled in the sidebar). If you change a task's time there, change it here too.
// Days use JavaScript's numbering: 0 = Sunday, 1 = Monday … 6 = Saturday. Times are the Mac's own
// local time, so they move along when the Mac changes time zone.

export interface AgentRun {
  agentId: string;
  days: number[];
  time: string; // "HH:MM"
  job: string;
  /** What Sia has to do in the run, if anything. */
  needsYou?: string;
}

const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];
const WEEKDAYS = [1, 2, 3, 4, 5];

export const AGENT_RUNS: AgentRun[] = [
  { agentId: "it", days: EVERY_DAY, time: "07:00", job: "Site and security check" },
  { agentId: "it", days: EVERY_DAY, time: "19:00", job: "Evening site check" },
  { agentId: "assistant", days: EVERY_DAY, time: "08:00", job: "Morning brief" },
  { agentId: "assistant", days: EVERY_DAY, time: "20:00", job: "Daily team report" },
  { agentId: "research", days: [1, 2, 3, 4], time: "08:30", job: "AI tools and market research" },
  { agentId: "research", days: [5], time: "08:30", job: "Weekly R&D report: new tools and products" },
  { agentId: "blog", days: [1, 4], time: "09:00", job: "Blog post on a trending topic", needsYou: "Reply publish" },
  { agentId: "social", days: EVERY_DAY, time: "10:00", job: "Social plan and replies", needsYou: "Reply approve" },
  { agentId: "uxui", days: [2], time: "11:00", job: "UX review of one page" },
  { agentId: "dev", days: [3], time: "11:00", job: "Site improvements", needsYou: "Reply release" },
  { agentId: "marketing", days: [1], time: "14:00", job: "Trends, weekly review and 3 ideas", needsYou: "Reply go" },
  { agentId: "marketing", days: [4], time: "14:00", job: "Trend scan for Jack and Quill" },
  { agentId: "leads", days: WEEKDAYS, time: "09:00", job: "20 new client emails", needsYou: "Reply send" },
  { agentId: "leads", days: [4], time: "10:00", job: "Follow-ups to the best 20", needsYou: "Reply send" },
  { agentId: "designer", days: [5], time: "15:00", job: "Next week's designs in Canva" },
];

/** Agents with no fixed time: Sia starts their run himself ("Run now" on the task in the Claude app). */
export const ON_REQUEST: string[] = ["product"];

/** Runs on one day, earliest first. */
export const runsOn = (day: Date) =>
  AGENT_RUNS.filter((r) => r.days.includes(day.getDay())).sort((a, b) => a.time.localeCompare(b.time));

const atTime = (day: Date, time: string) => {
  const [h, m] = time.split(":").map(Number);
  const d = new Date(day);
  d.setHours(h, m, 0, 0);
  return d;
};

/** The agent's next run after `from`, or undefined if it has no schedule. */
export function nextRun(agentId: string, from = new Date()): Date | undefined {
  const runs = AGENT_RUNS.filter((r) => r.agentId === agentId);
  if (!runs.length) return undefined;
  for (let i = 0; i < 8; i++) {
    const day = new Date(from);
    day.setDate(from.getDate() + i);
    const times = runs
      .filter((r) => r.days.includes(day.getDay()))
      .map((r) => atTime(day, r.time))
      .filter((t) => t > from)
      .sort((a, b) => +a - +b);
    if (times[0]) return times[0];
  }
  return undefined;
}

/** Runs per week, for the summary line. */
export const runsPerWeek = (agentId?: string) =>
  AGENT_RUNS.filter((r) => !agentId || r.agentId === agentId).reduce((n, r) => n + r.days.length, 0);

/** "2026-12-14" in local time. */
export const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
