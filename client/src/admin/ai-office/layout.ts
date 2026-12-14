import type { AgentLocation, Department } from "@shared/ai-office";

// ─────────────────────────────────────────────────────────────────────────────
// Isometric geometry. The floor is a grid of tiles; (x, y) are tile coordinates and z is
// height. iso() turns them into screen pixels: x runs down-right, y runs down-left.
// Every room is 5×5 tiles (the Meeting Room 11×5) with a one-tile corridor around it.
// ─────────────────────────────────────────────────────────────────────────────

export const HALF_W = 32; // half a tile's width in px
export const HALF_H = 16; // half a tile's height in px
export const Z = 30; // px per unit of height
export const ROOM = 5;
export const PITCH = 6; // room + corridor

export interface Pt {
  x: number;
  y: number;
}

export const iso = (x: number, y: number, z = 0): Pt => ({ x: (x - y) * HALF_W, y: (x + y) * HALF_H - z * Z });
export const pts = (list: Pt[]) => list.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

export interface RoomBox {
  dept: Department;
  x0: number;
  y0: number;
  w: number;
  d: number;
  col: number;
  row: number;
}

export interface FloorLayout {
  rooms: RoomBox[];
  cols: number;
  rows: number;
  /** Screen bounds of the whole floor, for fitting it in the window. */
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
  /** Where the next new department would go (shown as a "+" spot). */
  nextSlot: { x0: number; y0: number };
}

/** Places departments left to right, top to bottom. A span-2 room wraps if it does not fit. */
export function computeLayout(departments: Department[], columns: number): FloorLayout {
  const rooms: RoomBox[] = [];
  let col = 0;
  let row = 0;
  for (const dept of departments) {
    const span = dept.span ?? 1;
    if (col + span > columns) {
      col = 0;
      row++;
    }
    rooms.push({ dept, col, row, x0: col * PITCH, y0: row * PITCH, w: span === 2 ? PITCH + ROOM : ROOM, d: ROOM });
    col += span;
  }
  let next = { col, row };
  if (next.col >= columns) next = { col: 0, row: row + 1 };
  const rows = Math.max(row, next.row) + 1;
  const W = columns * PITCH;
  const D = rows * PITCH;
  const corners = [iso(-1, -1, 3), iso(W, -1, 3), iso(-1, D), iso(W, D)];
  return {
    rooms,
    cols: columns,
    rows,
    bounds: {
      minX: Math.min(...corners.map((c) => c.x)) - 20,
      maxX: Math.max(...corners.map((c) => c.x)) + 20,
      minY: Math.min(...corners.map((c) => c.y)) - 60,
      maxY: Math.max(...corners.map((c) => c.y)) + 30,
    },
    nextSlot: { x0: next.col * PITCH, y0: next.row * PITCH },
  };
}

// ── spots inside rooms ──────────────────────────────────────────────────────

/** The desk an agent sits behind (tile rectangle). */
export const deskBox = (r: RoomBox) => ({ x: r.x0 + 1.3, y: r.y0 + 2.55, w: 2.4, d: 0.85, h: 0.55 });
/** Where the agent sits: between the back wall and the desk, facing the viewer. */
export const seatOf = (r: RoomBox): Pt => ({ x: r.x0 + 2.5, y: r.y0 + 2.0 });
/** Just inside the room's open front corner: every walk in or out passes here. */
export const doorOf = (r: RoomBox): Pt => ({ x: r.x0 + r.w - 0.8, y: r.y0 + 4.3 });
/** Standing spot in front of a colleague's desk when visiting. */
export const visitSpotOf = (r: RoomBox): Pt => ({ x: r.x0 + 2.6, y: r.y0 + 3.95 });

/** Meeting table and the six chairs around it (Meeting Room is 11×5). */
export const meetingTable = (r: RoomBox) => ({ x: r.x0 + 3.2, y: r.y0 + 1.9, w: 4.6, d: 1.3, h: 0.5 });
export const meetingSeats = (r: RoomBox): Pt[] => {
  const t = meetingTable(r);
  return [
    { x: t.x + 0.8, y: t.y - 0.45 },
    { x: t.x + 2.3, y: t.y - 0.45 },
    { x: t.x + 3.8, y: t.y - 0.45 },
    { x: t.x + 0.8, y: t.y + t.d + 0.5 },
    { x: t.x + 2.3, y: t.y + t.d + 0.5 },
    { x: t.x + 3.8, y: t.y + t.d + 0.5 },
  ];
};
export const coffeeSeats = (r: RoomBox): Pt[] => [
  { x: r.x0 + 1.4, y: r.y0 + 3.3 },
  { x: r.x0 + 2.4, y: r.y0 + 3.6 },
  { x: r.x0 + 3.5, y: r.y0 + 3.2 },
];

// ── walking routes ───────────────────────────────────────────────────────────

export interface Spot {
  room: RoomBox;
  point: Pt;
  /** Points from the room's door to the spot (walking around the desk if needed). */
  inside: Pt[];
}

export function spotFor(
  agentDeptId: string,
  loc: AgentLocation,
  layout: FloorLayout,
): Spot | null {
  const room = (id: string) => layout.rooms.find((r) => r.dept.id === id);
  const home = room(agentDeptId);
  if (!home) return null;
  const aroundDesk = (r: RoomBox): Pt[] => [{ x: r.x0 + 4.25, y: r.y0 + 4.0 }, { x: r.x0 + 4.25, y: r.y0 + 2.0 }];
  switch (loc.kind) {
    case "desk": {
      const p = seatOf(home);
      return { room: home, point: p, inside: [...aroundDesk(home), p] };
    }
    case "visit": {
      const r = room(loc.departmentId) ?? home;
      const p = visitSpotOf(r);
      return { room: r, point: p, inside: [p] };
    }
    case "meeting": {
      const r = layout.rooms.find((x) => x.dept.kind === "meeting");
      if (!r) return spotFor(agentDeptId, { kind: "desk" }, layout);
      const seats = meetingSeats(r);
      const p = seats[loc.seat % seats.length];
      // Back-row chairs are reached by walking around the table's right end.
      const t = meetingTable(r);
      const via = p.y < t.y ? [{ x: t.x + t.w + 0.6, y: t.y + t.d + 0.5 }, { x: t.x + t.w + 0.6, y: p.y }] : [];
      return { room: r, point: p, inside: [...via, p] };
    }
    case "coffee": {
      const r = layout.rooms.find((x) => x.dept.kind === "coffee");
      if (!r) return spotFor(agentDeptId, { kind: "desk" }, layout);
      const p = coffeeSeats(r)[loc.seat % 3];
      return { room: r, point: p, inside: [p] };
    }
    case "entrance": {
      const r = layout.rooms.find((x) => x.dept.kind === "reception" || x.dept.kind === "ceo") ?? home;
      const p = { x: r.x0 + 2.5, y: r.y0 + 4.6 };
      return { room: r, point: p, inside: [p] };
    }
  }
}

/** Walking route between two spots: out of the room, along the corridors, into the other. */
export function route(from: Spot, to: Spot): Pt[] {
  if (from.room === to.room) return [from.point, to.point];
  const a = from.room;
  const b = to.room;
  const doorA = doorOf(a);
  const doorB = doorOf(b);
  const corridorX = a.x0 + a.w + 0.5; // the corridor to the right of room A
  const corridorY = b.y0 + b.d + 0.5; // the corridor in front of room B
  const out = [...from.inside].reverse();
  return [
    ...out,
    doorA,
    { x: corridorX, y: doorA.y },
    { x: corridorX, y: corridorY },
    { x: doorB.x, y: corridorY },
    doorB,
    ...to.inside,
  ];
}

export const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
