import { useReducedMotion } from "framer-motion";
import { Activity, CalendarDays, ClipboardList, FileText, Globe, LayoutList, LogOut, Map as MapIcon, MessagesSquare, Moon, Sun, UserPlus, Users, BarChart3 } from "lucide-react";
import { Suspense, lazy, type ComponentProps, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ActivityFeed, Approvals } from "./ActivityFeed";
import AgentList from "./AgentList";
import WorkerAnalytics from "./WorkerAnalytics";
import AgentPanel from "./AgentPanel";
import Reports from "./Reports";
import CalendarView from "./CalendarView";
import ChatView from "./ChatView";
import DraftsBar, { draftsHref, waitingDrafts } from "./DraftsBar";
import WebsiteView from "./WebsiteView";
import { REQUESTS } from "./Requests";
import { useDesk } from "../desk/useDesk";
import { createLiveSource } from "./data/liveSource";
import { createMockSource } from "./data/mockSource";
import OfficeCanvas from "./OfficeCanvas";
import { HireDialog, TaskForm } from "./TaskForm";
import { DAY, NIGHT } from "./theme";

// The 3D office loads three.js on its own, after the rest of the page. Browsers without
// WebGL get the flat map instead.
const Office3D = lazy(() => import("./three/Office3D"));
const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

// /admin/ai-office: the AI Office. Everything shown comes from an OfficeDataSource: the live
// one (Supabase, what the agents really reported) when signed in, or the demo simulation.

// Chat: the newest message per agent that Sia has seen, kept in this browser.
const SEEN_KEY = "ao-chat-seen";
const readSeen = (): Record<string, string> => {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY) || "{}") ?? {};
  } catch {
    return {};
  }
};

const isDaytime = () => {
  const h = new Date().getHours();
  return h >= 7 && h < 20;
};

/** The live chat also loads the desk: the agents' requests, with their real buttons. */
function LiveChat({ token, ...chat }: { token: string } & ComponentProps<typeof ChatView>) {
  return <ChatView {...chat} desk={useDesk(token)} />;
}

export default function AiOfficePage({ account }: { account?: { email: string; token?: string; onSignOut: () => void } } = {}) {
  const token = account?.token;
  const [mode, setMode] = useState<"live" | "demo">(token ? "live" : "demo");
  const source = useMemo(() => (mode === "live" && token ? createLiveSource(token) : createMockSource()), [mode, token]);
  const state = useSyncExternalStore(source.subscribe, source.getState);
  useEffect(() => {
    source.start();
    return () => source.stop();
  }, [source]);

  const reduced = !!useReducedMotion();
  const webgl = useMemo(hasWebGL, []);
  const [night, setNight] = useState(() => !isDaytime());
  // Phones open on Reports: the quickest way to see what the agents did.
  const [view, setView] = useState<"map" | "list" | "analytics" | "reports" | "calendar" | "chat" | "website">(() => (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches ? "reports" : "map"));
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string>();
  const [chatAgent, setChatAgent] = useState<string>();
  const [seen, setSeen] = useState(readSeen);
  const [taskOpen, setTaskOpen] = useState(false);
  const [taskAgent, setTaskAgent] = useState<string>();
  const [taskDay, setTaskDay] = useState<string>();
  const [hireOpen, setHireOpen] = useState(false);
  const [hireDept, setHireDept] = useState<string>();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !taskOpen && !hireOpen) setSelectedId(undefined);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [taskOpen, hireOpen]);

  const agents = Object.values(state.agents);
  const hired = agents.filter((a) => a.hired);
  const kpis = [
    { label: "Active", value: `${hired.filter((a) => !a.paused && a.status !== "error" && a.status !== "offline").length}/${hired.length}` },
    { label: "Done today", value: hired.reduce((n, a) => n + a.tasksDoneToday, 0) },
    { label: "To approve", value: Object.values(state.tasks).filter((t) => t.status === "awaiting_approval").length + waitingDrafts(state), warn: true },
    { label: "Handoffs", value: state.events.filter((e) => e.type === "handoff").length },
    { label: "Errors", value: agents.filter((a) => a.status === "error").length, bad: true },
  ];
  const selected = selectedId ? state.agents[selectedId] : undefined;
  const desks = state.departments.filter((d) => d.kind === "desk");

  const openAssign = (agentId?: string, day?: string) => {
    setTaskAgent(agentId);
    setTaskDay(day);
    setTaskOpen(true);
  };
  const openChat = (agentId?: string) => {
    setChatAgent(agentId);
    setSelectedId(undefined);
    setView("chat");
  };
  const markSeen = (agentId: string, at: string) =>
    setSeen((s) => {
      if ((s[agentId] ?? "") >= at) return s;
      const next = { ...s, [agentId]: at };
      try {
        localStorage.setItem(SEEN_KEY, JSON.stringify(next));
      } catch {
        /* private mode: the dots just come back after a reload */
      }
      return next;
    });
  // Agents with a reply Sia hasn't opened yet (for the dot on the Chat button).
  const unreadChats = hired.filter((a) => {
    const m = state.chats[a.id]?.[state.chats[a.id].length - 1];
    return !!m && m.from === "agent" && m.at > (seen[a.id] ?? "") && !(view === "chat" && chatAgent === a.id);
  }).length;
  const openHire = (deptId?: string) => {
    setHireDept(deptId);
    setHireOpen(true);
  };

  // The demo has no Approve buttons: a tap there looked like a real approval.
  const onApprove = state.demo ? undefined : (taskId: string) => source.approve(taskId);

  const chat = { state, filter, agentId: chatAgent, seen, onAgent: setChatAgent, onSeen: markSeen, onSend: (id: string, text: string) => source.sendChat(id, text), onOpenDesk: setSelectedId };

  const panel = selected && (
    <AgentPanel
      agent={selected}
      state={state}
      onClose={() => setSelectedId(undefined)}
      onPause={(paused) => source.setPaused(selected.id, paused)}
      onAssign={() => openAssign(selected.id)}
      onApprove={onApprove}
      onChat={() => openChat(selected.id)}
    />
  );

  return (
    <div className={`ao-root flex h-dvh flex-col font-sans ${night ? "dark bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      {/* ── top bar ── */}
      <header className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 min-[1900px]:flex-nowrap">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3b76f6] font-['Poppins'] text-lg font-bold text-white" aria-hidden>
            W
          </span>
          <div>
            <h1 className="text-base font-semibold leading-tight text-slate-900 dark:text-white">AI Office</h1>
            <a href="/admin/today" className="text-xs font-medium text-[#2459d6] underline-offset-2 hover:underline dark:text-blue-300">Back to Today</a>
          </div>
          {token ? (
            <button
              type="button"
              onClick={() => setMode((m) => (m === "live" ? "demo" : "live"))}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${mode === "live" ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300" : "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300"}`}
              title={mode === "live" ? "Showing what the agents really reported. Click to see the demo." : "Showing simulated activity. Click to go back to live data."}
            >
              {mode === "live" ? "Live data" : "Demo data · back to live"}
            </button>
          ) : (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-900 dark:bg-amber-500/15 dark:text-amber-300" title="Everything on this page is simulated.">
              Demo data
            </span>
          )}
          {mode === "live" && token && (
            <a href={draftsHref("social")} className="inline-flex h-9 shrink-0 items-center rounded-full border border-slate-300 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Social drafts</a>
          )}
        </div>

        {/* The figures get their own row until the screen is wide enough to hold them beside the buttons. */}
        <dl className={`order-3 w-full gap-2 overflow-x-auto min-[1900px]:order-none min-[1900px]:w-auto min-[1900px]:flex-1 min-[1900px]:justify-center ${view === "reports" || view === "chat" || view === "website" ? "hidden" : "flex"}`}>
          {kpis.map((k) => {
            const n = typeof k.value === "number" ? k.value : 1;
            const tone = k.bad && n > 0 ? "text-red-600 dark:text-red-400" : k.warn && n > 0 ? "text-orange-600 dark:text-orange-400" : "text-slate-900 dark:text-white";
            return (
              <div key={k.label} className="flex shrink-0 flex-col-reverse rounded-xl bg-slate-100 px-3 py-1.5 dark:bg-slate-800/70">
                <dt className="text-[11px] text-slate-500 dark:text-slate-400">{k.label}</dt>
                <dd className={`text-base font-semibold tabular-nums ${tone}`}>{k.value}</dd>
              </div>
            );
          })}
        </dl>

        <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-2">
          <a href="/admin/blog-analytics" className="hidden h-9 items-center gap-1.5 rounded-full border border-slate-300 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex">
            <BarChart3 className="h-4 w-4" /> Blog analytics
          </a>
          <div className="flex max-w-full overflow-x-auto rounded-full border border-slate-300 p-0.5 dark:border-slate-700" role="group" aria-label="View">
            <button type="button" aria-pressed={view === "map"} onClick={() => setView("map")} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${view === "map" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}>
              <MapIcon className="h-3.5 w-3.5" /> Office
            </button>
            <a href="/admin/team" className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <Users className="h-3.5 w-3.5" /> Team
            </a>
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${view === "list" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}>
              <LayoutList className="h-3.5 w-3.5" /> List
            </button>
            <button type="button" aria-pressed={view === "chat"} onClick={() => openChat(chatAgent)} className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${view === "chat" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}>
              <MessagesSquare className="h-3.5 w-3.5" /> Chat
              {unreadChats > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-900" aria-label={`${unreadChats} new ${unreadChats === 1 ? "reply" : "replies"}`} />}
            </button>
            <button type="button" aria-pressed={view === "reports"} onClick={() => setView("reports")} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${view === "reports" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}>
              <FileText className="h-3.5 w-3.5" /> Reports
            </button>
            <button type="button" aria-pressed={view === "calendar"} onClick={() => setView("calendar")} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${view === "calendar" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}>
              <CalendarDays className="h-3.5 w-3.5" /> Calendar
            </button>
            <button type="button" aria-pressed={view === "analytics"} onClick={() => setView("analytics")} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${view === "analytics" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}>
              <Activity className="h-3.5 w-3.5" /> Analytics
            </button>
            <button type="button" aria-pressed={view === "website"} onClick={() => setView("website")} className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${view === "website" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-600 dark:text-slate-300"}`}>
              <Globe className="h-3.5 w-3.5" /> Website
            </button>
          </div>
          <label className="sr-only" htmlFor="ao-filter">Show department</label>
          <select id="ao-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-9 rounded-full border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <option value="all">All departments</option>
            {desks.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          <button type="button" onClick={() => setNight((n) => !n)} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" aria-label={night ? "Switch to day" : "Switch to night"}>
            {night ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button type="button" onClick={() => openAssign()} className="hidden h-9 items-center gap-1.5 rounded-full border border-slate-300 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex">
            <ClipboardList className="h-4 w-4" /> Assign task
          </button>
          <button type="button" onClick={() => openHire()} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-slate-900 px-3 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
            <UserPlus className="h-4 w-4" /> <span className="hidden sm:inline">Hire new agent</span><span className="sm:hidden">Hire</span>
          </button>
          {account && (
            <button type="button" onClick={account.onSignOut} title={`Signed in as ${account.email}`} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" aria-label={`Sign out (${account.email})`}>
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      {!state.demo && (state.notice || state.reporting === false) && (
        <div role="status" className={`border-b px-4 py-2 text-[13px] ${state.notice ? "border-red-200 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200" : "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"}`}>
          {state.notice ??
            "Agents can't report yet: OFFICE_REPORT_TOKEN isn't set in Vercel. Until then you'll only see published blog posts and what you do here. See docs/agents/office-reporting.md."}
        </div>
      )}

      {/* the live chat shows the same requests itself */}
      {(state.demo || view !== "chat") && <DraftsBar state={state} onLive={token ? () => setMode("live") : undefined} onAll={() => openChat(REQUESTS)} />}

      <div className="flex min-h-0 flex-1">
        <main className="relative min-w-0 flex-1 overflow-y-auto lg:overflow-hidden">
          {view === "map" ? (
            <div className="h-[62vh] min-h-[360px] lg:h-full">
              {webgl ? (
                <Suspense fallback={<div className="grid h-full place-items-center text-sm text-slate-500">Opening the office…</div>}>
                  <Office3D
                    state={state}
                    night={night}
                    selectedId={selectedId}
                    filter={filter}
                    reduced={reduced}
                    onSelect={setSelectedId}
                    onHire={openHire}
                    onHandoffArrived={(id) => source.handoffArrived(id)}
                  />
                </Suspense>
              ) : (
                <OfficeCanvas
                  state={state}
                  palette={night ? NIGHT : DAY}
                  selectedId={selectedId}
                  filter={filter}
                  reduced={reduced}
                  onSelect={setSelectedId}
                  onHire={openHire}
                  onHandoffArrived={(id) => source.handoffArrived(id)}
                />
              )}
            </div>
          ) : view === "reports" ? (
            <div className="min-h-full bg-[#f7f3ec] dark:bg-[#17151a] lg:h-full lg:overflow-y-auto">
              <Reports state={state} onApprove={onApprove} onSelect={setSelectedId} />
            </div>
          ) : view === "chat" ? (
            mode === "live" && token ? <LiveChat token={token} {...chat} /> : <ChatView {...chat} />
          ) : view === "website" ? (
            <WebsiteView />
          ) : view === "calendar" ? (
            <div className="lg:h-full lg:overflow-y-auto">
              <CalendarView token={mode === "live" ? token : undefined} state={state} filter={filter} onSelect={setSelectedId} onAddTask={(day) => openAssign(undefined, day)} />
            </div>
          ) : view === "analytics" ? (
            <div className="lg:h-full lg:overflow-y-auto">
              <WorkerAnalytics state={state} filter={filter} onSelect={setSelectedId} />
            </div>
          ) : (
            <div className="mx-auto max-w-2xl lg:h-full lg:overflow-y-auto">
              <AgentList state={state} filter={filter} selectedId={selectedId} onSelect={setSelectedId} onHire={openHire} />
            </div>
          )}
          {/* on small screens the approvals and activity follow below */}
          <div className={`border-t border-slate-200 dark:border-slate-800 lg:hidden ${view === "reports" || view === "chat" || view === "website" ? "hidden" : ""}`}>
            <Approvals state={state} onApprove={onApprove} onSelect={setSelectedId} />
            <ActivityFeed state={state} onSelect={setSelectedId} limit={25} />
          </div>
        </main>

        <aside className={`hidden w-[360px] shrink-0 flex-col border-l border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 ${(view === "calendar" || view === "chat" || view === "website") && !panel ? "" : "lg:flex"}`} aria-label="Activity and agent details">
          {panel || (
            <>
              <Approvals state={state} onApprove={onApprove} onSelect={setSelectedId} />
              <ActivityFeed state={state} onSelect={setSelectedId} />
            </>
          )}
        </aside>
      </div>

      {/* agent details on small screens */}
      {selected && (
        <div className="fixed inset-0 z-40 flex flex-col bg-white dark:bg-slate-900 lg:hidden" role="dialog" aria-modal="true" aria-label={`${selected.name} details`}>
          {panel}
        </div>
      )}

      <TaskForm open={taskOpen} onOpenChange={setTaskOpen} state={state} presetAgentId={taskAgent} presetDeadline={taskDay} onSubmit={(input) => {
        source.assignTask(input);
        if (input.agentIds.length === 1) setSelectedId(input.agentIds[0]);
      }} />
      <HireDialog open={hireOpen} onOpenChange={setHireOpen} state={state} presetDepartmentId={hireDept} onHire={(input) => source.hire(input)} />
    </div>
  );
}
