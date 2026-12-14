import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { AgentStatus, AvatarSpec } from "@shared/ai-office";

// An original 3D office character built from simple rounded shapes, with a small rig:
// hips → legs (hip and knee joints), upper body → head and arms (shoulder and elbow).
// The origin is the floor under the hips; the character faces +z.
//
// Poses: "sit" (desk, meeting, coffee), "stand", "walk".
// Status moves (seated): typing, hand on chin (thinking), waving (approval), talking
// (meeting), leaning back (idle), slumped (error). Reduced motion holds still poses.

export type Pose3 = "sit" | "stand" | "walk";

interface Angles {
  upperL: number;
  foreL: number;
  upperR: number;
  foreR: number;
  outR: number;
  headX: number;
  headZ: number;
  lean: number;
}

const SEATED: Record<string, Angles> = {
  working: { upperL: -0.6, foreL: -1.05, upperR: -0.6, foreR: -1.05, outR: 0.08, headX: 0.05, headZ: 0, lean: 0.06 },
  thinking: { upperL: -0.6, foreL: -1.05, upperR: -0.45, foreR: -2.25, outR: 0.12, headX: -0.08, headZ: 0.16, lean: 0 },
  awaiting_approval: { upperL: -0.6, foreL: -1.05, upperR: -2.85, foreR: -0.25, outR: 0.35, headX: -0.1, headZ: -0.05, lean: -0.04 },
  meeting: { upperL: -0.55, foreL: -1.0, upperR: -0.55, foreR: -1.0, outR: 0.1, headX: 0, headZ: 0, lean: 0.04 },
  idle: { upperL: -0.3, foreL: -1.15, upperR: -0.3, foreR: -1.15, outR: 0.08, headX: -0.05, headZ: 0, lean: -0.12 },
  error: { upperL: -0.1, foreL: -0.2, upperR: -0.1, foreR: -0.2, outR: 0.1, headX: 0.45, headZ: 0.05, lean: 0.12 },
};
const STANDING: Angles = { upperL: 0.05, foreL: -0.2, upperR: 0.05, foreR: -0.2, outR: 0.08, headX: 0, headZ: 0, lean: 0 };

const HIP_SIT = 0.6;
const HIP_STAND = 0.95;

interface Props {
  avatar: AvatarSpec;
  shirt: string;
  status: AgentStatus;
  paused?: boolean;
  pose: Pose3;
  reduced: boolean;
}

export function Character3D({ avatar, shirt, status, paused, pose, reduced }: Props) {
  const off = status === "error" || status === "offline";
  const skin = off ? "#cbd5e1" : avatar.skin;
  const hair = off ? "#94a3b8" : avatar.hair;
  const top = off ? "#94a3b8" : avatar.shirt ?? shirt;
  const mats = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: skin, roughness: 0.6 }),
      hair: new THREE.MeshStandardMaterial({ color: hair, roughness: 0.55 }),
      shirt: new THREE.MeshStandardMaterial({ color: top, roughness: 0.85 }),
      pants: new THREE.MeshStandardMaterial({ color: avatar.suit && !off ? top : "#334155", roughness: 0.8 }),
      tie: new THREE.MeshStandardMaterial({ color: "#0b0c0f", roughness: 0.45 }),
      shoes: new THREE.MeshStandardMaterial({ color: "#111827", roughness: 0.5 }),
      eye: new THREE.MeshStandardMaterial({ color: "#1f2937", roughness: 0.3 }),
      white: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8 }),
      mouth: new THREE.MeshStandardMaterial({ color: "#9f1239", roughness: 0.5 }),
      cheek: new THREE.MeshStandardMaterial({ color: "#fb7185", transparent: true, opacity: off ? 0 : 0.35 }),
    }),
    [skin, hair, top, off, avatar.suit],
  );

  const hips = useRef<THREE.Group>(null);
  const upper = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const foreL = useRef<THREE.Group>(null);
  const foreR = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);
  const kneeL = useRef<THREE.Group>(null);
  const kneeR = useRef<THREE.Group>(null);
  const phase = useMemo(() => Math.random() * 10, []);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime + phase;
    const move = !reduced && !paused;
    const k = reduced ? 1 : Math.min(1, dt * 8);
    const ease = (obj: THREE.Object3D | null, axis: "x" | "y" | "z", target: number) => {
      if (obj) obj.rotation[axis] += (target - obj.rotation[axis]) * k;
    };
    const seated = pose === "sit";
    const walking = pose === "walk";
    const key = paused ? "idle" : off ? "error" : status in SEATED ? status : "idle";
    const p = seated ? SEATED[key] : STANDING;
    const typing = move && seated && key === "working";
    const talking = move && seated && key === "meeting";
    const swing = walking && !reduced ? Math.sin(t * 9) : 0;

    // legs
    ease(legL.current, "x", seated ? -Math.PI / 2 : swing * 0.5);
    ease(legR.current, "x", seated ? -Math.PI / 2 : -swing * 0.5);
    ease(kneeL.current, "x", seated ? Math.PI / 2 : walking ? Math.max(0, -swing) * 0.6 : 0);
    ease(kneeR.current, "x", seated ? Math.PI / 2 : walking ? Math.max(0, swing) * 0.6 : 0);
    if (hips.current) {
      const target = (seated ? HIP_SIT : HIP_STAND) + (walking && !reduced ? Math.abs(Math.cos(t * 9)) * 0.025 : 0);
      hips.current.position.y += (target - hips.current.position.y) * k;
    }

    // arms
    ease(armL.current, "x", walking ? -swing * 0.45 : p.upperL + (typing ? Math.sin(t * 15) * 0.05 : 0));
    ease(armR.current, "x", walking ? swing * 0.45 : p.upperR + (typing ? Math.sin(t * 15 + Math.PI) * 0.05 : 0));
    ease(armR.current, "z", -p.outR);
    ease(armL.current, "z", 0.08);
    ease(foreL.current, "x", walking ? -0.35 : p.foreL + (typing ? Math.sin(t * 15 + 1) * 0.08 : 0));
    const gesture = talking && Math.sin(t * 0.7) > 0.4 ? -0.6 + Math.sin(t * 5) * 0.25 : 0;
    ease(
      foreR.current,
      "x",
      walking ? -0.35 : p.foreR + (move && key === "awaiting_approval" ? Math.sin(t * 6) * 0.45 : typing ? Math.sin(t * 15 + 2) * 0.08 : gesture),
    );

    // head and body
    ease(head.current, "x", p.headX + (typing ? Math.sin(t * 2.1) * 0.03 : talking ? Math.sin(t * 2.6) * 0.08 : 0));
    ease(head.current, "z", p.headZ);
    ease(head.current, "y", move && seated && key === "idle" ? Math.sin(t * 0.6) * 0.5 : talking ? Math.sin(t * 0.45) * 0.6 : 0);
    ease(upper.current, "x", p.lean);
    if (upper.current) upper.current.position.y = move && !walking ? Math.sin(t * 1.8) * 0.006 : 0;
  });

  return (
    <group>
      <group ref={hips} position={[0, HIP_SIT, 0]}>
        {/* legs: hip joint → thigh → knee joint → shin and shoe */}
        {([
          [-1, legL, kneeL],
          [1, legR, kneeR],
        ] as const).map(([s, leg, knee]) => (
          <group key={s} ref={leg} position={[s * 0.11, 0, 0]}>
            <mesh position={[0, -0.2, 0]} material={mats.pants} castShadow>
              <capsuleGeometry args={[0.085, 0.3, 6, 12]} />
            </mesh>
            <group ref={knee} position={[0, -0.42, 0]}>
              <mesh position={[0, -0.22, 0]} material={mats.pants} castShadow>
                <capsuleGeometry args={[0.075, 0.32, 6, 12]} />
              </mesh>
              <mesh position={[0, -0.47, 0.06]} material={mats.shoes} castShadow>
                <boxGeometry args={[0.13, 0.08, 0.24]} />
              </mesh>
            </group>
          </group>
        ))}

        {/* upper body */}
        <group ref={upper}>
          <mesh position={[0, 0.26, 0]} scale={[1.08, 1, 0.78]} material={mats.shirt} castShadow>
            <capsuleGeometry args={[0.2, 0.32, 8, 18]} />
          </mesh>
          {avatar.suit && (
            <group>
              {/* white shirt front in the open jacket, and a black tie */}
              <mesh position={[0, 0.4, 0.152]} rotation={[-0.12, 0, 0]} material={mats.white}>
                <planeGeometry args={[0.13, 0.2]} />
              </mesh>
              <mesh position={[0, 0.39, 0.158]} rotation={[-0.12, 0, 0]} material={mats.tie}>
                <boxGeometry args={[0.04, 0.2, 0.01]} />
              </mesh>
              <mesh position={[0, 0.475, 0.155]} rotation={[-0.12, 0, Math.PI / 4]} material={mats.tie}>
                <boxGeometry args={[0.035, 0.035, 0.014]} />
              </mesh>
            </group>
          )}
          <mesh position={[0, 0.49, 0.03]} rotation={[Math.PI / 2, 0, 0]} material={mats.white}>
            <torusGeometry args={[0.075, 0.022, 8, 18]} />
          </mesh>
          <mesh position={[0, 0.53, 0]} material={mats.skin}>
            <cylinderGeometry args={[0.055, 0.06, 0.09, 12]} />
          </mesh>

          <group ref={head} position={[0, 0.56, 0]} scale={1.22}>
            <mesh position={[0, 0.17, 0]} material={mats.skin} castShadow>
              <sphereGeometry args={[0.19, 28, 20]} />
            </mesh>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.185, 0.16, -0.01]} scale={[0.5, 1, 0.8]} material={mats.skin}>
                <sphereGeometry args={[0.045, 10, 8]} />
              </mesh>
            ))}
            <Hair style={avatar.hairStyle} mat={mats.hair} />
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.065, 0.18, 0.172]} material={mats.eye}>
                <sphereGeometry args={[0.022, 10, 8]} />
              </mesh>
            ))}
            {[-1, 1].map((s) => (
              <mesh key={`c${s}`} position={[s * 0.11, 0.12, 0.15]} material={mats.cheek}>
                <sphereGeometry args={[0.03, 10, 8]} />
              </mesh>
            ))}
            {avatar.beard && (
              <group>
                {/* short beard: along the jaw and a little fuller on the chin */}
                <mesh position={[0, 0.075, 0.02]} rotation={[Math.PI / 2 - 0.35, 0, 0]} material={mats.hair}>
                  <torusGeometry args={[0.15, 0.022, 6, 22, Math.PI]} />
                </mesh>
                <mesh position={[0, 0.03, 0.15]} scale={[1.3, 0.75, 0.7]} material={mats.hair}>
                  <sphereGeometry args={[0.045, 12, 8]} />
                </mesh>
              </group>
            )}
            <mesh position={[0, 0.1, 0.178]} rotation={[0.2, 0, Math.PI]} material={mats.mouth}>
              <torusGeometry args={[0.04, 0.009, 6, 14, Math.PI]} />
            </mesh>
          </group>

          <Arm side={-1} upper={armL} fore={foreL} shirt={mats.shirt} skin={mats.skin} />
          <Arm side={1} upper={armR} fore={foreR} shirt={mats.shirt} skin={mats.skin} />
        </group>
      </group>
    </group>
  );
}

function Hair({ style, mat }: { style: AvatarSpec["hairStyle"]; mat: THREE.Material }) {
  if (style === "bald") {
    return (
      <mesh position={[0, 0.14, -0.04]} rotation={[0.3, 0, 0]} material={mat}>
        <torusGeometry args={[0.17, 0.035, 8, 24, Math.PI]} />
      </mesh>
    );
  }
  if (style === "curly") {
    return (
      <group>
        {Array.from({ length: 11 }, (_, i) => {
          const a = (i / 11) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.sin(a) * 0.14, 0.3 + Math.cos(a * 2) * 0.02, Math.cos(a) * 0.12 - 0.04]} material={mat} castShadow>
              <sphereGeometry args={[0.085, 12, 10]} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.33, -0.02]} material={mat}>
          <sphereGeometry args={[0.12, 14, 10]} />
        </mesh>
      </group>
    );
  }
  return (
    <group>
      {/* cap */}
      <mesh position={[0, 0.19, -0.012]} rotation={[-0.35, 0, 0]} material={mat} castShadow>
        <sphereGeometry args={[0.205, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
      </mesh>
      {/* fringe */}
      <mesh position={[-0.06, 0.3, 0.13]} rotation={[0.9, 0, 0.5]} scale={[1.4, 0.55, 0.6]} material={mat}>
        <sphereGeometry args={[0.07, 12, 8]} />
      </mesh>
      {style === "long" && (
        <mesh position={[0, 0.07, -0.12]} material={mat} castShadow>
          <capsuleGeometry args={[0.15, 0.16, 8, 14]} />
        </mesh>
      )}
      {style === "quiff" && (
        // swept up and back at the front
        <mesh position={[0.01, 0.37, 0.07]} rotation={[-0.5, 0, 0.1]} scale={[1.25, 0.6, 1]} material={mat} castShadow>
          <sphereGeometry args={[0.1, 14, 10]} />
        </mesh>
      )}
      {style === "bun" && (
        <mesh position={[0, 0.36, -0.1]} material={mat} castShadow>
          <sphereGeometry args={[0.08, 14, 10]} />
        </mesh>
      )}
    </group>
  );
}

function Arm({ side, upper, fore, shirt, skin }: { side: -1 | 1; upper: React.RefObject<THREE.Group>; fore: React.RefObject<THREE.Group>; shirt: THREE.Material; skin: THREE.Material }) {
  return (
    <group ref={upper} position={[side * 0.26, 0.44, 0]}>
      <mesh position={[0, -0.15, 0]} material={shirt} castShadow>
        <capsuleGeometry args={[0.065, 0.2, 6, 10]} />
      </mesh>
      <group ref={fore} position={[0, -0.3, 0]}>
        <mesh position={[0, -0.13, 0]} material={skin} castShadow>
          <capsuleGeometry args={[0.055, 0.2, 6, 10]} />
        </mesh>
        <mesh position={[0, -0.29, 0]} material={skin} castShadow>
          <sphereGeometry args={[0.062, 12, 10]} />
        </mesh>
      </group>
    </group>
  );
}
