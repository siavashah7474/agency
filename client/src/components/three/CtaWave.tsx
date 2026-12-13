import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useRenderActive } from "./gate";

// A slow field of points rolling like a calm sea, for the dark closing sections.
// The motion runs in the vertex shader, so the CPU does nothing per frame but set the time.

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uSpan;
  varying float vFade;
  varying float vMix;
  void main() {
    vec3 p = position;
    p.y += sin(p.x * 0.35 + uTime * 0.45) * 0.42
         + sin(p.z * 0.6 + uTime * 0.32) * 0.3
         + sin((p.x + p.z) * 0.18 + uTime * 0.2) * 0.35;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (10.0 / -mv.z);
    // fade toward the far edge and the sides
    vFade = smoothstep(-9.0, -3.0, p.z) * (1.0 - smoothstep(uSpan * 0.7, uSpan, abs(p.x)));
    vMix = (p.x + uSpan) / (2.0 * uSpan);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vFade;
  varying float vMix;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d) * vFade * 0.9;
    gl_FragColor = vec4(mix(uColorA, uColorB, vMix), a);
  }
`;

function Wave({ lite, light, onReady }: { lite: boolean; light: boolean; onReady?: () => void }) {
  const ready = useRef(false);
  // As wide as the section shows at the front of the field, so a phone gets a dense patch, not a few stray dots.
  const { viewport, camera } = useThree();
  const halfWidth = viewport.getCurrentViewport(camera, new THREE.Vector3(0, 0, 0)).width / 2;
  const span = Math.round(THREE.MathUtils.clamp(halfWidth * 2.2, 3.5, 13) * 2) / 2;
  const geometry = useMemo(() => {
    const cols = lite ? 44 : 96;
    const rows = lite ? 22 : 34;
    const pos = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        pos[i++] = -span + (2 * span * c) / (cols - 1);
        pos[i++] = 0;
        pos[i++] = -9 + (11 * r) / (rows - 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [lite, span]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: light ? THREE.NormalBlending : THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: lite ? 6 : 5 },
          uSpan: { value: span },
          uColorA: { value: new THREE.Color("#3b7bf6") },
          uColorB: { value: new THREE.Color("#13b4d4") },
        },
      }),
    [lite, span, light],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.getElapsedTime();
    if (!ready.current) {
      ready.current = true;
      onReady?.();
    }
  });

  return <points geometry={geometry} material={material} position={[0, -1.4, 0]} />;
}

export default function CtaWave({ lite = false, light = false, onReady }: { lite?: boolean; light?: boolean; onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const active = useRenderActive(wrap);
  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 1.6, 6], fov: 50, near: 0.1, far: 40 }}
        onCreated={({ camera }) => camera.lookAt(0, -0.6, -2)}
        style={{ pointerEvents: "none" }}
      >
        <Wave lite={lite} light={light} onReady={onReady} />
      </Canvas>
    </div>
  );
}
