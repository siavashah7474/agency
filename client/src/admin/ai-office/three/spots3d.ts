import type { AgentLocation } from "@shared/ai-office";
import { coffeeSeats, dist, meetingSeats, meetingTable, type FloorLayout, type Pt, type RoomBox } from "../layout";

// Where agents sit or stand in the 3D office, and how they walk between places.
// Tile coordinates as in layout.ts: x is three.js x, the tile "y" is three.js z.
// In 3D the desk is turned side-on (see Props3D Workstation), so the agent sits at the
// left of the desk facing +x, and the camera sees the face and hands.

export interface Spot3 {
  room: RoomBox;
  point: Pt;
  /** Points from the room's door to the spot. */
  inside: Pt[];
  /** Rotation around the vertical axis; 0 faces +z, π/2 faces +x. */
  facing: number;
  pose: "sit" | "stand";
}

/** Desk centres inside a desk room (room-local x): one desk, or three in a wide room. */
export const deskSlots = (r: RoomBox): number[] => (r.w > 6 ? [2.9, 6.3, 9.6] : [3.5]);
/** Centre of desk `i` (desk, laptop, chair) in a desk room. */
export const deskCenter = (r: RoomBox, i = 0): Pt => {
  const xs = deskSlots(r);
  return { x: r.x0 + xs[Math.min(i, xs.length - 1)], y: r.y0 + 2.5 };
};
export const seat3 = (r: RoomBox, i = 0): Pt => ({ x: deskCenter(r, i).x - 0.78, y: r.y0 + 2.5 });
/** Just inside the room's open front corner: every walk in or out passes here. */
export const door3 = (r: RoomBox): Pt => ({ x: r.x0 + r.w - 0.6, y: r.y0 + 4.4 });

export function spot3(agentDeptId: string, loc: AgentLocation, layout: FloorLayout, desk = 0): Spot3 | null {
  const byId = (id: string) => layout.rooms.find((r) => r.dept.id === id);
  const home = byId(agentDeptId);
  if (!home) return null;
  switch (loc.kind) {
    case "desk": {
      const p = seat3(home, desk);
      return { room: home, point: p, inside: [{ x: p.x, y: home.y0 + 4.4 }, p], facing: Math.PI / 2, pose: "sit" };
    }
    case "visit": {
      const r = byId(loc.departmentId) ?? home;
      const p = { x: r.x0 + 4.5, y: r.y0 + 2.5 };
      return { room: r, point: p, inside: [p], facing: -Math.PI / 2, pose: "stand" };
    }
    case "meeting": {
      const r = layout.rooms.find((x) => x.dept.kind === "meeting");
      if (!r) return spot3(agentDeptId, { kind: "desk" }, layout, desk);
      const seats = meetingSeats(r);
      const p = seats[loc.seat % seats.length];
      const t = meetingTable(r);
      const back = p.y < t.y;
      const via = back ? [{ x: t.x + t.w + 0.6, y: t.y + t.d + 0.5 }, { x: t.x + t.w + 0.6, y: p.y }] : [];
      return { room: r, point: p, inside: [...via, p], facing: back ? 0 : Math.PI, pose: "sit" };
    }
    case "coffee": {
      const r = layout.rooms.find((x) => x.dept.kind === "coffee");
      if (!r) return spot3(agentDeptId, { kind: "desk" }, layout, desk);
      const p = coffeeSeats(r)[loc.seat % 3];
      const table = { x: r.x0 + 2.5, y: r.y0 + 2.6 };
      return { room: r, point: p, inside: [p], facing: Math.atan2(table.x - p.x, table.y - p.y), pose: "sit" };
    }
    case "entrance": {
      const r = layout.rooms.find((x) => x.dept.kind === "reception" || x.dept.kind === "ceo") ?? home;
      const p = { x: r.x0 + 2.5, y: r.y0 + 4.5 };
      return { room: r, point: p, inside: [p], facing: 0, pose: "stand" };
    }
  }
}

/** Walking route: out of the room, along the corridors, into the other room. */
export function route3(from: Spot3, to: Spot3): Pt[] {
  if (from.room === to.room) {
    // Same room: go via the door path, so nobody walks through the desk.
    return [from.point, ...[...from.inside].reverse().slice(1), ...to.inside].filter((p, i, a) => i === 0 || dist(p, a[i - 1]) > 0.01);
  }
  const a = from.room;
  const b = to.room;
  const doorA = door3(a);
  const doorB = door3(b);
  const corridorX = a.x0 + a.w + 0.5;
  const corridorY = b.y0 + b.d + 0.5;
  const path = [
    from.point,
    ...[...from.inside].reverse().slice(1),
    doorA,
    { x: corridorX, y: doorA.y },
    { x: corridorX, y: corridorY },
    { x: doorB.x, y: corridorY },
    doorB,
    ...to.inside,
  ];
  return path.filter((p, i, arr) => i === 0 || dist(p, arr[i - 1]) > 0.01);
}
