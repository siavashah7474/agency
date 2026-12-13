import { Suspense, useRef, useState, type ComponentType, type LazyExoticComponent, type ReactNode } from "react";
import { useThreeMode, type ThreeMode } from "./gate";

export interface SceneProps {
  lite?: boolean;
  onReady?: () => void;
}
type LazyScene = LazyExoticComponent<ComponentType<SceneProps>>;

/**
 * A decorative 3D background layer: absolutely positioned, behind the content, faded in once
 * the scene has drawn. `nearView` waits until the layer is near the viewport (below the fold).
 * `desktopOnly` renders nothing below 1024 px, for pieces with no room on a phone.
 */
export function SceneLayer({
  Scene,
  className = "absolute inset-0",
  mask,
  nearView = false,
  desktopOnly = false,
}: {
  Scene: LazyScene;
  className?: string;
  mask?: string;
  nearView?: boolean;
  desktopOnly?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mode = useThreeMode(nearView ? ref : undefined);
  const [shown, setShown] = useState(false);
  const on = mode === "full" || (mode === "lite" && !desktopOnly);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none transition-opacity duration-1000 ${className} ${shown ? "opacity-100" : "opacity-0"}`}
      style={mask ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
    >
      {on && (
        <Suspense fallback={null}>
          <Scene lite={mode === "lite"} onReady={() => setShown(true)} />
        </Suspense>
      )}
    </div>
  );
}

/**
 * A decorative 3D illustration that takes up space in the layout. `fallback` (a flat drawing)
 * is what pre-rendered pages, reduced motion and no-WebGL visitors see; it also holds the
 * space, so nothing shifts when the 3D version loads as the illustration comes into view.
 */
export function SceneIllustration({ Scene, fallback, className = "" }: { Scene: LazyScene; fallback: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mode: ThreeMode = useThreeMode(ref);
  const [ready, setReady] = useState(false);
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none relative w-full ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>{fallback}</div>
      {mode !== "off" && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Suspense fallback={null}>
            <Scene lite={mode === "lite"} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
    </div>
  );
}
