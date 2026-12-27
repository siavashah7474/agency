import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { makeRoundedSlab } from "@/components/three/shapes";
import { useRenderActive } from "@/components/three/gate";
import type { Block, FlowStep, Workflow } from "@/data/homeData";

// The hero: one piece of work climbs four steps. A line runs up the stairs; where it arrives, the
// card lights up. The cards show the real screens of the example, drawn on canvas textures.

export const STEP_SECONDS = 2.6;
const HOLD_SECONDS = 2.4;
export const FLOW_SECONDS = STEP_SECONDS * 3 + HOLD_SECONDS + 0.8;

const PITCH = 2.72;
const RISE = 0.33;
const DEPTH = 2.3;
const CARD_W = 2.3;
const CARD_H = 1.86;
const x = (i: number) => (i - 1.5) * PITCH;
const top = (i: number) => i * RISE;
const LINE_Z = DEPTH / 2 - 0.32;

const OFF = new THREE.Color("#8fb2e4");
const ON = new THREE.Color("#ffffff");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

// ── card faces ───────────────────────────────────────────────────────────────

const TW = 690;
const TH = 558;
const FONT = "Poppins, Inter, sans-serif";

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > max && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return line ? [...lines, line] : lines;
}

function drawBlock(ctx: CanvasRenderingContext2D, b: Block, y: number): number {
  const L = 46;
  const W = TW - L * 2;
  if (b.t === "bubble") {
    ctx.font = `500 48px ${FONT}`;
    const lines = wrap(ctx, b.text, W - 76);
    const h = lines.length * 60 + 56;
    const w = Math.min(W, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 72);
    const left = b.side === "in" ? L : TW - L - w;
    ctx.fillStyle = b.side === "in" ? "#e8eef7" : "#1d5fe0";
    ctx.beginPath();
    ctx.roundRect(left, y, w, h, b.side === "in" ? [34, 34, 34, 8] : [34, 34, 8, 34]);
    ctx.fill();
    ctx.fillStyle = b.side === "in" ? "#0f172a" : "#ffffff";
    lines.forEach((l, i) => ctx.fillText(l, left + 36, y + 74 + i * 60));
    return y + h + 26;
  }
  if (b.t === "row") {
    ctx.fillStyle = "#eff4fb";
    ctx.beginPath();
    ctx.roundRect(L, y, W, 104, 22);
    ctx.fill();
    ctx.font = `400 38px ${FONT}`;
    ctx.fillStyle = "#475569";
    ctx.fillText(b.label, L + 30, y + 66);
    ctx.font = `600 42px ${FONT}`;
    ctx.fillStyle = "#0c2d5a";
    ctx.textAlign = "right";
    ctx.fillText(b.value, L + W - 30, y + 67);
    ctx.textAlign = "left";
    return y + 126;
  }
  if (b.t === "stars") {
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i < b.n ? "#f59e0b" : "#dbe3ee";
      ctx.beginPath();
      const cx = L + 32 + i * 76;
      for (let k = 0; k < 10; k++) {
        const r = k % 2 ? 14 : 32;
        const a = -Math.PI / 2 + (k * Math.PI) / 5;
        ctx.lineTo(cx + r * Math.cos(a), y + 34 + r * Math.sin(a));
      }
      ctx.fill();
    }
    return y + 92;
  }
  if (b.t === "button") {
    ctx.fillStyle = "#1d5fe0";
    ctx.beginPath();
    ctx.roundRect(L, y, W, 100, 50);
    ctx.fill();
    ctx.font = `600 42px ${FONT}`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(b.text, TW / 2, y + 65);
    ctx.textAlign = "left";
    return y + 124;
  }
  ctx.font = `400 47px ${FONT}`;
  ctx.fillStyle = "#1e293b";
  const lines = wrap(ctx, b.text, W);
  lines.forEach((l, i) => ctx.fillText(l, L, y + 46 + i * 60));
  return y + lines.length * 60 + 26;
}

function drawFace(canvas: HTMLCanvasElement, step: FlowStep) {
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, TW, TH);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.font = `500 38px ${FONT}`;
  ctx.fillStyle = "#1d5fe0";
  ctx.fillText(step.place, 46, 76);
  ctx.font = `600 66px ${FONT}`;
  ctx.fillStyle = "#0b1b34";
  ctx.fillText(step.title, 46, 158);
  let y = 206;
  for (const b of step.blocks) y = drawBlock(ctx, b, y);
}

function useFaces(workflow: Workflow) {
  const faces = useMemo(
    () =>
      workflow.steps.map((step) => {
        const canvas = document.createElement("canvas");
        canvas.width = TW;
        canvas.height = TH;
        drawFace(canvas, step);
        const map = new THREE.CanvasTexture(canvas);
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        return { canvas, map };
      }),
    [workflow],
  );
  useEffect(() => {
    let gone = false;
    // The site's font may arrive after the first drawing.
    Promise.all(["400", "500", "600"].map((w) => document.fonts.load(`${w} 40px Poppins`))).then(() => {
      if (gone) return;
      faces.forEach((f, i) => {
        drawFace(f.canvas, workflow.steps[i]);
        f.map.needsUpdate = true;
      });
    });
    return () => {
      gone = true;
      faces.forEach((f) => f.map.dispose());
    };
  }, [faces, workflow]);
  return faces;
}

// ── the line up the stairs ───────────────────────────────────────────────────

function stairCurve() {
  const pts: THREE.Vector3[] = [];
  const r = 0.12;
  const lift = 0.05;
  const start = x(0) - PITCH / 2 - 3;
  pts.push(new THREE.Vector3(start, top(0) + lift, LINE_Z));
  for (let i = 0; i < 3; i++) {
    const edge = x(i) + PITCH / 2 - 0.07;
    const a = top(i) + lift;
    const b = top(i + 1) + lift;
    pts.push(new THREE.Vector3(edge - r, a, LINE_Z));
    for (let k = 1; k <= 5; k++) {
      const t = (k / 5) * (Math.PI / 2);
      pts.push(new THREE.Vector3(edge - r + r * Math.sin(t), a + r - r * Math.cos(t), LINE_Z));
    }
    pts.push(new THREE.Vector3(edge, b - r, LINE_Z));
    for (let k = 1; k <= 5; k++) {
      const t = (k / 5) * (Math.PI / 2);
      pts.push(new THREE.Vector3(edge + r - r * Math.cos(t), b - r + r * Math.sin(t), LINE_Z));
    }
  }
  pts.push(new THREE.Vector3(x(3) + 0.55, top(3) + lift, LINE_Z));
  const path = new THREE.CurvePath<THREE.Vector3>();
  for (let i = 1; i < pts.length; i++) path.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
  return path;
}

/** How far along the line (0..1) the work is when it stands in front of step i. */
function stopsOf(path: THREE.CurvePath<THREE.Vector3>) {
  const total = path.getLength();
  const lengths = path.getCurveLengths();
  return [0, 1, 2, 3].map((i) => {
    let best = 0;
    let bestD = Infinity;
    for (let s = 0; s <= 600; s++) {
      const p = path.getPointAt(s / 600);
      const d = Math.abs(p.x - x(i)) + Math.abs(p.y - top(i) - 0.05) * 4;
      if (d < bestD) {
        bestD = d;
        best = s / 600;
      }
    }
    return lengths[lengths.length - 1] ? best : i / total;
  });
}

function Stairs({ workflow, clockRef, paused, onStep, onReady }: SceneInnerProps) {
  const faces = useFaces(workflow);
  const { size, camera, pointer } = useThree();
  const root = useRef<THREE.Group>(null);
  const cards = useRef<(THREE.Group | null)[]>([]);
  const packet = useRef<THREE.Group>(null);
  const lastStep = useRef(-1);
  const flipAt = useRef(-10);
  const shown = useRef(faces);
  const ready = useRef(false);

  const line = useMemo(() => {
    const path = stairCurve();
    return { path, stops: stopsOf(path) };
  }, []);

  const geo = useMemo(() => {
    const tube = new THREE.TubeGeometry(line.path as unknown as THREE.Curve<THREE.Vector3>, 420, 0.022, 8, false);
    return {
      step: [0, 1, 2, 3].map((i) => makeRoundedSlab(PITCH - 0.1, 3 + top(i), 0.08, DEPTH, 0.03)),
      card: makeRoundedSlab(CARD_W, CARD_H, 0.17, 0.07, 0.025),
      face: new THREE.PlaneGeometry(CARD_W, CARD_H),
      foot: makeRoundedSlab(CARD_W * 0.6, 0.07, 0.03, 0.34, 0.01),
      tube,
      bright: tube.clone(),
      packet: new THREE.SphereGeometry(0.075, 24, 16),
    };
  }, [line]);

  const mat = useMemo(() => {
    const M = THREE.MeshStandardMaterial;
    return {
      step: [0, 1, 2, 3].map((i) => new M({ color: new THREE.Color("#174689").lerp(new THREE.Color("#2f74dd"), i / 3), roughness: 0.6, metalness: 0 })),
      card: [0, 1, 2, 3].map(() => new M({ color: "#ffffff", emissive: "#ffffff", emissiveIntensity: 0, roughness: 0.4 })),
      face: [0, 1, 2, 3].map(() => new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false })),
      foot: new M({ color: "#0a2146", roughness: 0.5 }),
      dim: new THREE.MeshBasicMaterial({ color: "#4a78bd" }),
      bright: new THREE.MeshBasicMaterial({ color: "#4fe3f7", toneMapped: false }),
    };
  }, []);

  useEffect(
    () => () => {
      [...geo.step, geo.card, geo.face, geo.foot, geo.tube, geo.bright, geo.packet].forEach((g) => g.dispose());
      [...mat.step, ...mat.card, ...mat.face, mat.foot, mat.dim, mat.bright].forEach((m) => m.dispose());
    },
    [geo, mat],
  );

  // First faces straight away; later ones while the cards turn around.
  useEffect(() => {
    if (!ready.current) {
      faces.forEach((f, i) => {
        mat.face[i].map = f.map;
        mat.face[i].needsUpdate = true;
      });
      shown.current = faces;
    } else flipAt.current = performance.now() / 1000;
    lastStep.current = -1;
  }, [faces, mat]);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.1);
    if (!paused) clockRef.current = (clockRef.current + d) % FLOW_SECONDS;
    const t = clockRef.current;
    const step = Math.min(3, Math.floor((t - 0.35) / STEP_SECONDS + 0.0001));
    const active = Math.max(0, step);
    if (active !== lastStep.current) {
      lastStep.current = active;
      onStep(active);
    }

    // the work travels in the first part of each step, then waits
    const local = clamp01((t - 0.35 - active * STEP_SECONDS) / 1);
    const from = active === 0 ? 0.02 : line.stops[active - 1];
    const u = from + (line.stops[active] - from) * ease(local);
    line.path.getPointAt(clamp01(u), packet.current!.position);
    packet.current!.scale.setScalar(1 + Math.sin(performance.now() / 260) * 0.08);
    const index = geo.bright.index!.count;
    geo.bright.setDrawRange(0, Math.floor((index * u) / 6 / 8) * 6 * 8);

    const now = performance.now() / 1000;
    for (let i = 0; i < 4; i++) {
      const card = cards.current[i];
      if (!card) continue;
      const reached = i < active || (i === active && local > 0.72);
      const target = reached ? 1 : 0;
      const lit = (card.userData.lit = THREE.MathUtils.damp(card.userData.lit ?? 0, target, 6, d));
      const here = (card.userData.here = THREE.MathUtils.damp(card.userData.here ?? 0, i === active && reached ? 1 : 0, 6, d));
      mat.card[i].color.copy(OFF).lerp(ON, lit);
      mat.card[i].emissiveIntensity = 0.42 * lit;
      mat.face[i].opacity = 0.45 + 0.55 * lit;
      card.position.y = top(i) + CARD_H / 2 + 0.12 + here * 0.1;
      card.position.z = -0.25 + here * 0.34;

      const p = clamp01((now - flipAt.current - i * 0.09) / 0.7);
      card.rotation.y = -0.1 + (p < 1 ? ease(p) * Math.PI * 2 : 0);
      if (p > 0.5 && mat.face[i].map !== faces[i].map) {
        mat.face[i].map = faces[i].map;
        mat.face[i].needsUpdate = true;
      }
    }

    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, 0.05 + pointer.x * 0.045, 3, d);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -pointer.y * 0.02, 3, d);
    }

    // Always show the four cards, whatever the shape of the canvas.
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    const needW = PITCH * 4 + 0.7;
    const needH = 3.72;
    const half = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const dist = Math.max(needH / (2 * half), needW / (2 * half * aspect)) + 1.2;
    cam.position.set(-1.1, 2.2 + dist * 0.09, dist);
    cam.lookAt(0, 1.18, 0);

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={root}>
      {[0, 1, 2, 3].map((i) => (
        <group key={i}>
          <mesh geometry={geo.step[i]} material={mat.step[i]} position={[x(i), top(i) - (3 + top(i)) / 2, 0]} receiveShadow castShadow />
          <mesh geometry={geo.foot} material={mat.foot} position={[x(i), top(i) + 0.05, -0.2]} receiveShadow />
          <group ref={(el) => (cards.current[i] = el)} position={[x(i), top(i) + CARD_H / 2 + 0.12, -0.25]} rotation={[-0.03, -0.1, 0]}>
            <mesh geometry={geo.card} material={mat.card[i]} castShadow receiveShadow />
            <mesh geometry={geo.face} material={mat.face[i]} position={[0, 0, 0.0655]} />
          </group>
        </group>
      ))}
      <mesh geometry={geo.tube} material={mat.dim} />
      <mesh geometry={geo.bright} material={mat.bright} scale={[1, 1.0005, 1.003]} />
      <group ref={packet}>
        <mesh geometry={geo.packet} material={mat.bright} />
        <pointLight color="#4fe3f7" intensity={2.2} distance={2.4} decay={2} position={[0, 0.25, 0.2]} />
      </group>
    </group>
  );
}

interface SceneInnerProps {
  workflow: Workflow;
  clockRef: MutableRefObject<number>;
  paused: boolean;
  onStep: (i: number) => void;
  onReady: () => void;
}

export default function WorkflowScene(props: SceneInnerProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const active = useRenderActive(wrap);
  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas shadows frameloop={active ? "always" : "never"} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true, powerPreference: "low-power", toneMapping: THREE.NeutralToneMapping }} camera={{ fov: 24, near: 1, far: 60, position: [0, 3, 13] }} aria-hidden="true">
        <hemisphereLight args={["#cfe3ff", "#0a1f42", 1.15]} />
        <directionalLight position={[-4.5, 8, 7]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={6} shadow-camera-bottom={-3} shadow-radius={5} shadow-bias={-0.0004} />
        <directionalLight position={[7, 3, 3]} intensity={0.7} color="#5fd9ef" />
        <Stairs {...props} />
      </Canvas>
    </div>
  );
}
