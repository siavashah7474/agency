import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeBubbleGeometry } from "./shapes";

// Founder page, behind the portrait: two tilted orbits with five blank message bubbles
// circling the photo (the page says he works in five languages). The canvas is a little
// larger than the photo, so the bubbles show where they pass beside it. No words, no flags.

const ORBITS = [
  { tilt: 1.2, roll: 0.42 },
  { tilt: 1.25, roll: -0.5 },
];
const BUBBLES = [
  { orbit: 0, phase: 0, speed: 0.34, color: "#3b7bf6" },
  { orbit: 0, phase: 2.5, speed: 0.34, color: "#13b4d4" },
  { orbit: 0, phase: 4.6, speed: 0.34, color: "#25d366" },
  { orbit: 1, phase: 1.2, speed: -0.28, color: "#0f2a52" },
  { orbit: 1, phase: 4.1, speed: -0.28, color: "#7aa7ff" },
];

function Orbits({ lite }: { lite: boolean }) {
  const bubbles = useRef<(THREE.Group | null)[]>([]);
  const { viewport, camera } = useThree();
  const view = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
  // reach almost to the canvas edge at the sides, where the photo does not cover it
  const radius = view.width / 2 - (lite ? 0.28 : 0.4);
  const size = lite ? 0.22 : 0.36;

  const geo = useMemo(
    () => ({
      ring: new THREE.TorusGeometry(1, 0.008, 8, 160),
      bubble: makeBubbleGeometry(),
    }),
    [],
  );
  const mat = useMemo(
    () => ({
      ring: new THREE.MeshBasicMaterial({ color: "#3b7bf6", transparent: true, opacity: 0.35 }),
      bubbles: BUBBLES.map((b) => new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.4 })),
    }),
    [],
  );
  useEffect(
    () => () => {
      geo.ring.dispose();
      geo.bubble.dispose();
      mat.ring.dispose();
      mat.bubbles.forEach((m) => m.dispose());
    },
    [geo, mat],
  );

  // each orbit: a circle in the xz plane, tipped up by `tilt` and turned by `roll`
  const frames = useMemo(
    () => ORBITS.map((o) => new THREE.Euler(o.tilt, 0, o.roll, "ZXY")),
    [],
  );
  const p = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const e = clock.getElapsedTime();
    BUBBLES.forEach((b, i) => {
      const g = bubbles.current[i];
      if (!g) return;
      const a = e * b.speed + b.phase;
      p.set(Math.cos(a) * radius, 0, Math.sin(a) * radius).applyEuler(frames[b.orbit]);
      g.position.copy(p);
      g.quaternion.copy(camera.quaternion);
      g.scale.setScalar(size * (1 + (p.z / radius) * 0.15));
    });
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#d5e2f7", 1.6]} />
      <directionalLight position={[3, 4, 6]} intensity={1.3} />
      {ORBITS.map((o, i) => (
        // the torus lies in the xy plane; turn it into the xz plane first, then tip it
        <group key={i} rotation={frames[i]}>
          <mesh geometry={geo.ring} material={mat.ring} rotation={[Math.PI / 2, 0, 0]} scale={radius} />
        </group>
      ))}
      {BUBBLES.map((b, i) => (
        <group key={i} ref={(g) => (bubbles.current[i] = g)}>
          <mesh geometry={geo.bubble} material={mat.bubbles[i]} />
        </group>
      ))}
    </>
  );
}

export default function OrbitScene({ lite = false, onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 10], fov: 40, near: 0.1, far: 40 }} onReady={onReady}>
      <Orbits lite={lite} />
    </SceneCanvas>
  );
}
