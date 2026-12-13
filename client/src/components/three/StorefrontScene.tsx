import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeBubbleGeometry, makeRoundedSlab } from "./shapes";

// Small Business: a little shop. The evening comes, the lights go off, and messages still
// arrive and still get an answer. Shapes drawn here; the flat drawing is StorefrontFallback.

const LOOP = 12;
const DUSK = [0.6, 2.2]; // lights go off
const DAWN = [10.6, 11.8]; // and come back on before the loop restarts
// each message: when it starts flying in, when the reply leaves
const MESSAGES = [
  { at: 2.6, from: new THREE.Vector3(2.9, 1.9, 0.9) },
  { at: 5.0, from: new THREE.Vector3(2.9, 0.9, 1.1) },
  { at: 7.4, from: new THREE.Vector3(2.9, 2.4, 0.7) },
];
const FLY = 0.9;
const WAIT = 0.35;
const REPLY = 1.4;
const DOOR = new THREE.Vector3(0.62, 0.75, 0.72);

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

function Shop({ lite }: { lite: boolean }) {
  const root = useRef<THREE.Group>(null);
  const moon = useRef<THREE.Mesh>(null);
  const incoming = useRef<(THREE.Group | null)[]>([]);
  const replies = useRef<(THREE.Group | null)[]>([]);

  const geo = useMemo(
    () => ({
      ground: makeRoundedSlab(4.6, 1.6, 0.3, 0.08, 0.03).rotateX(-Math.PI / 2),
      wall: makeRoundedSlab(2.6, 1.85, 0.1, 1.1, 0.03),
      window: makeRoundedSlab(1.0, 0.72, 0.06, 0.04, 0),
      door: makeRoundedSlab(0.56, 1.0, 0.06, 0.04, 0),
      sign: makeRoundedSlab(1.4, 0.3, 0.08, 0.05, 0.01),
      stripe: new THREE.BoxGeometry(0.46, 0.05, 0.62),
      roof: makeRoundedSlab(2.8, 0.12, 0.04, 1.3, 0.02),
      bubble: makeBubbleGeometry(),
      moon: new THREE.SphereGeometry(0.2, 24, 16),
    }),
    [],
  );
  const mat = useMemo(() => {
    const M = THREE.MeshStandardMaterial;
    return {
      ground: new M({ color: "#e2e8f0", roughness: 0.8 }),
      wall: new M({ color: "#f8fafc", roughness: 0.6 }),
      roof: new M({ color: "#0f2a52", roughness: 0.5 }),
      sign: new M({ color: "#0f2a52", roughness: 0.4 }),
      window: new M({ color: "#fde68a", emissive: new THREE.Color("#fbbf24"), emissiveIntensity: 0.6, roughness: 0.3 }),
      door: new M({ color: "#1e3a8a", roughness: 0.5 }),
      blue: new M({ color: "#3b7bf6", roughness: 0.5 }),
      stripe: new M({ color: "#dbe6fb", roughness: 0.5 }),
      inMsg: new M({ color: "#dbe3ee", roughness: 0.4, transparent: true }),
      outMsg: new M({ color: "#13b4d4", roughness: 0.35, transparent: true }),
      moon: new THREE.MeshBasicMaterial({ color: "#fde68a", transparent: true, opacity: 0 }),
    };
  }, []);
  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(mat).forEach((m) => m.dispose());
    },
    [geo, mat],
  );

  const lit = useMemo(() => new THREE.Color("#fde68a"), []);
  const dark = useMemo(() => new THREE.Color("#475569"), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const e = clock.getElapsedTime();
    const t = e % LOOP;
    if (root.current) root.current.rotation.y = -0.35 + Math.sin(e * 0.3) * 0.1;

    // evening: lights off between dusk and dawn
    const off = clamp01((t - DUSK[0]) / (DUSK[1] - DUSK[0])) * (1 - clamp01((t - DAWN[0]) / (DAWN[1] - DAWN[0])));
    mat.window.color.copy(lit).lerp(dark, off);
    mat.window.emissiveIntensity = 0.6 * (1 - off);
    mat.moon.opacity = off;
    if (moon.current) moon.current.position.y = 2.7 + off * 0.25;

    MESSAGES.forEach((m, i) => {
      const a = incoming.current[i];
      const r = replies.current[i];
      const u = (t - m.at) / FLY;
      if (a) {
        a.visible = u > 0 && u < 1.15;
        if (a.visible) {
          const k = smooth(clamp01(u));
          a.position.copy(m.from).lerp(DOOR, k);
          a.position.y += Math.sin(clamp01(u) * Math.PI) * 0.3;
          a.scale.setScalar(0.34 * (1 - k * 0.75));
        }
      }
      const v = (t - m.at - FLY - WAIT) / REPLY;
      if (r) {
        r.visible = v > 0 && v < 1;
        if (r.visible) {
          // the answer leaves the shop and floats up toward the sender
          tmp.copy(DOOR).lerp(m.from, smooth(v) * 0.75);
          tmp.y += 0.2 + v * 0.3;
          r.position.copy(tmp);
          r.scale.setScalar(0.12 + Math.min(1, v * 4) * 0.2);
        }
      }
    });
    // fade replies near the end of their path
    const anyReply = MESSAGES.map((m) => (t - m.at - FLY - WAIT) / REPLY).find((v) => v > 0 && v < 1);
    mat.outMsg.opacity = anyReply === undefined ? 1 : 1 - clamp01((anyReply - 0.7) / 0.3);
  });

  const stripes = useMemo(() => Array.from({ length: 6 }, (_, i) => -1.15 + i * 0.46), []);

  return (
    <>
      <hemisphereLight args={["#ffffff", "#d5e2f7", 1.6]} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      <group ref={root} position={[0, -1.05, 0]}>
        <mesh geometry={geo.ground} material={mat.ground} position={[0, 0, 0]} />
        <mesh geometry={geo.wall} material={mat.wall} position={[0, 0.98, 0]} />
        <mesh geometry={geo.roof} material={mat.roof} position={[0, 1.96, 0]} />
        <mesh geometry={geo.sign} material={mat.sign} position={[0, 1.72, 0.6]} />
        {/* striped awning, tilted out over the front */}
        <group position={[0, 1.42, 0.78]} rotation={[0.45, 0, 0]}>
          {stripes.map((x, i) => (
            <mesh key={x} geometry={geo.stripe} material={i % 2 ? mat.stripe : mat.blue} position={[x, 0, 0]} />
          ))}
        </group>
        <mesh geometry={geo.window} material={mat.window} position={[-0.52, 0.82, 0.6]} />
        <mesh geometry={geo.door} material={mat.door} position={[0.62, 0.56, 0.6]} />
        {!lite && <mesh ref={moon} geometry={geo.moon} material={mat.moon} position={[-1.9, 2.7, -0.4]} />}
        {MESSAGES.map((m, i) => (
          <group key={`in-${i}`} ref={(g) => (incoming.current[i] = g)} visible={false}>
            <mesh geometry={geo.bubble} material={mat.inMsg} />
          </group>
        ))}
        {MESSAGES.map((m, i) => (
          <group key={`out-${i}`} ref={(g) => (replies.current[i] = g)} visible={false} rotation={[0, Math.PI, 0]}>
            <mesh geometry={geo.bubble} material={mat.outMsg} />
          </group>
        ))}
      </group>
    </>
  );
}

export default function StorefrontScene({ lite = false, onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0.6, 6.2], fov: 34, near: 0.1, far: 30 }} onReady={onReady}>
      <Shop lite={lite} />
    </SceneCanvas>
  );
}
