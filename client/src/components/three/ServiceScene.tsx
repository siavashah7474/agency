import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeBubbleGeometry, makeRoundedSlab } from "./shapes";

// Dark hero backgrounds for the service pages: a few objects drifting at both sides of the
// centred heading, chosen to match the service (bubbles for WhatsApp, gears for automation,
// browser windows for websites, a magnifier for SEO, stars for reputation, shapes for
// branding). The home page sections use it too (buildings for who we help, check badges for
// the risk-free start). All blank: no words, no numbers, no logos.

export type ServiceKind = "chat" | "gears" | "window" | "search" | "stars" | "shapes" | "town" | "checks";

// x is a fraction of the half-width from the centre, y of the half-height
// the top-left one stays below the breadcrumb, which runs along the top left of the hero
const SLOTS = [
  { x: -0.8, y: 0.12, z: -0.4, rz: 0.12, s: 0.95 },
  { x: -0.62, y: -0.42, z: 0.2, rz: -0.1, s: 0.85 },
  { x: -0.95, y: -0.05, z: -1.4, rz: 0.05, s: 0.75 },
  { x: 0.8, y: 0.3, z: 0.1, rz: -0.14, s: 0.95 },
  { x: 0.64, y: -0.38, z: -0.6, rz: 0.1, s: 0.8 },
  { x: 0.97, y: -0.02, z: -1.5, rz: -0.06, s: 0.7 },
];
// phones: the text fills the hero; the breadcrumb runs along the top, so two objects sit
// beside the icon tile and one peeks in at the bottom corner
const PHONE_SLOTS = [
  { x: -0.86, y: 0.34, z: 0, rz: 0.15, s: 0.9 },
  { x: 0.9, y: -0.84, z: 0, rz: -0.12, s: 0.9 },
  { x: 0.88, y: 0.38, z: -0.6, rz: -0.1, s: 0.75 },
];

const BLUE = "#3b7bf6";
const CYAN = "#13b4d4";
const SKY = "#7aa7ff";
const NAVY = "#0f2a52";
const PAPER = "#cbd5e1";
const GREEN = "#25d366";
const AMBER = "#fbbf24";
const EMERALD = "#10b981";
const WALL = "#f1f5f9";

function makeGear(teeth: number, outer: number, inner: number, hole: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts: [number, number][] = [
      [inner, a],
      [outer, a + step * 0.15],
      [outer, a + step * 0.45],
      [inner, a + step * 0.6],
    ];
    pts.forEach(([r, t], j) => {
      const x = Math.cos(t) * r;
      const y = Math.sin(t) * r;
      if (i === 0 && j === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    });
    s.absarc(0, 0, inner, a + step * 0.6, a + step, false);
  }
  const h = new THREE.Path();
  h.absarc(0, 0, hole, 0, Math.PI * 2, true);
  s.holes.push(h);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2, curveSegments: 6 });
  geo.center();
  return geo;
}

function makeStar(outer: number, inner: number): THREE.ExtrudeGeometry {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 });
  geo.center();
  return geo;
}

function useResources(kind: ServiceKind) {
  const res = useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];
    const g = <T extends THREE.BufferGeometry>(x: T) => (geos.push(x), x);
    const m = (color: string, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) => {
      const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, ...extra });
      mats.push(mat);
      return mat;
    };
    return {
      geos,
      mats,
      bubble: kind === "chat" ? g(makeBubbleGeometry()) : null,
      gearBig: kind === "gears" ? g(makeGear(10, 0.95, 0.75, 0.3)) : null,
      gearSmall: kind === "gears" ? g(makeGear(8, 0.6, 0.45, 0.18)) : null,
      window: kind === "window" ? g(makeRoundedSlab(1.9, 1.3, 0.1, 0.03, 0.015)) : null,
      topBar: kind === "window" ? g(new THREE.BoxGeometry(1.9, 0.2, 0.02)) : null,
      dot: kind === "window" ? g(new THREE.CircleGeometry(0.04, 16)) : null,
      block: kind === "window" ? g(makeRoundedSlab(0.75, 0.6, 0.05, 0.01, 0)) : null,
      line: kind === "window" ? g(new THREE.BoxGeometry(1, 0.05, 0.01)) : null,
      ring: kind === "search" ? g(new THREE.TorusGeometry(0.5, 0.1, 16, 48)) : null,
      lens: kind === "search" ? g(new THREE.CircleGeometry(0.5, 40)) : null,
      handle: kind === "search" ? g(new THREE.CylinderGeometry(0.09, 0.11, 0.75, 16)) : null,
      star: kind === "stars" ? g(makeStar(0.62, 0.27)) : null,
      sphere: kind === "shapes" ? g(new THREE.SphereGeometry(0.5, 32, 24)) : null,
      torus: kind === "shapes" ? g(new THREE.TorusGeometry(0.45, 0.17, 20, 48)) : null,
      cone: kind === "shapes" ? g(new THREE.ConeGeometry(0.5, 0.95, 40)) : null,
      box: kind === "shapes" ? g(makeRoundedSlab(0.8, 0.8, 0.14, 0.6, 0.06)) : null,
      cube: kind === "town" ? g(new THREE.BoxGeometry(1, 1, 1)) : null,
      roof: kind === "town" ? g(new THREE.ConeGeometry(0.82, 0.55, 4)) : null,
      disc: kind === "checks" ? g(new THREE.CylinderGeometry(0.55, 0.55, 0.16, 40)) : null,
      bar: kind === "checks" ? g(new THREE.BoxGeometry(1, 0.13, 0.1)) : null,
      mat: {
        palette: [BLUE, CYAN, SKY, NAVY, GREEN, AMBER, PAPER, EMERALD, WALL].reduce(
          (acc, c) => ({ ...acc, [c]: m(c) }),
          {} as Record<string, THREE.MeshStandardMaterial>,
        ),
        paper: m(PAPER, { roughness: 0.6, transparent: true, opacity: 0.88 }),
        lens: m("#bfdbfe", { transparent: true, opacity: 0.25, roughness: 0.1 }),
        line: m("#94a3b8", { roughness: 0.7 }),
        white: m("#f8fafc"),
        metal: m("#94a3b8", { metalness: 0.6, roughness: 0.35 }),
      },
    };
  }, [kind]);
  useEffect(
    () => () => {
      res.geos.forEach((x) => x.dispose());
      res.mats.forEach((x) => x.dispose());
    },
    [res],
  );
  return res;
}

type Res = ReturnType<typeof useResources>;

function objectFor(kind: ServiceKind, i: number, r: Res): ReactNode {
  const P = r.mat.palette;
  switch (kind) {
    case "chat": {
      const colors = [GREEN, PAPER, CYAN, PAPER, GREEN, SKY];
      // replies point the other way, like the two sides of a chat
      return <mesh geometry={r.bubble!} material={P[colors[i % colors.length]]} scale={[i % 2 ? -0.66 : 0.66, 0.66, 0.66]} />;
    }
    case "gears": {
      const big = i % 2 === 0;
      return (
        <mesh
          name="spin"
          userData={{ speed: big ? 0.35 : -0.55 }}
          geometry={big ? r.gearBig! : r.gearSmall!}
          material={i % 3 === 0 ? r.mat.metal : P[[BLUE, SKY, CYAN][i % 3]]}
        />
      );
    }
    case "window":
      return (
        <group>
          <mesh geometry={r.window!} material={r.mat.paper} />
          <mesh geometry={r.topBar!} material={P[NAVY]} position={[0, 0.55, 0.03]} />
          {[0, 1, 2].map((d) => (
            <mesh key={d} geometry={r.dot!} material={r.mat.white} position={[-0.8 + d * 0.13, 0.55, 0.045]} />
          ))}
          <mesh geometry={r.block!} material={P[i % 2 ? CYAN : BLUE]} position={[-0.45, 0.05, 0.03]} />
          {[0.25, 0.1, -0.05, -0.2].map((y, k) => (
            <mesh key={y} geometry={r.line!} material={r.mat.line} position={[0.42 - (k === 3 ? 0.1 : 0), y, 0.03]} scale={[k === 3 ? 0.5 : 0.7, 1, 1]} />
          ))}
          <mesh geometry={r.line!} material={r.mat.line} position={[0, -0.42, 0.03]} scale={[1.6, 1, 1]} />
        </group>
      );
    case "search":
      return (
        <group rotation={[0, 0, 0.6]}>
          <mesh geometry={r.ring!} material={i % 2 ? P[SKY] : P[BLUE]} />
          <mesh geometry={r.lens!} material={r.mat.lens} />
          <mesh geometry={r.handle!} material={P[NAVY]} position={[0, -0.95, 0]} />
        </group>
      );
    case "stars":
      return <mesh name="spin" userData={{ speed: 0, wobble: true }} geometry={r.star!} material={P[i % 3 === 1 ? PAPER : AMBER]} />;
    case "town": {
      // a shop with an awning, a clinic with a cross, a house with a roof
      const c = r.cube!;
      const which = i % 3;
      return (
        <group rotation={[0.3, 0, 0]} scale={1.35}>
          <mesh geometry={c} material={P[WALL]} scale={[1.1, 0.85, 0.8]} />
          {which === 0 && (
            <>
              {[-0.37, 0, 0.37].map((x, k) => (
                <mesh key={x} geometry={c} material={P[k % 2 ? WALL : BLUE]} position={[x, 0.36, 0.48]} scale={[0.37, 0.1, 0.22]} />
              ))}
              <mesh geometry={c} material={P[NAVY]} position={[0.22, -0.15, 0.41]} scale={[0.24, 0.5, 0.02]} />
              <mesh geometry={c} material={P[SKY]} position={[-0.25, -0.05, 0.41]} scale={[0.36, 0.3, 0.02]} />
            </>
          )}
          {which === 1 && (
            <>
              <mesh geometry={c} material={P[CYAN]} position={[0, 0.08, 0.41]} scale={[0.36, 0.11, 0.03]} />
              <mesh geometry={c} material={P[CYAN]} position={[0, 0.08, 0.41]} scale={[0.11, 0.36, 0.03]} />
              <mesh geometry={c} material={P[NAVY]} position={[0, 0.44, 0]} scale={[1.14, 0.08, 0.84]} />
            </>
          )}
          {which === 2 && (
            <>
              <mesh geometry={r.roof!} material={P[NAVY]} position={[0, 0.7, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1, 1, 0.75]} />
              <mesh geometry={c} material={P[BLUE]} position={[0, -0.18, 0.41]} scale={[0.22, 0.48, 0.02]} />
            </>
          )}
        </group>
      );
    }
    case "checks":
      return (
        <group>
          <mesh geometry={r.disc!} material={P[i % 3 === 1 ? PAPER : EMERALD]} rotation={[Math.PI / 2, 0, 0]} />
          <mesh geometry={r.bar!} material={r.mat.white} position={[-0.12, -0.06, 0.1]} rotation={[0, 0, -0.8]} scale={[0.3, 1, 1]} />
          <mesh geometry={r.bar!} material={r.mat.white} position={[0.08, 0.04, 0.1]} rotation={[0, 0, 0.9]} scale={[0.52, 1, 1]} />
        </group>
      );
    case "shapes": {
      const list = [r.sphere!, r.torus!, r.cone!, r.box!];
      const colors = [BLUE, CYAN, SKY, PAPER];
      return <mesh name="spin" userData={{ speed: 0.25, tumble: true }} geometry={list[i % 4]} material={P[colors[(i + 1) % 4]]} />;
    }
  }
}

function Drifters({ kind, lite }: { kind: ServiceKind; lite: boolean }) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const { viewport, camera } = useThree();
  const view = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
  const slots = lite ? PHONE_SLOTS : SLOTS;
  const spread = lite ? 1.1 : 1;
  const size = lite ? 0.62 : Math.min(1, view.width / 13);
  const res = useResources(kind);
  const flat = kind === "window" || kind === "town";

  useFrame(({ clock }, dt) => {
    const e = clock.getElapsedTime();
    groups.current.forEach((g, i) => {
      if (!g) return;
      const s = slots[i];
      g.position.y = (s.y * view.height) / 2 + Math.sin(e * 0.45 + i * 1.3) * 0.12;
      g.rotation.y = (flat ? (s.x < 0 ? 0.35 : -0.35) : 0) + Math.sin(e * 0.3 + i) * (flat ? 0.12 : 0.35);
      g.rotation.x = Math.sin(e * 0.25 + i * 0.7) * 0.1;
      g.traverse((o) => {
        if (o.name !== "spin") return;
        const u = o.userData as { speed: number; tumble?: boolean; wobble?: boolean };
        if (u.tumble) {
          o.rotation.x += dt * u.speed;
          o.rotation.y += dt * u.speed * 0.7;
        } else if (u.wobble) {
          o.rotation.y = Math.sin(e * 0.8 + i) * 0.6;
        } else {
          o.rotation.z += dt * u.speed;
        }
      });
    });
  });

  return (
    <>
      <hemisphereLight args={["#dbeafe", "#0f172a", 1.5]} />
      <directionalLight position={[0, 3, 6]} intensity={1.3} />
      {slots.map((s, i) => (
        <group
          key={i}
          ref={(g) => (groups.current[i] = g)}
          position={[(s.x * spread * view.width) / 2, (s.y * view.height) / 2, s.z]}
          rotation={[0, 0, s.rz]}
          scale={s.s * size}
        >
          {objectFor(kind, i, res)}
        </group>
      ))}
    </>
  );
}

function ServiceScene({ kind, lite = false, onReady }: SceneProps & { kind: ServiceKind }) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 9], fov: 38, near: 0.1, far: 40 }} onReady={onReady}>
      <Drifters kind={kind} lite={lite} />
    </SceneCanvas>
  );
}

export const ChatScene = (p: SceneProps) => <ServiceScene kind="chat" {...p} />;
export const GearsScene = (p: SceneProps) => <ServiceScene kind="gears" {...p} />;
export const WindowScene = (p: SceneProps) => <ServiceScene kind="window" {...p} />;
export const SearchScene = (p: SceneProps) => <ServiceScene kind="search" {...p} />;
export const StarsScene = (p: SceneProps) => <ServiceScene kind="stars" {...p} />;
export const ShapesScene = (p: SceneProps) => <ServiceScene kind="shapes" {...p} />;
export const TownScene = (p: SceneProps) => <ServiceScene kind="town" {...p} />;
export const ChecksScene = (p: SceneProps) => <ServiceScene kind="checks" {...p} />;
