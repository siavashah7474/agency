// When each real agent runs. The ones with cloud: true are cloud tasks (claude.ai/code/routines) on
// Amsterdam time; the others are scheduled tasks in the Claude app on Sia's Mac, on the Mac's own
// local time. If you change a task's time there, change it here too.
// Days use JavaScript's numbering: 0 = Sunday, 1 = Monday … 6 = Saturday.

export interface AgentRun {
  agentId: string;
  days: number[];
  time: string; // "HH:MM"
  job: string;
  /** Runs in the cloud, on Amsterdam time. */
  cloud?: true;
  /** What Sia has to do in the run, if anything. */
  needsYou?: string;
}

const EVERY_DAY = [0, 1, 2, 3, 4, 5, 6];
const WEEKDAYS = [1, 2, 3, 4, 5];

const PLANNED: AgentRun[] = [
  { agentId: "it", days: EVERY_DAY, time: "07:00", job: "Site and security check", cloud: true },
  { agentId: "it", days: EVERY_DAY, time: "19:00", job: "Evening site check", cloud: true },
  { agentId: "assistant", days: EVERY_DAY, time: "08:00", job: "Morning brief", cloud: true },
  { agentId: "assistant", days: EVERY_DAY, time: "20:00", job: "Daily team report", cloud: true },
  { agentId: "research", days: [1, 2, 3, 4], time: "08:30", job: "AI tools and market research", cloud: true },
  { agentId: "research", days: [5], time: "08:30", job: "Weekly R&D report: new tools and products", cloud: true },
  { agentId: "blog", days: [1, 4], time: "09:00", job: "Blog post on a trending topic", needsYou: "Approve on Today", cloud: true },
  { agentId: "social", days: EVERY_DAY, time: "10:00", job: "Publishes what you approved", cloud: true },
  { agentId: "social", days: EVERY_DAY, time: "10:30", job: "New stories and posts to look at", needsYou: "Approve on Today", cloud: true },
  { agentId: "social", days: EVERY_DAY, time: "18:00", job: "Publishes the evening story", cloud: true },
  { agentId: "uxui", days: [2], time: "11:00", job: "UX review of one page", cloud: true },
  { agentId: "dev", days: [3], time: "11:00", job: "Site improvements", needsYou: "Approve on Today", cloud: true },
  { agentId: "dev", days: EVERY_DAY, time: "12:00", job: "Puts approved changes and blog posts live", cloud: true },
  { agentId: "dev", days: EVERY_DAY, time: "17:00", job: "Puts approved changes and blog posts live", cloud: true },
  { agentId: "marketing", days: [1], time: "14:00", job: "Trends, weekly review and 3 ideas", needsYou: "Choose on Today", cloud: true },
  { agentId: "marketing", days: [4], time: "14:00", job: "Trend scan for Jack and Quill", cloud: true },
  { agentId: "leads", days: WEEKDAYS, time: "09:00", job: "Answers to people who wrote to you", needsYou: "Approve on Today", cloud: true },
  { agentId: "leads", days: [1], time: "09:30", job: "New businesses for the client list", cloud: true },
  { agentId: "designer", days: [5], time: "15:00", job: "Next week's designs", cloud: true },
];

/** How many minutes this phone or computer is ahead of Amsterdam right now. */
function aheadOfAmsterdam(now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map((x) => [x.type, Number(x.value)]));
  const there = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  const here = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes());
  return Math.round((here - there) / 60_000);
}

/** The same run in the local time of the device, so every time on the page is Sia's own. */
function toLocal(run: AgentRun, ahead: number): AgentRun {
  if (!run.cloud || !ahead) return run;
  const [h, m] = run.time.split(":").map(Number);
  const at = h * 60 + m + ahead;
  const dayShift = Math.floor(at / 1440);
  const min = at - dayShift * 1440;
  return { ...run, time: `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`, days: run.days.map((d) => (d + dayShift + 7) % 7) };
}
const AHEAD = aheadOfAmsterdam();
export const AGENT_RUNS: AgentRun[] = PLANNED.map((r) => toLocal(r, AHEAD));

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
