import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeArch } from "./shapes";

// About hero: an abstract map of canal rings (rings open to the north, the way a canal belt
// does) with a map pin dropping onto the centre and a ripple on landing. Drawn in code; it is
// not a real map.

const RINGS = [0.75, 1.2, 1.65, 2.1, 2.55];
const SPOKES = 7;
const LOOP = 5;
const GAP = 0.5; // half the opening at the north, in radians
const A0 = Math.PI / 2 + GAP;
const A1 = Math.PI / 2 + Math.PI * 2 - GAP;

function Map({ lite }: { lite: boolean }) {
  const map = useRef<THREE.Group>(null);
  const pin = useRef<THREE.Group>(null);
  const ripple = useRef<THREE.Mesh>(null);
  const { viewport, camera } = useThree();
  const view = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
  // desktop: to the right of the heading; phone: tucked into the top right corner
  const pos: [number, number, number] = lite ? [view.width * 0.38, view.height * 0.39, -1] : [view.width * 0.37, -view.height * 0.06, 0];
  const scale = lite ? 0.34 : Math.min(0.6, view.width / 26);

  const geo = useMemo(
    () => ({
      // rings round the centre, open at the top (north)
      rings: RINGS.map((r) => makeArch(r + 0.05, r - 0.05, A0, A1, 0.04)),
      spoke: new THREE.BoxGeometry(0.05, 2.0, 0.03),
      water: new THREE.CircleGeometry(0.45, 48),
      head: new THREE.SphereGeometry(0.26, 28, 20),
      dot: new THREE.SphereGeometry(0.1, 16, 12),
      tip: new THREE.ConeGeometry(0.2, 0.5, 28, 1).rotateX(Math.PI),
      ripple: new THREE.RingGeometry(0.2, 0.26, 48),
    }),
    [],
  );
  const mat = useMemo(
    () => ({
      ring: new THREE.MeshBasicMaterial({ color: "#3b82f6", transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }),
      spoke: new THREE.MeshBasicMaterial({ color: "#64748b", transparent: true, opacity: 0.35, depthWrite: false }),
      water: new THREE.MeshBasicMaterial({ color: "#1d4ed8", transparent: true, opacity: 0.25, depthWrite: false, side: THREE.DoubleSide }),
      pin: new THREE.MeshStandardMaterial({ color: "#3b7bf6", roughness: 0.35, emissive: new THREE.Color("#1d4ed8"), emissiveIntensity: 0.25 }),
      dot: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.4 }),
      ripple: new THREE.MeshBasicMaterial({ color: "#7aa7ff", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
    }),
    [],
  );
  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => (Array.isArray(g) ? g.forEach((x) => x.dispose()) : g.dispose()));
      Object.values(mat).forEach((m) => m.dispose());
    },
    [geo, mat],
  );

  useFrame(({ clock }) => {
    const e = clock.getElapsedTime();
    const t = e % LOOP;
    if (map.current) map.current.rotation.z = Math.sin(e * 0.15) * 0.08;
    // drop with a small bounce, rest, then lift and drop again
    const drop = Math.min(1, t / 0.7);
    const bounce = t < 0.7 ? (1 - drop * drop) * 1.6 : Math.abs(Math.sin((t - 0.7) * 7)) * Math.exp(-(t - 0.7) * 5) * 0.25;
    const lift = t > LOOP - 0.6 ? ((t - (LOOP - 0.6)) / 0.6) ** 2 * 1.6 : 0;
    if (pin.current) {
      pin.current.position.y = 0.23 + bounce + lift;
      pin.current.rotation.y = e * 0.8;
    }
    const since = t - 0.7;
    if (ripple.current) {
      const k = since > 0 ? Math.min(1, since / 1.6) : 0;
      ripple.current.scale.setScalar(1 + k * 6);
      mat.ripple.opacity = since > 0 ? (1 - k) * 0.7 : 0;
    }
  });

  return (
    <group position={pos} scale={scale}>
      <hemisphereLight args={["#dbeafe", "#0f172a", 1.5]} />
      <directionalLight position={[2, 4, 6]} intensity={1.3} />
      {/* the map lies on the ground, seen from above at an angle */}
      <group ref={map} rotation={[-1.05, 0, 0]}>
        <mesh geometry={geo.water} material={mat.water} />
        {RINGS.slice(0, lite ? 4 : RINGS.length).map((r, i) => (
          <mesh key={r} geometry={geo.rings[i]} material={mat.ring} />
        ))}
        {Array.from({ length: SPOKES }, (_, i) => {
          const a = A0 + 0.15 + (i / (SPOKES - 1)) * (A1 - A0 - 0.3);
          return <mesh key={i} geometry={geo.spoke} material={mat.spoke} position={[Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0]} rotation={[0, 0, a + Math.PI / 2]} />;
        })}
        <mesh ref={ripple} geometry={geo.ripple} material={mat.ripple} position={[0, 0, 0.02]} />
      </group>
      {/* the pin stands upright over the centre of the rings */}
      <group ref={pin} position={[0, 0.23, 0]}>
        <mesh geometry={geo.head} material={mat.pin} position={[0, 0.3, 0]} />
        <mesh geometry={geo.dot} material={mat.dot} position={[0, 0.3, 0.2]} />
        <mesh geometry={geo.tip} material={mat.pin} position={[0, 0.02, 0]} />
      </group>
    </group>
  );
}

export default function MapPinScene({ lite = false, onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 9], fov: 38, near: 0.1, far: 40 }} onReady={onReady}>
      <Map lite={lite} />
    </SceneCanvas>
  );
}
