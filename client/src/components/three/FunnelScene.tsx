import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeRoundedSlab } from "./shapes";

// Ads: three blank ad cards at the top, a funnel of rings, and a calendar with a check at the
// bottom. Dots drop from the cards through the rings and land on the calendar. No numbers.
// The flat drawing is FunnelFallback.

const CARDS = [-1.25, 0, 1.25];
const RINGS = [
  { y: 0.75, r: 1.05 },
  { y: 0.05, r: 0.72 },
  { y: -0.6, r: 0.42 },
];
const CAL_Y = -1.35;
const DOTS = 9;
const FALL = 2.6;
const EVERY = 0.62;
const LOOP = DOTS * EVERY;

function Funnel({ lite }: { lite: boolean }) {
  const root = useRef<THREE.Group>(null);
  const dots = useRef<(THREE.Mesh | null)[]>([]);
  const check = useRef<THREE.Group>(null);
  const cards = useRef<(THREE.Group | null)[]>([]);

  const geo = useMemo(
    () => ({
      card: makeRoundedSlab(0.95, 0.66, 0.08, 0.04, 0.02),
      image: makeRoundedSlab(0.79, 0.3, 0.05, 0.01, 0),
      line: new THREE.BoxGeometry(0.5, 0.05, 0.01),
      rings: RINGS.map((r) => new THREE.TorusGeometry(r.r, 0.035, 12, 64)),
      dot: new THREE.SphereGeometry(0.09, 16, 12),
      cal: makeRoundedSlab(0.82, 0.64, 0.08, 0.06, 0.02),
      calTop: makeRoundedSlab(0.82, 0.16, 0.05, 0.065, 0),
      tick: new THREE.BoxGeometry(0.1, 0.05, 0.04),
    }),
    [],
  );
  const mat = useMemo(() => {
    const M = THREE.MeshStandardMaterial;
    return {
      card: new M({ color: "#ffffff", roughness: 0.5 }),
      image: new M({ color: "#bfd3fb", roughness: 0.6 }),
      line: new M({ color: "#cbd5e1", roughness: 0.7 }),
      ring: new M({ color: "#5b8ef7", emissive: new THREE.Color("#3b7bf6"), emissiveIntensity: 0.45, roughness: 0.35 }),
      dot: new M({ color: "#13b4d4", emissive: new THREE.Color("#13b4d4"), emissiveIntensity: 0.35, roughness: 0.3 }),
      cal: new M({ color: "#f8fafc", roughness: 0.5 }),
      calTop: new M({ color: "#0f2a52", roughness: 0.5 }),
      tick: new M({ color: "#16a34a", roughness: 0.4 }),
    };
  }, []);
  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => (Array.isArray(g) ? g.forEach((x) => x.dispose()) : g.dispose()));
      Object.values(mat).forEach((m) => m.dispose());
    },
    [geo, mat],
  );

  // each dot falls from one of the cards, spirals down through the rings, lands on the calendar
  const path = useMemo(
    () =>
      Array.from({ length: DOTS }, (_, i) => {
        const x0 = CARDS[i % CARDS.length];
        const twist = (i % 2 ? 1 : -1) * 0.9;
        const pts = [
          new THREE.Vector3(x0, 1.45, 0.1),
          new THREE.Vector3(Math.sin(twist) * RINGS[0].r * 0.55, RINGS[0].y, Math.cos(twist) * RINGS[0].r * 0.3),
          new THREE.Vector3(Math.sin(twist + 2) * RINGS[1].r * 0.45, RINGS[1].y, Math.cos(twist + 2) * RINGS[1].r * 0.3),
          new THREE.Vector3(Math.sin(twist + 4) * RINGS[2].r * 0.3, RINGS[2].y, 0.1),
          new THREE.Vector3(0, CAL_Y + 0.1, 0.2),
        ];
        return new THREE.CatmullRomCurve3(pts);
      }),
    [],
  );

  useFrame(({ clock }) => {
    const e = clock.getElapsedTime();
    if (root.current) root.current.rotation.y = Math.sin(e * 0.3) * 0.18;
    let landed = 99;
    for (let i = 0; i < DOTS; i++) {
      const d = dots.current[i];
      if (!d) continue;
      const u = (((e - i * EVERY) % LOOP) + LOOP) % LOOP / FALL;
      d.visible = e > i * EVERY && u < 1;
      if (d.visible) {
        path[i].getPoint(u * u * (3 - 2 * u) * 0.98 + 0.01, d.position);
        d.scale.setScalar(u > 0.9 ? (1 - u) * 10 : Math.min(1, u * 8));
      }
      const since = (u - 1) * FALL;
      if (e > i * EVERY + FALL && since >= 0 && since < landed) landed = since;
    }
    // the check pops each time a dot lands
    if (check.current) check.current.scale.setScalar(1 + Math.max(0, 0.3 - landed) * 0.9);
    cards.current.forEach((c, i) => {
      if (c) c.position.y = 1.72 + Math.sin(e * 0.9 + i * 1.7) * 0.04;
    });
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#d5e2f7", 1.6]} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      <group ref={root}>
        {CARDS.map((x, i) => (
          <group key={x} ref={(g) => (cards.current[i] = g)} position={[x, 1.72, 0]}>
            <mesh geometry={geo.card} material={mat.card} />
            <mesh geometry={geo.image} material={mat.image} position={[0, 0.1, 0.045]} />
            <mesh geometry={geo.line} material={mat.line} position={[-0.14, -0.16, 0.045]} />
          </group>
        ))}
        {RINGS.map((r, i) => (
          <mesh key={r.y} geometry={geo.rings[i]} material={mat.ring} position={[0, r.y, 0]} rotation={[Math.PI / 2 - 0.35, 0, 0]} />
        ))}
        {Array.from({ length: lite ? 6 : DOTS }, (_, i) => (
          <mesh key={i} ref={(m) => (dots.current[i] = m)} geometry={geo.dot} material={mat.dot} visible={false} />
        ))}
        <group position={[0, CAL_Y, 0]}>
          <mesh geometry={geo.cal} material={mat.cal} />
          <mesh geometry={geo.calTop} material={mat.calTop} position={[0, 0.25, 0.01]} />
          <group ref={check} position={[0, -0.07, 0.07]}>
            <mesh geometry={geo.tick} material={mat.tick} position={[-0.07, -0.02, 0]} rotation={[0, 0, -0.8]} scale={[1.1, 1, 1]} />
            <mesh geometry={geo.tick} material={mat.tick} position={[0.06, 0.04, 0]} rotation={[0, 0, 0.9]} scale={[2, 1, 1]} />
          </group>
        </group>
      </group>
    </>
  );
}

export default function FunnelScene({ lite = false, onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0.15, 7.4], fov: 34, near: 0.1, far: 30 }} onReady={onReady}>
      <Funnel lite={lite} />
    </SceneCanvas>
  );
}
