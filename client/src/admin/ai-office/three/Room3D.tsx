import { Html, RoundedBox } from "@react-three/drei";
import { memo, useEffect, useMemo } from "react";
import * as THREE from "three";
import type { PropId } from "@shared/ai-office";
import { coffeeSeats, meetingTable, meetingSeats, type RoomBox } from "../layout";
import { deskSlots } from "./spots3d";
import { carpetTexture, plasterTexture, sunStripesTexture, woodTexture } from "./textures";
import { Label3D } from "./Label3D";
import { light, tint, useMats } from "./materials";
import {
  Beanbag,
  Bookshelf,
  Calculator,
  Cat,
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
  /** One letter per desk: "w" hired and working, "h" hired, "-" empty (shows "Hire this agent"). */
  desks: string;
  dim: boolean;
  live: boolean;
  comingSoon?: string;
  onHire: (departmentId: string) => void;
}

export const Room3D = memo(function Room3D({ room, night, desks, dim, live, comingSoon, onHire }: Room3DProps) {
  const m = useMats();
  const { dept, w, d } = room;
  const has = (p: PropId) => dept.props.includes(p);
  const kind = dept.kind;
  const window = kind === "desk" || kind === "coffee";
  const warm = dept.style === "warm";
  // Every room: muted, painted wall panels in a soft version of the department colour,
  // a warm oak floor and dark wood skirting. The private office keeps its sage walls and carpet.
  const wallHex = warm ? (night ? "#55655a" : "#a9b79f") : mute(dept.color, night);
  // Painted plaster walls in every room; a carpet in the private office, oak planks elsewhere.
  const surf = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({ map: plasterTexture(wallHex), roughness: 0.92 }),
      floor: warm
        ? new THREE.MeshStandardMaterial({ map: carpetTexture(night ? "#3d4150" : "#8a847e", [4, 4]), roughness: 1 })
        : new THREE.MeshStandardMaterial({ map: woodTexture(night ? "#5a4636" : "#c9a37c", 5, [w / 2.5, d / 2.5]), roughness: 0.6 }),
    }),
    [warm, wallHex, night, w, d],
  );
  useEffect(() => () => {
    surf.wall.dispose();
    surf.floor.dispose();
  }, [surf]);
  const wallMat = surf.wall;
  const xs = kind === "desk" ? deskSlots(room) : [];
  return (
    <group position={[room.x0, 0, room.y0]}>
      {/* floor */}
      <mesh position={[w / 2, 0.015, d / 2]} material={surf.floor} receiveShadow>
        <boxGeometry args={[w, 0.03, d]} />
      </mesh>
      {!warm && <Planks w={w} d={d} night={night} />}
      {kind === "desk" && !warm &&
        deskSlots(room).map((x) => (
          <mesh key={x} position={[x - 0.3, 0.034, 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={tint(light(dept.color, night ? 0.6 : 0.7, night))} receiveShadow>
            <planeGeometry args={[2.6, 2.3]} />
          </mesh>
        ))}
      {/* the department colour runs along the room's open sides */}
      <mesh position={[w / 2, 0.036, d]} material={tint(dept.color, night ? 0.6 : 0.1)}>
        <boxGeometry args={[w, 0.012, 0.05]} />
      </mesh>
      <mesh position={[w, 0.036, d / 2]} material={tint(dept.color, night ? 0.6 : 0.1)}>
        <boxGeometry args={[0.05, 0.012, d]} />
      </mesh>

      {/* walls */}
      <BackWall w={w} window={window} blinds accent={wallMat} />
      {window && !night && <SunPatch w={w} />}
      {kind === "meeting" ? (
        <GlassWall d={d} />
      ) : (
        <>
          <mesh position={[-WALL_T / 2, WALL_H / 2, d / 2]} material={wallMat} castShadow receiveShadow>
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

      <PanelSeams w={w} d={d} night={night} wall={wallHex} left={kind !== "meeting"} />
      {kind === "desk" && warm && <WarmOffice room={room} night={night} desk={desks[0] ?? "-"} />}
      {kind === "desk" && !warm && <DeskRoom room={room} night={night} desks={desks} has={has} />}
      {kind === "meeting" && <MeetingRoom room={room} />}
      {kind === "coffee" && <CoffeeRoom room={room} night={night} />}
      {kind === "reception" && <ReceptionRoom room={room} night={night} />}

      {/* the sign stands on top of the back wall */}
      <Label3D text={dept.name} bg={dept.color} position={[0.25, WALL_H + 0.29, -0.04]} anchor="left" />
      {live && <Label3D text="LIVE · @webimotagency" bg={dept.color} pill dot height={0.4} position={[-0.04, WALL_H + 0.25, 4.6]} rotation={[0, Math.PI / 2, 0]} anchor="left" />}
      {xs.map((x, i) => (desks[i] ?? "-") === "-" && (
        <Html key={i} position={[x - 0.2, 1.55, 2.5]} center zIndexRange={[30, 20]}>
          <button
            type="button"
            onClick={() => onHire(dept.id)}
            className="flex flex-col items-center whitespace-nowrap rounded-full border border-dashed border-blue-500 bg-white/95 px-3 py-1.5 font-sans text-[12px] font-semibold text-blue-600 shadow-md hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:bg-slate-900/95 dark:text-blue-300"
          >
            + Hire this agent
            {comingSoon && <span className="text-[10px] font-normal text-slate-500 dark:text-slate-400">{comingSoon}</span>}
          </button>
        </Html>
      ))}
      {dim && (
        <mesh position={[w / 2, 1.1, d / 2]} material={m.dim} renderOrder={5}>
          <boxGeometry args={[w + 0.3, 2.3, d + 0.3]} />
        </mesh>
      )}
    </group>
  );
});

function Planks({ w, d, night }: { w: number; d: number; night: boolean }) {
  const seam = tint(night ? "#3f3126" : "#a98560");
  const xs = useMemo(() => Array.from({ length: Math.floor(w / 0.5) - 1 }, (_, i) => 0.5 + i * 0.5), [w]);
  return (
    <>
      {xs.map((x) => (
        <mesh key={x} position={[x, 0.031, d / 2]} material={seam}>
          <boxGeometry args={[0.008, 0.002, d]} />
        </mesh>
      ))}
    </>
  );
}

function BackWall({ w, window, accent, blinds }: { w: number; window: boolean; accent: THREE.Material; blinds?: boolean }) {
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
          {blinds &&
            Array.from({ length: 9 }, (_, i) => win.y1 - 0.06 - i * 0.075).map((y) => (
              <mesh key={y} position={[(win.x0 + win.x1) / 2, y, z + 0.07]} rotation={[-0.5, 0, 0]} material={m.paper}>
                <boxGeometry args={[win.x1 - win.x0 - 0.04, 0.05, 0.006]} />
              </mesh>
            ))}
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

function DeskRoom({ room, night, desks, has }: { room: RoomBox; night: boolean; desks: string; has: (p: PropId) => boolean }) {
  const c = room.dept.color;
  const xs = deskSlots(room);
  const wide = xs.length > 1;
  const working = desks.includes("w");
  // One thing goes on the back wall; anything else that belongs on a wall goes on the left wall.
  const backItems: React.ReactNode[] = [];
  if (has("postPreviews")) backItems.push(<PostGrid key="pp" x={1.75} night={night} />);
  if (has("stickyNotes")) backItems.push(<StickyWall key="sn" x={1.7} />);
  if (has("chartScreen")) backItems.push(<ChartScreen key="cs" x={1.75} color={c} night={night} />);
  if (has("whiteboard")) backItems.push(<Whiteboard key="wb" x={1.75} color={c} />);
  if (has("dealBoard")) backItems.push(<DealBoard key="db" x={1.75} color={c} />);
  if (has("cashFlowScreen")) backItems.push(<CashFlowScreen key="cf" x={1.75} night={night} />);
  // A wide room shows a second wall item further along the back wall.
  const second = wide && has("whiteboard") && has("stickyNotes") ? <Whiteboard key="wb2" x={6.6} color={c} /> : null;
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
      {second}
      {leftWall}
      {!has("beanbag") && !has("phoneStand") && <FloorLamp position={[0.45, 0, 4.5]} night={night} />}
      {has("bookshelf") && <Bookshelf position={[0.22, 0, 1.6]} color={c} />}
      {has("serverRack") && <ServerRack position={[0.5, 0, 0.5]} night={night} />}
      {has("beanbag") && <Beanbag position={[1.0, 0, 3.9]} color={c} />}
      {has("phoneStand") && <PhoneTripod position={[0.9, 0, 4.0]} working={working} />}
      {has("ringLight") && <RingLight position={[1.65, 0, 4.45]} on={working || night} />}
      {(has("plant") || !has("serverRack")) && <Plant position={[room.w - 0.55, 0, 0.6]} scale={has("plant") ? 1 : 0.85} />}
      {has("plant") && !has("beanbag") && !has("bookshelf") && <Plant position={[0.55, 0, 0.55]} scale={0.8} />}
      {xs.map((x, i) => {
        const st = desks[i] ?? "-";
        return <DeskSet key={x} at={[x, 2.5]} color={c} hired={st !== "-"} working={st === "w"} night={night} slots={i === 0 ? { a: deskA, b: deskB, c: deskC } : undefined} />;
      })}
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
      {/* Mirmirsu, the office cat, on the sofa cushion nearest the camera */}
      <Cat position={[0.6, 0.55, 3.05]} rotation={Math.PI / 4} />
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

// ── the warm private office (Personal Assistant): the sample of the new room style ──

/** Thin vertical seams on the walls, like painted wall panels, plus a dark wood skirting. */
function PanelSeams({ w, d, night, wall, left: onLeft = true }: { w: number; d: number; night: boolean; wall: string; left?: boolean }) {
  const seam = tint("#" + new THREE.Color(wall).lerp(new THREE.Color("#000000"), 0.12).getHexString());
  const skirt = tint(night ? "#3b2a1e" : "#5a3d28");
  const back = useMemo(() => Array.from({ length: Math.floor(w / 1.1) }, (_, i) => 0.9 + i * 1.1).filter((x) => x < w - 1.8 || x > w - 0.2), [w]);
  const left = useMemo(() => Array.from({ length: Math.floor(d / 1.1) }, (_, i) => 0.9 + i * 1.1), [d]);
  return (
    <group>
      {back.map((x) => (
        <mesh key={`b${x}`} position={[x, WALL_H / 2, 0.006]} material={seam}>
          <boxGeometry args={[0.025, WALL_H - 0.02, 0.01]} />
        </mesh>
      ))}
      {onLeft && left.map((z) => (
        <mesh key={`l${z}`} position={[0.006, WALL_H / 2, z]} material={seam}>
          <boxGeometry args={[0.01, WALL_H - 0.02, 0.025]} />
        </mesh>
      ))}
      <mesh position={[w / 2, 0.07, 0.016]} material={skirt}>
        <boxGeometry args={[w, 0.14, 0.03]} />
      </mesh>
      {onLeft && (
        <mesh position={[0.016, 0.07, d / 2]} material={skirt}>
          <boxGeometry args={[0.03, 0.14, d]} />
        </mesh>
      )}
    </group>
  );
}

function WarmOffice({ room, night, desk }: { room: RoomBox; night: boolean; desk: string }) {
  const c = room.dept.color;
  const w = room.w;
  // Real-looking surfaces for this room: wood grain, leather, brass. Drawn in code (textures.ts).
  const mats = useMemo(() => {
    const std = (p: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(p);
    return {
      oak: std({ map: woodTexture(night ? "#6e4f33" : "#a8703f", 7), roughness: 0.55 }),
      walnut: std({ map: woodTexture(night ? "#3a2618" : "#4f3220", 21), roughness: 0.45 }),
      leather: std({ color: "#1f1a17", roughness: 0.42, metalness: 0.05 }),
      brass: std({ color: "#c9a253", roughness: 0.3, metalness: 0.85 }),
      chrome: std({ color: "#d6d3d1", roughness: 0.2, metalness: 0.9 }),
      green: std({ color: "#166534", roughness: 0.35, emissive: "#22c55e", emissiveIntensity: night ? 0.35 : 0.04 }),
      bulb: std({ color: "#fff7e0", emissive: "#ffcf7a", emissiveIntensity: night ? 3 : 0.8 }),
      shade: std({ color: "#f5deb3", emissive: "#ffb347", emissiveIntensity: night ? 2 : 0.5, roughness: 0.6, side: THREE.DoubleSide }),
    };
  }, [night]);
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);

  return (
    <group>
      {/* rug under the desk, with a darker border */}
      <mesh position={[3.25, 0.033, 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={tint(night ? "#3a2f2a" : "#7c3f32")} receiveShadow>
        <planeGeometry args={[3.0, 2.6]} />
      </mesh>
      <mesh position={[3.25, 0.035, 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={tint(night ? "#4a3d33" : "#a65d46")} receiveShadow>
        <planeGeometry args={[2.7, 2.3]} />
      </mesh>

      {/* wardrobe: two panelled doors, brass handles, a cornice on top */}
      <group position={[1.0, 0, 0.36]}>
        <RoundedBox args={[1.15, 1.78, 0.56]} radius={0.02} position={[0, 0.89, 0]} material={mats.oak} castShadow receiveShadow />
        <RoundedBox args={[1.25, 0.07, 0.64]} radius={0.015} position={[0, 1.81, 0.02]} material={mats.walnut} castShadow />
        <mesh position={[0, 0.05, 0.02]} material={mats.walnut}>
          <boxGeometry args={[1.17, 0.1, 0.58]} />
        </mesh>
        {[-0.28, 0.28].map((x) => (
          <group key={x} position={[x, 0.95, 0.285]}>
            <RoundedBox args={[0.46, 1.45, 0.025]} radius={0.008} material={mats.oak} castShadow />
            <RoundedBox args={[0.34, 0.6, 0.02]} radius={0.006} position={[0, 0.33, 0.012]} material={mats.walnut} />
            <RoundedBox args={[0.34, 0.6, 0.02]} radius={0.006} position={[0, -0.36, 0.012]} material={mats.walnut} />
            <mesh position={[x < 0 ? 0.19 : -0.19, 0, 0.03]} material={mats.brass}>
              <cylinderGeometry args={[0.012, 0.012, 0.18, 10]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* framed pictures: one with a warm red print on the back wall, two on the left wall */}
      <group position={[2.35, 1.45, 0.04]}>
        <RoundedBox args={[0.72, 0.52, 0.035]} radius={0.008} material={mats.walnut} />
        <mesh position={[0, 0, 0.02]} material={tint("#f5efe4")}>
          <planeGeometry args={[0.62, 0.42]} />
        </mesh>
        <mesh position={[0, 0, 0.022]} material={tint("#b91c1c", 0.05)}>
          <planeGeometry args={[0.48, 0.3]} />
        </mesh>
        <mesh position={[0.08, 0.02, 0.024]} material={tint("#fde68a")}>
          <circleGeometry args={[0.07, 20]} />
        </mesh>
      </group>
      {[1.7, 2.6].map((z, i) => (
        <group key={z} position={[0.045, i ? 1.35 : 1.5, z]} rotation={[0, Math.PI / 2, 0]}>
          <RoundedBox args={[0.44, 0.57, 0.035]} radius={0.008} material={mats.walnut} />
          <mesh position={[0, 0, 0.02]} material={tint("#f5efe4")}>
            <planeGeometry args={[0.36, 0.49]} />
          </mesh>
          <mesh position={[0, 0, 0.022]} material={tint(i ? "#1e3a5f" : c, 0.05)}>
            <planeGeometry args={[0.26, 0.38]} />
          </mesh>
        </group>
      ))}

      {/* chest of drawers with brass knobs, books and a vase on top */}
      <group position={[0.35, 0, 3.75]}>
        <RoundedBox args={[0.56, 0.86, 1.02]} radius={0.02} position={[0, 0.45, 0]} material={mats.oak} castShadow receiveShadow />
        {[0.2, 0.46, 0.72].map((y) => (
          <group key={y}>
            <RoundedBox args={[0.02, 0.22, 0.92]} radius={0.006} position={[0.285, y, 0]} material={mats.walnut} />
            {[-0.24, 0.24].map((z) => (
              <mesh key={z} position={[0.305, y, z]} material={mats.brass}>
                <sphereGeometry args={[0.022, 10, 10]} />
              </mesh>
            ))}
          </group>
        ))}
        <mesh position={[0, 1.03, 0.25]} material={tint("#e7e5e4")} castShadow>
          <cylinderGeometry args={[0.06, 0.085, 0.26, 18]} />
        </mesh>
        {["#7f1d1d", "#1e3a5f", "#a16207"].map((col, k) => (
          <mesh key={col} position={[0, 0.915 + k * 0.045, -0.2]} rotation={[0, k * 0.15, 0]} material={tint(col)} castShadow>
            <boxGeometry args={[0.34, 0.04, 0.24 - k * 0.02]} />
          </mesh>
        ))}
      </group>

      {/* the desk in dark walnut, with the assistant's laptop and monitor */}
      <DeskSet at={[3.5, 2.5]} color={c} hired={desk !== "-"} working={desk === "w"} night={night} finish={mats.walnut} />
      {/* banker's lamp, a small book pile and a mug on the desk */}
      <group position={[3.72, 0.78, 3.42]}>
        <mesh position={[0, 0.015, 0]} material={mats.brass}>
          <cylinderGeometry args={[0.08, 0.09, 0.03, 18]} />
        </mesh>
        <mesh position={[0, 0.14, 0]} material={mats.brass}>
          <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
        </mesh>
        <mesh position={[-0.02, 0.27, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.green} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.3, 18, 1, false, 0, Math.PI]} />
        </mesh>
        <mesh position={[-0.02, 0.255, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.bulb}>
          <cylinderGeometry args={[0.02, 0.02, 0.22, 8]} />
        </mesh>
      </group>
      {["#1e3a5f", "#7f1d1d"].map((col, k) => (
        <mesh key={col} position={[3.72, 0.8 + k * 0.04, 3.05]} rotation={[0, 0.1 - k * 0.2, 0]} material={tint(col)} castShadow>
          <boxGeometry args={[0.26, 0.04, 0.2]} />
        </mesh>
      ))}
      <group position={[3.3, 0.78, 3.4]}>
        <mesh position={[0, 0.05, 0]} material={tint("#f5f5f4")} castShadow>
          <cylinderGeometry args={[0.04, 0.036, 0.1, 16]} />
        </mesh>
        <mesh position={[0, 0.098, 0]} material={tint("#3b2416")}>
          <circleGeometry args={[0.035, 16]} />
        </mesh>
      </group>

      {/* two leather guest chairs with chrome swivel bases */}
      {[1.75, 3.25].map((z) => (
        <group key={z} position={[4.5, 0, z]} rotation={[0, -Math.PI / 2, 0]}>
          <RoundedBox args={[0.64, 0.16, 0.6]} radius={0.06} smoothness={4} position={[0, 0.44, 0]} material={mats.leather} castShadow />
          <RoundedBox args={[0.64, 0.6, 0.12]} radius={0.05} smoothness={4} position={[0, 0.78, -0.27]} rotation={[-0.12, 0, 0]} material={mats.leather} castShadow />
          {[-0.31, 0.31].map((x) => (
            <RoundedBox key={x} args={[0.08, 0.22, 0.56]} radius={0.035} position={[x, 0.58, -0.01]} material={mats.leather} castShadow />
          ))}
          <mesh position={[0, 0.2, 0]} material={mats.chrome}>
            <cylinderGeometry args={[0.03, 0.03, 0.34, 12]} />
          </mesh>
          {[0, 1, 2, 3, 4].map((k) => (
            <mesh key={k} position={[Math.cos((k * 2 * Math.PI) / 5) * 0.14, 0.03, Math.sin((k * 2 * Math.PI) / 5) * 0.14]} rotation={[0, (-k * 2 * Math.PI) / 5, 0]} material={mats.chrome}>
              <boxGeometry args={[0.28, 0.03, 0.04]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* side table with a warm lamp */}
      <group position={[1.45, 0, 4.35]}>
        <RoundedBox args={[0.5, 0.05, 0.5]} radius={0.015} position={[0, 0.5, 0]} material={mats.walnut} castShadow />
        {[-0.2, 0.2].flatMap((x) =>
          [-0.2, 0.2].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.25, z]} material={mats.walnut}>
              <cylinderGeometry args={[0.018, 0.014, 0.5, 8]} />
            </mesh>
          )),
        )}
        <mesh position={[0, 0.62, 0]} material={tint("#78350f")}>
          <sphereGeometry args={[0.09, 18, 14]} />
        </mesh>
        <mesh position={[0, 0.78, 0]} material={mats.brass}>
          <cylinderGeometry args={[0.012, 0.012, 0.2, 8]} />
        </mesh>
        <mesh position={[0, 0.94, 0]} material={mats.shade}>
          <cylinderGeometry args={[0.12, 0.2, 0.24, 24, 1, true]} />
        </mesh>
        <pointLight position={[0, 0.85, 0]} color="#ffb35c" intensity={night ? 2.2 : 0.6} distance={3.2} decay={2} />
      </group>
      <Plant position={[0.5, 0, 1.25]} scale={1.15} />
    </group>
  );
}

/** A soft, slightly greyed version of a department colour for painted walls. */
function mute(color: string, night: boolean): string {
  return "#" + new THREE.Color(color).lerp(new THREE.Color(night ? "#3a4152" : "#d8d0c0"), night ? 0.72 : 0.68).getHexString();
}

/** Floor lamp with a warm shade, for the corner of a desk room. */
function FloorLamp({ position, night }: { position: [number, number, number]; night: boolean }) {
  const shade = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#fcd9a8", emissive: "#ffb347", emissiveIntensity: night ? 1.8 : 0.35, roughness: 0.6, side: THREE.DoubleSide }),
    [night],
  );
  return (
    <group position={position}>
      <mesh position={[0, 0.02, 0]} material={tint("#292524")}>
        <cylinderGeometry args={[0.16, 0.16, 0.03, 18]} />
      </mesh>
      <mesh position={[0, 0.75, 0]} material={tint("#292524")}>
        <cylinderGeometry args={[0.018, 0.018, 1.5, 8]} />
      </mesh>
      <mesh position={[0, 1.55, 0]} material={shade}>
        <cylinderGeometry args={[0.13, 0.2, 0.26, 20, 1, true]} />
      </mesh>
    </group>
  );
}

/** Afternoon sun through the blinds: a striped patch on the floor and a faint beam (day only). */
const sunMats = {
  patch: new THREE.MeshBasicMaterial({ map: sunStripesTexture(), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
  beam: new THREE.MeshBasicMaterial({ map: sunStripesTexture(), transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
};
function SunPatch({ w }: { w: number }) {
  const x0 = w - 1.7, x1 = w - 0.35;
  return (
    <>
      <mesh position={[(x0 + x1) / 2 - 0.25, 0.04, 1.15]} rotation={[-Math.PI / 2, 0, 0.18]} material={sunMats.patch} renderOrder={3}>
        <planeGeometry args={[x1 - x0, 1.7]} />
      </mesh>
      <mesh position={[(x0 + x1) / 2 - 0.12, 0.75, 0.6]} rotation={[-0.95, 0, 0.1]} material={sunMats.beam} renderOrder={3}>
        <planeGeometry args={[x1 - x0, 1.6]} />
      </mesh>
    </>
  );
}
