import type { ReactNode, SVGProps } from "react";
import { HALF_H, HALF_W, Z, iso, pts } from "./layout";

// Drawing primitives for the isometric office. Everything is plain SVG drawn from code:
// no images, no third-party sprites.

interface BoxProps {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  /** [top, front-left face, front-right face] */
  colors: [string, string, string];
  stroke?: string;
  opacity?: number;
  className?: string;
}

/** A box standing on the floor: draws the top and the two faces the viewer can see. */
export function IsoBox({ x, y, z = 0, w, d, h, colors, stroke, opacity, className }: BoxProps) {
  const [top, left, right] = colors;
  const s = stroke ? { stroke, strokeWidth: 0.6, strokeLinejoin: "round" as const } : {};
  return (
    <g opacity={opacity} className={className}>
      <polygon points={pts([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={left} {...s} />
      <polygon points={pts([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} fill={right} {...s} />
      <polygon points={pts([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} fill={top} {...s} />
    </g>
  );
}

/** A flat rectangle on the floor (or at height z). */
export function FloorRect({ x, y, z = 0, w, d, ...rest }: { x: number; y: number; z?: number; w: number; d: number } & Omit<SVGProps<SVGPolygonElement>, "x" | "y" | "z" | "d">) {
  return <polygon points={pts([iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z)])} {...rest} />;
}

/**
 * Puts children on a wall, in the wall's own flat coordinates: u to the right, v downwards,
 * both in tile units, starting at the wall's top-left corner.
 *  - "back": the wall along a room's back edge (y = const), seen from the front-left.
 *  - "side": the wall along a room's left edge (x = const), seen from the front-right;
 *    u starts at the front end so text reads left to right.
 */
export function WallPlane({ wall, x, y, top, children }: { wall: "back" | "side"; x: number; y: number; top: number; children: ReactNode }) {
  const o = iso(x, y, top);
  const m = wall === "back" ? `matrix(${HALF_W},${HALF_H},0,${Z},${o.x},${o.y})` : `matrix(${HALF_W},${-HALF_H},0,${Z},${o.x},${o.y})`;
  return <g transform={m}>{children}</g>;
}

/** Same idea for the top of a box: children drawn in (u, v) tile units on a flat surface. */
export function TopPlane({ x, y, z, children }: { x: number; y: number; z: number; children: ReactNode }) {
  const o = iso(x, y, z);
  return <g transform={`matrix(${HALF_W},${HALF_H},${-HALF_W},${HALF_H},${o.x},${o.y})`}>{children}</g>;
}

/** Upright content (text, characters) anchored at a floor point. */
export function Upright({ x, y, z = 0, children, ...rest }: { x: number; y: number; z?: number; children: ReactNode } & SVGProps<SVGGElement>) {
  const p = iso(x, y, z);
  return (
    <g transform={`translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`} {...rest}>
      {children}
    </g>
  );
}

/** A potted plant: a small pot and a few leaves, upright. */
export function Plant({ x, y, night }: { x: number; y: number; night: boolean }) {
  const leaf = night ? "#166534" : "#22c55e";
  const leafDark = night ? "#14532d" : "#16a34a";
  return (
    <g>
      <IsoBox x={x - 0.22} y={y - 0.22} w={0.44} d={0.44} h={0.4} colors={night ? ["#57534e", "#44403c", "#292524"] : ["#e7e5e4", "#d6d3d1", "#a8a29e"]} />
      <Upright x={x} y={y} z={0.4}>
        <ellipse cx={-6} cy={-12} rx={7} ry={12} fill={leafDark} transform="rotate(-25 -6 -12)" />
        <ellipse cx={6} cy={-13} rx={7} ry={12} fill={leafDark} transform="rotate(25 6 -13)" />
        <ellipse cx={0} cy={-18} rx={6.5} ry={14} fill={leaf} />
      </Upright>
    </g>
  );
}
