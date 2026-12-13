import { lazy, Suspense, useRef, useState } from "react";
import { useThreeMode } from "./gate";

const CtaWave = lazy(() => import("./CtaWave"));

/**
 * Decorative 3D wave for the closing call-to-action sections (`light` for a light background). Loads only when the
 * section comes near the viewport; otherwise (and when 3D is off) the section keeps its
 * CSS grid and glow. Place it inside a `relative overflow-hidden` section, before the content.
 */
export default function CtaWaveLayer({ light = false }: { light?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mode = useThreeMode(ref);
  const [shown, setShown] = useState(false);
  // Calm at the top where the heading sits, fully visible toward the bottom.
  // On a light background the dots read more strongly, so they start lower, below the text.
  const mask = light
    ? "linear-gradient(to bottom, transparent 0%, transparent 55%, rgba(0,0,0,0.6) 75%, #000 92%)"
    : "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 35%, #000 70%)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${shown ? "opacity-100" : "opacity-0"}`}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      {mode !== "off" && (
        <Suspense fallback={null}>
          <CtaWave lite={mode === "lite"} light={light} onReady={() => setShown(true)} />
        </Suspense>
      )}
    </div>
  );
}
