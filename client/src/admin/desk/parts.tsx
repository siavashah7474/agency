import { AGENTS, DEPARTMENTS } from "../ai-office/office.config";
import { AgentFigure } from "../ai-office/AgentSprite";
import type { ClientStatus } from "@shared/desk";

const agentOf = (id: string) => AGENTS.find((a) => a.id === id);
export const nameOf = (id: string) => agentOf(id)?.name ?? "Agent";
export const colorOf = (id: string) => DEPARTMENTS.find((d) => d.id === agentOf(id)?.departmentId)?.color ?? "#3b76f6";

/** The agent's own office character, cropped to the face. */
export function Face({ id, size = 40, alert }: { id: string; size?: number; alert?: boolean }) {
  const a = agentOf(id);
  if (!a) return null;
  return (
    <span className="relative shrink-0" style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="-13 -56 26 26" width={size} height={size} className="block rounded-full [&_*]:![animation:none]" style={{ background: `${colorOf(id)}2e` }}>
        <AgentFigure avatar={a.avatar} shirt={colorOf(id)} pose="stand" status="idle" />
      </svg>
      {alert && <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#e8590c]" />}
    </span>
  );
}

// Every status falls in one group; the groups are the tabs above the client list.
export type GroupId = "enquiries" | "all" | "new" | "ready" | "waiting" | "interested" | "closed";
export const GROUPS: { id: GroupId; label: string; has: ClientStatus[] }[] = [
  { id: "all", label: "All", has: [] },
  { id: "new", label: "New", has: ["New"] },
  { id: "ready", label: "Email ready", has: ["Drafted"] },
  { id: "waiting", label: "Waiting for reply", has: ["Sent", "Followed up"] },
  { id: "interested", label: "Interested", has: ["Replied – interested"] },
  { id: "closed", label: "Closed", has: ["Replied – not now", "Closed – no reply", "Closed – said no", "Bounced"] },
];
export const inGroup = (s: ClientStatus, g: GroupId) => g === "all" || !!GROUPS.find((x) => x.id === g)?.has.includes(s);

// Sia's markets. Turkey and the Netherlands stand on their own, so "European" is the rest of Europe.
export type MarketId = "all" | "tr" | "nl" | "eu" | "us" | "ca" | "other";
export const MARKETS: { id: MarketId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tr", label: "Turkish" },
  { id: "nl", label: "Dutch" },
  { id: "eu", label: "European" },
  { id: "us", label: "USA" },
  { id: "ca", label: "Canada" },
  { id: "other", label: "Other" },
];
const COUNTRY: Record<string, MarketId> = {
  turkey: "tr", "türkiye": "tr", turkiye: "tr",
  netherlands: "nl", "the netherlands": "nl", holland: "nl",
  usa: "us", us: "us", "u.s.": "us", "u.s.a.": "us", "united states": "us", "united states of america": "us",
  canada: "ca",
};
const EUROPE = new Set(
  "albania|andorra|austria|belarus|belgium|bosnia and herzegovina|bulgaria|croatia|cyprus|czech republic|czechia|denmark|estonia|finland|france|germany|greece|hungary|iceland|ireland|italy|kosovo|latvia|liechtenstein|lithuania|luxembourg|malta|moldova|monaco|montenegro|north macedonia|norway|poland|portugal|romania|san marino|serbia|slovakia|slovenia|spain|sweden|switzerland|uk|ukraine|united kingdom|england|scotland|wales|northern ireland"
    .split("|"),
);
/** The market of a country as written in the CRM, or undefined when no country is filled in. */
export function marketOf(country: string | null): MarketId | undefined {
  const c = country?.trim().toLocaleLowerCase("en");
  if (!c) return undefined;
  return COUNTRY[c] ?? (EUROPE.has(c) ? "eu" : "other");
}

const TONE: Record<ClientStatus, string> = {
  New: "bg-[#e9edf5] text-[#33415c]",
  Drafted: "bg-[#fff0e0] text-[#8a3b06]",
  Sent: "bg-[#e2ecff] text-[#1d4bb5]",
  "Followed up": "bg-[#e2ecff] text-[#1d4bb5]",
  "Replied – interested": "bg-[#dcf5e6] text-[#0f6b3a]",
  "Replied – not now": "bg-[#e9edf5] text-[#33415c]",
  "Closed – no reply": "bg-[#e9edf5] text-[#56627a]",
  "Closed – said no": "bg-[#e9edf5] text-[#56627a]",
  Bounced: "bg-[#fde8e8] text-[#a12020]",
};
export const statusLabel = (s: ClientStatus) =>
  s === "Drafted" ? "Email ready" : s === "Bounced" ? "Email bounced" : s.replace(/^(Replied|Closed) – /, "").replace(/^./, (c) => c.toUpperCase());

export function StatusTag({ status }: { status: ClientStatus }) {
  return <span className={`inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-xs font-medium ${TONE[status]}`}>{statusLabel(status)}</span>;
}

const DAY_MONTH = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
export const shortDate = (d: string) => DAY_MONTH.format(new Date(d.length === 10 ? `${d}T12:00:00` : d));
export const clock = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

export const btn = {
  main: "inline-flex min-h-11 items-center justify-center rounded-xl bg-[#2459d6] px-4 text-sm font-semibold text-white hover:bg-[#1b47b0] disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2459d6]",
  quiet: "inline-flex min-h-11 items-center justify-center rounded-xl border border-[#cbd4e4] bg-white px-4 text-sm font-semibold text-[#14213d] hover:bg-[#eef2f9] disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2459d6]",
  small: "inline-flex min-h-11 items-center justify-center rounded-lg px-2 text-sm font-semibold text-[#2459d6] hover:bg-[#e8effe] disabled:opacity-50",
};
export const field = "w-full rounded-xl border border-[#cbd4e4] bg-white px-3 text-base outline-none focus:border-[#2459d6] focus:ring-2 focus:ring-[#2459d6]/20 sm:text-sm";

export function Problem({ children }: { children?: string }) {
  return children ? <p role="alert" className="mt-3 rounded-lg bg-[#fde8e8] px-3 py-2 text-sm leading-relaxed text-[#a12020]">{children}</p> : null;
}

/** "Today", "Yesterday" or "18 Dec", in the time zone of the phone. */
export function dayLabel(iso: string, now = new Date()) {
  const d = new Date(iso);
  if (d.toDateString() === now.toDateString()) return "Today";
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  return d.toDateString() === y.toDateString() ? "Yesterday" : shortDate(iso);
}
