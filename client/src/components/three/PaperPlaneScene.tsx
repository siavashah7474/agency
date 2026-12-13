import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import SceneCanvas from "./SceneCanvas";
import type { SceneProps } from "./SceneLayer";

// Contact hero: a folded paper plane looping slowly around the heading, leaving a fading
// trail of light. The plane is four triangles, drawn here.

const TRAIL = 46;

function makePlane(): { wings: THREE.BufferGeometry; keel: THREE.BufferGeometry } {
  // Nose points along +z (Object3D.lookAt aims +z at the target).
  const N = [0, 0, 0.95];
  const T = [0, 0.02, -0.6];
  const L = [-0.58, 0.1, -0.7];
  const R = [0.58, 0.1, -0.7];
  const K = [0, -0.22, -0.6];
  const tri = (...pts: number[][]) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts.flat(), 3));
    g.computeVertexNormals();
    return g;
  };
  return { wings: tri(N, L, T, N, T, R), keel: tri(N, T, K) };
}

function Plane({ lite }: { lite: boolean }) {
  const plane = useRef<THREE.Group>(null);
  const { viewport, camera } = useThree();
  const view = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0));
  // Desktop: a wide ellipse around the heading. Phone: the text fills the hero, so the plane
  // only crosses the empty band above the heading, turning just off-screen at each side.
  const w = view.width;
  const h = view.height;
  const size = lite ? 0.7 : 1.05;

  const geo = useMemo(makePlane, []);
  const mat = useMemo(
    () => ({
      wings: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.55, side: THREE.DoubleSide, flatShading: true }),
      keel: new THREE.MeshStandardMaterial({ color: "#a9c4ff", roughness: 0.55, side: THREE.DoubleSide, flatShading: true }),
    }),
    [],
  );
  const trail = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(TRAIL * 3), 3));
    const colors = new Float32Array(TRAIL * 3);
    const head = new THREE.Color("#7aa7ff");
    for (let i = 0; i < TRAIL; i++) {
      // brightest just behind the plane, fading to nothing (additive on a dark background)
      const k = Math.pow(1 - i / TRAIL, 1.3);
      colors[i * 3] = head.r * k;
      colors[i * 3 + 1] = head.g * k;
      colors[i * 3 + 2] = head.b * k;
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, []);
  const trailMat = useMemo(
    () => new THREE.PointsMaterial({ size: lite ? 0.1 : 0.11, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    [lite],
  );
  useEffect(
    () => () => {
      geo.wings.dispose();
      geo.keel.dispose();
      mat.wings.dispose();
      mat.keel.dispose();
      trail.dispose();
      trailMat.dispose();
    },
    [geo, mat, trail, trailMat],
  );

  const at = (s: number, out: THREE.Vector3) =>
    lite
      ? out.set(0.58 * w * Math.sin(s), 0.37 * h + 0.03 * h * Math.sin(2 * s), -0.6 + 0.8 * Math.cos(s))
      : out.set(0.43 * w * Math.sin(s), 0.36 * h * Math.cos(s), -1 + 1.2 * Math.cos(s));
  const tmp = useMemo(() => ({ p: new THREE.Vector3(), next: new THREE.Vector3(), history: [] as THREE.Vector3[], last: -1 }), []);

  useFrame(({ clock }) => {
    const s = clock.getElapsedTime() * 0.32;
    const g = plane.current;
    if (!g) return;
    at(s, tmp.p);
    at(s + 0.02, tmp.next);
    g.position.copy(tmp.p);
    g.lookAt(tmp.next);
    // roll the wings toward the viewer so the plane reads from the front, not edge-on
    g.rotateZ(-0.7 * Math.cos(s));

    // trail: remember a point every few frames
    const step = Math.floor(clock.getElapsedTime() * 30);
    if (step !== tmp.last) {
      tmp.last = step;
      tmp.history.unshift(tmp.p.clone());
      if (tmp.history.length > TRAIL) tmp.history.pop();
      const pos = trail.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < TRAIL; i++) {
        const h = tmp.history[Math.min(i, tmp.history.length - 1)];
        pos.setXYZ(i, h.x, h.y, h.z);
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <>
      <hemisphereLight args={["#eaf2ff", "#64748b", 2.2]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[0, 2, 8]} intensity={1.8} />
      <points geometry={trail} material={trailMat} />
      <group ref={plane} scale={size}>
        <mesh geometry={geo.wings} material={mat.wings} />
        <mesh geometry={geo.keel} material={mat.keel} />
      </group>
    </>
  );
}

export default function PaperPlaneScene({ lite = false, onReady }: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 9], fov: 40, near: 0.1, far: 40 }} onReady={onReady}>
      <Plane lite={lite} />
    </SceneCanvas>
  );
}
