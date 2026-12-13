import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";
import { makeRoundedSlab } from "./shapes";

// Dark hero backgrounds for Work and Blog: blank sheets drifting slowly at both sides of the
// heading. Work shows project cards (a picture block and two lines), Blog shows pages (a
// title bar and lines of text). All blank: no names, no words, no numbers.

type Kind = "project" | "page";

// x is a fraction of the half-width from the centre, y of the half-height
const SLOTS = [
  { x: -0.78, y: 0.35, z: -0.4, rz: 0.12, s: 1 },
  { x: -0.62, y: -0.42, z: 0.2, rz: -0.1, s: 0.85 },
  { x: -0.95, y: -0.05, z: -1.4, rz: 0.05, s: 0.75 },
  { x: 0.8, y: 0.3, z: 0.1, rz: -0.14, s: 0.95 },
  { x: 0.64, y: -0.38, z: -0.6, rz: 0.1, s: 0.8 },
  { x: 0.97, y: -0.02, z: -1.5, rz: -0.06, s: 0.7 },
];
// service pages have a breadcrumb along the top left, so the first sheet sits lower there
const SERVICE_SLOTS = [{ x: -0.8, y: 0.12, z: -0.4, rz: 0.12, s: 0.95 }, ...SLOTS.slice(1)];
// phones: the text fills the hero, so the sheets peek in at the top and bottom corners
const PHONE_SLOTS = [
  { x: -0.82, y: 0.8, z: 0, rz: 0.15, s: 1 },
  { x: 0.9, y: -0.84, z: 0, rz: -0.12, s: 0.9 },
  { x: 0.95, y: 0.78, z: -1, rz: -0.1, s: 0.7 },
];

function Sheets({ kind, lite, service }: { kind: Kind; lite: boolean; service: boolean }) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const { viewport, camera } = useThree();
  const view = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
  const slots = lite ? PHONE_SLOTS : service ? SERVICE_SLOTS : SLOTS;
  const spread = lite ? 1.1 : 1;
  const size = lite ? 0.62 : Math.min(1, view.width / 13);

  const geo = useMemo(() => {
    const project = kind === "project";
    const w = project ? 1.7 : 1.15;
    const h = project ? 1.15 : 1.5;
    return {
      w,
      h,
      sheet: makeRoundedSlab(w, h, project ? 0.1 : 0.05, 0.03, 0.015),
      block: project ? makeRoundedSlab(w - 0.2, 0.55, 0.05, 0.01, 0) : makeRoundedSlab(w - 0.24, 0.12, 0.03, 0.01, 0),
      line: new THREE.BoxGeometry(1, 0.045, 0.01),
    };
  }, [kind]);
  const mat = useMemo(() => {
    const B = THREE.MeshStandardMaterial;
    return {
      sheet: new B({ color: "#cbd5e1", roughness: 0.6, transparent: true, opacity: 0.85 }),
      block: new B({ color: kind === "project" ? "#3b7bf6" : "#0f2a52", roughness: 0.6 }),
      line: new B({ color: "#94a3b8", roughness: 0.7 }),
    };
  }, [kind]);
  useEffect(
    () => () => {
      geo.sheet.dispose();
      geo.block.dispose();
      geo.line.dispose();
      Object.values(mat).forEach((m) => m.dispose());
    },
    [geo, mat],
  );

  const lines =
    kind === "project"
      ? [
          { y: -0.27, w: 0.9 },
          { y: -0.4, w: 0.6 },
        ]
      : [
          { y: 0.32, w: 0.8 },
          { y: 0.18, w: 0.84 },
          { y: 0.04, w: 0.76 },
          { y: -0.1, w: 0.84 },
          { y: -0.24, w: 0.5 },
          { y: -0.44, w: 0.8 },
          { y: -0.58, w: 0.62 },
        ];
  const blockY = kind === "project" ? 0.17 : 0.55;

  useFrame(({ clock }) => {
    const e = clock.getElapsedTime();
    groups.current.forEach((g, i) => {
      if (!g) return;
      const s = slots[i];
      g.position.y = (s.y * view.height) / 2 + Math.sin(e * 0.45 + i * 1.3) * 0.12;
      g.rotation.y = (s.x < 0 ? 0.35 : -0.35) + Math.sin(e * 0.3 + i) * 0.12;
      g.rotation.x = Math.sin(e * 0.25 + i * 0.7) * 0.08;
    });
  });

  return (
    <>
      <hemisphereLight args={["#dbeafe", "#0f172a", 1.4]} />
      <directionalLight position={[0, 3, 6]} intensity={1.2} />
      {slots.map((s, i) => (
        <group
          key={i}
          ref={(g) => (groups.current[i] = g)}
          position={[(s.x * spread * view.width) / 2, (s.y * view.height) / 2, s.z]}
          rotation={[0, 0, s.rz]}
          scale={s.s * size}
        >
          <mesh geometry={geo.sheet} material={mat.sheet} />
          <mesh geometry={geo.block} material={mat.block} position={[0, blockY, 0.03]} />
          {lines.map((l) => (
            <mesh
              key={l.y}
              geometry={geo.line}
              material={mat.line}
              position={[-((geo.w - 0.24) * (1 - l.w)) / 2, l.y, 0.03]}
              scale={[(geo.w - 0.24) * l.w, 1, 1]}
            />
          ))}
        </group>
      ))}
    </>
  );
}

function SheetsScene({ kind, lite = false, onReady, service = false }: SceneProps & { kind: Kind; service?: boolean }) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 9], fov: 38, near: 0.1, far: 40 }} onReady={onReady}>
      <Sheets kind={kind} lite={lite} service={service} />
    </SceneCanvas>
  );
}

export function ProjectCardsScene(props: SceneProps) {
  return <SheetsScene kind="project" {...props} />;
}

export function BlogPagesScene(props: SceneProps) {
  return <SheetsScene kind="page" {...props} />;
}

/** Blank pages for the content service pages, kept clear of the breadcrumb. */
export function ServicePagesScene(props: SceneProps) {
  return <SheetsScene kind="page" service {...props} />;
}
