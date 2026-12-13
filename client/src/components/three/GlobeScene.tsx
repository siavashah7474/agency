import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeBubbleGeometry } from "./shapes";

// WhatsApp AI hero, behind the chat mockup: a slowly turning dotted globe with message bubbles
// circling it (the page says it replies in many languages). Blank bubbles, no words.

const R = 3.3;
const BUBBLES = [
  { tilt: 0.35, speed: 0.32, phase: 0, r: 3.7, color: "#25d366" },
  { tilt: -0.5, speed: 0.26, phase: 2.1, r: 3.8, color: "#dbe3ee" },
  { tilt: 1.1, speed: 0.22, phase: 4.2, r: 3.65, color: "#13b4d4" },
  { tilt: -1.25, speed: 0.29, phase: 1.1, r: 3.75, color: "#dbe3ee" },
  { tilt: 0.8, speed: 0.24, phase: 3.3, r: 3.85, color: "#25d366" },
];

function fibonacciSphere(n: number, r: number): Float32Array {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    out[i * 3] = Math.cos(th) * rad * r;
    out[i * 3 + 1] = y * r;
    out[i * 3 + 2] = Math.sin(th) * rad * r;
  }
  return out;
}

function Globe({ lite }: { lite: boolean }) {
  const globe = useRef<THREE.Group>(null);
  const bubbles = useRef<(THREE.Group | null)[]>([]);
  const list = lite ? BUBBLES.slice(0, 3) : BUBBLES;

  const geo = useMemo(() => {
    const dots = new THREE.BufferGeometry();
    dots.setAttribute("position", new THREE.BufferAttribute(fibonacciSphere(lite ? 900 : 1800, R), 3));
    return {
      dots,
      // an invisible inner sphere: it writes depth only, hiding the dots on the far side
      core: new THREE.SphereGeometry(R * 0.985, 48, 32),
      bubble: makeBubbleGeometry(),
    };
  }, [lite]);
  const mat = useMemo(
    () => ({
      dots: new THREE.PointsMaterial({ color: "#3b7bf6", size: lite ? 0.06 : 0.05, transparent: true, opacity: 0.85 }),
      core: new THREE.MeshBasicMaterial({ colorWrite: false }),
      bubbles: BUBBLES.map((b) => new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.4 })),
    }),
    [lite],
  );
  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      mat.dots.dispose();
      mat.core.dispose();
      mat.bubbles.forEach((m) => m.dispose());
    },
    [geo, mat],
  );

  const axis = useMemo(() => new THREE.Vector3(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock, camera }) => {
    const e = clock.getElapsedTime();
    if (globe.current) globe.current.rotation.y = e * 0.12;
    list.forEach((b, i) => {
      const g = bubbles.current[i];
      if (!g) return;
      const a = e * b.speed + b.phase;
      // a circle in the xz plane, tilted around x by the bubble's own angle
      p.set(Math.cos(a) * b.r, 0, Math.sin(a) * b.r);
      axis.set(1, 0, 0);
      p.applyAxisAngle(axis, b.tilt);
      g.position.copy(p);
      g.quaternion.copy(camera.quaternion);
      // smaller when behind the globe
      g.scale.setScalar(0.4 + (p.z / b.r) * 0.08);
    });
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#d5e2f7", 1.5]} />
      <directionalLight position={[3, 4, 6]} intensity={1.3} />
      <group rotation={[0.35, 0, -0.2]}>
        <group ref={globe}>
          <points geometry={geo.dots} material={mat.dots} />
        </group>
        <mesh geometry={geo.core} material={mat.core} renderOrder={-1} />
      </group>
      {list.map((b, i) => (
        <group key={i} ref={(g) => (bubbles.current[i] = g)}>
          <mesh geometry={geo.bubble} material={mat.bubbles[i]} />
        </group>
      ))}
    </>
  );
}

export default function GlobeScene({ lite = false, onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 12], fov: 40, near: 0.1, far: 40 }} onReady={onReady}>
      <Globe lite={lite} />
    </SceneCanvas>
  );
}
