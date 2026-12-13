// Colours for the office in day and night mode. Brand colours come from the site:
// navy #0c2b5c (primary), blue #3b76f6 (secondary), cyan #05a8c7 (accent).

export interface Palette {
  night: boolean;
  bgTop: string;
  bgBottom: string;
  slab: string;
  slabSide: string;
  corridor: string;
  floor: string;
  floorLine: string;
  wall: string;
  wallTop: string;
  wallSide: string;
  glass: string;
  wood: [string, string, string]; // top, left face, right face
  metal: [string, string, string];
  fabric: [string, string, string];
  screen: string;
  screenGlow: string;
  ink: string;
  inkSoft: string;
  paper: string;
  bubble: string;
  bubbleBorder: string;
  shadow: string;
}

export const DAY: Palette = {
  night: false,
  bgTop: "#e8f0fb",
  bgBottom: "#f8fafc",
  slab: "#e2e8f0",
  slabSide: "#cbd5e1",
  corridor: "#eef2f7",
  floor: "#f8fafc",
  floorLine: "rgba(15,23,42,0.05)",
  wall: "#dfe6ef",
  wallTop: "#f8fafc",
  wallSide: "#c8d3e1",
  glass: "rgba(147,197,253,0.28)",
  wood: ["#ecd9bc", "#d3b88f", "#c2a479"],
  metal: ["#e5e7eb", "#cbd5e1", "#94a3b8"],
  fabric: ["#94a3b8", "#64748b", "#475569"],
  screen: "#0f172a",
  screenGlow: "#38bdf8",
  ink: "#0f172a",
  inkSoft: "#475569",
  paper: "#ffffff",
  bubble: "#ffffff",
  bubbleBorder: "rgba(15,23,42,0.12)",
  shadow: "rgba(15,23,42,0.16)",
};

export const NIGHT: Palette = {
  night: true,
  bgTop: "#070d1a",
  bgBottom: "#0f1a2e",
  slab: "#1a2537",
  slabSide: "#0f172a",
  corridor: "#152033",
  floor: "#1e2a3d",
  floorLine: "rgba(255,255,255,0.04)",
  wall: "#2b3a52",
  wallTop: "#3c4d68",
  wallSide: "#223047",
  glass: "rgba(56,189,248,0.16)",
  wood: ["#6b5638", "#54432b", "#463822"],
  metal: ["#475569", "#334155", "#1e293b"],
  fabric: ["#475569", "#334155", "#1e293b"],
  screen: "#020617",
  screenGlow: "#7dd3fc",
  ink: "#e2e8f0",
  inkSoft: "#94a3b8",
  paper: "#e2e8f0",
  bubble: "#0f172a",
  bubbleBorder: "rgba(255,255,255,0.14)",
  shadow: "rgba(0,0,0,0.35)",
};

/** Mixes a hex colour with white (amount > 0) or black (amount < 0). */
export function shade(hex: string, amount: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const t = amount < 0 ? 0 : 255;
  const p = Math.abs(amount);
  const mix = (c: number) => Math.round((t - c) * p + c);
  return `#${((1 << 24) + (mix(r) << 16) + (mix(g) << 8) + mix(b)).toString(16).slice(1)}`;
}

/** The same colour with transparency, for tints and glows. */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.replace("#", ""), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
