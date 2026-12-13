import { Html } from "@react-three/drei";
import { memo, useMemo } from "react";
import type * as THREE from "three";
import type { PropId } from "@shared/ai-office";
import { coffeeSeats, meetingTable, meetingSeats, type RoomBox } from "../layout";
import { Label3D } from "./Label3D";
import { light, tint, useMats } from "./materials";
import {
  Beanbag,
  Bookshelf,
  Calculator,
  CashFlowScreen,
  ChartScreen,
  CoffeeBar,
  ContentCalendar,
  DealBoard,
  DeskSet,
  Drafts,
  FramedArt,
  Headset,
  Invoices,
  Magnifier,
  MeetingTable,
  OfficeChair,
  OnLeftWall,
  PhoneTripod,
  Plant,
  PostGrid,
  ReceptionDesk,
  RingLight,
  RoundTable,
  ServerRack,
  ShieldSign,
  SmallMonitor,
  Sofa,
  StickyWall,
  Stool,
  WallScreen,
  WelcomeMat,
  Whiteboard,
} from "./Props3D";

// One room of the 3D office: floor, the two back walls, the sign, and what is inside.
// What a department contains comes from its `props` list in office.config.ts, so a new
// department gets a furnished room without new drawing code.

export const WALL_H = 2.0;
const WALL_T = 0.12;

export interface Room3DProps {
  room: RoomBox;
  night: boolean;
  hired: boolean;
  working: boolean;
  dim: boolean;
  live: boolean;
  comingSoon?: string;
  onHire: (departmentId: string) => void;
}

export const Room3D = memo(function Room3D({ room, night, hired, working, dim, live, comingSoon, onHire }: Room3DProps) {
  const m = useMats();
  const { dept, w, d } = room;
  const has = (p: PropId) => dept.props.includes(p);
  const kind = dept.kind;
  const window = kind === "desk" || kind === "coffee";
  return (
    <group position={[room.x0, 0, room.y0]}>
      {/* floor */}
      <mesh position={[w / 2, 0.015, d / 2]} material={m.floor} receiveShadow>
        <boxGeometry args={[w, 0.03, d]} />
      </mesh>
      <Planks w={w} d={d} />
      {kind === "desk" && (
        <mesh position={[3.05, 0.034, 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={tint(light(dept.color, night ? 0.55 : 0.78, night))} receiveShadow>
          <circleGeometry args={[1.45, 40]} />
        </mesh>
      )}
      {/* the department colour runs along the room's open sides */}
      <mesh position={[w / 2, 0.036, d]} material={tint(dept.color, night ? 0.6 : 0.1)}>
        <boxGeometry args={[w, 0.012, 0.05]} />
      </mesh>
      <mesh position={[w, 0.036, d / 2]} material={tint(dept.color, night ? 0.6 : 0.1)}>
        <boxGeometry args={[0.05, 0.012, d]} />
      </mesh>

      {/* walls */}
      <BackWall w={w} window={window} accent={night ? m.wall : tint(light(dept.color, 0.86))} />
      {kind === "meeting" ? (
        <GlassWall d={d} />
      ) : (
        <>
          <mesh position={[-WALL_T / 2, WALL_H / 2, d / 2]} material={m.wall} castShadow receiveShadow>
            <boxGeometry args={[WALL_T, WALL_H, d + WALL_T]} />
          </mesh>
          <mesh position={[-WALL_T / 2, WALL_H + 0.015, d / 2 - WALL_T / 2]} material={m.wallEdge}>
            <boxGeometry args={[WALL_T + 0.02, 0.03, d + WALL_T * 2]} />
          </mesh>
          <mesh position={[0.012, 0.06, d / 2]} material={m.skirting}>
            <boxGeometry args={[0.02, 0.12, d]} />
          </mesh>
        </>
      )}
      <mesh position={[w / 2, 0.06, 0.012]} material={m.skirting}>
        <boxGeometry args={[w, 0.12, 0.02]} />
      </mesh>

      {kind === "desk" && <DeskRoom room={room} night={night} hired={hired} working={working} has={has} />}
      {kind === "meeting" && <MeetingRoom room={room} />}
      {kind === "coffee" && <CoffeeRoom room={room} night={night} />}
      {kind === "reception" && <ReceptionRoom room={room} night={night} />}

      {/* the sign stands on top of the back wall */}
      <Label3D text={dept.name} bg={dept.color} position={[0.25, WALL_H + 0.29, -0.04]} anchor="left" />
      {live && <Label3D text="LIVE · @webimotagency" bg={dept.color} pill dot height={0.4} position={[-0.04, WALL_H + 0.25, 4.6]} rotation={[0, Math.PI / 2, 0]} anchor="left" />}
      {kind === "desk" && !hired && (
        <Html position={[3.3, 1.55, 2.5]} center zIndexRange={[30, 20]}>
          <button
            type="button"
            onClick={() => onHire(dept.id)}
            className="flex flex-col items-center whitespace-nowrap rounded-full border border-dashed border-blue-500 bg-white/95 px-3 py-1.5 font-sans text-[12px] font-semibold text-blue-600 shadow-md hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:bg-slate-900/95 dark:text-blue-300"
          >
            + Hire this agent
            {comingSoon && <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400">{comingSoon}</span>}
          </button>
        </Html>
      )}
      {dim && (
        <mesh position={[w / 2, 1.1, d / 2]} material={m.dim} renderOrder={5}>
          <boxGeometry args={[w + 0.3, 2.3, d + 0.3]} />
        </mesh>
      )}
    </group>
  );
});

function Planks({ w, d }: { w: number; d: number }) {
  const m = useMats();
  const xs = useMemo(() => Array.from({ length: Math.floor(w / 0.5) - 1 }, (_, i) => 0.5 + i * 0.5), [w]);
  return (
    <>
      {xs.map((x) => (
        <mesh key={x} position={[x, 0.031, d / 2]} material={m.skirting}>
          <boxGeometry args={[0.008, 0.002, d]} />
        </mesh>
      ))}
    </>
  );
}

function BackWall({ w, window, accent }: { w: number; window: boolean; accent: THREE.Material }) {
  const m = useMats();
  const z = -WALL_T / 2;
  const win = { x0: w - 1.7, x1: w - 0.35, y0: 0.95, y1: 1.8 };
  const pieces: [number, number, number, number][] = window
    ? [
        [0, win.x0, 0, WALL_H],
        [win.x1, w, 0, WALL_H],
        [win.x0, win.x1, 0, win.y0],
        [win.x0, win.x1, win.y1, WALL_H],
      ]
    : [[0, w, 0, WALL_H]];
  return (
    <group>
      {pieces.map(([x0, x1, y0, y1], i) => (
        <mesh key={i} position={[(x0 + x1) / 2 - (i === 0 ? WALL_T / 2 : 0), (y0 + y1) / 2, z]} material={accent} castShadow receiveShadow>
          <boxGeometry args={[x1 - x0 + (i === 0 ? WALL_T : 0), y1 - y0, WALL_T]} />
        </mesh>
      ))}
      <mesh position={[w / 2 - WALL_T / 2, WALL_H + 0.015, z]} material={m.wallEdge}>
        <boxGeometry args={[w + WALL_T, 0.03, WALL_T + 0.02]} />
      </mesh>
      {window && (
        <group>
          <mesh position={[(win.x0 + win.x1) / 2, (win.y0 + win.y1) / 2, z]} material={m.windowGlass}>
            <boxGeometry args={[win.x1 - win.x0, win.y1 - win.y0, 0.02]} />
          </mesh>
          {[win.x0, (win.x0 + win.x1) / 2, win.x1].map((x) => (
            <mesh key={x} position={[x, (win.y0 + win.y1) / 2, z + 0.02]} material={m.wallEdge}>
              <boxGeometry args={[0.04, win.y1 - win.y0 + 0.04, 0.05]} />
            </mesh>
          ))}
          {[win.y0, win.y1].map((y) => (
            <mesh key={y} position={[(win.x0 + win.x1) / 2, y, z + 0.02]} material={m.wallEdge}>
              <boxGeometry args={[win.x1 - win.x0 + 0.04, 0.04, 0.05]} />
            </mesh>
          ))}
          <mesh position={[(win.x0 + win.x1) / 2, win.y0 - 0.02, z + 0.12]} material={m.wallEdge} castShadow>
            <boxGeometry args={[win.x1 - win.x0 + 0.16, 0.04, 0.2]} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function GlassWall({ d }: { d: number }) {
  const m = useMats();
  return (
    <group>
      <mesh position={[-WALL_T / 2, WALL_H / 2, d / 2]} material={m.glass}>
        <boxGeometry args={[0.03, WALL_H, d]} />
      </mesh>
      {[0, d / 2, d].map((z) => (
        <mesh key={z} position={[-WALL_T / 2, WALL_H / 2, z]} material={m.frame} castShadow>
          <boxGeometry args={[0.06, WALL_H, 0.06]} />
        </mesh>
      ))}
      <mesh position={[-WALL_T / 2, WALL_H, d / 2]} material={m.frame}>
        <boxGeometry args={[0.06, 0.05, d]} />
      </mesh>
      <mesh position={[-WALL_T / 2, 0.03, d / 2]} material={m.frame}>
        <boxGeometry args={[0.06, 0.05, d]} />
      </mesh>
    </group>
  );
}

// ── room types ───────────────────────────────────────────────────────────────

function DeskRoom({ room, night, hired, working, has }: { room: RoomBox; night: boolean; hired: boolean; working: boolean; has: (p: PropId) => boolean }) {
  const c = room.dept.color;
  // One thing goes on the back wall; anything else that belongs on a wall goes on the left wall.
  const backItems: React.ReactNode[] = [];
  if (has("postPreviews")) backItems.push(<PostGrid key="pp" x={1.75} night={night} />);
  if (has("stickyNotes")) backItems.push(<StickyWall key="sn" x={1.7} />);
  if (has("chartScreen")) backItems.push(<ChartScreen key="cs" x={1.75} color={c} night={night} />);
  if (has("whiteboard")) backItems.push(<Whiteboard key="wb" x={1.75} color={c} />);
  if (has("dealBoard")) backItems.push(<DealBoard key="db" x={1.75} color={c} />);
  if (has("cashFlowScreen")) backItems.push(<CashFlowScreen key="cf" x={1.75} night={night} />);
  const back = backItems[0] ?? (has("serverRack") ? <WallScreen key="it" x={2.1} w={1.7} h={0.9}><StatusLines night={night} /></WallScreen> : <FramedArt key="art" x={1.8} color={c} />);

  const leftWall = has("contentCalendar") ? (
    <OnLeftWall z={1.6}>
      <ContentCalendar color={c} />
    </OnLeftWall>
  ) : has("shield") ? (
    <OnLeftWall z={2.4} y={1.3}>
      <ShieldSign color={c} night={night} />
    </OnLeftWall>
  ) : has("magnifier") ? (
    <OnLeftWall z={2.0}>
      <Magnifier color={c} />
    </OnLeftWall>
  ) : null;

  const deskA = has("drafts") ? <Drafts /> : has("invoices") ? <Invoices /> : undefined;
  const deskB = has("headset") ? <Headset color={c} /> : has("calculator") ? <Calculator /> : undefined;
  const deskC = has("multiMonitor") ? <SmallMonitor /> : undefined;

  return (
    <group>
      {back}
      {leftWall}
      {has("bookshelf") && <Bookshelf position={[0.22, 0, 1.6]} color={c} />}
      {has("serverRack") && <ServerRack position={[0.5, 0, 0.5]} night={night} />}
      {has("beanbag") && <Beanbag position={[1.0, 0, 3.9]} color={c} />}
      {has("phoneStand") && <PhoneTripod position={[0.9, 0, 4.0]} working={working} />}
      {has("ringLight") && <RingLight position={[1.65, 0, 4.45]} on={working || night} />}
      {(has("plant") || !has("serverRack")) && <Plant position={[4.45, 0, 0.6]} scale={has("plant") ? 1 : 0.85} />}
      {has("plant") && !has("beanbag") && !has("bookshelf") && <Plant position={[0.55, 0, 0.55]} scale={0.8} />}
      <DeskSet at={[3.5, 2.5]} color={c} hired={hired} working={working && hired} night={night} slots={{ a: deskA, b: deskB, c: deskC }} />
    </group>
  );
}

function StatusLines({ night }: { night: boolean }) {
  return (
    <>
      {[0.25, 0.08, -0.09, -0.26].map((y, i) => (
        <group key={y}>
          <mesh position={[-0.6, y, 0]} material={tint(i === 2 ? "#f59e0b" : "#22c55e", night ? 1.2 : 0.6)}>
            <circleGeometry args={[0.04, 12]} />
          </mesh>
          <mesh position={[0.05, y, 0]} material={tint("#38bdf8", night ? 0.8 : 0.4)}>
            <planeGeometry args={[1.1 - i * 0.15, 0.06]} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function MeetingRoom({ room }: { room: RoomBox }) {
  const t = meetingTable(room);
  const seats = meetingSeats(room);
  return (
    <group>
      {/* a big screen on the back wall for the meeting's goal */}
      <WallScreen x={room.w / 2 + 0.3} w={3.2} h={1.25}>
        <mesh position={[0, 0, 0]} material={tint("#1e3a8a", 0.4)}>
          <planeGeometry args={[3.05, 1.1]} />
        </mesh>
      </WallScreen>
      <MeetingTable x={t.x - room.x0} z={t.y - room.y0} w={t.w} d={t.d} />
      {seats.map((s, i) => (
        <OfficeChair key={i} position={[s.x - room.x0, 0, s.y - room.y0]} rotation={s.y < t.y ? 0 : Math.PI} />
      ))}
      <Plant position={[0.55, 0, 0.55]} />
      <Plant position={[room.w - 0.55, 0, 0.55]} scale={0.85} />
    </group>
  );
}

function CoffeeRoom({ room, night }: { room: RoomBox; night: boolean }) {
  const seats = coffeeSeats(room);
  return (
    <group>
      <CoffeeBar night={night} />
      <RoundTable position={[2.5, 0, 2.6]} />
      {seats.map((s, i) => (
        <Stool key={i} position={[s.x - room.x0, 0, s.y - room.y0]} color={room.dept.color} />
      ))}
      <Sofa position={[0.55, 0, 2.6]} rotation={Math.PI / 2} color="#94a3b8" />
      <Plant position={[4.5, 0, 4.4]} scale={0.9} />
    </group>
  );
}

function ReceptionRoom({ room, night }: { room: RoomBox; night: boolean }) {
  const m = useMats();
  return (
    <group>
      <ReceptionDesk color={room.dept.color} night={night} />
      <WelcomeMat position={[2.5, 0.034, 4.3]} color={light(room.dept.color, 0.5, night)} />
      {/* the Webimot name on the wall behind the desk */}
      <mesh position={[2.5, 1.55, 0.02]} material={m.wallEdge}>
        <boxGeometry args={[2.0, 0.5, 0.03]} />
      </mesh>
      <Label3D text="Webimot" bg={night ? "#46577a" : "#ffffff"} fg={night ? "#ffffff" : "#1e293b"} height={0.42} position={[2.5, 1.55, 0.04]} />
      <OfficeChair position={[2.5, 0, 1.2]} rotation={0} />
      <Plant position={[0.5, 0, 0.5]} />
      <Plant position={[4.5, 0, 0.5]} scale={0.85} />
      <Sofa position={[0.55, 0, 3.4]} rotation={Math.PI / 2} color={room.dept.color} />
    </group>
  );
}
