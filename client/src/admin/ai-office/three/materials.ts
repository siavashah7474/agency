import { createContext, useContext, useEffect, useMemo } from "react";
import * as THREE from "three";
import { woodTexture } from "./textures";

// Shared materials for the 3D office. One set per day/night mode, reused by every room,
// so hundreds of meshes share a handful of materials (fewer GPU state changes).

const std = (color: string, roughness = 0.8, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, ...extra });

export function makeMaterials(night: boolean) {
  return {
    night,
    slab: std(night ? "#17151a" : "#bdb3a4", 0.95),
    corridor: std(night ? "#2c2a33" : "#ebe5da", 0.9),
    floor: std(night ? "#38456a" : "#f6efe9", 0.75),
    wall: std(night ? "#45557a" : "#eef2f7", 0.9),
    wallEdge: std(night ? "#4a4550" : "#f6f1e7", 0.6),
    skirting: std(night ? "#3b2a1e" : "#5a3d28", 0.8),
    glass: new THREE.MeshStandardMaterial({
      color: night ? "#5b7bb3" : "#cfe6ff",
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: night ? 0.16 : 0.22,
      depthWrite: false,
    }),
    frosted: std(night ? "#3b4a66" : "#f1f5f9", 0.5, { transparent: true, opacity: 0.85 }),
    frame: std(night ? "#64748b" : "#cbd5e1", 0.4, { metalness: 0.4 }),
    windowGlass: std(night ? "#1e3a8a" : "#bfe3ff", 0.2, { emissive: night ? "#0b1d4a" : "#9fd2ff", emissiveIntensity: night ? 0.6 : 0.35 }),
    // wood grain drawn in code (textures.ts), so desks, shelves and tables look like real wood
    wood: new THREE.MeshStandardMaterial({ map: woodTexture(night ? "#7a5a3c" : "#c08a55", 9), roughness: 0.55 }),
    woodDark: new THREE.MeshStandardMaterial({ map: woodTexture(night ? "#4a3322" : "#6b4428", 13), roughness: 0.6 }),
    metal: std(night ? "#6b7a93" : "#d7dde6", 0.35, { metalness: 0.4 }),
    chrome: std("#94a3b8", 0.3, { metalness: 0.5 }),
    dark: std("#1f2937", 0.6),
    darker: std("#111827", 0.5),
    slate: std("#334155", 0.6),
    fabric: std("#475569", 0.9),
    screen: std("#0f172a", 0.4),
    white: std("#ffffff", 0.5),
    paper: std("#f8fafc", 0.9),
    pot: std("#e7e5e4", 0.7),
    soil: std("#57534e", 0.9),
    leaf: std("#22c55e", 0.7),
    leafDark: std("#15803d", 0.7),
    lampShade: std("#1f2937", 0.6, { emissive: "#ffd29a", emissiveIntensity: night ? 2.4 : 0, side: THREE.DoubleSide }),
    ringLight: std("#fffdf5", 0.4, { emissive: "#fff1c7", emissiveIntensity: night ? 2.6 : 0.4 }),
    screenOff: std("#0f172a", 0.4, { emissive: "#38bdf8", emissiveIntensity: night ? 0.45 : 0.15 }),
    hireGhost: new THREE.MeshStandardMaterial({ color: "#3b76f6", transparent: true, opacity: 0.08, depthWrite: false }),
    hireEdge: std("#3b76f6", 0.5, { emissive: "#3b76f6", emissiveIntensity: 0.4 }),
    dim: new THREE.MeshBasicMaterial({ color: night ? "#0b1324" : "#f1f5f9", transparent: true, opacity: 0.62, depthWrite: false }),
    paperDoc: std("#ffffff", 0.6, { emissive: "#ffffff", emissiveIntensity: 0.15 }),
    envelope: std("#fde68a", 0.6, { emissive: "#fde68a", emissiveIntensity: 0.15 }),
  };
}

export type Mats = ReturnType<typeof makeMaterials>;

export function useMaterials(night: boolean): Mats {
  const mats = useMemo(() => makeMaterials(night), [night]);
  useEffect(
    () => () => {
      for (const v of Object.values(mats)) if (v instanceof THREE.Material) v.dispose();
    },
    [mats],
  );
  return mats;
}

/** Department-coloured materials, cached per colour. */
const tintCache = new Map<string, THREE.MeshStandardMaterial>();
export function tint(color: string, emissive = 0): THREE.MeshStandardMaterial {
  const key = `${color}:${emissive}`;
  let m = tintCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: 0.7, emissive: emissive ? color : "#000000", emissiveIntensity: emissive });
    tintCache.set(key, m);
  }
  return m;
}

const MatsCtx = createContext<Mats | null>(null);
export const MatsProvider = MatsCtx.Provider;
export function useMats(): Mats {
  const m = useContext(MatsCtx);
  if (!m) throw new Error("useMats needs a MatsProvider");
  return m;
}

/** A light tint of a department colour, for rugs and floor marks. */
export function light(color: string, amount = 0.75, night = false): string {
  const c = new THREE.Color(color);
  return "#" + c.lerp(new THREE.Color(night ? "#1e293b" : "#ffffff"), amount).getHexString();
}
