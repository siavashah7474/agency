import { lazy, Suspense, useState } from "react";
import { useThreeMode } from "./gate";

// The three.js scene lives in its own chunk. Nothing from three or react-three-fiber is
// imported here, so the hero's first paint and the pre-rendered HTML stay exactly as before.
const HeroBubbles = lazy(() => import("./HeroBubbles"));

/**
 * Decorative 3D layer for the home hero: soft chat bubbles drifting behind the content.
 * Loads only after the page has painted and the browser is idle; without WebGL, with
 * reduced motion or data saver on, it renders nothing and the CSS orbs remain.
 */
export default function HeroBubblesLayer() {
  const mode = useThreeMode();
  const [shown, setShown] = useState(false);

  if (mode === "off") return null;

  // Desktop: keep the headline side calm, bubbles fade out toward the text.
  // Phone: only the first screen of the hero, softened at the bottom edge.
  const mask =
    mode === "full"
      ? "linear-gradient(to right, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.55) 35%, #000 60%)"
      : "linear-gradient(to bottom, #000 80%, transparent 100%)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-1000 ${
        mode === "full" ? "bottom-0" : "h-[100svh]"
      } ${shown ? "opacity-100" : "opacity-0"}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <Suspense fallback={null}>
        <HeroBubbles lite={mode === "lite"} onReady={() => setShown(true)} />
      </Suspense>
    </div>
  );
}
