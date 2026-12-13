import { motion } from "framer-motion";
import { Minus, Plus, Maximize2 } from "lucide-react";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import type { Agent, AgentLocation, Handoff, OfficeState } from "@shared/ai-office";
import { AgentFigure, StatusMark, type Pose } from "./AgentSprite";
import { FloorRect, IsoBox, WallPlane } from "./draw";
import { PITCH, ROOM, computeLayout, dist, iso, meetingTable, route, spotFor, type FloorLayout, type Pt, type RoomBox } from "./layout";
import { FLOOR_COLUMNS } from "./office.config";
import { WALL_H, buildRoom, type OverlayItem } from "./Room";
import { alpha, type Palette } from "./theme";

interface Props {
  state: OfficeState;
  palette: Palette;
  selectedId?: string;
  filter: string; // department id or "all"
  reduced: boolean;
  onSelect: (agentId: string) => void;
  onHire: (departmentId?: string) => void;
  onHandoffArrived: (id: string) => void;
}

interface Walk {
  pts: Pt[]; // tile points, cut into short steps so each step can be depth-sorted
  seg: number; // the step being walked: pts[seg] → pts[seg + 1]
  key: number;
}

/** Cuts a path into steps of at most `max` tiles. */
function subdivide(path: Pt[], max = 0.8): Pt[] {
  const out: Pt[] = [path[0]];
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    const n = Math.max(1, Math.ceil(dist(a, b) / max));
    for (let j = 1; j <= n; j++) out.push({ x: a.x + ((b.x - a.x) * j) / n, y: a.y + ((b.y - a.y) * j) / n });
  }
  return out.filter((q, i) => i === 0 || dist(q, out[i - 1]) > 0.001);
}

const WALK_SPEED = 2.4; // tiles per second
const sameLoc = (a: AgentLocation, b: AgentLocation) => JSON.stringify(a) === JSON.stringify(b);

export default function OfficeCanvas({ state, palette: p, selectedId, filter, reduced, onSelect, onHire, onHandoffArrived }: Props) {
  const layout = useMemo(() => computeLayout(state.departments, FLOOR_COLUMNS), [state.departments]);
  const agents = Object.values(state.agents);
  const agentByDept = useMemo(() => {
    const map: Record<string, Agent> = {};
    for (const a of agents) map[a.departmentId] = a;
    return map;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.agents]);

  // ── walking: when an agent's location changes, walk the route between the two spots ──
  const shown = useRef<Record<string, AgentLocation>>({});
  const [walks, setWalks] = useState<Record<string, Walk>>({});
  useEffect(() => {
    const next: Record<string, Walk> = {};
    for (const a of agents) {
      if (!a.hired) continue;
      const loc = state.locations[a.id] ?? { kind: "desk" };
      const prev = shown.current[a.id];
      shown.current[a.id] = loc;
      if (!prev || sameLoc(prev, loc) || reduced) continue;
      const from = spotFor(a.departmentId, prev, layout);
      const to = spotFor(a.departmentId, loc, layout);
      if (!from || !to) continue;
      const steps = subdivide(route(from, to));
      if (steps.length < 2) continue;
      next[a.id] = { pts: steps, seg: 0, key: Date.now() };
    }
    if (Object.keys(next).length) setWalks((w) => ({ ...w, ...next }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.locations, layout, reduced]);
  const stepDone = (id: string, key: number, seg: number) =>
    setWalks((w) => {
      const cur = w[id];
      if (!cur || cur.key !== key || cur.seg !== seg) return w;
      if (seg + 2 < cur.pts.length) return { ...w, [id]: { ...cur, seg: seg + 1 } };
      const { [id]: _done, ...rest } = w;
      return rest;
    });

  // ── rooms: memoised, rebuilt only when hiring, glow state or colours change ──
  const roomKey = agents.map((a) => `${a.id}:${a.hired ? 1 : 0}:${a.status === "working" && !a.paused ? 1 : 0}`).join("|");
  const rooms = useMemo(
    () =>
      layout.rooms.map((r) => ({
        room: r,
        ...buildRoom(r, { p, agent: agentByDept[r.dept.id], onHire: () => onHire(r.dept.id) }),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layout, p, roomKey],
  );

  // ── agents placed at their spots, sorted together with the furniture by depth ──
  const overlay: OverlayItem[] = [];
  const bubbleData: { id: string; at: Pt; y: number; text: string; agent: Agent; quiet: boolean }[] = [];
  // Painter's order: a room's floor and walls go in just before the things inside it, so a
  // wall hides whoever walks in the corridor behind it.
  for (const r of rooms) {
    const dim = filter !== "all" && r.room.dept.id !== filter && r.room.dept.kind === "desk";
    overlay.push({ key: `back-${r.room.dept.id}`, depth: r.room.x0 + r.room.y0 - 0.5, node: <g opacity={dim ? 0.35 : 1}>{r.back}</g> });
    for (const item of r.items) overlay.push(dim ? { ...item, node: <g opacity={0.3}>{item.node}</g> } : item);
    if (r.room.dept.id === "social" && agentByDept.social?.live) {
      overlay.push({ key: "live-badge", depth: r.room.x0 + r.room.y0 - 0.49, node: <LiveBadge room={r.room} /> });
    }
  }
  overlay.push({ key: "new-room", depth: layout.nextSlot.x0 + layout.nextSlot.y0 - 0.5, node: <NewRoomSpot layout={layout} p={p} onHire={() => onHire(undefined)} /> });
  for (const a of agents) {
    const w = walks[a.id];
    if (!w) continue;
    const from = w.pts[w.seg];
    const to = w.pts[w.seg + 1];
    const dept = state.departments.find((d) => d.id === a.departmentId);
    overlay.push({
      key: `walker-${a.id}-${w.key}`,
      depth: Math.max(from.x + from.y, to.x + to.y) + 0.05,
      node: <Walker agent={a} color={dept?.color ?? "#3b76f6"} walk={w} onStep={stepDone} />,
    });
  }
  for (const a of agents) {
    if (!a.hired || walks[a.id]) continue;
    const loc = state.locations[a.id] ?? { kind: "desk" };
    const spot = spotFor(a.departmentId, loc, layout);
    if (!spot) continue;
    const dept = state.departments.find((d) => d.id === a.departmentId);
    const color = dept?.color ?? "#3b76f6";
    const dim = filter !== "all" && a.departmentId !== filter;
    const pose: Pose = loc.kind === "visit" || loc.kind === "entrance" ? "stand" : "sit";
    const backRow = loc.kind === "meeting" && (() => {
      const r = layout.rooms.find((x) => x.dept.kind === "meeting");
      return !!r && spot.point.y < meetingTable(r).y;
    })();
    const screen = iso(spot.point.x, spot.point.y);
    const label = bubbleText(a, loc, state);
    overlay.push({
      key: `agent-${a.id}`,
      depth: spot.point.x + spot.point.y,
      node: (
        <AgentNode
          agent={a}
          color={color}
          pose={pose}
          back={backRow}
          at={screen}
          selected={selectedId === a.id}
          dim={dim}
          label={`${a.name}, ${dept?.name ?? ""}: ${label}`}
          onSelect={onSelect}
        />
      ),
    });
    // "Free" and "In the meeting" are quiet: shown only when zoomed in or selected.
    const quiet = !a.paused && (a.status === "meeting" || (a.status === "idle" && loc.kind === "desk"));
    if (!dim) bubbleData.push({ id: a.id, at: screen, y: pose === "sit" ? -60 : -68, text: label, agent: a, quiet });
  }
  overlay.sort((a, b) => a.depth - b.depth);

  // ── zoom and pan ──
  const svgRef = useRef<SVGSVGElement>(null);
  const [view, setView] = useState({ k: 1, x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean; id: number } | null>(null);
  const b = layout.bounds;
  const vb = { x: b.minX, y: b.minY, w: b.maxX - b.minX, h: b.maxY - b.minY };
  const toSvg = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return { x: 0, y: 0, scale: 1 };
    const pt = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
    return { x: pt.x, y: pt.y, scale: ctm.a };
  };
  const zoomAt = (factor: number, cx?: number, cy?: number) => {
    setView((v) => {
      const k = Math.min(3, Math.max(0.6, v.k * factor));
      const c = cx !== undefined && cy !== undefined ? toSvg(cx, cy) : { x: vb.x + vb.w / 2, y: vb.y + vb.h / 2 };
      return { k, x: c.x - ((c.x - v.x) * k) / v.k, y: c.y - ((c.y - v.y) * k) / v.k };
    });
  };
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vb.x, vb.y, vb.w, vb.h]);

  // Bubbles keep a readable size: larger when zoomed out, never huge when zoomed in.
  const bubbleScale = 1.45 / Math.pow(view.k, 0.75);
  const bubbles = bubbleData
    .filter((d) => d.id === selectedId || (d.agent.status === "meeting" ? false : !d.quiet || view.k >= 1.4))
    .map((d) => <Bubble key={d.id} at={d.at} y={d.y} scale={bubbleScale} text={d.text} agent={d.agent} p={p} />);

  const meetingRoom = layout.rooms.find((r) => r.dept.kind === "meeting");

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: `linear-gradient(180deg, ${p.bgTop}, ${p.bgBottom})` }}>
      <svg
        ref={svgRef}
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full touch-none select-none"
        role="group"
        aria-label="Isometric map of the AI Office. Each agent is a button that opens its details."
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false, id: e.pointerId };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          if (!d.moved && Math.hypot(dx, dy) < 4) return;
          if (!d.moved) {
            d.moved = true;
            svgRef.current?.setPointerCapture(d.id);
          }
          const s = toSvg(0, 0).scale || 1;
          setView((v) => ({ ...v, x: d.vx + dx / s, y: d.vy + dy / s }));
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        style={{ cursor: drag.current?.moved ? "grabbing" : "grab" }}
      >
        <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
          <FloorSlab layout={layout} p={p} />
          {overlay.map((o) => (
            <g key={o.key}>{o.node}</g>
          ))}
          {/* flying handoffs, the meeting board and speech bubbles are drawn on top */}
          <HandoffLayer handoffs={state.handoffs} state={state} layout={layout} reduced={reduced} onArrived={onHandoffArrived} />
          {meetingRoom && state.meeting && <MeetingBoard room={meetingRoom} state={state} p={p} />}
          {bubbles}
        </g>
      </svg>

      <div className="absolute bottom-3 left-3 flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
        <button type="button" className="grid h-9 w-9 place-items-center text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => zoomAt(1.25)} aria-label="Zoom in">
          <Plus className="h-4 w-4" />
        </button>
        <button type="button" className="grid h-9 w-9 place-items-center border-y border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => zoomAt(0.8)} aria-label="Zoom out">
          <Minus className="h-4 w-4" />
        </button>
        <button type="button" className="grid h-9 w-9 place-items-center text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => setView({ k: 1, x: 0, y: 0 })} aria-label="Fit the whole office">
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// ── pieces ──────────────────────────────────────────────────────────────────

function FloorSlab({ layout, p }: { layout: FloorLayout; p: Palette }) {
  const W = layout.cols * PITCH;
  const D = layout.rows * PITCH;
  return (
    <g>
      <IsoBox x={-0.6} y={-0.6} z={-0.35} w={W + 0.2} d={D + 0.2} h={0.35} colors={[p.corridor, p.slabSide, p.slab]} />
      {/* corridor lines */}
      {Array.from({ length: layout.cols }, (_, i) => (
        <line key={`c${i}`} x1={iso(i * PITCH + ROOM + 0.5, -0.4).x} y1={iso(i * PITCH + ROOM + 0.5, -0.4).y} x2={iso(i * PITCH + ROOM + 0.5, D - 0.6).x} y2={iso(i * PITCH + ROOM + 0.5, D - 0.6).y} stroke={p.floorLine} strokeWidth={2} strokeDasharray="6 8" />
      ))}
      {Array.from({ length: layout.rows }, (_, i) => (
        <line key={`r${i}`} x1={iso(-0.4, i * PITCH + ROOM + 0.5).x} y1={iso(-0.4, i * PITCH + ROOM + 0.5).y} x2={iso(W - 0.6, i * PITCH + ROOM + 0.5).x} y2={iso(W - 0.6, i * PITCH + ROOM + 0.5).y} stroke={p.floorLine} strokeWidth={2} strokeDasharray="6 8" />
      ))}
    </g>
  );
}

function NewRoomSpot({ layout, p, onHire }: { layout: FloorLayout; p: Palette; onHire: () => void }) {
  const { x0, y0 } = layout.nextSlot;
  const c = iso(x0 + ROOM / 2, y0 + ROOM / 2);
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label="Hire a new agent and open a new department"
      className="ao-hire cursor-pointer"
      onClick={onHire}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onHire()}
    >
      <FloorRect x={x0} y={y0} w={ROOM} d={ROOM} fill={alpha("#3b76f6", p.night ? 0.08 : 0.05)} stroke={alpha("#3b76f6", 0.45)} strokeDasharray="6 6" strokeWidth={1.5} />
      <circle cx={c.x} cy={c.y - 8} r={16} fill={p.night ? "#0f172a" : "#fff"} stroke="#3b76f6" strokeWidth={1.5} />
      <path d={`M${c.x - 6} ${c.y - 8} h12 M${c.x} ${c.y - 14} v12`} stroke="#3b76f6" strokeWidth={2} strokeLinecap="round" />
      <text x={c.x} y={c.y + 24} textAnchor="middle" fontSize={12} fontWeight={600} fill="#3b76f6" fontFamily="Inter, sans-serif">
        Hire new agent
      </text>
    </g>
  );
}

function LiveBadge({ room }: { room: RoomBox }) {
  // A pink plate on top of the room's left wall.
  return (
    <WallPlane wall="side" x={room.x0} y={room.y0 + room.d} top={WALL_H}>
      <g style={{ pointerEvents: "none" }}>
        <rect x={0.25} y={-0.52} width={3.55} height={0.46} rx={0.1} fill="#ec4899" />
        <circle cx={0.5} cy={-0.29} r={0.09} fill="#fff" />
        <circle cx={0.5} cy={-0.29} r={0.09} fill="#fff" className="ao-live-dot" />
        <text x={0.7} y={-0.19} fontSize={0.27} fontWeight={700} fill="#fff" fontFamily="Inter, sans-serif">
          LIVE · @webimotagency
        </text>
      </g>
    </WallPlane>
  );
}

const AgentNode = memo(function AgentNode({
  agent,
  color,
  pose,
  back,
  at,
  selected,
  dim,
  label,
  onSelect,
}: {
  agent: Agent;
  color: string;
  pose: Pose;
  back: boolean;
  at: Pt;
  selected: boolean;
  dim: boolean;
  label: string;
  onSelect: (id: string) => void;
}) {
  return (
    <g
      transform={`translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`}
      className="ao-agent"
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={selected}
      opacity={dim ? 0.3 : 1}
      onClick={() => onSelect(agent.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(agent.id);
        }
      }}
    >
      <ellipse className="ao-ring" cx={0} cy={0} rx={17} ry={8} fill="none" stroke={selected ? "#3b76f6" : "transparent"} strokeWidth={2.5} opacity={selected ? 1 : 0} />
      {/* bigger invisible hit area */}
      <rect x={-14} y={-52} width={28} height={56} fill="transparent" />
      <AgentFigure avatar={agent.avatar} shirt={color} pose={pose} status={agent.status} paused={agent.paused} back={back} />
      <StatusMark status={agent.status} paused={agent.paused} y={pose === "sit" ? -50 : -56} />
    </g>
  );
});

function Walker({ agent, color, walk, onStep }: { agent: Agent; color: string; walk: Walk; onStep: (id: string, key: number, seg: number) => void }) {
  const start = iso(walk.pts[0].x, walk.pts[0].y);
  const a = walk.pts[walk.seg];
  const b = walk.pts[walk.seg + 1];
  const to = iso(b.x, b.y);
  const { key, seg } = walk;
  return (
    <motion.g
      initial={{ x: start.x, y: start.y }}
      animate={{ x: to.x, y: to.y }}
      transition={{ duration: dist(a, b) / WALK_SPEED, ease: "linear" }}
      onAnimationComplete={() => onStep(agent.id, key, seg)}
      style={{ pointerEvents: "none" }}
    >
      <AgentFigure avatar={agent.avatar} shirt={color} pose="walk" status={agent.status === "error" ? "error" : "idle"} />
    </motion.g>
  );
}

export function bubbleText(a: Agent, loc: AgentLocation, state: OfficeState): string {
  const task = a.currentTaskId ? state.tasks[a.currentTaskId] : undefined;
  if (a.paused) return "Paused";
  if (a.status === "error") return "Connection error. Retrying…";
  if (loc.kind === "coffee") return "Coffee break";
  if (loc.kind === "visit") return "Bringing work over";
  if (loc.kind === "entrance") return "Hello! First day";
  if (a.status === "meeting") return "In the meeting";
  if (a.status === "awaiting_approval") return "Needs your approval";
  if (a.status === "thinking") return task ? `Thinking: ${shortTopic(task.title)}` : "Thinking…";
  if (a.status === "working" && task) return task.title;
  return "Free for new work";
}

const shortTopic = (title: string) => title.replace(/^[^:]+:\s*/, "");

function Bubble({ at, y, scale, text, agent, p }: { at: Pt; y: number; scale: number; text: string; agent: Agent; p: Palette }) {
  const max = 28;
  const shown = text.length > max ? text.slice(0, max - 1) + "…" : text;
  const w = Math.max(54, shown.length * 5.6 + 20);
  const thinking = agent.status === "thinking" && !agent.paused;
  const tone =
    agent.paused ? "#64748b" : agent.status === "error" ? "#ef4444" : agent.status === "awaiting_approval" ? "#f97316" : agent.status === "working" ? "#22c55e" : agent.status === "meeting" ? "#3b76f6" : "#94a3b8";
  return (
    <g transform={`translate(${at.x.toFixed(1)} ${(at.y + y).toFixed(1)}) scale(${scale.toFixed(3)}) translate(0 -14)`} style={{ pointerEvents: "none" }}>
      <rect x={-w / 2} y={-11} width={w} height={20} rx={10} fill={p.bubble} stroke={p.bubbleBorder} />
      <path d="M-4 9 L0 14 L4 9 Z" fill={p.bubble} />
      <circle cx={-w / 2 + 10} cy={-1} r={3} fill={tone} />
      {thinking ? (
        <g className="ao-dots" fill={p.inkSoft}>
          <text x={-w / 2 + 17} y={3} fontSize={9.5} fill={p.ink} fontFamily="Inter, sans-serif">
            {shown}
          </text>
        </g>
      ) : (
        <text x={-w / 2 + 17} y={3} fontSize={9.5} fill={p.ink} fontFamily="Inter, sans-serif">
          {shown}
        </text>
      )}
    </g>
  );
}

function MeetingBoard({ room, state, p }: { room: RoomBox; state: OfficeState; p: Palette }) {
  const m = state.meeting!;
  const at = iso(room.x0 + room.w / 2 + 0.3, room.y0 + 0.5, WALL_H + 0.9);
  const goal = m.goal.length > 38 ? m.goal.slice(0, 37) + "…" : m.goal;
  const w = 236;
  return (
    <g transform={`translate(${at.x} ${at.y})`} style={{ pointerEvents: "none" }}>
      <rect x={-w / 2} y={-30} width={w} height={46} rx={12} fill={p.night ? "#0f172a" : "#ffffff"} stroke="#3b76f6" strokeWidth={1.5} />
      <text x={-w / 2 + 12} y={-14} fontSize={9.5} fontWeight={700} fill="#3b76f6" fontFamily="Inter, sans-serif">
        MEETING · {m.agentIds.length} agents
      </text>
      <text x={-w / 2 + 12} y={0} fontSize={11} fontWeight={600} fill={p.ink} fontFamily="Inter, sans-serif">
        {goal}
      </text>
      <rect x={-w / 2 + 12} y={6} width={w - 24} height={4} rx={2} fill={alpha("#3b76f6", 0.15)} />
      <rect x={-w / 2 + 12} y={6} width={(w - 24) * m.progress} height={4} rx={2} fill="#3b76f6" />
    </g>
  );
}

// ── handoffs: a document, envelope or chart flies in an arc from desk to desk ──

function HandoffLayer({ handoffs, state, layout, reduced, onArrived }: { handoffs: Handoff[]; state: OfficeState; layout: FloorLayout; reduced: boolean; onArrived: (id: string) => void }) {
  return (
    <g style={{ pointerEvents: "none" }}>
      {handoffs.map((h) => {
        const from = state.agents[h.fromAgentId];
        const to = state.agents[h.toAgentId];
        if (!from || !to) return null;
        const a = spotFor(from.departmentId, { kind: "desk" }, layout);
        const b = spotFor(to.departmentId, { kind: "desk" }, layout);
        if (!a || !b) return null;
        return <Flight key={h.id} h={h} from={iso(a.point.x, a.point.y, 1.4)} to={iso(b.point.x, b.point.y, 1.4)} color={state.departments.find((d) => d.id === to.departmentId)?.color ?? "#3b76f6"} reduced={reduced} onArrived={onArrived} />;
      })}
    </g>
  );
}

function Flight({ h, from, to, color, reduced, onArrived }: { h: Handoff; from: Pt; to: Pt; color: string; reduced: boolean; onArrived: (id: string) => void }) {
  const done = useRef(false);
  const arrive = () => {
    if (done.current) return;
    done.current = true;
    onArrived(h.id);
  };
  useEffect(() => {
    if (!reduced) return;
    const t = window.setTimeout(arrive, 1200);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
  const lift = Math.min(160, 60 + Math.hypot(to.x - from.x, to.y - from.y) * 0.25);
  const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - lift };
  const path = `M${from.x} ${from.y} Q${mid.x} ${mid.y} ${to.x} ${to.y}`;
  // points along the curve, so the item follows the arc
  const steps = 12;
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    xs.push((1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * mid.x + t * t * to.x);
    ys.push((1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * mid.y + t * t * to.y);
  }
  const duration = Math.min(3.2, 1.6 + Math.hypot(to.x - from.x, to.y - from.y) / 700);
  return (
    <g>
      <path d={path} fill="none" stroke={alpha(color, 0.55)} strokeWidth={2} strokeDasharray="5 6" />
      <circle cx={to.x} cy={to.y} r={5} fill={alpha(color, 0.35)} className="ao-pulse" />
      {reduced ? (
        <g transform={`translate(${to.x} ${to.y - 14})`}>
          <Item mode={h.mode} color={color} />
        </g>
      ) : (
        <motion.g
          initial={{ x: from.x, y: from.y }}
          animate={{ x: xs, y: ys }}
          transition={{ duration, ease: "easeInOut" }}
          onAnimationComplete={arrive}
        >
          <Item mode={h.mode} color={color} />
        </motion.g>
      )}
    </g>
  );
}

function Item({ mode, color }: { mode: Handoff["mode"]; color: string }) {
  if (mode === "envelope") {
    return (
      <g>
        <rect x={-11} y={-8} width={22} height={15} rx={2} fill="#fff" stroke={color} strokeWidth={1.5} />
        <path d="M-11 -7 L0 1 L11 -7" fill="none" stroke={color} strokeWidth={1.5} />
      </g>
    );
  }
  if (mode === "chart") {
    return (
      <g>
        <rect x={-11} y={-10} width={22} height={18} rx={3} fill="#fff" stroke={color} strokeWidth={1.5} />
        <rect x={-7} y={0} width={3} height={5} fill={color} />
        <rect x={-2} y={-4} width={3} height={9} fill={color} />
        <rect x={3} y={-7} width={3} height={12} fill={color} />
      </g>
    );
  }
  return (
    <g>
      <path d="M-8 -11 H4 L9 -6 V11 H-8 Z" fill="#fff" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M-4 -4 H5 M-4 0 H5 M-4 4 H2" stroke={alpha(color, 0.8)} strokeWidth={1.4} />
    </g>
  );
}

