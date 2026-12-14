import { useEffect, useState } from "react";

// True while scripts/prerender.mjs captures static HTML snapshots of each page.
export const isPrerendering =
  typeof window !== "undefined" && Boolean((window as unknown as { __PRERENDER__?: boolean }).__PRERENDER__);

// True while React hydrates a pre-rendered page (set by main.tsx, cleared after the first commit).
let hydrating = false;
export function startHydration() {
  hydrating = true;
}
export function endHydration() {
  hydrating = false;
}

/**
 * False while pre-rendering and during the first render of a hydrated page, so that render
 * matches the static HTML exactly; true right after (and from the start on client-side
 * navigation). Use it instead of `!isPrerendering` for anything decided during render.
 */
export function useLiveRender(): boolean {
  const [live, setLive] = useState(() => !isPrerendering && !hydrating);
  useEffect(() => {
    if (!isPrerendering) setLive(true);
  }, []);
  return live;
}
