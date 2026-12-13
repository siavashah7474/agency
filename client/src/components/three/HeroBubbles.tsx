import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useRenderActive } from "./gate";
import { makeBubbleGeometry } from "./shapes";

// Home hero: chat bubbles drifting in soft light, a quiet picture of "every message
// answered". All shapes are drawn here in code. Loaded lazily by HeroBubblesLayer.

const BASE_WIDTH = 14.3; // visible width at z = 0 on a typical desktop hero, in world units
const BASE_HEIGHT = 7.6;

// Brand colours from index.css: secondary (221 91% 60%), accent (188 95% 42%), primary (215 77% 20%).
const PALETTE = {
  white: { body: "#ffffff", dot: "#3b7bf6" },
  mist: { body: "#dfe9ff", dot: "#3b7bf6" },
  blue: { body: "#3b7bf6", dot: "#ffffff" },
  cyan: { body: "#13b4d4", dot: "#ffffff" },
} as const;
type Tone = keyof typeof PALETTE;

interface BubbleDef {
  x: number;
  y: number;
  z: number;
  s: number;
  tone: Tone;
  dots?: boolean;
  flip?: boolean;
}

// Hand-placed so the bubbles sit in the open space around the headline and the hero card.
const BUBBLES: BubbleDef[] = [
  { x: -6.2, y: 2.7, z: -2, s: 0.7, tone: "white", dots: true },
  { x: -3.6, y: -3.0, z: -1, s: 0.55, tone: "mist" },
  { x: -0.7, y: 3.2, z: -3, s: 0.6, tone: "cyan" },
  { x: 0.5, y: -3.0, z: 0, s: 0.5, tone: "white", dots: true, flip: true },
  { x: 2.7, y: 3.1, z: -1, s: 0.8, tone: "blue", dots: true, flip: true },
  { x: 6.2, y: 2.3, z: -0.5, s: 0.9, tone: "white", dots: true },
  { x: 6.7, y: -1.2, z: -2, s: 0.7, tone: "cyan", flip: true },
  { x: 4.9, y: -3.1, z: 0.5, s: 0.6, tone: "mist", dots: true },
  { x: 3.9, y: 0.5, z: -5, s: 1.0, tone: "mist", flip: true },
  { x: 7.6, y: 0.6, z: 1, s: 0.5, tone: "blue" },
];
// Phones: three small bubbles peeking in from the corners of the first screen, so they
// frame the headline instead of sitting behind it. x and y are fractions of half the view.
const LITE_BUBBLES: BubbleDef[] = [
  { x: 0.8, y: 0.88, z: 0, s: 0.4, tone: "blue", dots: true, flip: true },
  { x: -0.9, y: 0.9, z: -1, s: 0.28, tone: "cyan" },
  { x: 1.04, y: -0.3, z: -1, s: 0.32, tone: "white", dots: true, flip: true },
];

const FRONT_Z = 0.17; // front face of the centred slab, where the typing dots sit

function Bubble({ def, index, geometry, dotGeometry, materials, spread }: {
  def: BubbleDef;
  index: number;
  geometry: THREE.BufferGeometry;
  dotGeometry: THREE.BufferGeometry;
  materials: Record<Tone, { body: THREE.Material; dot: THREE.Material }>;
  spread: { x: number; y: number; size: number };
}) {
  const group = useRef<THREE.Group>(null);
  const dots = useRef<(THREE.Mesh | null)[]>([]);
  const phase = index * 1.37;
  const speed = 0.35 + (index % 4) * 0.07;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const g = group.current;
    if (!g) return;
    g.position.y = def.y * spread.y + Math.sin(t * speed + phase) * 0.18;
    g.position.x = def.x * spread.x + Math.cos(t * speed * 0.6 + phase) * 0.08;
    g.rotation.y = Math.sin(t * 0.3 + phase) * 0.35;
    g.rotation.x = Math.cos(t * 0.25 + phase) * 0.12;
    g.rotation.z = Math.sin(t * 0.2 + phase) * 0.05;
    // "typing…": the three dots rise in turn
    dots.current.forEach((d, i) => {
      if (!d) return;
      const k = Math.max(0, Math.sin(t * 4 - i * 0.9 + phase));
      d.position.z = FRONT_Z + 0.02 + k * 0.05;
      d.scale.setScalar(1 + k * 0.25);
    });
  });

  const tone = materials[def.tone];
  const size = def.s * spread.size;
  return (
    <group ref={group} position={[def.x * spread.x, def.y * spread.y, def.z]} scale={[def.flip ? -size : size, size, size]}>
      <mesh geometry={geometry} material={tone.body} />
      {def.dots &&
        [-0.36, 0, 0.36].map((x, i) => (
          <mesh
            key={x}
            ref={(m) => (dots.current[i] = m)}
            geometry={dotGeometry}
            material={tone.dot}
            position={[x, 0.02, FRONT_Z + 0.02]}
          />
        ))}
    </group>
  );
}

// Moves the camera a little toward the pointer, for depth without demanding attention.
function Parallax() {
  const { camera } = useThree();
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 0.9;
      target.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame(() => {
    camera.position.x += (target.current.x - camera.position.x) * 0.03;
    camera.position.y += (target.current.y - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady?.();
  });
  return null;
}

function Scene({ lite, onReady }: { lite: boolean; onReady?: () => void }) {
  const { viewport } = useThree();
  const geometry = useMemo(makeBubbleGeometry, []);
  const dotGeometry = useMemo(() => new THREE.SphereGeometry(0.11, 16, 12), []);
  const materials = useMemo(() => {
    const out = {} as Record<Tone, { body: THREE.Material; dot: THREE.Material }>;
    for (const [tone, c] of Object.entries(PALETTE) as [Tone, (typeof PALETTE)[Tone]][]) {
      out[tone] = {
        body: lite
          ? new THREE.MeshStandardMaterial({ color: c.body, roughness: 0.35, metalness: 0 })
          : new THREE.MeshPhysicalMaterial({ color: c.body, roughness: 0.28, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.25 }),
        dot: new THREE.MeshStandardMaterial({ color: c.dot, roughness: 0.4 }),
      };
    }
    return out;
  }, [lite]);
  useEffect(
    () => () => {
      geometry.dispose();
      dotGeometry.dispose();
      Object.values(materials).forEach((m) => {
        m.body.dispose();
        m.dot.dispose();
      });
    },
    [geometry, dotGeometry, materials],
  );

  // Spread the hand-placed layout over whatever the hero's shape is; keep bubbles legible on narrow screens.
  const viewAtZero = viewport.getCurrentViewport(undefined, new THREE.Vector3(0, 0, 0));
  const spread = lite
    ? { x: viewAtZero.width / 2, y: viewAtZero.height / 2, size: 1 }
    : {
        x: viewAtZero.width / BASE_WIDTH,
        y: viewAtZero.height / BASE_HEIGHT,
        size: THREE.MathUtils.clamp(viewAtZero.width / BASE_WIDTH, 0.62, 1.1),
      };
  const list = lite ? LITE_BUBBLES : BUBBLES;

  return (
    <>
      <hemisphereLight args={["#eaf2ff", "#c7d6f2", 1.1]} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} />
      <directionalLight position={[-6, -2, 4]} intensity={0.4} color="#bfe9ff" />
      {list.map((def, i) => (
        <Bubble key={i} def={def} index={i} geometry={geometry} dotGeometry={dotGeometry} materials={materials} spread={spread} />
      ))}
      {!lite && <Parallax />}
      <ReadySignal onReady={onReady} />
    </>
  );
}

export default function HeroBubbles({ lite = false, onReady }: { lite?: boolean; onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  // Stop drawing when the hero is scrolled away or the tab is hidden.
  const active = useRenderActive(wrap);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 12], fov: 35, near: 0.1, far: 50 }}
        style={{ pointerEvents: "none" }}
      >
        <Scene lite={lite} onReady={onReady} />
      </Canvas>
    </div>
  );
}
