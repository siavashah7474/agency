import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useRenderActive } from "./gate";
import { makeArch, makeBubbleGeometry, makeRoundedSlab } from "./shapes";

// A phone that answers for you, as a small looping 3D scene. "call": a call rings, goes
// unanswered, a text back pops out, the customer answers and a booking check appears.
// "message": a customer's message arrives and waits unread, the reply pops out, then the check.
// Every shape is drawn here in code. Loaded lazily by AnsweringPhoneIllustration.

const LOOP = 8.5; // seconds per story
const BLUE = new THREE.Color("#3b7bf6");
const AMBER = new THREE.Color("#f59e0b");

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
// 0 → 1 with a little overshoot, for things that pop in.
function popIn(x: number): number {
  const t = clamp01(x);
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
}
// Visible between `from` and `to` (seconds in the loop), popping in and shrinking out.
function life(t: number, from: number, to: number, inDur = 0.45, outDur = 0.35): number {
  if (t < from || t > to) return 0;
  return Math.min(popIn((t - from) / inDur), clamp01((to - t) / outDur));
}

const SCREEN_Z = 0.13;

// The handset: an arch with a flat pad at each end (earpiece and mouthpiece).
const HANDSET_A0 = Math.PI * 0.2;
const HANDSET_A1 = Math.PI * 0.8;
const HANDSET_MID = 0.14;
function padAt(angle: number, dir: 1 | -1): { position: [number, number, number]; rotation: [number, number, number] } {
  // a little past the end of the arch, continuing along it
  const tx = -Math.sin(angle) * dir;
  const ty = Math.cos(angle) * dir;
  return {
    position: [HANDSET_MID * Math.cos(angle) + tx * 0.035, HANDSET_MID * Math.sin(angle) + ty * 0.035, 0],
    rotation: [0, 0, angle],
  };
}
const PAD_RIGHT = padAt(HANDSET_A0, -1);
const PAD_LEFT = padAt(HANDSET_A1, 1);

/** "call": a call rings, is missed and gets a text back. "message": a message arrives, waits unread and gets an answer. */
export type PhoneStory = "call" | "message";

interface SceneProps {
  lite: boolean;
  dark: boolean;
  story?: PhoneStory;
  onReady?: () => void;
}

function PhoneScene({ lite, dark, story = "call", onReady }: SceneProps) {
  const call = story === "call";
  const root = useRef<THREE.Group>(null);
  const disc = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const reply = useRef<THREE.Group>(null);
  const answer = useRef<THREE.Group>(null);
  const check = useRef<THREE.Group>(null);
  const replyDots = useRef<(THREE.Mesh | null)[]>([]);
  const ready = useRef(false);
  const ringCount = call ? (lite ? 2 : 3) : 0;

  const geo = useMemo(() => {
    const seg = lite ? 20 : 36;
    return {
      body: makeRoundedSlab(1.5, 3.0, 0.3, 0.12, 0.06),
      screen: makeRoundedSlab(1.3, 2.78, 0.2, 0.01, 0),
      notch: makeRoundedSlab(0.4, 0.09, 0.045, 0.01, 0),
      bar: makeRoundedSlab(0.7, 0.08, 0.04, 0.01, 0),
      disc: new THREE.CylinderGeometry(0.34, 0.34, 0.05, seg).rotateX(Math.PI / 2),
      handset: makeArch(0.17, 0.11, HANDSET_A0, HANDSET_A1, 0.03),
      handsetEnd: makeRoundedSlab(0.15, 0.09, 0.035, 0.03, 0),
      ring: new THREE.TorusGeometry(0.4, 0.014, 6, seg),
      bubble: makeBubbleGeometry(),
      dot: new THREE.SphereGeometry(0.11, 12, 10),
      badge: new THREE.CylinderGeometry(0.26, 0.26, 0.08, seg).rotateX(Math.PI / 2),
      tick: new THREE.BoxGeometry(1, 0.07, 0.05),
    };
  }, [lite]);

  const mat = useMemo(() => {
    const Body = lite ? THREE.MeshStandardMaterial : THREE.MeshPhysicalMaterial;
    return {
      body: new Body({ color: dark ? "#334155" : "#0f2a52", roughness: 0.35, metalness: 0.3, ...(lite ? {} : { clearcoat: 0.6 }) }),
      screen: new THREE.MeshStandardMaterial({ color: "#0b1830", roughness: 0.6, emissive: "#0b1830", emissiveIntensity: 0.4 }),
      muted: new THREE.MeshStandardMaterial({ color: "#1e3a66", roughness: 0.7 }),
      disc: new THREE.MeshStandardMaterial({ color: BLUE.clone(), roughness: 0.4, emissive: BLUE.clone(), emissiveIntensity: 0.25 }),
      white: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.4 }),
      blue: new THREE.MeshStandardMaterial({ color: "#3b7bf6", roughness: 0.35 }),
      cyan: new THREE.MeshStandardMaterial({ color: "#13b4d4", roughness: 0.35 }),
      green: new THREE.MeshStandardMaterial({ color: "#10b981", roughness: 0.35 }),
      rings: Array.from({ length: 3 }, () => new THREE.MeshBasicMaterial({ color: "#7aa7ff", transparent: true, opacity: 0, depthWrite: false })),
    };
  }, [lite, dark]);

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
    if (root.current) {
      root.current.rotation.y = -0.22 + Math.sin(elapsed * 0.45) * 0.18;
      root.current.rotation.x = Math.sin(elapsed * 0.3) * 0.05;
      root.current.position.y = Math.sin(elapsed * 0.8) * 0.04;
    }

    // 0–2.4 s ringing, 2.4–3 s missed (blue → amber), back to blue at the end of the loop.
    const ringing = call && t < 2.4;
    const missed = clamp01((t - 2.4) / 0.4) * (1 - clamp01((t - 7.6) / 0.6));
    mat.disc.color.copy(BLUE).lerp(AMBER, call ? missed : 1);
    mat.disc.emissive.copy(mat.disc.color);
    if (disc.current && !call) {
      // An unread badge: pops in with the message, pulses while nobody answers, gone once the reply is sent.
      const k = life(t, 0.7, 3.1);
      disc.current.scale.setScalar(k * (0.45 + Math.max(0, Math.sin(elapsed * 6)) * 0.06));
    } else if (disc.current) {
      disc.current.rotation.z = ringing ? Math.sin(elapsed * 28) * 0.12 * (Math.sin(elapsed * 3) > 0 ? 1 : 0.2) : 0;
      disc.current.scale.setScalar(1 - missed * 0.12);
    }
    rings.current.forEach((r, i) => {
      if (!r) return;
      const k = ((elapsed * 0.9 + i / ringCount) % 1);
      r.scale.setScalar(1 + k * 1.6);
      mat.rings[i].opacity = ringing ? (1 - k) * 0.55 : Math.max(0, mat.rings[i].opacity - 0.03);
    });

    // The text back, the customer's answer, then the booking check.
    const replyK = life(t, 3.0, 7.9);
    if (reply.current) {
      reply.current.scale.setScalar(replyK * 0.55);
      reply.current.position.set(0.2 + replyK * 1.05, 0.35 + replyK * 0.6, 0.35 + replyK * 0.25);
    }
    replyDots.current.forEach((d, i) => {
      if (!d) return;
      const k = Math.max(0, Math.sin(elapsed * 5 - i * 0.9));
      d.position.z = 0.19 + k * 0.06;
    });
    const answerK = call ? life(t, 4.3, 7.9) : life(t, 0.4, 7.9);
    if (answer.current) {
      answer.current.scale.setScalar(answerK * 0.42);
      answer.current.position.set(-0.3 - answerK * 0.95, -0.15 - answerK * 0.15, 0.3 + answerK * 0.2);
    }
    const checkK = life(t, 5.5, 7.9);
    if (check.current) {
      check.current.scale.setScalar(checkK);
      check.current.rotation.y = (1 - checkK) * 1.5;
    }

    if (!ready.current) {
      ready.current = true;
      onReady?.();
    }
  });

  return (
    <>
      <hemisphereLight args={["#eaf2ff", dark ? "#1e293b" : "#c7d6f2", dark ? 1.2 : 1.0]} />
      <directionalLight position={[3, 5, 6]} intensity={1.7} />
      <directionalLight position={[-4, -1, 3]} intensity={0.5} color="#bfe9ff" />

      <group ref={root}>
        {/* Phone */}
        <mesh geometry={geo.body} material={mat.body} />
        <mesh geometry={geo.screen} material={mat.screen} position={[0, 0, 0.115]} />
        <mesh geometry={geo.notch} material={mat.muted} position={[0, 1.24, SCREEN_Z]} />
        <mesh geometry={geo.bar} material={mat.muted} position={[0, -0.08, SCREEN_Z]} />
        <mesh geometry={geo.bar} material={mat.muted} position={[0, -0.28, SCREEN_Z]} scale={[0.6, 1, 1]} />

        {/* Incoming call: a round button with a handset, and rings while it rings */}
        <group ref={disc} position={[0, 0.55, SCREEN_Z + 0.03]}>
          <mesh geometry={geo.disc} material={mat.disc} />
          {call && (
            <>
              {/* A handset: an arch with an earpiece and a mouthpiece, tilted like the usual call icon */}
              <group rotation={[0, 0, -0.5]} position={[0.01, -0.05, 0.03]}>
                <mesh geometry={geo.handset} material={mat.white} />
                <mesh geometry={geo.handsetEnd} material={mat.white} {...PAD_RIGHT} />
                <mesh geometry={geo.handsetEnd} material={mat.white} {...PAD_LEFT} />
              </group>
            </>
          )}
        </group>
        {Array.from({ length: ringCount }, (_, i) => (
          <mesh key={i} ref={(m) => (rings.current[i] = m)} geometry={geo.ring} material={mat.rings[i]} position={[0, 0.55, SCREEN_Z + 0.02]} />
        ))}
      </group>

      {/* The text back: a blue bubble with typing dots */}
      <group ref={reply} scale={0}>
        <mesh geometry={geo.bubble} material={mat.blue} scale={[-1, 1, 1]} />
        {[-0.36, 0, 0.36].map((x, i) => (
          <mesh key={x} ref={(m) => (replyDots.current[i] = m)} geometry={geo.dot} material={mat.white} position={[x, 0.02, 0.19]} />
        ))}
      </group>

      {/* The customer's answer */}
      <group ref={answer} scale={0}>
        <mesh geometry={geo.bubble} material={mat.white} />
        <mesh geometry={geo.bar} material={mat.cyan} position={[0, 0.12, 0.18]} scale={[1.4, 1.6, 1]} />
        <mesh geometry={geo.bar} material={mat.cyan} position={[-0.15, -0.14, 0.18]} scale={[1, 1.6, 1]} />
      </group>

      {/* Booked */}
      <group ref={check} position={[1.3, -0.75, 0.6]} scale={0}>
        <mesh geometry={geo.badge} material={mat.green} />
        <mesh geometry={geo.tick} material={mat.white} position={[-0.06, -0.02, 0.06]} rotation={[0, 0, -0.8]} scale={[0.14, 1, 1]} />
        <mesh geometry={geo.tick} material={mat.white} position={[0.05, 0.03, 0.06]} rotation={[0, 0, 0.9]} scale={[0.26, 1, 1]} />
      </group>
    </>
  );
}

export default function AnsweringPhone({ lite = false, dark = false, story = "call", onReady }: SceneProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const active = useRenderActive(wrap);
  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 7.2], fov: 32, near: 0.1, far: 30 }}
        style={{ pointerEvents: "none" }}
      >
        <PhoneScene lite={lite} dark={dark} story={story} onReady={onReady} />
      </Canvas>
    </div>
  );
}
