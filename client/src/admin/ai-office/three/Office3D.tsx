import { Environment, Html, Lightformer, Line, OrbitControls, OrthographicCamera, QuadraticBezierLine, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Bloom, EffectComposer, N8AO, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Maximize2, Minus, Plus } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Agent, AgentLocation, Handoff, OfficeState } from "@shared/ai-office";
import { PITCH, computeLayout, dist, type FloorLayout, type Pt, type RoomBox } from "../layout";
import { bubbleText } from "../OfficeCanvas";
import { FLOOR_COLUMNS } from "../office.config";
import { Character3D } from "./Character3D";
import { MatsProvider, useMaterials, useMats } from "./materials";
import { Room3D, WALL_H } from "./Room3D";
import { deskCenter, route3, spot3, type Spot3 } from "./spots3d";
import { CatWalker, SiaWalker } from "./Wanderers3D";

// The AI Office as a real 3D scene (three.js through react-three-fiber). It draws the same
// OfficeState as the flat map: rooms come from the departments, agents sit, stand and walk
// between rooms, work flies between desks, and a meeting fills the Meeting Room.
// Drag to move around, right-drag (or two fingers) to turn, scroll or pinch to zoom.

interface Props {
  state: OfficeState;
  night: boolean;
  selectedId?: string;
  filter: string;
  reduced: boolean;
  onSelect: (agentId: string) => void;
  onHire: (departmentId?: string) => void;
  onHandoffArrived: (id: string) => void;
  /** The public showcase: no "Add a department", and the page keeps its own scrolling. */
  showcase?: { background: string; hint: string };
}

interface CameraApi {
  zoom: (factor: number) => void;
  fit: () => void;
}

const VIEW_DIR = new THREE.Vector3(6.5, 7.3, 6.5).normalize();
const CAMERA_DISTANCE = 60;
const WALK_SPEED = 2.8; // metres per second

export default function Office3D({ state, night, selectedId, filter, reduced, onSelect, onHire, onHandoffArrived, showcase }: Props) {
  const layout = useMemo(() => computeLayout(state.departments, FLOOR_COLUMNS), [state.departments]);
  const api = useRef<CameraApi | null>(null);
  const [zoomedIn, setZoomedIn] = useState(false);
  // On a phone the whole floor is small: until zoomed in, only bubbles that need attention.
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setNarrow(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const agents = Object.values(state.agents);
  // Per room, one letter per desk: "w" hired and working, "h" hired, "-" empty desk.
  const deskMask = useMemo(() => {
    const map: Record<string, string> = {};
    const byDept: Record<string, Agent[]> = {};
    for (const a of Object.values(state.agents)) (byDept[a.departmentId] ??= []).push(a);
    for (const [dept, list] of Object.entries(byDept)) {
      const slots: string[] = [];
      for (const a of list) slots[a.desk ?? 0] = !a.hired ? "-" : a.status === "working" && !a.paused ? "w" : "h";
      map[dept] = Array.from(slots, (c) => c ?? "-").join("");
    }
    return map;
  }, [state.agents]);
  // A steady callback, so rooms only redraw when something about them changes.
  const onHireRef = useRef(onHire);
  onHireRef.current = onHire;
  const hire = useCallback((id: string) => onHireRef.current(id), []);

  const W = layout.cols * PITCH;
  const D = layout.rows * PITCH;
  const floorBox = useMemo(() => new THREE.Box3(new THREE.Vector3(-0.7, -1.3, -0.7), new THREE.Vector3(W - 0.3, WALL_H + 0.4, D - 0.3)), [W, D]);
  const focusRoom = filter === "all" ? undefined : layout.rooms.find((r) => r.dept.id === filter);
  const focusBox = useMemo(
    () => (focusRoom ? new THREE.Box3(new THREE.Vector3(focusRoom.x0 - 0.4, 0, focusRoom.y0 - 0.4), new THREE.Vector3(focusRoom.x0 + focusRoom.w + 0.4, WALL_H + 0.5, focusRoom.y0 + focusRoom.d + 0.4)) : undefined),
    [focusRoom],
  );
  const meetingRoom = layout.rooms.find((r) => r.dept.kind === "meeting");

  const people = agents
    .filter((a) => a.hired)
    .map((a) => {
      const loc = state.locations[a.id] ?? { kind: "desk" as const };
      const dept = state.departments.find((d) => d.id === a.departmentId);
      const text = bubbleText(a, loc, state);
      const dim = filter !== "all" && a.departmentId !== filter;
      const quiet = !a.paused && (a.status === "meeting" || (a.status === "idle" && loc.kind === "desk"));
      const urgent = a.paused || a.status === "awaiting_approval" || a.status === "error";
      const selected = a.id === selectedId;
      // Zoomed out, every agent wears a small name tag; the full line shows when zoomed in,
      // when selected, or when the agent needs you. Phones show only those that need you.
      const showBubble = selected || (!dim && (narrow && !zoomedIn ? urgent : true));
      const compact = !selected && !urgent && (!zoomedIn || quiet);
      return { a, loc, color: dept?.color ?? "#3b76f6", deptName: dept?.name ?? "", text, dim, showBubble, compact };
    });

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: showcase ? showcase.background : night ? "linear-gradient(180deg,#141218,#1d1a22)" : "linear-gradient(180deg,#f3efe8,#e4ddd1)" }}>
      <Canvas shadows dpr={[1, 1.75]} gl={{ antialias: false, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.05 }} className={showcase ? "[touch-action:pan-y!important]" : "touch-none"} aria-hidden="true">
        <Scene night={night}>
          <OrthographicCamera makeDefault position={[W / 2 + VIEW_DIR.x * CAMERA_DISTANCE, VIEW_DIR.y * CAMERA_DISTANCE, D / 2 + VIEW_DIR.z * CAMERA_DISTANCE]} zoom={30} near={0.1} far={200} />
          <OrbitControls
            makeDefault
            enableDamping={!reduced}
            enableZoom={!showcase}
            enabled={!(showcase && narrow)}
            screenSpacePanning={false}
            minPolarAngle={0.5}
            maxPolarAngle={1.15}
            minAzimuthAngle={Math.PI / 4 - 0.7}
            maxAzimuthAngle={Math.PI / 4 + 0.7}
            mouseButtons={{ LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE }}
            touches={{ ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }}
          />
          <Rig floorBox={floorBox} focusBox={focusBox} apiRef={api} reduced={reduced} onZoomedIn={setZoomedIn} />
          <Lights night={night} cx={W / 2} cz={D / 2} span={Math.max(W, D) * 0.8} />
          <FloorSlab W={W} D={D} />
          {layout.rooms.map((r) => {
            return (
              <Room3D
                key={r.dept.id}
                room={r}
                night={night}
                desks={deskMask[r.dept.id] ?? "-"}
                dim={filter !== "all" && r.dept.kind === "desk" && r.dept.id !== filter}
                live={r.dept.id === "social" && !!state.agents.social?.live}
                comingSoon={r.dept.comingSoon}
                onHire={hire}
              />
            );
          })}
          {!showcase && <NewRoomSpot x0={layout.nextSlot.x0} z0={layout.nextSlot.y0} onHire={() => onHire(undefined)} />}
          {people.map((p) => (
            <Agent3D
              key={p.a.id}
              agent={p.a}
              color={p.color}
              locKey={JSON.stringify(p.loc)}
              loc={p.loc}
              layout={layout}
              reduced={reduced}
              selected={p.a.id === selectedId}
              showBubble={p.showBubble}
              compact={p.compact}
              text={p.text}
              night={night}
              onSelect={onSelect}
            />
          ))}
          <SiaWalker layout={layout} reduced={reduced} />
          <CatWalker layout={layout} reduced={reduced} />
          {state.handoffs.map((h) => (
            <HandoffFlight key={h.id} h={h} state={state} layout={layout} reduced={reduced} onArrived={onHandoffArrived} />
          ))}
          {meetingRoom && state.meeting && <MeetingBoard room={meetingRoom} state={state} night={night} />}
          <Effects night={night} light={narrow} />
        </Scene>
      </Canvas>

      {/* Keyboard and screen-reader access: the 3D scene itself is not focusable. */}
      <nav aria-label="Agents in the office" className="absolute left-3 top-3 flex flex-col gap-1">
        {people.map((p) => (
          <button key={p.a.id} type="button" onClick={() => onSelect(p.a.id)} className="sr-only rounded-full bg-white px-3 py-1.5 text-left text-xs font-medium text-slate-800 shadow focus:not-sr-only focus:outline focus:outline-2 focus:outline-blue-500 dark:bg-slate-900 dark:text-slate-100">
            {p.a.name}, {p.deptName}: {p.text}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-3 left-3 flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
        <button type="button" className="grid h-9 w-9 place-items-center text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => api.current?.zoom(1.3)} aria-label="Zoom in">
          <Plus className="h-4 w-4" />
        </button>
        <button type="button" className="grid h-9 w-9 place-items-center border-y border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => api.current?.zoom(1 / 1.3)} aria-label="Zoom out">
          <Minus className="h-4 w-4" />
        </button>
        <button type="button" className="grid h-9 w-9 place-items-center text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" onClick={() => api.current?.fit()} aria-label="Fit the whole office">
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>
      <p className="pointer-events-none absolute bottom-3 right-3 hidden rounded-full bg-white/80 px-3 py-1 text-[11px] text-slate-600 shadow-sm backdrop-blur dark:bg-slate-900/80 dark:text-slate-300 md:block">
        {showcase ? showcase.hint : "Drag to move · right-drag to turn · scroll to zoom"}
      </p>
    </div>
  );
}

function Scene({ night, children }: { night: boolean; children: React.ReactNode }) {
  const mats = useMaterials(night);
  return <MatsProvider value={mats}>{children}</MatsProvider>;
}

// ── camera ───────────────────────────────────────────────────────────────────

/** Basis of the default view, for working out how big a box looks on screen. */
function viewBasis() {
  const z = VIEW_DIR.clone();
  const x = new THREE.Vector3(0, 1, 0).cross(z).normalize();
  const y = z.clone().cross(x);
  return { x, y };
}

function Rig({ floorBox, focusBox, apiRef, reduced, onZoomedIn }: { floorBox: THREE.Box3; focusBox?: THREE.Box3; apiRef: MutableRefObject<CameraApi | null>; reduced: boolean; onZoomedIn: (v: boolean) => void }) {
  const camera = useThree((s) => s.camera) as THREE.OrthographicCamera;
  const size = useThree((s) => s.size);
  const controls = useThree((s) => s.controls) as unknown as OrbitControlsImpl | null;
  const base = useRef(30);
  const zoomed = useRef(false);
  const tween = useRef<{ t0: number; fromT: THREE.Vector3; toT: THREE.Vector3; fromOff: THREE.Vector3; toOff: THREE.Vector3; fromZ: number; toZ: number } | null>(null);

  const fitFor = useCallback(
    (box: THREE.Box3) => {
      const { x, y } = viewBasis();
      const c = box.getCenter(new THREE.Vector3());
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < 8; i++) {
        const p = new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(c);
        const px = p.dot(x);
        const py = p.dot(y);
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minY = Math.min(minY, py);
        maxY = Math.max(maxY, py);
      }
      const target = c.add(x.multiplyScalar((minX + maxX) / 2)).add(y.multiplyScalar((minY + maxY) / 2));
      const zoom = Math.min(size.width / (maxX - minX), size.height / (maxY - minY)) * 0.94;
      return { target, zoom };
    },
    [size.width, size.height],
  );

  const apply = useCallback(
    (t: THREE.Vector3, off: THREE.Vector3, z: number) => {
      if (!controls) return;
      controls.target.copy(t);
      camera.position.copy(t).add(off);
      camera.zoom = z;
      camera.updateProjectionMatrix();
      controls.update();
    },
    [camera, controls],
  );

  const go = useCallback(
    (box: THREE.Box3, instant = false) => {
      if (!controls) return;
      const { target, zoom } = fitFor(box);
      const toOff = VIEW_DIR.clone().multiplyScalar(CAMERA_DISTANCE);
      if (instant || reduced) {
        tween.current = null;
        apply(target, toOff, zoom);
        return;
      }
      tween.current = { t0: -1, fromT: controls.target.clone(), toT: target, fromOff: camera.position.clone().sub(controls.target), toOff, fromZ: camera.zoom, toZ: zoom };
    },
    [apply, camera, controls, fitFor, reduced],
  );

  // Fit the whole floor on load and whenever the canvas changes size.
  useEffect(() => {
    if (!controls) return;
    const whole = fitFor(floorBox);
    base.current = whole.zoom;
    controls.minZoom = whole.zoom * 0.6;
    controls.maxZoom = whole.zoom * 9;
    go(focusBox ?? floorBox, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls, floorBox, size.width, size.height]);

  // Showing one department moves the camera to its room.
  const firstFocus = useRef(true);
  useEffect(() => {
    if (firstFocus.current) {
      firstFocus.current = false;
      return;
    }
    go(focusBox ?? floorBox);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusBox]);

  // Keep the view over the office: panning stops at the floor's edges.
  useEffect(() => {
    if (!controls) return;
    const clamp = () => {
      const t = controls.target;
      const nx = THREE.MathUtils.clamp(t.x, floorBox.min.x, floorBox.max.x);
      const nz = THREE.MathUtils.clamp(t.z, floorBox.min.z, floorBox.max.z);
      if (nx !== t.x || nz !== t.z) {
        const dx = nx - t.x;
        const dz = nz - t.z;
        t.x = nx;
        t.z = nz;
        camera.position.x += dx;
        camera.position.z += dz;
      }
    };
    controls.addEventListener("change", clamp);
    return () => controls.removeEventListener("change", clamp);
  }, [controls, camera, floorBox]);

  apiRef.current = {
    zoom: (f) => {
      if (!controls) return;
      tween.current = null;
      camera.zoom = THREE.MathUtils.clamp(camera.zoom * f, controls.minZoom, controls.maxZoom);
      camera.updateProjectionMatrix();
      controls.update();
    },
    fit: () => go(floorBox),
  };

  useFrame(({ clock }) => {
    const tw = tween.current;
    if (tw) {
      if (tw.t0 < 0) tw.t0 = clock.elapsedTime;
      const t = Math.min(1, (clock.elapsedTime - tw.t0) / 0.7);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const off = tw.fromOff.clone().lerp(tw.toOff, e).setLength(CAMERA_DISTANCE);
      apply(tw.fromT.clone().lerp(tw.toT, e), off, THREE.MathUtils.lerp(tw.fromZ, tw.toZ, e));
      if (t >= 1) tween.current = null;
    }
    const z = camera.zoom >= base.current * 1.6;
    if (z !== zoomed.current) {
      zoomed.current = z;
      onZoomedIn(z);
    }
  });
  return null;
}

// ── light and floor ──────────────────────────────────────────────────────────

// Finishing touches, applied to the whole picture: soft shading where things meet
// (ambient occlusion), a glow around screens, lamps and LEDs (bloom), then the same neutral
// colour curve as before. Phones get a lighter version.
function Effects({ night, light }: { night: boolean; light: boolean }) {
  return (
    <EffectComposer multisampling={light ? 0 : 4}>
      <N8AO aoRadius={1.1} distanceFalloff={1} intensity={night ? 4 : 5} color={night ? "#05070f" : "#1e293b"} quality={light ? "performance" : "medium"} halfRes />
      <Bloom mipmapBlur luminanceThreshold={night ? 0.7 : 2.4} luminanceSmoothing={0.3} intensity={night ? 1.6 : 0.5} radius={0.75} />
      <ToneMapping mode={ToneMappingMode.NEUTRAL} />
    </EffectComposer>
  );
}

function Lights({ night, cx, cz, span }: { night: boolean; cx: number; cz: number; span: number }) {
  const target = useMemo(() => new THREE.Object3D(), []);
  return (
    <>
      {/* soft studio light for reflections on screens, chrome and glass; made in code, nothing downloaded */}
      <Environment resolution={64} frames={1} environmentIntensity={night ? 0.25 : 0.35}>
        <Lightformer intensity={2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
        <Lightformer intensity={1} position={[-6, 3, 4]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color={night ? "#9fb4ff" : "#fff6ea"} />
        <Lightformer intensity={0.6} position={[6, 2, -4]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
      </Environment>
      <hemisphereLight args={[night ? "#b4c2f0" : "#f4f7ff", night ? "#2a3552" : "#d9cbb8", night ? 1.1 : 0.75]} />
      <group position={[cx, 0, cz]}>
        <primitive object={target} />
        <directionalLight
          target={target}
          position={[10, 16, 7]}
          intensity={night ? 0.9 : 2.3}
          color={night ? "#9fb4ff" : "#fff6ea"}
          castShadow
          shadow-mapSize={[4096, 4096]}
          shadow-camera-left={-span}
          shadow-camera-right={span}
          shadow-camera-top={span}
          shadow-camera-bottom={-span}
          shadow-camera-near={1}
          shadow-camera-far={70}
          shadow-bias={-0.0004}
          shadow-normalBias={0.03}
        />
      </group>
    </>
  );
}

function FloorSlab({ W, D }: { W: number; D: number }) {
  const m = useMats();
  return (
    <group>
      <mesh position={[W / 2 - 0.5, -0.1, D / 2 - 0.5]} material={m.corridor} receiveShadow>
        <boxGeometry args={[W + 0.6, 0.2, D + 0.6]} />
      </mesh>
      {/* a white edge and a deeper base make the floor read as a building, not a sheet */}
      <mesh position={[W / 2 - 0.5, -0.215, D / 2 - 0.5]} material={m.wallEdge}>
        <boxGeometry args={[W + 0.7, 0.03, D + 0.7]} />
      </mesh>
      <mesh position={[W / 2 - 0.5, -0.75, D / 2 - 0.5]} material={m.slab}>
        <boxGeometry args={[W + 0.6, 1.05, D + 0.6]} />
      </mesh>
    </group>
  );
}

function NewRoomSpot({ x0, z0, onHire }: { x0: number; z0: number; onHire: () => void }) {
  const pts = useMemo<[number, number, number][]>(
    () => [
      [x0, 0.02, z0],
      [x0 + 5, 0.02, z0],
      [x0 + 5, 0.02, z0 + 5],
      [x0, 0.02, z0 + 5],
      [x0, 0.02, z0],
    ],
    [x0, z0],
  );
  return (
    <group>
      <Line points={pts} color="#3b76f6" lineWidth={1.5} dashed dashSize={0.3} gapSize={0.2} />
      <Html position={[x0 + 2.5, 0.4, z0 + 2.5]} center zIndexRange={[30, 20]}>
        <button
          type="button"
          onClick={onHire}
          className="whitespace-nowrap rounded-full border border-dashed border-blue-500 bg-white/95 px-3 py-1.5 font-sans text-[12px] font-semibold text-blue-600 shadow-md hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 dark:bg-slate-900/95 dark:text-blue-300"
        >
          + Add a department
        </button>
      </Html>
    </group>
  );
}

// ── agents ───────────────────────────────────────────────────────────────────

interface Agent3DProps {
  agent: Agent;
  color: string;
  loc: AgentLocation;
  locKey: string;
  layout: FloorLayout;
  reduced: boolean;
  selected: boolean;
  showBubble: boolean;
  compact: boolean;
  text: string;
  night: boolean;
  onSelect: (id: string) => void;
}

interface WalkPath {
  pts: Pt[];
  lens: number[];
  total: number;
  t0: number;
}

const Agent3D = memo(function Agent3D({ agent, color, loc, locKey, layout, reduced, selected, showBubble, compact, text, night, onSelect }: Agent3DProps) {
  const spot = useMemo(() => spot3(agent.departmentId, loc, layout, agent.desk ?? 0), [agent.departmentId, agent.desk, locKey, layout]); // eslint-disable-line react-hooks/exhaustive-deps
  const group = useRef<THREE.Group>(null);
  const prev = useRef<Spot3 | null>(null);
  const walk = useRef<WalkPath | null>(null);
  const [walking, setWalking] = useState(false);
  const gl = useThree((s) => s.gl);

  // A new place means a walk there: out of the room, along the corridors, into the next.
  useEffect(() => {
    if (!spot) return;
    const from = prev.current;
    prev.current = spot;
    if (!from || reduced || dist(from.point, spot.point) < 0.01) {
      walk.current = null;
      setWalking(false);
      return;
    }
    const pts = route3(from, spot);
    const g = group.current;
    if (walk.current && g) pts[0] = { x: g.position.x, y: g.position.z }; // already walking: start from here
    const lens = pts.slice(1).map((p, i) => dist(p, pts[i]));
    walk.current = { pts, lens, total: lens.reduce((s, l) => s + l, 0), t0: -1 };
    setWalking(true);
  }, [spot, reduced]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g || !spot) return;
    const w = walk.current;
    if (!w) {
      g.position.set(spot.point.x, 0, spot.point.y);
      let dr = spot.facing - g.rotation.y;
      dr = Math.atan2(Math.sin(dr), Math.cos(dr));
      g.rotation.y += reduced ? dr : dr * 0.2;
      return;
    }
    if (w.t0 < 0) w.t0 = clock.elapsedTime;
    let s = (clock.elapsedTime - w.t0) * WALK_SPEED;
    if (s >= w.total) {
      walk.current = null;
      setWalking(false);
      return;
    }
    let i = 0;
    while (i < w.lens.length - 1 && s > w.lens[i]) {
      s -= w.lens[i];
      i++;
    }
    const a = w.pts[i];
    const b = w.pts[i + 1];
    const f = w.lens[i] ? Math.min(1, s / w.lens[i]) : 1;
    g.position.set(a.x + (b.x - a.x) * f, 0, a.y + (b.y - a.y) * f);
    let dr = Math.atan2(b.x - a.x, b.y - a.y) - g.rotation.y;
    dr = Math.atan2(Math.sin(dr), Math.cos(dr));
    g.rotation.y += dr * 0.25;
  });

  if (!spot) return null;
  const pose = walking ? "walk" : spot.pose;
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > 6) return; // a drag, not a click
    onSelect(agent.id);
  };
  return (
    <group ref={group} position={[spot.point.x, 0, spot.point.y]} rotation={[0, spot.facing, 0]}>
      <group scale={1.05}>
        <Character3D avatar={agent.avatar} shirt={color} status={agent.status} paused={agent.paused} pose={pose} reduced={reduced} />
      </group>
      {/* a larger, invisible target so the agent is easy to click */}
      <mesh
        position={[0, 0.85, 0]}
        visible={false}
        onClick={click}
        onPointerOver={(e) => {
          e.stopPropagation();
          gl.domElement.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          gl.domElement.style.cursor = "";
        }}
      >
        <cylinderGeometry args={[0.42, 0.42, 1.7, 10]} />
      </mesh>
      {selected && <SelectRing color={color} reduced={reduced} />}
      {/* a soft shadow on the floor keeps the figure grounded */}
      <mesh position={[0, 0.038, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
        <circleGeometry args={[0.34, 24]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={night ? 0.3 : 0.16} depthWrite={false} />
      </mesh>
      {showBubble && <Bubble agent={agent} text={text} compact={compact} color={color} y={pose === "sit" ? 1.95 : 2.25} night={night} />}
    </group>
  );
});

function SelectRing({ color, reduced }: { color: string; reduced: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current && !reduced) ref.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 4) * 0.06);
  });
  return (
    <mesh ref={ref} position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.5, 0.62, 40]} />
      <meshBasicMaterial color={color} transparent opacity={0.85} depthWrite={false} />
    </mesh>
  );
}

function Bubble({ agent, text, compact, color, y, night }: { agent: Agent; text: string; compact: boolean; color: string; y: number; night: boolean }) {
  const tone = agent.paused
    ? "#64748b"
    : agent.status === "error"
      ? "#ef4444"
      : agent.status === "awaiting_approval"
        ? "#f97316"
        : agent.status === "working"
          ? "#22c55e"
          : agent.status === "thinking"
            ? "#0ea5e9"
            : agent.status === "meeting"
              ? "#3b76f6"
              : "#94a3b8";
  const asks = agent.status === "awaiting_approval" && !agent.paused;
  return (
    <Html position={[0, y, 0]} center zIndexRange={[40, 20]} pointerEvents="none" style={{ pointerEvents: "none" }}>
      {compact ? (
        <div className="flex items-center gap-1 whitespace-nowrap rounded-full py-0.5 pl-1 pr-2 font-sans text-[11px] font-semibold text-white shadow" style={{ background: color }}>
          <span className="h-2 w-2 shrink-0 rounded-full ring-2 ring-white/80" style={{ background: tone }} />
          {agent.name}
        </div>
      ) : (
      <div className={`flex max-w-[220px] items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-sans text-[12px] shadow-md ${night ? "border-white/10 bg-slate-900/95 text-slate-100" : "border-slate-200 bg-white/95 text-slate-800"}`}>
        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: tone }} />
        <span className="truncate">
          <span className="font-semibold">{agent.name}</span> · {text}
        </span>
        {asks && <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-orange-500 text-[10px] font-bold text-white">!</span>}
      </div>
      )}
    </Html>
  );
}

// ── handoffs: work flies from one desk to the next ───────────────────────────

function deskPoint(layout: FloorLayout, agent: Agent): THREE.Vector3 | null {
  const r = layout.rooms.find((x) => x.dept.id === agent.departmentId);
  if (!r) return null;
  const c = deskCenter(r, agent.desk ?? 0);
  return new THREE.Vector3(c.x - 0.2, 1.0, c.y);
}

function HandoffFlight({ h, state, layout, reduced, onArrived }: { h: Handoff; state: OfficeState; layout: FloorLayout; reduced: boolean; onArrived: (id: string) => void }) {
  const from = state.agents[h.fromAgentId];
  const to = state.agents[h.toAgentId];
  const a = from && deskPoint(layout, from);
  const b = to && deskPoint(layout, to);
  const color = state.departments.find((d) => d.id === to?.departmentId)?.color ?? "#3b76f6";
  if (!a || !b) return null;
  return <Flight id={h.id} mode={h.mode} from={a} to={b} color={color} reduced={reduced} onArrived={onArrived} />;
}

function Flight({ id, mode, from, to, color, reduced, onArrived }: { id: string; mode: Handoff["mode"]; from: THREE.Vector3; to: THREE.Vector3; color: string; reduced: boolean; onArrived: (id: string) => void }) {
  const m = useMats();
  const item = useRef<THREE.Group>(null);
  const t0 = useRef(-1);
  const done = useRef(false);
  const span = from.distanceTo(to);
  const mid = useMemo(() => from.clone().lerp(to, 0.5).add(new THREE.Vector3(0, Math.min(6, 1.5 + span * 0.22), 0)), [from, to, span]);
  const curve = useMemo(() => new THREE.QuadraticBezierCurve3(from, mid, to), [from, mid, to]);
  const duration = Math.min(3.4, 1.6 + span / 12);
  const arrive = () => {
    if (done.current) return;
    done.current = true;
    onArrived(id);
  };
  useEffect(() => {
    if (!reduced) return;
    const t = window.setTimeout(arrive, 1200);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
  useFrame(({ clock }) => {
    const g = item.current;
    if (!g) return;
    if (reduced) {
      g.position.copy(to).add(new THREE.Vector3(0, 0.3, 0));
      return;
    }
    if (t0.current < 0) t0.current = clock.elapsedTime;
    const t = Math.min(1, (clock.elapsedTime - t0.current) / duration);
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    g.position.copy(curve.getPoint(e));
    g.rotation.y = e * Math.PI * 2;
    g.rotation.z = Math.sin(e * Math.PI) * 0.4;
    if (t >= 1) arrive();
  });
  return (
    <group>
      <QuadraticBezierLine start={from} end={to} mid={mid} color={color} lineWidth={1.5} dashed dashSize={0.35} gapSize={0.25} transparent opacity={0.7} />
      <group ref={item} position={from}>
        {mode === "chart" ? (
          <group>
            <RoundedBox args={[0.42, 0.015, 0.32]} radius={0.005} material={m.paperDoc} castShadow />
            {[0.08, 0.14, 0.2].map((h, i) => (
              <mesh key={i} position={[-0.1 + i * 0.1, 0.01, 0.1 - h / 2]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.06, h]} />
                <meshBasicMaterial color={color} />
              </mesh>
            ))}
          </group>
        ) : (
          <group>
            <RoundedBox args={[0.32, 0.015, 0.42]} radius={0.005} material={mode === "envelope" ? m.envelope : m.paperDoc} castShadow />
            {[0, 1, 2].map((i) => (
              <mesh key={i} position={[-0.02, 0.009, -0.1 + i * 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.22 - i * 0.04, 0.025]} />
                <meshBasicMaterial color={color} />
              </mesh>
            ))}
          </group>
        )}
      </group>
    </group>
  );
}

// ── meeting ──────────────────────────────────────────────────────────────────

function MeetingBoard({ room, state, night }: { room: RoomBox; state: OfficeState; night: boolean }) {
  const m = state.meeting!;
  return (
    <Html position={[room.x0 + room.w / 2 + 0.3, WALL_H + 1.1, room.y0]} center zIndexRange={[35, 20]} pointerEvents="none">
      <div className={`w-[250px] rounded-xl border-2 border-blue-500 px-3 py-2 font-sans shadow-md ${night ? "bg-slate-900 text-slate-100" : "bg-white text-slate-800"}`}>
        <p className="text-[11px] font-bold text-blue-500">Meeting · {m.agentIds.length} agents</p>
        <p className="truncate text-[13px] font-semibold">{m.goal}</p>
        <div className="mt-1.5 h-1 rounded-full bg-blue-500/15">
          <div className="h-1 rounded-full bg-blue-500" style={{ width: `${Math.round(m.progress * 100)}%` }} />
        </div>
      </div>
    </Html>
  );
}
