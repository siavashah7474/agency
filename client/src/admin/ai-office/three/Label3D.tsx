import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";

// A sign drawn into a texture and placed in the scene as a flat panel. Unlike HTML labels,
// walls and furniture in front of it hide it, so signs of rooms behind do not cover rooms
// in front. Uses the page's own fonts (Poppins, Inter); nothing is downloaded for it.

const FONT_PX = 64;
const FONT = `700 ${FONT_PX}px Poppins, Inter, system-ui, sans-serif`;

function draw(text: string, bg: string, fg: string, pill: boolean, dot: boolean) {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d")!;
  ctx.font = FONT;
  const padX = FONT_PX * 0.5;
  const dotW = dot ? FONT_PX * 0.55 : 0;
  const w = Math.ceil(ctx.measureText(text).width + padX * 2 + dotW);
  const h = Math.ceil(FONT_PX * 1.45);
  c.width = w;
  c.height = h;
  ctx.font = FONT;
  ctx.fillStyle = bg;
  const r = pill ? h / 2 : FONT_PX * 0.22;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, r);
  ctx.fill();
  if (dot) {
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(padX + FONT_PX * 0.16, h / 2, FONT_PX * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = fg;
  ctx.textBaseline = "middle";
  ctx.fillText(text, padX + dotW, h / 2 + FONT_PX * 0.04);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: w / h };
}

interface Props {
  text: string;
  bg: string;
  fg?: string;
  /** Height of the sign in metres. */
  height?: number;
  position: [number, number, number];
  rotation?: [number, number, number];
  /** Where the position is on the sign: its left edge or its centre. */
  anchor?: "left" | "center";
  pill?: boolean;
  dot?: boolean;
}

export function Label3D({ text, bg, fg = "#ffffff", height = 0.48, position, rotation, anchor = "center", pill = false, dot = false }: Props) {
  // Redraw once the web fonts are ready, so the sign uses Poppins and not a fallback.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let live = true;
    document.fonts?.load(FONT).then(() => live && setFontsReady(true), () => undefined);
    return () => {
      live = false;
    };
  }, []);
  const { tex, aspect } = useMemo(() => draw(text, bg, fg, pill, dot), [text, bg, fg, pill, dot, fontsReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => tex.dispose(), [tex]);
  const w = height * aspect;
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[anchor === "left" ? w / 2 : 0, 0, 0]}>
        <planeGeometry args={[w, height]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}
