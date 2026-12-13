import { useEffect, useState, type RefObject } from "react";
import { isPrerendering } from "@/lib/prerender";

// Shared rules for every 3D piece on the public site. Nothing here imports three, so a
// page that uses these hooks pays nothing until the scene chunk is actually loaded.

export type ThreeMode = "off" | "full" | "lite";

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** "off" while pre-rendering, with reduced motion, with data saver or without WebGL; "lite" below 1024 px. */
export function pickThreeMode(): ThreeMode {
  if (isPrerendering || typeof window === "undefined") return "off";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return "off";
  if (!canUseWebGL()) return "off";
  return window.matchMedia("(min-width: 1024px)").matches ? "full" : "lite";
}

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Runs `cb` once the page has loaded and the browser is idle. Returns a cancel function. */
function afterLoadAndIdle(cb: () => void): () => void {
  const w = window as IdleWindow;
  let idleId = 0;
  let timer = 0;
  const start = () => {
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(cb, { timeout: 2500 });
    else timer = window.setTimeout(cb, 1200);
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
  return () => {
    window.removeEventListener("load", start);
    if (idleId && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
    window.clearTimeout(timer);
  };
}

/**
 * The mode a 3D piece should load in, or "off" until it may load. With `ref`, loading
 * also waits until the element comes near the viewport (for pieces below the fold).
 */
export function useThreeMode(ref?: RefObject<Element>, rootMargin = "300px"): ThreeMode {
  const [mode, setMode] = useState<ThreeMode>("off");
  useEffect(() => {
    const chosen = pickThreeMode();
    if (chosen === "off") return;
    let cancelIdle = () => {};
    if (!ref) {
      cancelIdle = afterLoadAndIdle(() => setMode(chosen));
      return () => cancelIdle();
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        cancelIdle = afterLoadAndIdle(() => setMode(chosen));
      },
      { rootMargin },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelIdle();
    };
  }, [ref, rootMargin]);
  return mode;
}

/** True while the element is on screen and the tab is visible: use it to pause drawing. */
export function useRenderActive(ref: RefObject<Element>): boolean {
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(() => typeof document === "undefined" || document.visibilityState === "visible");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [ref]);
  return inView && visible;
}
