import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeBubbleGeometry, makeRoundedSlab } from "./shapes";

// Clinics: an appointment calendar. Message bubbles fly in one at a time and each one books
// a slot, which turns blue. Shapes drawn here; the flat drawing is CalendarFallback.

const COLS = 5;
const ROWS = 3;
const BOOKINGS: [number, number][] = [
  [0, 1],
  [2, 0],
  [1, 2],
  [3, 1],
  [4, 0],
  [2, 2],
];
const FIRST = 0.6;
const EVERY = 1.1;
const FLIGHT = 0.6;
const LOOP = FIRST + BOOKINGS.length * EVERY + 2.2;
const FREE = new THREE.Color("#dbe3ee");
const BOOKED = new THREE.Color("#3b7bf6");

const slotPos = (c: number, r: number) => new THREE.Vector3(-1.12 + c * 0.56, 0.28 - r * 0.5, 0.1);

function Calendar({ lite }: { lite: boolean }) {
  const root = useRef<THREE.Group>(null);
  const bubble = useRef<THREE.Group>(null);
  const tiles = useRef<(THREE.Mesh | null)[]>([]);

  const geo = useMemo(
    () => ({
      card: makeRoundedSlab(3.3, 2.55, 0.2, 0.1, 0.04),
      header: makeRoundedSlab(3.06, 0.42, 0.12, 0.02, 0),
      tile: makeRoundedSlab(0.46, 0.38, 0.08, 0.03, 0),
      ring: new THREE.TorusGeometry(0.13, 0.03, 10, 28).rotateY(Math.PI / 2),
      bubble: makeBubbleGeometry(),
    }),
    [],
  );
  const mat = useMemo(() => {
    const Card = lite ? THREE.MeshStandardMaterial : THREE.MeshPhysicalMaterial;
    return {
      card: new Card({ color: "#f8fafc", roughness: 0.45, ...(lite ? {} : { clearcoat: 0.5 }) }),
      header: new THREE.MeshStandardMaterial({ color: "#0f2a52", roughness: 0.5 }),
      ring: new THREE.MeshStandardMaterial({ color: "#94a3b8", roughness: 0.3, metalness: 0.6 }),
      bubble: new THREE.MeshStandardMaterial({ color: "#13b4d4", roughness: 0.35 }),
      tiles: Array.from({ length: COLS * ROWS }, () => new THREE.MeshStandardMaterial({ color: FREE.clone(), roughness: 0.5 })),
    };
  }, [lite]);
  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(mat).forEach((m) => (Array.isArray(m) ? m.forEach((x) => x.dispose()) : m.dispose()));
    },
    [geo, mat],
  );

  const from = useMemo(() => new THREE.Vector3(2.2, 1.5, 1.2), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const t = elapsed % LOOP;
    const reset = THREE.MathUtils.clamp((LOOP - t) / 0.7, 0, 1);
    if (root.current) {
      root.current.rotation.y = -0.28 + Math.sin(elapsed * 0.35) * 0.12;
      root.current.rotation.x = -0.08 + Math.sin(elapsed * 0.27) * 0.04;
    }
    let flying = false;
    BOOKINGS.forEach(([c, r], k) => {
      const start = FIRST + k * EVERY;
      const landed = t - (start + FLIGHT);
      const tile = tiles.current[r * COLS + c];
      const m = mat.tiles[r * COLS + c];
      const lit = landed > 0 ? Math.min(1, landed / 0.25) * reset : 0;
      m.color.copy(FREE).lerp(BOOKED, lit);
      if (tile) tile.position.z = slotPos(c, r).z + (landed > 0 && landed < 0.35 ? Math.sin((landed / 0.35) * Math.PI) * 0.12 : 0);
      if (t >= start && t < start + FLIGHT && bubble.current) {
        flying = true;
        const u = (t - start) / FLIGHT;
        const e = u * u * (3 - 2 * u);
        tmp.copy(from).lerp(slotPos(c, r), e);
        tmp.y += Math.sin(u * Math.PI) * 0.4;
        bubble.current.position.copy(tmp);
        bubble.current.scale.setScalar(0.32 * (1 - e * 0.7));
      }
    });
    if (bubble.current) bubble.current.visible = flying;
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#d5e2f7", 1.7]} />
      <directionalLight position={[3, 5, 6]} intensity={1.5} />
      <directionalLight position={[-4, -1, 3]} intensity={0.4} color="#bfe9ff" />
      <group ref={root}>
        <mesh geometry={geo.card} material={mat.card} />
        <mesh geometry={geo.header} material={mat.header} position={[0, 0.92, 0.1]} />
        {[-0.9, 0.9].map((x) => (
          <mesh key={x} geometry={geo.ring} material={mat.ring} position={[x, 1.28, 0]} />
        ))}
        {Array.from({ length: ROWS }, (_, r) =>
          Array.from({ length: COLS }, (_, c) => (
            <mesh
              key={`${c}-${r}`}
              ref={(m) => (tiles.current[r * COLS + c] = m)}
              geometry={geo.tile}
              material={mat.tiles[r * COLS + c]}
              position={slotPos(c, r)}
            />
          )),
        )}
        <group ref={bubble} visible={false}>
          <mesh geometry={geo.bubble} material={mat.bubble} />
        </group>
      </group>
    </>
  );
}

export default function CalendarScene({ lite = false, onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0.15, 5.7], fov: 34, near: 0.1, far: 30 }} onReady={onReady}>
      <Calendar lite={lite} />
    </SceneCanvas>
  );
}
