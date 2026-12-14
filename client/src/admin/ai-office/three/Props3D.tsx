import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Label3D } from "./Label3D";
import { tint, useMats } from "./materials";

// Furniture and department props for the 3D office, built from simple shapes in code.
// Positions are in room coordinates: one unit is about a metre, the back wall is at z = 0,
// the left wall at x = 0, and the room's open sides face the camera.

type V3 = [number, number, number];

function Box({ args, position, rotation, m, shadow = true }: { args: V3; position: V3; rotation?: V3; m: THREE.Material; shadow?: boolean }) {
  return (
    <mesh position={position} rotation={rotation} material={m} castShadow={shadow} receiveShadow={shadow}>
      <boxGeometry args={args} />
    </mesh>
  );
}

/** A flat coloured panel, used for screens, posters and cards on walls. */
function Panel({ size, position, color, glow = 0, rotation }: { size: [number, number]; position: V3; color: string; glow?: number; rotation?: V3 }) {
  return (
    <mesh position={position} rotation={rotation} material={tint(color, glow)}>
      <planeGeometry args={size} />
    </mesh>
  );
}

// ── desk set ─────────────────────────────────────────────────────────────────

/**
 * The desk, its things and the chair. Laid out around the desk's centre as if the agent sat
 * at -z, then turned a quarter so the agent sits side-on to the camera and the face and
 * hands stay visible. `slots` lets departments put their own things on the desk.
 */
export function DeskSet({ at, color, hired, working, night, slots, finish }: { at: [number, number]; color: string; hired: boolean; working: boolean; night: boolean; slots?: { a?: ReactNode; b?: ReactNode; c?: ReactNode }; finish?: THREE.Material }) {
  const mats = useMats();
  const m = finish ? { ...mats, wood: finish, woodDark: finish } : mats;
  const screen = useMemo(() => new THREE.MeshStandardMaterial({ color: "#0f172a", emissive: color, emissiveIntensity: 0.5 }), [color]);
  useFrame(({ clock }) => {
    // At night working screens are bright enough to glow (see the bloom in Office3D).
    const g = night ? 2.4 : 1;
    screen.emissiveIntensity = !hired ? 0.05 : working ? (0.9 + Math.sin(clock.elapsedTime * 3) * 0.15) * g : 0.35 * g;
  });
  return (
    <group position={[at[0], 0, at[1]]} rotation={[0, Math.PI / 2, 0]}>
      <RoundedBox args={[2.4, 0.06, 0.9]} radius={0.025} position={[0, 0.75, 0]} material={m.wood} castShadow receiveShadow />
      {[
        [-1.12, -0.35],
        [1.12, -0.35],
        [-1.12, 0.35],
        [1.12, 0.35],
      ].map(([x, z]) => (
        <Box key={`${x}${z}`} args={[0.05, 0.74, 0.05]} position={[x, 0.37, z]} m={m.woodDark} />
      ))}
      <RoundedBox args={[0.5, 0.6, 0.75]} radius={0.02} position={[0.8, 0.36, 0]} material={m.woodDark} castShadow receiveShadow />

      {/* laptop: keyboard towards the agent, lid leaning away */}
      <group position={[0, 0.78, -0.12]}>
        <RoundedBox args={[0.56, 0.02, 0.36]} radius={0.008} position={[0, 0.01, 0]} material={m.metal} castShadow />
        <group position={[0, 0.02, 0.18]} rotation={[-0.25, 0, 0]}>
          <RoundedBox args={[0.56, 0.36, 0.015]} radius={0.008} position={[0, 0.18, 0]} material={m.metal} castShadow />
          <mesh position={[0, 0.18, -0.009]} rotation={[0, Math.PI, 0]} material={screen}>
            <planeGeometry args={[0.5, 0.31]} />
          </mesh>
          <mesh position={[0, 0.2, 0.009]} material={tint(color, 0.3)}>
            <circleGeometry args={[0.03, 20]} />
          </mesh>
        </group>
      </group>

      {/* monitor */}
      <group position={[0.75, 0.78, 0.12]} rotation={[0, -0.5, 0]}>
        <mesh position={[0, 0.02, 0]} material={m.slate} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 0.03, 20]} />
        </mesh>
        <mesh position={[0, 0.17, 0]} material={m.slate}>
          <cylinderGeometry args={[0.018, 0.018, 0.28, 10]} />
        </mesh>
        <RoundedBox args={[0.62, 0.38, 0.03]} radius={0.01} position={[0, 0.42, 0]} material={m.dark} castShadow />
        <mesh position={[0, 0.42, -0.017]} rotation={[0, Math.PI, 0]} material={screen}>
          <planeGeometry args={[0.56, 0.32]} />
        </mesh>
      </group>

      {/* desk lamp with a warm pool of light at night */}
      <group position={[-1.0, 0.78, 0.3]} rotation={[0, Math.PI, 0]}>
        <mesh castShadow position={[0, 0.015, 0]} material={m.dark}>
          <cylinderGeometry args={[0.08, 0.09, 0.03, 18]} />
        </mesh>
        <mesh position={[0.04, 0.22, 0]} rotation={[0, 0, -0.35]} castShadow material={m.dark}>
          <cylinderGeometry args={[0.012, 0.012, 0.42, 8]} />
        </mesh>
        <mesh position={[0.12, 0.42, 0]} rotation={[0, 0, 2.2]} castShadow material={m.lampShade}>
          <coneGeometry args={[0.08, 0.12, 18, 1, true]} />
        </mesh>
      </group>
      {night && hired && (
        <mesh position={[-0.8, 0.785, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.36, 32]} />
          <meshBasicMaterial color="#ffd29a" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      )}

      {/* slot b: by default a mug */}
      <group position={[-0.7, 0.78, -0.2]}>
        {slots?.b ?? (
          <>
            <mesh castShadow position={[0, 0.06, 0]} material={m.white}>
              <cylinderGeometry args={[0.045, 0.04, 0.11, 18]} />
            </mesh>
            <mesh position={[0.055, 0.065, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.white}>
              <torusGeometry args={[0.025, 0.008, 8, 14]} />
            </mesh>
          </>
        )}
      </group>
      {/* slot a: by default a notebook */}
      <group position={[-0.4, 0.78, 0.15]}>
        {slots?.a ?? <RoundedBox args={[0.3, 0.02, 0.22]} radius={0.006} position={[0, 0.01, 0]} rotation={[0, 0.25, 0]} material={tint(color)} castShadow />}
      </group>
      {slots?.c && <group position={[0.45, 0.78, 0.3]}>{slots.c}</group>}

      <OfficeChair position={[0, 0, -0.85]} />
    </group>
  );
}

export function OfficeChair({ position, rotation = 0 }: { position: V3; rotation?: number }) {
  const m = useMats();
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RoundedBox args={[0.52, 0.09, 0.5]} radius={0.04} position={[0, 0.5, 0]} material={m.fabric} castShadow receiveShadow />
      <RoundedBox args={[0.5, 0.62, 0.08]} radius={0.04} position={[0, 0.88, -0.26]} rotation={[-0.12, 0, 0]} material={m.fabric} castShadow />
      <mesh position={[0, 0.26, 0]} material={m.chrome} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.42, 10]} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i}>
            <mesh position={[Math.sin(a) * 0.16, 0.06, Math.cos(a) * 0.16]} rotation={[0, a, 0]} material={m.slate} castShadow>
              <boxGeometry args={[0.04, 0.03, 0.32]} />
            </mesh>
            <mesh position={[Math.sin(a) * 0.31, 0.03, Math.cos(a) * 0.31]} material={m.darker}>
              <sphereGeometry args={[0.03, 8, 6]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function Plant({ position, scale = 1 }: { position: V3; scale?: number }) {
  const m = useMats();
  const leaves = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return { a, tilt: 0.5 + (i % 3) * 0.18, h: 0.5 + (i % 2) * 0.12 };
      }),
    [],
  );
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.2, 0]} material={m.pot} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.15, 0.4, 20]} />
      </mesh>
      <mesh position={[0, 0.39, 0]} material={m.soil}>
        <cylinderGeometry args={[0.18, 0.18, 0.02, 20]} />
      </mesh>
      {leaves.map((l, i) => (
        <mesh
          key={i}
          position={[Math.sin(l.a) * 0.16, 0.42 + l.h * 0.55, Math.cos(l.a) * 0.16]}
          rotation={[Math.cos(l.a) * l.tilt, l.a, -Math.sin(l.a) * l.tilt]}
          scale={[0.75, l.h * 2.4, 0.3]}
          material={i % 2 ? m.leafDark : m.leaf}
          castShadow
        >
          <sphereGeometry args={[0.1, 10, 8]} />
        </mesh>
      ))}
    </group>
  );
}

// ── things on the back wall (x along the wall, z = 0) ────────────────────────

const BACK = 0.03;

export function WallScreen({ x, children, w = 2.5, h = 1.15 }: { x: number; children?: ReactNode; w?: number; h?: number }) {
  const m = useMats();
  return (
    <group position={[x, 1.32, BACK]}>
      <RoundedBox args={[w, h, 0.05]} radius={0.02} material={m.screen} castShadow />
      <group position={[0, 0, 0.03]}>{children}</group>
    </group>
  );
}

export function PostGrid({ x, night }: { x: number; night: boolean }) {
  return (
    <WallScreen x={x}>
      {["#f472b6", "#a78bfa", "#fb923c", "#38bdf8", "#f9a8d4", "#facc15"].map((c, i) => (
        <Panel key={c} size={[0.7, 0.42]} position={[-0.8 + (i % 3) * 0.8, 0.25 - Math.floor(i / 3) * 0.5, 0]} color={c} glow={night ? 0.8 : 0.35} />
      ))}
    </WallScreen>
  );
}

export function ChartScreen({ x, color, night }: { x: number; color: string; night: boolean }) {
  const bars = [0.35, 0.5, 0.42, 0.62, 0.7, 0.86];
  return (
    <WallScreen x={x}>
      {bars.map((h, i) => (
        <Panel key={i} size={[0.22, h]} position={[-0.85 + i * 0.34, -0.42 + h / 2, 0]} color={i === bars.length - 1 ? color : "#38bdf8"} glow={night ? 0.8 : 0.4} />
      ))}
    </WallScreen>
  );
}

export function CashFlowScreen({ x, night }: { x: number; night: boolean }) {
  const ys = [-0.25, -0.1, -0.18, 0.05, 0.0, 0.22, 0.3];
  return (
    <WallScreen x={x}>
      {ys.slice(1).map((y, i) => {
        const x0 = -1.0 + i * 0.34;
        const y0 = ys[i];
        const dx = 0.34;
        const dy = y - y0;
        return <Panel key={i} size={[Math.hypot(dx, dy), 0.04]} position={[x0 + dx / 2, y0 + dy / 2, 0]} rotation={[0, 0, Math.atan2(dy, dx)]} color="#22c55e" glow={night ? 1 : 0.5} />;
      })}
      <Panel size={[2.2, 0.012]} position={[0, -0.4, 0]} color="#475569" />
    </WallScreen>
  );
}

export function Whiteboard({ x, color }: { x: number; color: string }) {
  const m = useMats();
  return (
    <group position={[x, 1.3, BACK]}>
      <Box args={[2.4, 1.1, 0.04]} position={[0, 0, 0]} m={m.white} />
      <Box args={[2.5, 0.05, 0.08]} position={[0, -0.57, 0.03]} m={m.frame} />
      {[color, "#38bdf8", "#facc15"].map((c, i) => (
        <Panel key={c} size={[0.55, 0.72]} position={[-0.75 + i * 0.75, 0.05, 0.025]} color={c} />
      ))}
    </group>
  );
}

export function StickyWall({ x }: { x: number }) {
  const m = useMats();
  const colors = ["#fde047", "#f9a8d4", "#86efac", "#93c5fd", "#fdba74"];
  return (
    <group position={[x, 1.3, BACK]}>
      <Box args={[2.3, 1.05, 0.03]} position={[0, 0, 0]} m={tint("#d6b98c")} />
      {Array.from({ length: 12 }, (_, i) => (
        <Panel key={i} size={[0.3, 0.28]} position={[-0.85 + (i % 6) * 0.34, 0.24 - Math.floor(i / 6) * 0.42, 0.02]} rotation={[0, 0, ((i * 37) % 9) * 0.02 - 0.08]} color={colors[i % colors.length]} />
      ))}
      <mesh position={[0, 0.55, 0.02]} material={m.frame}>
        <boxGeometry args={[2.32, 0.04, 0.04]} />
      </mesh>
    </group>
  );
}

export function DealBoard({ x, color }: { x: number; color: string }) {
  const m = useMats();
  return (
    <group position={[x, 1.3, BACK]}>
      <Box args={[2.4, 1.1, 0.04]} position={[0, 0, 0]} m={m.white} />
      {[0, 1, 2].map((col) => (
        <group key={col} position={[-0.8 + col * 0.8, 0, 0.025]}>
          <Panel size={[0.66, 0.1]} position={[0, 0.44, 0]} color={col === 2 ? color : "#94a3b8"} />
          {Array.from({ length: 3 - col + (col === 2 ? 1 : 0) }, (_, i) => (
            <Panel key={i} size={[0.6, 0.16]} position={[0, 0.24 - i * 0.22, 0]} color={col === 2 ? "#bbf7d0" : "#e2e8f0"} />
          ))}
        </group>
      ))}
    </group>
  );
}

export function FramedArt({ x, color }: { x: number; color: string }) {
  const m = useMats();
  return (
    <group position={[x, 1.35, BACK]}>
      <Box args={[1.1, 0.8, 0.04]} position={[0, 0, 0]} m={m.wallEdge} />
      <Panel size={[0.95, 0.65]} position={[0, 0, 0.025]} color={color} />
      <mesh position={[-0.12, -0.05, 0.03]} material={tint("#ffffff")}>
        <circleGeometry args={[0.18, 24]} />
      </mesh>
      <Panel size={[0.4, 0.4]} position={[0.2, 0.08, 0.028]} rotation={[0, 0, 0.6]} color="#0f172a" />
    </group>
  );
}

// ── things on the left wall (z along the wall, x = 0), facing +x ─────────────

export function OnLeftWall({ z, y = 1.35, children }: { z: number; y?: number; children: ReactNode }) {
  return (
    <group position={[0.03, y, z]} rotation={[0, Math.PI / 2, 0]}>
      {children}
    </group>
  );
}

export function ContentCalendar({ color }: { color: string }) {
  const m = useMats();
  return (
    <group>
      <Box args={[1.6, 0.95, 0.02]} position={[0, 0, 0]} m={m.white} />
      <Panel size={[1.6, 0.17]} position={[0, 0.39, 0.012]} color={color} />
      {Array.from({ length: 14 }, (_, i) => (
        <Panel key={i} size={[0.17, 0.24]} position={[-0.66 + (i % 7) * 0.22, 0.12 - Math.floor(i / 7) * 0.3, 0.012]} color={[1, 3, 6, 9, 12].includes(i) ? "#f9a8d4" : "#e2e8f0"} />
      ))}
    </group>
  );
}

export function ShieldSign({ color, night }: { color: string; night: boolean }) {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.42);
    s.bezierCurveTo(0.18, 0.34, 0.3, 0.34, 0.34, 0.32);
    s.bezierCurveTo(0.34, 0.0, 0.25, -0.25, 0, -0.42);
    s.bezierCurveTo(-0.25, -0.25, -0.34, 0.0, -0.34, 0.32);
    s.bezierCurveTo(-0.3, 0.34, -0.18, 0.34, 0, 0.42);
    return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 });
  }, []);
  return (
    <group>
      <mesh geometry={geo} material={tint(color, night ? 0.6 : 0.15)} castShadow />
      {/* check mark */}
      <Panel size={[0.08, 0.2]} position={[-0.07, -0.02, 0.075]} rotation={[0, 0, 0.75]} color="#ffffff" />
      <Panel size={[0.08, 0.36]} position={[0.07, 0.04, 0.075]} rotation={[0, 0, -0.6]} color="#ffffff" />
    </group>
  );
}

export function Magnifier({ color }: { color: string }) {
  const m = useMats();
  return (
    <group>
      <mesh material={tint(color)} castShadow>
        <torusGeometry args={[0.26, 0.05, 12, 32]} />
      </mesh>
      <mesh material={m.glass}>
        <circleGeometry args={[0.24, 32]} />
      </mesh>
      <mesh position={[0.3, -0.3, 0]} rotation={[0, 0, Math.PI / 4]} material={m.dark} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.36, 10]} />
      </mesh>
    </group>
  );
}

// ── floor pieces ─────────────────────────────────────────────────────────────

export function Bookshelf({ position, color }: { position: V3; color: string }) {
  const m = useMats();
  const books = ["#8b5cf6", "#f59e0b", "#0ea5e9", "#ef4444", "#10b981", color, "#64748b", "#f472b6"];
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <Box args={[1.3, 1.7, 0.36]} position={[0, 0.85, 0]} m={m.woodDark} />
      {[0, 1, 2].map((s) => (
        <group key={s} position={[0, 0.3 + s * 0.52, 0.06]}>
          <Box args={[1.18, 0.02, 0.3]} position={[0, -0.12, 0]} m={m.wood} shadow={false} />
          {books.slice(s, s + 6).map((c, i) => (
            <Box key={i} args={[0.11, 0.3 - (i % 3) * 0.04, 0.24]} position={[-0.48 + i * 0.16, 0.04 - (i % 3) * 0.02, 0.02]} rotation={[0, 0, i === 4 ? 0.25 : 0]} m={tint(c)} />
          ))}
        </group>
      ))}
    </group>
  );
}

export function ServerRack({ position, night }: { position: V3; night: boolean }) {
  const m = useMats();
  const leds = useRef<THREE.MeshStandardMaterial[]>([]);
  const ledMats = useMemo(
    () => Array.from({ length: 10 }, (_, i) => new THREE.MeshStandardMaterial({ color: i % 4 === 0 ? "#f59e0b" : "#22c55e", emissive: i % 4 === 0 ? "#f59e0b" : "#22c55e", emissiveIntensity: 1 })),
    [],
  );
  leds.current = ledMats;
  useFrame(({ clock }) => {
    ledMats.forEach((mat, i) => {
      mat.emissiveIntensity = (night ? 3 : 0.8) * (Math.sin(clock.elapsedTime * (2 + (i % 3)) + i) > -0.2 ? 1 : 0.15);
    });
  });
  return (
    <group position={position}>
      <RoundedBox args={[0.7, 1.9, 0.7]} radius={0.03} position={[0, 0.95, 0]} material={m.darker} castShadow receiveShadow />
      {Array.from({ length: 5 }, (_, i) => (
        <group key={i} position={[0, 0.45 + i * 0.3, 0.352]}>
          <Box args={[0.6, 0.22, 0.01]} position={[0, 0, 0]} m={m.slate} shadow={false} />
          <mesh position={[0.2, 0.04, 0.008]} material={ledMats[i * 2]}>
            <circleGeometry args={[0.02, 10]} />
          </mesh>
          <mesh position={[0.25, 0.04, 0.008]} material={ledMats[i * 2 + 1]}>
            <circleGeometry args={[0.02, 10]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Beanbag({ position, color }: { position: V3; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} scale={[1, 0.62, 1]} material={tint(color)} castShadow receiveShadow>
        <sphereGeometry args={[0.45, 24, 16]} />
      </mesh>
      <mesh position={[-0.1, 0.4, -0.12]} scale={[1, 0.5, 0.8]} material={tint(color)} castShadow>
        <sphereGeometry args={[0.3, 18, 12]} />
      </mesh>
    </group>
  );
}

export function PhoneTripod({ position, working }: { position: V3; working: boolean }) {
  const m = useMats();
  return (
    <group position={position}>
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.sin(a) * 0.12, 0.3, Math.cos(a) * 0.12]} rotation={[Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.35]} material={m.dark} castShadow>
          <cylinderGeometry args={[0.012, 0.012, 0.64, 6]} />
        </mesh>
      ))}
      <mesh position={[0, 0.85, 0]} material={m.dark} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.5, 6]} />
      </mesh>
      <RoundedBox args={[0.09, 0.17, 0.012]} radius={0.01} position={[0, 1.15, 0]} rotation={[0, 0.8, 0]} material={working ? tint("#f472b6", 0.6) : m.screen} castShadow />
    </group>
  );
}

export function RingLight({ position, on }: { position: V3; on: boolean }) {
  const m = useMats();
  return (
    <group position={position}>
      <mesh position={[0, 0.6, 0]} material={m.dark} castShadow>
        <cylinderGeometry args={[0.014, 0.02, 1.2, 8]} />
      </mesh>
      <mesh position={[0, 0.02, 0]} material={m.dark} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.03, 18]} />
      </mesh>
      <mesh position={[0, 1.38, 0]} rotation={[0, 0.8, 0]} material={on ? tint("#fff1c7", 1.2) : m.ringLight}>
        <torusGeometry args={[0.2, 0.035, 10, 36]} />
      </mesh>
    </group>
  );
}

// ── small things for the desk slots ──────────────────────────────────────────

export function Drafts() {
  const m = useMats();
  return (
    <group rotation={[0, 0.3, 0]}>
      {[0, 1, 2, 3].map((i) => (
        <Box key={i} args={[0.22, 0.012, 0.3]} position={[(i % 2) * 0.015, 0.008 + i * 0.013, 0]} rotation={[0, i * 0.08, 0]} m={m.paper} />
      ))}
    </group>
  );
}

export function Headset({ color }: { color: string }) {
  const m = useMats();
  return (
    <group position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0.4]}>
      <mesh material={m.dark} castShadow>
        <torusGeometry args={[0.1, 0.012, 8, 20, Math.PI]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.1, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={tint(color)} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.035, 14]} />
        </mesh>
      ))}
    </group>
  );
}

export function Calculator() {
  const m = useMats();
  return (
    <group rotation={[0, 0.4, 0]}>
      <RoundedBox args={[0.14, 0.025, 0.2]} radius={0.006} position={[0, 0.013, 0]} material={m.slate} castShadow />
      <Panel size={[0.1, 0.045]} position={[0, 0.027, -0.06]} rotation={[-Math.PI / 2, 0, 0]} color="#bef264" />
      {Array.from({ length: 9 }, (_, i) => (
        <Panel key={i} size={[0.026, 0.026]} position={[-0.035 + (i % 3) * 0.035, 0.027, -0.005 + Math.floor(i / 3) * 0.035]} rotation={[-Math.PI / 2, 0, 0]} color="#e2e8f0" />
      ))}
    </group>
  );
}

export function Invoices() {
  const m = useMats();
  return (
    <group rotation={[0, -0.3, 0]}>
      <Box args={[0.28, 0.05, 0.34]} position={[0, 0.025, 0]} m={m.frame} />
      {[0, 1, 2].map((i) => (
        <Box key={i} args={[0.22, 0.006, 0.28]} position={[0, 0.055 + i * 0.008, 0]} m={m.paper} shadow={false} />
      ))}
      <Panel size={[0.14, 0.02]} position={[0, 0.08, -0.08]} rotation={[-Math.PI / 2, 0, 0]} color="#0c2b5c" />
    </group>
  );
}

export function SmallMonitor() {
  const m = useMats();
  return (
    <group rotation={[0, -0.9, 0]}>
      <mesh position={[0, 0.015, 0]} material={m.slate}>
        <cylinderGeometry args={[0.08, 0.09, 0.03, 16]} />
      </mesh>
      <mesh position={[0, 0.14, 0]} material={m.slate}>
        <cylinderGeometry args={[0.015, 0.015, 0.24, 8]} />
      </mesh>
      <RoundedBox args={[0.46, 0.3, 0.025]} radius={0.008} position={[0, 0.35, 0]} material={m.dark} castShadow />
      <Panel size={[0.42, 0.26]} position={[0, 0.35, -0.014]} rotation={[0, Math.PI, 0]} color="#0ea5e9" glow={0.6} />
    </group>
  );
}

export function InboxTray() {
  const m = useMats();
  return (
    <group>
      {[0, 1].map((i) => (
        <group key={i} position={[0, i * 0.09, 0]}>
          <Box args={[0.34, 0.012, 0.26]} position={[0, 0.006, 0]} m={m.chrome} />
          <Box args={[0.28, 0.02, 0.22]} position={[0, 0.02, 0]} m={m.paper} shadow={false} />
        </group>
      ))}
      {[-1, 1].map((s) => (
        <Box key={s} args={[0.012, 0.11, 0.26]} position={[s * 0.17, 0.055, 0]} m={m.chrome} shadow={false} />
      ))}
    </group>
  );
}

// ── shared rooms ─────────────────────────────────────────────────────────────

export function MeetingTable({ x, z, w, d }: { x: number; z: number; w: number; d: number }) {
  const m = useMats();
  return (
    <group position={[x + w / 2, 0, z + d / 2]}>
      <RoundedBox args={[w, 0.07, d]} radius={0.03} position={[0, 0.75, 0]} material={m.wood} castShadow receiveShadow />
      {[-1, 1].map((s) => (
        <group key={s} position={[s * (w / 2 - 0.6), 0, 0]}>
          <Box args={[0.12, 0.7, 0.5]} position={[0, 0.37, 0]} m={m.metal} />
          <Box args={[0.5, 0.03, 0.8]} position={[0, 0.015, 0]} m={m.metal} />
        </group>
      ))}
      {/* notebooks and a jug on the table */}
      {[-1.4, 0, 1.4].map((dx) => (
        <RoundedBox key={dx} args={[0.3, 0.02, 0.22]} radius={0.006} position={[dx, 0.8, -0.35]} material={m.paper} castShadow />
      ))}
      <mesh position={[0.6, 0.9, 0.1]} material={m.glass} castShadow>
        <cylinderGeometry args={[0.07, 0.08, 0.22, 16]} />
      </mesh>
    </group>
  );
}

export function CoffeeBar({ night }: { night: boolean }) {
  const m = useMats();
  return (
    <group>
      {/* counter along the back wall */}
      <RoundedBox args={[2.8, 0.92, 0.65]} radius={0.03} position={[1.7, 0.46, 0.36]} material={m.woodDark} castShadow receiveShadow />
      <RoundedBox args={[2.9, 0.05, 0.7]} radius={0.015} position={[1.7, 0.94, 0.36]} material={m.white} castShadow receiveShadow />
      {/* coffee machine */}
      <group position={[0.85, 0.97, 0.3]}>
        <RoundedBox args={[0.45, 0.5, 0.38]} radius={0.04} position={[0, 0.25, 0]} material={m.darker} castShadow />
        <Box args={[0.3, 0.05, 0.12]} position={[0, 0.12, 0.2]} m={m.chrome} />
        <mesh position={[0.12, 0.38, 0.195]} material={tint("#22c55e", night ? 1.4 : 0.8)}>
          <circleGeometry args={[0.025, 12]} />
        </mesh>
      </group>
      {/* cups */}
      {[1.5, 1.7, 1.9].map((x) => (
        <mesh key={x} position={[x, 1.02, 0.45]} material={m.white} castShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.1, 14]} />
        </mesh>
      ))}
      {/* shelf with jars */}
      <Box args={[1.4, 0.04, 0.25]} position={[2.2, 1.65, 0.13]} m={m.wood} />
      {["#a16207", "#78350f", "#d97706"].map((c, i) => (
        <mesh key={c} position={[1.8 + i * 0.35, 1.78, 0.13]} material={tint(c)} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.22, 14]} />
        </mesh>
      ))}
    </group>
  );
}

export function RoundTable({ position }: { position: V3 }) {
  const m = useMats();
  return (
    <group position={position}>
      <mesh position={[0, 0.72, 0]} material={m.white} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.05, 32]} />
      </mesh>
      <mesh position={[0, 0.36, 0]} material={m.chrome} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.7, 10]} />
      </mesh>
      <mesh position={[0, 0.015, 0]} material={m.chrome}>
        <cylinderGeometry args={[0.28, 0.3, 0.03, 20]} />
      </mesh>
      <mesh position={[0.15, 0.79, 0.05]} material={m.white} castShadow>
        <cylinderGeometry args={[0.045, 0.04, 0.1, 14]} />
      </mesh>
    </group>
  );
}

export function Stool({ position, color }: { position: V3; color: string }) {
  const m = useMats();
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} material={tint(color)} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.22, 0.08, 24]} />
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.14, 0.23, Math.cos(a) * 0.14]} rotation={[Math.cos(a) * 0.12, 0, -Math.sin(a) * 0.12]} material={m.woodDark} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.47, 6]} />
          </mesh>
        );
      })}
    </group>
  );
}

export function Sofa({ position, rotation = 0, color }: { position: V3; rotation?: number; color: string }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RoundedBox args={[1.9, 0.42, 0.85]} radius={0.08} position={[0, 0.25, 0]} material={tint(color)} castShadow receiveShadow />
      <RoundedBox args={[1.9, 0.55, 0.22]} radius={0.08} position={[0, 0.6, -0.32]} material={tint(color)} castShadow />
      {[-1, 1].map((s) => (
        <RoundedBox key={s} args={[0.2, 0.55, 0.85]} radius={0.08} position={[s * 0.95, 0.38, 0]} material={tint(color)} castShadow />
      ))}
      {[-0.45, 0.45].map((x) => (
        <RoundedBox key={x} args={[0.8, 0.1, 0.6]} radius={0.05} position={[x, 0.5, 0.05]} material={tint("#ffffff")} castShadow />
      ))}
    </group>
  );
}

export function ReceptionDesk({ color, night }: { color: string; night: boolean }) {
  const m = useMats();
  return (
    <group position={[2.5, 0, 2.0]}>
      {/* a long counter facing the entrance, with a coloured front */}
      <RoundedBox args={[3.0, 1.05, 0.7]} radius={0.04} position={[0, 0.52, 0]} material={m.white} castShadow receiveShadow />
      <RoundedBox args={[3.1, 0.05, 0.8]} radius={0.02} position={[0, 1.07, 0.03]} material={m.wood} castShadow receiveShadow />
      <Box args={[2.6, 0.18, 0.02]} position={[0, 0.62, 0.36]} m={tint(color, night ? 0.4 : 0)} shadow={false} />
      <group position={[0.9, 1.1, 0.05]}>
        <InboxTray />
      </group>
      <group position={[-0.7, 1.1, -0.05]} rotation={[0, Math.PI, 0]}>
        <SmallMonitor />
      </group>
      {/* a bell */}
      <mesh position={[0.2, 1.13, 0.2]} material={m.chrome} castShadow>
        <sphereGeometry args={[0.06, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
    </group>
  );
}

export function WelcomeMat({ position, color }: { position: V3; color: string }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} material={tint(color)} receiveShadow>
      <planeGeometry args={[1.4, 0.8]} />
    </mesh>
  );
}

// ── Mirmirsu ─────────────────────────────────────────────────────────────────

const catFur = new THREE.MeshStandardMaterial({ color: "#1b1a20", roughness: 0.85 });
const catEye = new THREE.MeshStandardMaterial({ color: "#d9f05a", emissive: "#c8e64a", emissiveIntensity: 0.9, roughness: 0.3 });
const catPupil = new THREE.MeshStandardMaterial({ color: "#050507", roughness: 0.4 });
const catNose = new THREE.MeshStandardMaterial({ color: "#e89aa8", roughness: 0.6 });
const catEarInside = new THREE.MeshStandardMaterial({ color: "#3a2f36", roughness: 0.9 });

/**
 * Mirmirsu, the office cat: a small black cat. Sitting, she sways her tail, breathes and
 * blinks; walking, her legs step in diagonal pairs and her tail stands up. All still when
 * reduced motion is on. Her name shows when the pointer is over her. She faces +z.
 */
export function Cat({ position = [0, 0, 0], rotation = 0, reduced = false, pose = "sit" }: { position?: V3; rotation?: number; reduced?: boolean; pose?: "sit" | "walk" }) {
  const body = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const legs = useRef<(THREE.Group | null)[]>([]);
  const [hover, setHover] = useState(false);
  const still = useMemo(() => reduced || (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches), [reduced]);
  const walking = pose === "walk";

  useFrame(({ clock }) => {
    if (still) return;
    const t = clock.getElapsedTime();
    if (walking) {
      // diagonal pairs: front-left with back-right, front-right with back-left
      legs.current.forEach((l, i) => {
        if (l) l.rotation.x = Math.sin(t * 11 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.55;
      });
      if (body.current) body.current.position.y = Math.abs(Math.sin(t * 11)) * 0.008;
      if (tail.current) tail.current.rotation.z = Math.sin(t * 3) * 0.2;
      if (head.current) head.current.rotation.y = Math.sin(t * 1.3) * 0.12;
    } else {
      if (body.current) body.current.scale.y = 1 + Math.sin(t * 1.6) * 0.018;
      if (tail.current) tail.current.rotation.y = Math.sin(t * 0.9) * 0.28;
      if (head.current) head.current.rotation.y = Math.sin(t * 0.23) * 0.25;
    }
    // a quick blink about every 4.5 seconds
    if (eyes.current) eyes.current.scale.y = t % 4.5 < 0.14 ? 0.1 : 1;
  });

  // sitting tail: a row of small spheres curling round the right side to the front paws
  const curl = useMemo(() => Array.from({ length: 9 }, (_, i) => {
    const a = -0.6 + (i / 8) * 2.5;
    return { x: Math.sin(a) * 0.15, y: 0, z: -Math.cos(a) * 0.15, r: 0.03 - i * 0.0015 };
  }), []);
  // walking tail: up from the rump, curving back at the tip
  const upright = useMemo(() => Array.from({ length: 9 }, (_, i) => {
    const a = (i / 8) * 1.4;
    return { x: 0, y: Math.sin(a) * 0.2, z: -0.04 - (1 - Math.cos(a)) * 0.12 + i * 0.004, r: 0.027 - i * 0.0012 };
  }), []);

  const headParts = (
    <>
      <mesh scale={[0.085, 0.075, 0.075]} material={catFur} castShadow>
        <sphereGeometry args={[1, 20, 16]} />
      </mesh>
      {/* muzzle */}
      <mesh position={[0, -0.02, 0.06]} scale={[0.035, 0.025, 0.025]} material={catFur}>
        <sphereGeometry args={[1, 12, 10]} />
      </mesh>
      <mesh position={[0, -0.008, 0.083]} material={catNose}>
        <sphereGeometry args={[0.008, 8, 6]} />
      </mesh>
      {/* ears */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.05, 0.065, -0.005]} rotation={[0, 0, -s * 0.28]}>
          <mesh material={catFur} castShadow>
            <coneGeometry args={[0.032, 0.065, 4]} />
          </mesh>
          <mesh position={[0, -0.006, 0.012]} scale={[0.6, 0.7, 0.4]} material={catEarInside}>
            <coneGeometry args={[0.032, 0.065, 4]} />
          </mesh>
        </group>
      ))}
      {/* eyes */}
      <group ref={eyes} position={[0, 0.012, 0.058]}>
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.032, 0, 0]}>
            <mesh scale={[0.017, 0.015, 0.01]} material={catEye}>
              <sphereGeometry args={[1, 12, 10]} />
            </mesh>
            <mesh position={[0, 0, 0.008]} scale={[0.005, 0.012, 0.004]} material={catPupil}>
              <sphereGeometry args={[1, 8, 6]} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );

  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
    >
      {walking ? (
        <group ref={body}>
          {/* long body on four legs */}
          <mesh position={[0, 0.17, 0]} scale={[0.09, 0.085, 0.19]} material={catFur} castShadow>
            <sphereGeometry args={[1, 20, 16]} />
          </mesh>
          {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz], i) => (
            <group key={i} ref={(g) => { legs.current[i] = g; }} position={[sx * 0.045, 0.16, sz * 0.12]}>
              <mesh position={[0, -0.075, 0]} material={catFur} castShadow>
                <cylinderGeometry args={[0.018, 0.016, 0.15, 8]} />
              </mesh>
              <mesh position={[0, -0.15, 0.01]} scale={[1, 0.6, 1.3]} material={catFur}>
                <sphereGeometry args={[0.02, 8, 6]} />
              </mesh>
            </group>
          ))}
          <group ref={head} position={[0, 0.25, 0.2]}>
            {headParts}
          </group>
          <group ref={tail} position={[0, 0.2, -0.17]}>
            {upright.map((b, i) => (
              <mesh key={i} position={[b.x, b.y, b.z]} material={catFur} castShadow>
                <sphereGeometry args={[b.r, 10, 8]} />
              </mesh>
            ))}
          </group>
        </group>
      ) : (
        <>
          <group ref={body}>
            {/* sitting body and chest */}
            <mesh position={[0, 0.11, -0.02]} scale={[0.15, 0.14, 0.17]} material={catFur} castShadow>
              <sphereGeometry args={[1, 20, 16]} />
            </mesh>
            <mesh position={[0, 0.17, 0.06]} scale={[0.09, 0.12, 0.08]} material={catFur} castShadow>
              <sphereGeometry args={[1, 16, 12]} />
            </mesh>
            {/* front paws */}
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.04, 0.02, 0.12]} scale={[0.028, 0.022, 0.04]} material={catFur} castShadow>
                <sphereGeometry args={[1, 10, 8]} />
              </mesh>
            ))}
            <group ref={head} position={[0, 0.29, 0.06]}>
              {headParts}
            </group>
          </group>
          <group ref={tail} position={[0, 0.03, -0.02]}>
            {curl.map((b, i) => (
              <mesh key={i} position={[b.x, b.y, b.z]} material={catFur} castShadow>
                <sphereGeometry args={[b.r, 10, 8]} />
              </mesh>
            ))}
          </group>
        </>
      )}
      {hover && <Label3D text="Mirmirsu" bg="#111827" height={0.12} position={[0, 0.52, 0.05]} pill />}
    </group>
  );
}
