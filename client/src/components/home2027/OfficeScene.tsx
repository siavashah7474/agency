import { useMemo, useState } from "react";
import Office3D from "@/admin/ai-office/three/Office3D";
import type { Agent, AgentStatus, Department, OfficeState, Task } from "@shared/ai-office";
import { OFFICE } from "@/data/homeData";
import { useL, useSiteLang, type SiteLang } from "@/i18n/useDigital";

// The public office: the same 3D drawing as the private admin, fed only with the made-up tasks in
// this file. It never connects to the office server, and it has no buttons that change anything.

const ROOMS: Department[] = [
  { id: "research", name: "Research", kind: "desk", color: "#f59e0b", props: ["stickyNotes", "bookshelf", "plant"] },
  { id: "blog", name: "Writing", kind: "desk", color: "#8b5cf6", props: ["drafts", "magnifier", "bookshelf"] },
  { id: "leads", name: "Sales", kind: "desk", color: "#10b981", props: ["chartScreen", "dealBoard", "headset"] },
  { id: "assistant", name: "Chief of staff", kind: "desk", color: "#0f766e", props: ["plant"], style: "warm" },
  { id: "social", name: "Social media", kind: "desk", color: "#ec4899", props: ["postPreviews", "contentCalendar", "phoneStand", "ringLight"] },
  { id: "ceo", name: "Founder", kind: "ceo", color: "#a17a2f", props: ["plant"], span: 2 },
  { id: "meeting", name: "Meeting room", kind: "meeting", color: "#3b76f6", props: ["meetingTable"], span: 2 },
  { id: "coffee", name: "Coffee", kind: "coffee", color: "#a16207", props: ["coffeeBar", "sofa", "plant"] },
  { id: "marketing", name: "Marketing and design", kind: "desk", color: "#f97316", props: ["whiteboard", "stickyNotes", "plant"], span: 2 },
  { id: "it", name: "Security", kind: "desk", color: "#0ea5e9", props: ["serverRack", "shield", "multiMonitor"] },
  { id: "dev", name: "Web", kind: "desk", color: "#6366f1", props: ["multiMonitor", "whiteboard", "plant"] },
  { id: "product", name: "Products", kind: "desk", color: "#65a30d", props: ["serverRack", "whiteboard", "stickyNotes"] },
];

type Person = Pick<Agent, "id" | "departmentId" | "desk" | "name" | "avatar"> & { doing: string };
const PEOPLE: Person[] = [
  { id: "research", departmentId: "research", name: "Nova", avatar: { skin: "#e0ac69", hair: "#b45309", hairStyle: "curly" }, doing: "Reading questions" },
  { id: "blog", departmentId: "blog", name: "Quill", avatar: { skin: "#c68642", hair: "#111827", hairStyle: "short" }, doing: "Writing an answer" },
  { id: "leads", departmentId: "leads", name: "Atlas", avatar: { skin: "#ffdbac", hair: "#6b7280", hairStyle: "bald" }, doing: "Preparing a call" },
  { id: "assistant", departmentId: "assistant", name: "Ava", avatar: { skin: "#c68642", hair: "#2b1b12", hairStyle: "bun" }, doing: "Planning the day" },
  { id: "social", departmentId: "social", name: "Jack", avatar: { skin: "#f1c27d", hair: "#2b1b12", hairStyle: "long" }, doing: "Planning a video" },
  { id: "marketing", departmentId: "marketing", name: "Echo", avatar: { skin: "#8d5524", hair: "#111827", hairStyle: "bun" }, doing: "Testing headlines" },
  { id: "designer", departmentId: "marketing", desk: 1, name: "Iris", avatar: { skin: "#ffdbac", hair: "#7c2d12", hairStyle: "long" }, doing: "Drawing a picture" },
  { id: "uxui", departmentId: "marketing", desk: 2, name: "Milo", avatar: { skin: "#e0ac69", hair: "#111827", hairStyle: "short" }, doing: "Testing on a phone" },
  { id: "it", departmentId: "it", name: "Byte", avatar: { skin: "#e0ac69", hair: "#1f2937", hairStyle: "curly" }, doing: "Checking the website" },
  { id: "dev", departmentId: "dev", name: "Kai", avatar: { skin: "#c68642", hair: "#3f2a14", hairStyle: "short" }, doing: "Making a page faster" },
  { id: "product", departmentId: "product", name: "Otto", avatar: { skin: "#e0ac69", hair: "#3f2a14", hairStyle: "quiff", beard: true }, doing: "Testing messages" },
];

const DUTCH: Record<string, string> = {
  "Research": "Onderzoek",
  "Writing": "Teksten",
  "Sales": "Verkoop",
  "Chief of staff": "Coördinatie",
  "Social media": "Social media",
  "Founder": "Oprichter",
  "Meeting room": "Vergaderkamer",
  "Coffee": "Koffie",
  "Marketing and design": "Marketing en ontwerp",
  "Security": "Veiligheid",
  "Web": "Web",
  "Products": "Producten",
  "Reading questions": "Leest vragen",
  "Writing an answer": "Schrijft een antwoord",
  "Preparing a call": "Bereidt gesprek voor",
  "Planning the day": "Plant de dag",
  "Planning a video": "Plant een video",
  "Testing headlines": "Test koppen",
  "Drawing a picture": "Maakt een beeld",
  "Testing on a phone": "Test op een telefoon",
  "Checking the website": "Checkt de website",
  "Making a page faster": "Maakt pagina sneller",
  "Testing messages": "Test berichten"
};

const TURKISH: Record<string, string> = {
  "Research": "Araştırma",
  "Writing": "Yazı",
  "Sales": "Satış",
  "Chief of staff": "Koordinasyon",
  "Social media": "Sosyal medya",
  "Founder": "Kurucu",
  "Meeting room": "Toplantı odası",
  "Coffee": "Kahve",
  "Marketing and design": "Pazarlama ve tasarım",
  "Security": "Güvenlik",
  "Web": "Web",
  "Products": "Ürünler",
  "Reading questions": "Soruları okuyor",
  "Writing an answer": "Yanıt yazıyor",
  "Preparing a call": "Görüşme hazırlıyor",
  "Planning the day": "Günü planlıyor",
  "Planning a video": "Video planlıyor",
  "Testing headlines": "Başlık deniyor",
  "Drawing a picture": "Görsel hazırlıyor",
  "Testing on a phone": "Telefonda deniyor",
  "Checking the website": "Siteyi inceliyor",
  "Making a page faster": "Sayfayı hızlandırıyor",
  "Testing messages": "Mesajları deniyor"
};

const AT = "2027-01-04T09:00:00.000Z";
const nothing = () => {};

function stateFor(step: number, lang: SiteLang): OfficeState {
  const words: Record<string, string> = { en: {}, nl: DUTCH, tr: TURKISH }[lang];
  const say = (text: string) => words[text] ?? text;
  const now = OFFICE.story[step].agent;
  const before = step > 0 ? OFFICE.story[step - 1].agent : undefined;
  const agents: Record<string, Agent> = {};
  const tasks: Record<string, Task> = {};
  for (const p of PEOPLE) {
    const status: AgentStatus = p.id === now && now === "assistant" ? "awaiting_approval" : "working";
    tasks[p.id] = { id: p.id, title: say(p.doing), agentIds: [p.id], priority: "normal", status: "in_progress", progress: 0.5, createdAt: AT, source: "flow" };
    agents[p.id] = { id: p.id, departmentId: p.departmentId, desk: p.desk, name: p.name, avatar: p.avatar, role: "", hired: true, live: false, status, currentTaskId: p.id, tasksDoneToday: 0, lastActivityAt: AT };
  }
  return {
    departments: ROOMS.map((r) => ({ ...r, name: say(r.name) })),
    agents,
    tasks,
    events: [],
    handoffs: before ? [{ id: `${before}-${now}`, fromAgentId: before, toAgentId: now, taskId: now, mode: "document", at: AT }] : [],
    locations: Object.fromEntries(PEOPLE.map((p) => [p.id, { kind: "desk" as const }])),
    social: { postsScheduled: 0, publishedThisWeek: 0, latestCaption: "", likesThisWeek: 0, commentsThisWeek: 0, followersTrend: [3, 4, 4, 5, 6, 6, 7], waitingReplies: 0 },
    chats: {},
    demo: true,
  };
}

export default function OfficeScene({ step, reduced }: { step: number; reduced: boolean }) {
  const lang = useSiteLang();
  const L = useL();
  const state = useMemo(() => stateFor(step, lang), [step, lang]);
  // A phone shows one room at a time: the floor as a whole would be too small to read.
  const [phone] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  const room = PEOPLE.find((p) => p.id === OFFICE.story[step].agent)!.departmentId;
  return <Office3D showcase={{ background: "linear-gradient(180deg, #e6effa 0%, #b4cdec 100%)", hint: L("Drag to look around", "Sleep om rond te kijken", "Etrafa bakmak için sürükleyin") }} state={state} night={false} selectedId={OFFICE.story[step].agent} filter={phone ? room : "all"} reduced={reduced} onSelect={nothing} onHire={nothing} onHandoffArrived={nothing} />;
}
