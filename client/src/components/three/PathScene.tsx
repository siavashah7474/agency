import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { OFFERINGS } from "@/data/offeringsData";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";

// /systems hero: the customer's path as a 3D track. Five stops in the page's order; services
// are rings and AI systems are solid, like the legend under the flat path. A light travels the
// path and each stop lights up as it passes. Desktop only: phones keep the flat list.

const STOPS = [
  new THREE.Vector3(-3.1, -0.7, 0),
  new THREE.Vector3(-1.55, 0.35, -0.5),
  new THREE.Vector3(0, -0.25, 0.25),
  new THREE.Vector3(1.55, 0.55, -0.35),
  new THREE.Vector3(3.1, 0.05, 0.1),
];
const TRAVEL = 6.5; // seconds from the first stop to the last
const LOOP = 8.5;

function Path() {
  const root = useRef<THREE.Group>(null);
  const light = useRef<THREE.Group>(null);
  const halos = useRef<(THREE.Mesh | null)[]>([]);
  const nodes = useRef<(THREE.Group | null)[]>([]);
  const kinds = OFFERINGS.map((o) => o.kind);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(STOPS, false, "catmullrom", 0.5), []);
  const geo = useMemo(
    () => ({
      tube: new THREE.TubeGeometry(curve, 160, 0.034, 8, false),
      ball: new THREE.SphereGeometry(0.21, 28, 20),
      ring: new THREE.TorusGeometry(0.21, 0.045, 12, 40),
      halo: new THREE.TorusGeometry(0.36, 0.02, 8, 48),
      spark: new THREE.SphereGeometry(0.085, 20, 14),
      glow: new THREE.SphereGeometry(0.2, 20, 14),
    }),
    [curve],
  );
  const mat = useMemo(
    () => ({
      tube: new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.6 }),
      navy: new THREE.MeshPhysicalMaterial({ color: "#0f172a", roughness: 0.3, clearcoat: 0.6 }),
      white: new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.3, clearcoat: 0.6 }),
      halo: STOPS.map(() => new THREE.MeshBasicMaterial({ color: "#3b7bf6", transparent: true, opacity: 0, depthWrite: false })),
      spark: new THREE.MeshStandardMaterial({ color: "#3b7bf6", emissive: "#3b7bf6", emissiveIntensity: 1.2 }),
      glow: new THREE.MeshBasicMaterial({ color: "#7aa7ff", transparent: true, opacity: 0.25, depthWrite: false }),
    }),
    [],
  );
  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(mat).forEach((m) => (Array.isArray(m) ? m.forEach((x) => x.dispose()) : m.dispose()));
    },
    [geo, mat],
  );

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const t = elapsed % LOOP;
    const u = Math.min(1, t / TRAVEL);
    const fadeOut = THREE.MathUtils.clamp((LOOP - t) / 0.6, 0, 1);
    if (root.current) {
      root.current.rotation.y = Math.sin(elapsed * 0.25) * 0.12;
      root.current.rotation.x = 0.18 + Math.sin(elapsed * 0.2) * 0.04;
    }
    if (light.current) {
      light.current.position.copy(curve.getPoint(u));
      light.current.scale.setScalar(fadeOut * Math.min(1, t / 0.4));
    }
    STOPS.forEach((_, i) => {
      const reached = u >= i / (STOPS.length - 1) - 0.002;
      const since = reached ? t - (TRAVEL * i) / (STOPS.length - 1) : 0;
      const pop = reached ? Math.min(1, since / 0.35) : 0;
      const halo = halos.current[i];
      if (halo) {
        halo.scale.setScalar(0.7 + pop * 0.3 + Math.max(0, 0.25 - since) * 1.2);
        mat.halo[i].opacity = pop * 0.8 * fadeOut;
      }
      const node = nodes.current[i];
      if (node) node.scale.setScalar(1 + (reached ? Math.max(0, 0.35 - since) : 0) * 0.8);
    });
  });

  return (
    <>
      <hemisphereLight args={["#eaf2ff", "#c7d6f2", 1.1]} />
      <directionalLight position={[3, 5, 6]} intensity={1.5} />
      <group ref={root}>
        <mesh geometry={geo.tube} material={mat.tube} />
        {STOPS.map((p, i) => (
          <group key={i} position={p}>
            <group ref={(g) => (nodes.current[i] = g)}>
              {kinds[i] === "service" ? (
                <>
                  <mesh geometry={geo.ball} material={mat.white} scale={0.85} />
                  <mesh geometry={geo.ring} material={mat.navy} />
                </>
              ) : (
                <mesh geometry={geo.ball} material={mat.navy} />
              )}
            </group>
            <mesh ref={(m) => (halos.current[i] = m)} geometry={geo.halo} material={mat.halo[i]} />
          </group>
        ))}
        <group ref={light}>
          <mesh geometry={geo.spark} material={mat.spark} />
          <mesh geometry={geo.glow} material={mat.glow} />
        </group>
      </group>
    </>
  );
}

export default function PathScene({ onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0.3, 6.6], fov: 34, near: 0.1, far: 30 }} onReady={onReady}>
      <Path />
    </SceneCanvas>
  );
}
