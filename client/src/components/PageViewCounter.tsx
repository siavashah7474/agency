import { useEffect } from "react";
import { useLocation } from "wouter";
import { isPrerendering } from "@/lib/prerender";

// Our own page counter. Each time a public page opens, the server adds 1 to that page's count
// for today (/api/page-view). On the first page of a visit it also adds 1 to the day's visit
// count and to the counts per referring site, country and device type.
//
// Nothing is kept in the browser (no cookie, no storage) and nothing about the visitor is
// stored on the server, so this needs no consent banner.

let firstPage = true;
let lastPath = "";

// True when the site owner is signed in to the admin area in this browser; their own visits
// would otherwise drown out real visitors on a small site.
function adminSignedIn(): boolean {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      if (/^sb-.+-auth-token$/.test(localStorage.key(i) || "")) return true;
    }
  } catch {
    // Storage blocked: not signed in.
  }
  return false;
}

// A visit starts when someone arrives from outside the site. A reload, the back button, or a
// link from another webimot.com page is the same visit continuing.
function startsVisit(): boolean {
  const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (nav && nav.type !== "navigate") return false;
  try {
    return !document.referrer || new URL(document.referrer).host !== window.location.host;
  } catch {
    return true;
  }
}

function referrerHost(): string {
  try {
    return document.referrer ? new URL(document.referrer).hostname : "";
  } catch {
    return "";
  }
}

export default function PageViewCounter() {
  const [location] = useLocation();
  useEffect(() => {
    if (isPrerendering) return;
    const path = window.location.pathname;
    if (path === lastPath || path.startsWith("/admin")) return;
    lastPath = path;
    const visit = firstPage && startsVisit();
    firstPage = false;
    if (adminSignedIn()) return;
    fetch("/api/page-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(visit ? { path, visit: true, ref: referrerHost() } : { path }),
      keepalive: true,
    }).catch(() => {});
  }, [location]);
  return null;
}
