import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { dist, type FloorLayout, type Pt, type RoomBox } from "../layout";
import { Character3D } from "./Character3D";
import { Cat } from "./Props3D";
import { SIA } from "./Room3D";
import { route3, spot3, type Spot3 } from "./spots3d";

// Sia and Mirmirsu move around the office on their own fixed rounds, separate from the
// agents' simulation: each has a list of stops, stays a while at each, and walks to the
// next along the same corridors the agents use. With reduced motion both stay at their
// first stop.

/** A point with an optional height above the floor (a sofa cushion, a chair seat). */
type HPt = Pt & { h?: number };
interface Stop {
  spot: Spot3 & { point: HPt; inside: HPt[] };
  /** Seconds to stay before walking on. */
  stay: number;
}
interface Path {
  pts: HPt[];
  lens: number[];
  total: number;
}

function Walker({ stops, speed, reduced, children }: { stops: Stop[]; speed: number; reduced: boolean; children: (pose: "sit" | "stand" | "walk") => ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const st = useRef<{ i: number; walking: boolean; t0: number; path: Path | null }>({ i: 0, walking: false, t0: -1, path: null });
  const [pose, setPose] = useState<"sit" | "stand" | "walk">(stops[0]?.spot.pose ?? "stand");

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g || !stops.length) return;
    const now = clock.elapsedTime;
    const s = st.current;
    if (s.t0 < 0) s.t0 = now;
    const cur = stops[s.i % stops.length];
    const turn = (target: number, k: number) => {
      let dr = target - g.rotation.y;
      dr = Math.atan2(Math.sin(dr), Math.cos(dr));
      g.rotation.y += dr * k;
    };

    if (!s.walking || !s.path) {
      g.position.set(cur.spot.point.x, cur.spot.point.h ?? 0, cur.spot.point.y);
      turn(cur.spot.facing, reduced ? 1 : 0.15);
      if (reduced || now - s.t0 < cur.stay) return;
      // time to go: walk to the next stop
      const next = stops[(s.i + 1) % stops.length];
      const pts = route3(cur.spot, next.spot) as HPt[];
      const lens = pts.slice(1).map((p, i) => dist(p, pts[i]));
      s.path = { pts, lens, total: lens.reduce((a, b) => a + b, 0) };
      s.walking = true;
      s.t0 = now;
      setPose("walk");
      return;
    }

    let d = (now - s.t0) * speed;
    const w = s.path;
    if (d >= w.total) {
      s.i = (s.i + 1) % stops.length;
      s.walking = false;
      s.path = null;
      s.t0 = now;
      setPose(stops[s.i].spot.pose);
      return;
    }
    let i = 0;
    while (i < w.lens.length - 1 && d > w.lens[i]) {
      d -= w.lens[i];
      i++;
    }
    const a = w.pts[i];
    const b = w.pts[i + 1];
    const f = w.lens[i] ? Math.min(1, d / w.lens[i]) : 1;
    const h = (a.h ?? 0) + ((b.h ?? 0) - (a.h ?? 0)) * f;
    g.position.set(a.x + (b.x - a.x) * f, h, a.y + (b.y - a.y) * f);
    if (dist(a, b) > 0.05) turn(Math.atan2(b.x - a.x, b.y - a.y), 0.25);
  });

  const first = stops[0]?.spot;
  if (!first) return null;
  return (
    <group ref={group} position={[first.point.x, first.point.h ?? 0, first.point.y]} rotation={[0, first.facing, 0]}>
      {children(pose)}
    </group>
  );
}

const at = (r: RoomBox, x: number, y: number, h?: number): HPt => ({ x: r.x0 + x, y: r.y0 + y, ...(h !== undefined ? { h } : {}) });

/** Sia: works at the CEO desk, then makes a round of the office and has a coffee. */
export function SiaWalker({ layout, reduced }: { layout: FloorLayout; reduced: boolean }) {
  const stops = useMemo<Stop[]>(() => {
    const ceo = layout.rooms.find((r) => r.dept.kind === "ceo");
    if (!ceo) return [];
    // the chair behind the desk (see CeoOffice in Room3D); in from the door along the front, then behind the desk
    const desk: Stop = {
      spot: { room: ceo, point: at(ceo, 3.25, 1.12, -0.08), inside: [at(ceo, 9.9, 4.3), at(ceo, 5.0, 4.3), at(ceo, 5.0, 1.0), at(ceo, 3.25, 1.12, -0.08)], facing: 0, pose: "sit" },
      stay: 40,
    };
    const visit = (id: string, stay: number): Stop | null => {
      const sp = spot3("ceo", { kind: "visit", departmentId: id }, layout);
      return sp && sp.room.dept.id === id ? { spot: sp, stay } : null;
    };
    const coffee = layout.rooms.find((r) => r.dept.kind === "coffee");
    const coffeeStop: Stop | null = coffee ? { spot: spot3("ceo", { kind: "coffee", seat: 2 }, layout)!, stay: 12 } : null;
    return [desk, visit("marketing", 7), visit("dev", 7), coffeeStop, visit("leads", 7), visit("social", 6)].filter((s): s is Stop => !!s);
  }, [layout]);
  if (!stops.length) return null;
  return (
    <Walker stops={stops} speed={1.5} reduced={reduced}>
      {(pose) => (
        <>
          <group scale={1.05}>
            <Character3D avatar={SIA} shirt={SIA.shirt!} status="working" pose={pose} reduced={reduced} />
          </group>
          <Html position={[0, pose === "sit" ? 1.85 : 2.2, 0]} center zIndexRange={[20, 10]} style={{ pointerEvents: "none" }}>
            <span className="whitespace-nowrap rounded-full bg-[#a17a2f] px-2 py-0.5 font-sans text-[11px] font-semibold text-white shadow">Sia</span>
          </Html>
          {pose !== "sit" && (
            <mesh position={[0, 0.038, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
              <circleGeometry args={[0.32, 24]} />
              <meshBasicMaterial color="#0f172a" transparent opacity={0.2} depthWrite={false} />
            </mesh>
          )}
        </>
      )}
    </Walker>
  );
}

/** Mirmirsu: naps on the coffee-room sofa, visits Sia's desk, then the CEO-office sofa. */
export function CatWalker({ layout, reduced }: { layout: FloorLayout; reduced: boolean }) {
  const stops = useMemo<Stop[]>(() => {
    const coffee = layout.rooms.find((r) => r.dept.kind === "coffee");
    const ceo = layout.rooms.find((r) => r.dept.kind === "ceo");
    const out: Stop[] = [];
    if (coffee) {
      // on the sofa cushion nearest the camera; hops down in front of the sofa
      const p = at(coffee, 0.6, 3.05, 0.55);
      out.push({ spot: { room: coffee, point: p, inside: [at(coffee, 1.6, 4.4), at(coffee, 1.25, 3.1), p], facing: Math.PI / 4, pose: "sit" }, stay: 45 });
    }
    if (ceo) {
      const lx = Math.max(ceo.w - 3.6, 6.5);
      // on the floor beside Sia's desk, looking up at her
      const desk = at(ceo, 4.6, 1.6);
      out.push({ spot: { room: ceo, point: desk, inside: [at(ceo, 9.9, 4.3), at(ceo, 5.0, 4.3), at(ceo, 4.6, 2.6), desk], facing: -Math.PI / 2, pose: "sit" }, stay: 25 });
      // a nap on the lounge sofa
      const sofa = at(ceo, lx + 0.45, 0.62, 0.52);
      out.push({ spot: { room: ceo, point: sofa, inside: [at(ceo, 9.9, 4.3), at(ceo, 9.4, 4.0), at(ceo, 9.4, 1.3), at(ceo, lx + 0.45, 1.3), sofa], facing: 0.4, pose: "sit" }, stay: 35 });
    }
    return out;
  }, [layout]);
  if (!stops.length) return null;
  return (
    <Walker stops={stops} speed={1.1} reduced={reduced}>
      {(pose) => <Cat pose={pose === "walk" ? "walk" : "sit"} reduced={reduced} />}
    </Walker>
  );
}
