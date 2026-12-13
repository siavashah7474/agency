import { Canvas, useFrame, type CanvasProps } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import { useRenderActive } from "./gate";

// The Canvas every public scene uses: transparent, pixel ratio capped at 1.5, no pointer
// events, and paused while off screen or in a hidden tab. Calls onReady after the first frame.

function ReadySignal({ onReady }: { onReady?: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady?.();
  });
  return null;
}

export default function SceneCanvas({
  children,
  camera,
  onReady,
  antialias = true,
}: {
  children: ReactNode;
  camera: CanvasProps["camera"];
  onReady?: () => void;
  antialias?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const active = useRenderActive(wrap);
  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ antialias, alpha: true, powerPreference: "low-power" }}
        camera={camera}
        style={{ pointerEvents: "none" }}
      >
        {children}
        <ReadySignal onReady={onReady} />
      </Canvas>
    </div>
  );
}
