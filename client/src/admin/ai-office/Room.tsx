import type { ReactNode } from "react";
import type { Agent, PropId } from "@shared/ai-office";
import { FloorRect, IsoBox, Plant, TopPlane, Upright, WallPlane } from "./draw";
import { coffeeSeats, deskBox, iso, meetingSeats, meetingTable, pts, seatOf, type RoomBox } from "./layout";
import { alpha, shade, type Palette } from "./theme";

// One room: the floor, the two back walls with the sign and wall decorations ("back"
// layer, always behind everyone), plus furniture that people can stand in front of or
// behind ("items", sorted by depth together with the agents).

export const WALL_H = 1.5;

export interface OverlayItem {
  key: string;
  depth: number;
  node: ReactNode;
}

interface RoomContext {
  p: Palette;
  agent?: Agent;
  onHire?: () => void;
}

const has = (room: RoomBox, prop: PropId) => room.dept.props.includes(prop);

export function buildRoom(room: RoomBox, ctx: RoomContext): { back: ReactNode; items: OverlayItem[] } {
  const { p, agent } = ctx;
  const { x0, y0, w, d, dept } = room;
  const glass = dept.kind === "meeting";
  const tint = alpha(dept.color, p.night ? 0.1 : 0.07);
  const working = agent?.hired && !agent.paused && (agent.status === "working" || agent.status === "thinking");
  const items: OverlayItem[] = [];
  const add = (key: string, depth: number, node: ReactNode) => items.push({ key: `${dept.id}-${key}`, depth, node });

  // ── back layer: floor, walls, sign, wall decorations ──
  const back = (
    <g>
      <FloorRect x={x0} y={y0} w={w} d={d} fill={p.floor} />
      <FloorRect x={x0} y={y0} w={w} d={d} fill={tint} />
      {/* tile lines */}
      {Array.from({ length: Math.floor(w) - 1 }, (_, i) => (
        <line key={`gx${i}`} {...line(iso(x0 + i + 1, y0), iso(x0 + i + 1, y0 + d))} stroke={p.floorLine} strokeWidth={1} />
      ))}
      {Array.from({ length: d - 1 }, (_, i) => (
        <line key={`gy${i}`} {...line(iso(x0, y0 + i + 1), iso(x0 + w, y0 + i + 1))} stroke={p.floorLine} strokeWidth={1} />
      ))}
      {/* a coloured strip along the front edges marks the room */}
      <polyline points={pts([iso(x0, y0 + d), iso(x0 + w, y0 + d), iso(x0 + w, y0)])} fill="none" stroke={alpha(dept.color, 0.55)} strokeWidth={2} />

      {/* back walls */}
      <IsoBox x={x0 - 0.15} y={y0 - 0.15} w={0.15} d={d + 0.15} h={WALL_H} colors={glass ? [p.wallTop, p.glass, p.glass] : [p.wallTop, p.wallSide, p.wall]} />
      <IsoBox x={x0} y={y0 - 0.15} w={w} d={0.15} h={WALL_H} colors={glass ? [p.wallTop, p.glass, p.glass] : [p.wallTop, p.wall, p.wallSide]} />
      {glass && (
        <g stroke={p.night ? "#475569" : "#cbd5e1"} strokeWidth={1.2}>
          {[0, 2.75, 5.5, 8.25, w].map((u) => (
            <line key={`m${u}`} {...line(iso(x0 + u, y0, 0), iso(x0 + u, y0, WALL_H))} />
          ))}
          {[0, 2.5, d].map((u) => (
            <line key={`s${u}`} {...line(iso(x0, y0 + u, 0), iso(x0, y0 + u, WALL_H))} />
          ))}
        </g>
      )}

      {/* the department sign, on the back wall */}
      <WallPlane wall="back" x={x0} y={y0} top={WALL_H}>
        {/* the sign stands on top of the wall, so it never covers what hangs on it */}
        <rect x={0.2} y={-0.5} width={Math.min(w - 0.4, 0.4 + dept.name.length * 0.19)} height={0.44} rx={0.08} fill={dept.color} />
        <text x={0.34} y={-0.19} fontSize={0.27} fontWeight={700} fill="#fff" fontFamily="Inter, sans-serif">
          {dept.name}
        </text>
      </WallPlane>

      {wallDecor(room, p, !!working)}
    </g>
  );

  // ── furniture ──
  if (dept.kind === "desk") {
    const desk = deskBox(room);
    const seat = seatOf(room);
    const hired = !!agent?.hired;
    const fade = hired ? 1 : 0.5;
    // chair (behind the agent)
    add("chair", seat.x + seat.y - 0.2, (
      <g opacity={fade}>
        <IsoBox x={seat.x - 0.32} y={seat.y - 0.62} w={0.64} d={0.12} z={0.3} h={0.75} colors={p.fabric} />
        <IsoBox x={seat.x - 0.32} y={seat.y - 0.5} w={0.64} d={0.6} z={0.28} h={0.1} colors={p.fabric} />
      </g>
    ));
    add("desk", desk.x + desk.w / 2 + desk.y + desk.d / 2, (
      <g opacity={fade}>
        <IsoBox x={desk.x} y={desk.y} w={desk.w} d={desk.d} h={desk.h} colors={p.wood} />
        {/* laptop, seen from behind; its screen faces the agent */}
        <IsoBox x={seat.x - 0.36} y={desk.y + 0.08} z={desk.h} w={0.72} d={0.06} h={0.42} colors={p.metal} />
        {working && (
          <ellipse cx={iso(seat.x, desk.y, desk.h + 0.3).x} cy={iso(seat.x, desk.y, desk.h + 0.3).y} rx={20} ry={9} fill={alpha("#38bdf8", 0.22)} className="ao-glow" />
        )}
        {has(room, "multiMonitor") && (
          <>
            <IsoBox x={desk.x + 0.1} y={desk.y + 0.1} z={desk.h} w={0.5} d={0.06} h={0.5} colors={p.metal} />
            <IsoBox x={desk.x + desk.w - 0.6} y={desk.y + 0.1} z={desk.h} w={0.5} d={0.06} h={0.5} colors={p.metal} />
          </>
        )}
        {has(room, "drafts") && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <IsoBox key={i} x={desk.x + 1.75 + i * 0.01} y={desk.y + 0.3} z={desk.h + i * 0.04} w={0.42} d={0.32} h={0.035} colors={[p.paper, "#e2e8f0", "#cbd5e1"]} />
            ))}
          </>
        )}
        {has(room, "headset") && (
          <Upright x={desk.x + 0.4} y={desk.y + 0.5} z={desk.h}>
            <path d="M-6 -2 a6 6 0 0 1 12 0" fill="none" stroke={p.ink} strokeWidth={1.8} />
            <rect x={-7.5} y={-3} width={3} height={5} rx={1} fill={dept.color} />
            <rect x={4.5} y={-3} width={3} height={5} rx={1} fill={dept.color} />
          </Upright>
        )}
        {has(room, "calculator") && (
          <IsoBox x={desk.x + 1.8} y={desk.y + 0.35} z={desk.h} w={0.3} d={0.38} h={0.05} colors={["#334155", "#1e293b", "#0f172a"]} />
        )}
        {has(room, "invoices") && (
          <TopPlane x={desk.x + 0.15} y={desk.y + 0.25} z={desk.h + 0.01}>
            <rect width={0.36} height={0.46} fill={p.paper} stroke="#cbd5e1" strokeWidth={0.02} />
            <rect x={0.06} y={0.08} width={0.22} height={0.04} fill={dept.color} />
            <rect x={0.06} y={0.18} width={0.24} height={0.025} fill="#94a3b8" />
            <rect x={0.06} y={0.25} width={0.18} height={0.025} fill="#94a3b8" />
          </TopPlane>
        )}
      </g>
    ));
    if (!hired && ctx.onHire) {
      add("hire", seat.x + seat.y + 3, (
        <Upright x={seat.x + 0.3} y={seat.y + 0.3} z={1.6}>
          <g
            role="button"
            tabIndex={0}
            aria-label={`Hire the ${dept.name} agent`}
            className="ao-hire cursor-pointer"
            onClick={ctx.onHire}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && ctx.onHire?.()}
          >
            <rect x={-56} y={-15} width={112} height={26} rx={13} fill={p.night ? "#0f172a" : "#ffffff"} stroke={alpha(dept.color, 0.7)} strokeDasharray="4 3" />
            <text x={0} y={2} textAnchor="middle" fontSize={11} fontWeight={600} fill={dept.color} fontFamily="Inter, sans-serif">
              + Hire this agent
            </text>
          </g>
          <text x={0} y={26} textAnchor="middle" fontSize={9.5} fill={p.inkSoft} fontFamily="Inter, sans-serif">
            Coming soon
          </text>
        </Upright>
      ));
    }
  }

  // floor props shared by several rooms
  if (has(room, "plant")) {
    const spot = dept.kind === "meeting" ? { x: x0 + w - 0.6, y: y0 + 0.6 } : dept.kind === "coffee" ? { x: x0 + 4.4, y: y0 + 4.3 } : { x: x0 + 4.4, y: y0 + 0.7 };
    add("plant", spot.x + spot.y, <Plant x={spot.x} y={spot.y} night={p.night} />);
  }
  if (has(room, "beanbag")) {
    add("beanbag", x0 + 1 + y0 + 4, (
      <Upright x={x0 + 1} y={y0 + 4}>
        <ellipse cx={0} cy={-6} rx={17} ry={10} fill={shade(dept.color, -0.1)} />
        <ellipse cx={-2} cy={-9} rx={12} ry={7} fill={shade(dept.color, 0.15)} />
      </Upright>
    ));
  }
  if (has(room, "phoneStand")) {
    add("phone", x0 + 0.9 + y0 + 3.9, (
      <Upright x={x0 + 0.9} y={y0 + 3.9}>
        <line x1={0} y1={0} x2={0} y2={-34} stroke={p.ink} strokeWidth={1.5} />
        <line x1={0} y1={0} x2={-7} y2={4} stroke={p.ink} strokeWidth={1.5} />
        <line x1={0} y1={0} x2={7} y2={4} stroke={p.ink} strokeWidth={1.5} />
        <rect x={-5} y={-50} width={10} height={17} rx={2} fill="#0f172a" />
        <rect x={-3.8} y={-48.5} width={7.6} height={13} rx={1} fill={working ? "#f472b6" : "#334155"} />
      </Upright>
    ));
  }
  if (has(room, "ringLight")) {
    add("ring", x0 + 1.6 + y0 + 4.4, (
      <Upright x={x0 + 1.6} y={y0 + 4.4}>
        <line x1={0} y1={0} x2={0} y2={-40} stroke={p.ink} strokeWidth={1.5} />
        <circle cx={0} cy={-52} r={11} fill="none" stroke={p.night ? "#fef9c3" : "#fde68a"} strokeWidth={4} className={working ? "ao-glow" : undefined} />
      </Upright>
    ));
  }
  if (has(room, "serverRack")) {
    add("rack", x0 + 0.6 + y0 + 3.7, (
      <g>
        <IsoBox x={x0 + 0.2} y={y0 + 3.2} w={0.8} d={0.9} h={1.8} colors={["#334155", "#1e293b", "#0f172a"]} />
        <WallPlane wall="back" x={x0 + 0.2} y={y0 + 4.1} top={1.8}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <rect x={0.08} y={0.12 + i * 0.27} width={0.64} height={0.18} fill="#0b1220" />
              <circle cx={0.18} cy={0.21 + i * 0.27} r={0.035} fill={i % 3 === 0 ? "#f59e0b" : "#22c55e"} className="ao-blink" style={{ animationDelay: `${i * 0.37}s` }} />
              <circle cx={0.3} cy={0.21 + i * 0.27} r={0.035} fill="#22c55e" className="ao-blink" style={{ animationDelay: `${i * 0.21 + 0.5}s` }} />
            </g>
          ))}
        </WallPlane>
      </g>
    ));
  }

  // ── meeting room ──
  if (dept.kind === "meeting") {
    const t = meetingTable(room);
    add("table", t.x + t.w / 2 + t.y + t.d / 2, <IsoBox x={t.x} y={t.y} w={t.w} d={t.d} h={t.h} colors={p.night ? ["#3f4b60", "#2c3648", "#232b3a"] : ["#ffffff", "#e2e8f0", "#cbd5e1"]} />);
    meetingSeats(room).forEach((s, i) => {
      const backRow = s.y < t.y;
      add(`mchair${i}`, s.x + s.y - 0.2, (
        <g>
          <IsoBox x={s.x - 0.28} y={s.y - 0.28} w={0.56} d={0.56} z={0.28} h={0.1} colors={[shade(dept.color, 0.3), dept.color, shade(dept.color, -0.2)]} />
          {backRow ? (
            <IsoBox x={s.x - 0.28} y={s.y - 0.4} w={0.56} d={0.1} z={0.3} h={0.6} colors={[shade(dept.color, 0.3), dept.color, shade(dept.color, -0.2)]} />
          ) : null}
        </g>
      ));
    });
  }

  // ── coffee corner ──
  if (dept.kind === "coffee") {
    add("bar", x0 + 1.8 + y0 + 0.5, (
      <g>
        <IsoBox x={x0 + 0.3} y={y0 + 0.1} w={3.2} d={0.75} h={0.9} colors={p.wood} />
        <IsoBox x={x0 + 0.6} y={y0 + 0.2} z={0.9} w={0.55} d={0.45} h={0.55} colors={["#334155", "#1e293b", "#0f172a"]} />
        <Upright x={x0 + 1.6} y={y0 + 0.5} z={0.9}>
          <rect x={-3} y={-7} width={6} height={7} rx={1} fill="#fff" stroke="#cbd5e1" />
          <rect x={6} y={-7} width={6} height={7} rx={1} fill={dept.color} />
        </Upright>
        <Upright x={x0 + 0.88} y={y0 + 0.42} z={1.45}>
          <path d="M-2 -2 q2 -5 0 -10 M2 -2 q2 -5 0 -10" stroke={alpha("#ffffff", 0.7)} strokeWidth={1.2} fill="none" className="ao-steam" />
        </Upright>
      </g>
    ));
    add("sofa", x0 + 0.6 + y0 + 3, (
      <g>
        <IsoBox x={x0 + 0.1} y={y0 + 1.7} w={0.8} d={2.6} h={0.4} colors={[shade(dept.color, 0.35), shade(dept.color, 0.1), dept.color]} />
        <IsoBox x={x0 + 0.1} y={y0 + 1.7} w={0.25} d={2.6} h={0.85} colors={[shade(dept.color, 0.35), shade(dept.color, 0.1), dept.color]} />
      </g>
    ));
    const seats = coffeeSeats(room);
    add("ctable", x0 + 2.5 + y0 + 2.6, (
      <g>
        <IsoBox x={x0 + 2.2} y={y0 + 2.3} w={0.6} d={0.6} h={0.55} colors={p.wood} />
      </g>
    ));
    seats.forEach((s, i) =>
      add(`cstool${i}`, s.x + s.y - 0.3, <IsoBox x={s.x - 0.2} y={s.y - 0.2} w={0.4} d={0.4} h={0.32} colors={p.metal} />),
    );
  }

  // ── reception ──
  if (dept.kind === "reception" || dept.kind === "ceo") {
    add("rdesk", x0 + 2.5 + y0 + 2.9, (
      <g>
        <IsoBox x={x0 + 1.1} y={y0 + 2.5} w={2.8} d={0.8} h={0.75} colors={[p.wallTop, shade(dept.color, 0.55), shade(dept.color, 0.35)]} />
        {has(room, "inboxTray") && (
          <>
            <IsoBox x={x0 + 1.4} y={y0 + 2.6} z={0.75} w={0.6} d={0.5} h={0.12} colors={p.metal} />
            {[0, 1].map((i) => (
              <IsoBox key={i} x={x0 + 1.47} y={y0 + 2.66} z={0.8 + i * 0.05} w={0.46} d={0.34} h={0.03} colors={["#fef3c7", "#fde68a", "#fcd34d"]} />
            ))}
          </>
        )}
        <IsoBox x={x0 + 3.1} y={y0 + 2.65} z={0.75} w={0.45} d={0.05} h={0.35} colors={p.metal} />
      </g>
    ));
    add("rbench", x0 + 4 + y0 + 4.2, <IsoBox x={x0 + 3.3} y={y0 + 4.1} w={1.4} d={0.5} h={0.35} colors={p.fabric} />);
  }

  return { back, items };
}

function line(a: { x: number; y: number }, b: { x: number; y: number }) {
  return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
}

/** Things hung on the walls: screens, boards, calendars, notes. Drawn in wall coordinates. */
function wallDecor(room: RoomBox, p: Palette, working: boolean): ReactNode {
  const { x0, y0, d, dept } = room;
  const c = dept.color;
  const screenBg = p.screen;
  const on = working ? 1 : 0.65;
  const out: ReactNode[] = [];
  const back = (key: string, node: ReactNode) =>
    out.push(<WallPlane key={key} wall="back" x={x0} y={y0} top={WALL_H}>{node}</WallPlane>);
  const side = (key: string, node: ReactNode) =>
    out.push(<WallPlane key={key} wall="side" x={x0} y={y0 + d} top={WALL_H}>{node}</WallPlane>);
  const has2 = (prop: PropId) => dept.props.includes(prop);

  if (has2("stickyNotes")) {
    const colors = ["#fde047", "#f9a8d4", "#86efac", "#93c5fd", "#fdba74"];
    back("notes", (
      <g>
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={2.5 + (i % 5) * 0.42} y={0.25 + Math.floor(i / 5) * 0.42} width={0.34} height={0.34} fill={colors[(i * 3) % 5]} transform={`rotate(${(i % 3) - 1} ${2.6 + (i % 5) * 0.42} ${0.4 + Math.floor(i / 5) * 0.42})`} />
        ))}
        <path d="M2.55 1.25 L4.5 1.25" stroke={p.inkSoft} strokeWidth={0.02} strokeDasharray="0.06 0.05" />
      </g>
    ));
    side("bulb", (
      <g>
        <circle cx={2.5} cy={0.6} r={0.28} fill={alpha("#fde047", working ? 0.95 : 0.55)} className={working ? "ao-glow" : undefined} />
        <rect x={2.4} y={0.86} width={0.2} height={0.14} fill={p.inkSoft} />
      </g>
    ));
  }
  if (has2("chartScreen")) {
    back("chart", (
      <g opacity={on}>
        <rect x={2.3} y={0.15} width={2.45} height={1.05} rx={0.05} fill={screenBg} />
        {[0.35, 0.5, 0.42, 0.68, 0.8].map((h, i) => (
          <rect key={i} x={2.48 + i * 0.32} y={1.08 - h} width={0.2} height={h} fill={i === 4 ? c : alpha(c, 0.55)} />
        ))}
        <polyline points="2.5,0.75 2.9,0.62 3.3,0.66 3.7,0.42 4.1,0.3 4.55,0.22" fill="none" stroke="#e2e8f0" strokeWidth={0.03} />
      </g>
    ));
  }
  if (has2("magnifier")) {
    side("magnifier", (
      <g>
        <circle cx={2.4} cy={0.62} r={0.3} fill={alpha(c, 0.15)} stroke={c} strokeWidth={0.07} />
        <line x1={2.62} y1={0.84} x2={2.9} y2={1.12} stroke={c} strokeWidth={0.1} strokeLinecap="round" />
      </g>
    ));
  }
  if (has2("whiteboard")) {
    back("board", (
      <g>
        <rect x={2.2} y={0.12} width={2.6} height={1.15} rx={0.04} fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.03} />
        <rect x={2.35} y={0.25} width={0.65} height={0.85} fill={c} />
        <rect x={3.1} y={0.25} width={0.65} height={0.85} fill="#3b76f6" />
        <text x={2.42} y={0.5} fontSize={0.13} fontWeight={700} fill="#fff" fontFamily="Inter, sans-serif">SPRING</text>
        <text x={3.17} y={0.5} fontSize={0.13} fontWeight={700} fill="#fff" fontFamily="Inter, sans-serif">AUDIT</text>
        <path d="M3.9 0.35 h0.75 M3.9 0.55 h0.6 M3.9 0.75 h0.7" stroke="#94a3b8" strokeWidth={0.04} />
        <path d="M3.9 0.98 q0.2 -0.12 0.4 0 t0.4 0" stroke="#ef4444" strokeWidth={0.04} fill="none" />
      </g>
    ));
  }
  if (has2("postPreviews")) {
    back("posts", (
      <g opacity={on}>
        <rect x={2.15} y={0.12} width={2.7} height={1.15} rx={0.06} fill={screenBg} />
        {Array.from({ length: 6 }, (_, i) => {
          const gx = 2.3 + (i % 3) * 0.85;
          const gy = 0.24 + Math.floor(i / 3) * 0.5;
          const fills = ["#f472b6", "#a78bfa", "#fb923c", "#38bdf8", "#f9a8d4", "#facc15"];
          return (
            <g key={i}>
              <rect x={gx} y={gy} width={0.72} height={0.42} rx={0.05} fill={fills[i]} opacity={0.85} />
              <path d={`M${gx + 0.08} ${gy + 0.34} l0.05 -0.05 a0.03 0.03 0 0 1 0.05 0.04 l-0.05 0.05 z`} fill="#fff" />
            </g>
          );
        })}
      </g>
    ));
  }
  if (has2("contentCalendar")) {
    side("calendar", (
      <g>
        <rect x={1.6} y={0.15} width={1.9} height={1.1} rx={0.04} fill={p.paper} stroke="#cbd5e1" strokeWidth={0.02} />
        <rect x={1.6} y={0.15} width={1.9} height={0.2} rx={0.04} fill={c} />
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={1.7 + (i % 7) * 0.25} y={0.45 + Math.floor(i / 7) * 0.35} width={0.18} height={0.25} fill={[1, 3, 6, 9, 12].includes(i) ? alpha(c, 0.75) : "#e2e8f0"} />
        ))}
      </g>
    ));
  }
  if (has2("bookshelf")) {
    side("shelf", (
      <g>
        <rect x={1.4} y={0.2} width={2.2} height={1.1} fill={p.wood[1]} />
        {[0, 1].map((r) => (
          <g key={r}>
            <rect x={1.45} y={0.25 + r * 0.53} width={2.1} height={0.46} fill={p.night ? "#1f2937" : "#f8fafc"} />
            {Array.from({ length: 9 }, (_, i) => (
              <rect key={i} x={1.5 + i * 0.22} y={0.3 + r * 0.53 + (i % 3) * 0.03} width={0.16} height={0.4 - (i % 3) * 0.03} fill={["#8b5cf6", "#f59e0b", "#10b981", "#ef4444", "#3b82f6"][(i + r) % 5]} />
            ))}
          </g>
        ))}
      </g>
    ));
  }
  if (has2("dealBoard")) {
    back("deals", (
      <g>
        <rect x={2.2} y={0.12} width={2.6} height={1.15} rx={0.04} fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.03} />
        {["New", "Call", "Won"].map((label, col) => (
          <g key={label}>
            <text x={2.32 + col * 0.85} y={0.3} fontSize={0.12} fontWeight={700} fill="#475569" fontFamily="Inter, sans-serif">{label}</text>
            {Array.from({ length: 3 - col }, (_, i) => (
              <rect key={i} x={2.3 + col * 0.85} y={0.38 + i * 0.27} width={0.72} height={0.2} rx={0.03} fill={col === 2 ? alpha("#22c55e", 0.8) : alpha(c, 0.35 + i * 0.15)} />
            ))}
          </g>
        ))}
      </g>
    ));
  }
  if (has2("shield")) {
    side("shield", (
      <g>
        <path d="M2.5 0.2 L3.05 0.38 L3.0 0.85 Q2.5 1.25 2.5 1.25 Q2.0 1.25 2.0 0.85 L1.95 0.38 Z" fill={alpha(c, 0.2)} stroke={c} strokeWidth={0.06} />
        <path d="M2.25 0.72 L2.45 0.92 L2.8 0.55" stroke={c} strokeWidth={0.08} fill="none" strokeLinecap="round" />
      </g>
    ));
    back("status", (
      <g opacity={on}>
        <rect x={2.3} y={0.15} width={2.4} height={1.05} rx={0.05} fill={screenBg} />
        {["Website", "CRM", "Backups", "Email"].map((label, i) => (
          <g key={label}>
            <circle cx={2.5} cy={0.37 + i * 0.22} r={0.05} fill="#22c55e" className="ao-blink" style={{ animationDelay: `${i * 0.4}s` }} />
            <text x={2.62} y={0.41 + i * 0.22} fontSize={0.13} fill="#e2e8f0" fontFamily="Inter, sans-serif">{label}</text>
            <rect x={3.5} y={0.33 + i * 0.22} width={1.0} height={0.08} fill={alpha("#22c55e", 0.6)} />
          </g>
        ))}
      </g>
    ));
  }
  if (has2("cashFlowScreen")) {
    back("cash", (
      <g opacity={on}>
        <rect x={2.3} y={0.15} width={2.45} height={1.05} rx={0.05} fill={screenBg} />
        <text x={2.42} y={0.35} fontSize={0.12} fill="#94a3b8" fontFamily="Inter, sans-serif">Cash flow</text>
        <polyline points="2.45,1.0 2.8,0.9 3.15,0.95 3.5,0.7 3.85,0.75 4.2,0.5 4.6,0.42" fill="none" stroke="#4ade80" strokeWidth={0.04} />
        <polygon points="2.45,1.0 2.8,0.9 3.15,0.95 3.5,0.7 3.85,0.75 4.2,0.5 4.6,0.42 4.6,1.1 2.45,1.1" fill={alpha("#4ade80", 0.15)} />
      </g>
    ));
  }
  if (dept.kind === "meeting") {
    back("mscreen", (
      <g>
        <rect x={4.2} y={0.15} width={2.6} height={1.1} rx={0.05} fill={screenBg} />
        <rect x={4.35} y={0.3} width={1.1} height={0.12} fill={alpha("#3b76f6", 0.9)} />
        <rect x={4.35} y={0.52} width={2.2} height={0.06} fill="#475569" />
        <rect x={4.35} y={0.66} width={1.8} height={0.06} fill="#475569" />
        <rect x={4.35} y={0.86} width={1.3} height={0.2} fill={alpha("#22c55e", 0.7)} />
      </g>
    ));
  }
  if (dept.kind === "reception" || dept.kind === "ceo") {
    back("logo", (
      <g>
        <rect x={2.6} y={0.2} width={0.6} height={0.6} rx={0.12} fill="#3b76f6" />
        <text x={2.9} y={0.62} textAnchor="middle" fontSize={0.38} fontWeight={800} fill="#fff" fontFamily="Poppins, Inter, sans-serif">W</text>
        <text x={3.35} y={0.62} fontSize={0.3} fontWeight={700} fill={p.ink} fontFamily="Poppins, Inter, sans-serif">Webimot</text>
      </g>
    ));
    side("inbox", (
      <g>
        <rect x={1.8} y={0.25} width={1.5} height={0.9} rx={0.05} fill={p.screen} />
        <text x={1.92} y={0.45} fontSize={0.12} fill="#94a3b8" fontFamily="Inter, sans-serif">Inbox</text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={1.92} y={0.55 + i * 0.18} width={1.2 - i * 0.2} height={0.1} fill={alpha("#38bdf8", 0.6 - i * 0.15)} />
        ))}
      </g>
    ));
  }
  if (dept.kind === "coffee") {
    back("menu", (
      <g>
        <rect x={3.7} y={0.2} width={1.1} height={0.75} rx={0.04} fill="#292524" />
        <text x={3.8} y={0.4} fontSize={0.12} fill="#fde68a" fontFamily="Inter, sans-serif">Coffee</text>
        <path d="M3.8 0.55 h0.8 M3.8 0.7 h0.6 M3.8 0.85 h0.7" stroke="#a8a29e" strokeWidth={0.03} />
      </g>
    ));
  }
  // any department without its own decoration gets a simple framed picture in its colour
  if (dept.kind === "desk" && out.length === 0) {
    back("frame", (
      <g>
        <rect x={2.6} y={0.25} width={1.4} height={0.85} fill={p.paper} stroke="#cbd5e1" strokeWidth={0.03} />
        <circle cx={3.3} cy={0.67} r={0.25} fill={alpha(c, 0.7)} />
      </g>
    ));
  }
  return <g>{out}</g>;
}
