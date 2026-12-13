import { lazy } from "react";
import { SceneIllustration, SceneLayer } from "./SceneLayer";

// Small wrappers the pages import. The scenes themselves (and three.js) load lazily, only when
// gate.ts allows 3D for this visitor.

const PathScene = lazy(() => import("./PathScene"));
const PaperPlaneScene = lazy(() => import("./PaperPlaneScene"));
const CalendarScene = lazy(() => import("./CalendarScene"));
const StorefrontScene = lazy(() => import("./StorefrontScene"));
const FunnelScene = lazy(() => import("./FunnelScene"));
const ProjectCardsScene = lazy(() => import("./SheetsScene").then((m) => ({ default: m.ProjectCardsScene })));
const BlogPagesScene = lazy(() => import("./SheetsScene").then((m) => ({ default: m.BlogPagesScene })));
const ServicePagesScene = lazy(() => import("./SheetsScene").then((m) => ({ default: m.ServicePagesScene })));
const MapPinScene = lazy(() => import("./MapPinScene"));
const GlobeScene = lazy(() => import("./GlobeScene"));
const OrbitScene = lazy(() => import("./OrbitScene"));
const fromService = (
  name: "ChatScene" | "GearsScene" | "WindowScene" | "SearchScene" | "StarsScene" | "ShapesScene" | "TownScene" | "ChecksScene",
) =>
  lazy(() => import("./ServiceScene").then((m) => ({ default: m[name] })));
const SERVICE_SCENES = {
  chat: fromService("ChatScene"),
  gears: fromService("GearsScene"),
  window: fromService("WindowScene"),
  search: fromService("SearchScene"),
  stars: fromService("StarsScene"),
  shapes: fromService("ShapesScene"),
  town: fromService("TownScene"),
  checks: fromService("ChecksScene"),
};
// which object each service page shows; blog and content services get the blank pages
const SERVICE_KIND: Record<string, Exclude<keyof typeof SERVICE_SCENES, "town" | "checks"> | "pages"> = {
  "whatsapp-ai-agent": "chat",
  "seo-blog-generator": "pages",
  "content-creation": "pages",
  "ai-ops-autopilot": "gears",
  "funnel-automation": "gears",
  "website-development": "window",
  "shopify-ecommerce-automation": "window",
  seo: "search",
  "reputation-management": "stars",
  branding: "shapes",
};

/** /systems hero: the five offerings as stops on one path. Desktop only; phones keep the list. */
export function SystemsPathLayer() {
  return (
    <SceneLayer
      Scene={PathScene}
      desktopOnly
      className="absolute right-0 top-10 hidden h-[340px] w-[46%] lg:block xl:w-[44%]"
      mask="linear-gradient(to right, transparent, black 18%)"
    />
  );
}

/** Contact hero: a paper plane looping behind the heading. */
export function ContactPlaneLayer() {
  return <SceneLayer Scene={PaperPlaneScene} />;
}

/** Clinics: an appointment calendar filling up as messages arrive. */
export function ClinicsCalendar({ className = "" }: { className?: string }) {
  return <SceneIllustration Scene={CalendarScene} fallback={<CalendarFallback />} className={className} />;
}

/** Small Business: a shop whose lights go off in the evening while messages still get answered. */
export function SmallBusinessStorefront({ className = "" }: { className?: string }) {
  return <SceneIllustration Scene={StorefrontScene} fallback={<StorefrontFallback />} className={className} />;
}

/** Meta and Google Ads: ad cards, a funnel of rings and a calendar check. */
export function AdsFunnel({ className = "" }: { className?: string }) {
  return <SceneIllustration Scene={FunnelScene} fallback={<FunnelFallback />} className={className} />;
}

// Dark centred heroes: the 3D sits at the sides, and the mask keeps the middle (the text) clear.
const SIDES_MASK = "linear-gradient(to right, black, black 18%, transparent 34%, transparent 66%, black 82%, black)";

/** Work hero: blank project cards drifting at both sides. */
export function WorkCardsLayer() {
  return <SceneLayer Scene={ProjectCardsScene} mask={SIDES_MASK} />;
}

/** Blog hero: blank pages drifting at both sides. */
export function BlogPagesLayer() {
  return <SceneLayer Scene={BlogPagesScene} mask={SIDES_MASK} />;
}

const SERVICE_MASK = "linear-gradient(to right, black, black 13%, transparent 26%, transparent 74%, black 87%, black)";

// Left-aligned dark heroes (blog posts, project write-ups, legal pages): only the right edge shows.
const RIGHT_MASK = "linear-gradient(to right, transparent 60%, black 78%)";

/** Service pages: objects that match the service, drifting at both sides of the heading. */
export function ServiceHeroLayer({ slug }: { slug: string }) {
  const kind = SERVICE_KIND[slug] ?? "shapes";
  // service titles run long ("Social Media Content Creation"), so the bands are narrower here
  return <SceneLayer Scene={kind === "pages" ? ServicePagesScene : SERVICE_SCENES[kind]} mask={SERVICE_MASK} />;
}

/** A blog post: blank pages at the right edge of the hero. */
export function BlogPostPagesLayer() {
  return <SceneLayer Scene={BlogPagesScene} mask={RIGHT_MASK} />;
}

/** A project write-up: blank project cards at the right edge of the hero. */
export function ProjectDetailCardsLayer() {
  return <SceneLayer Scene={ProjectCardsScene} mask={RIGHT_MASK} />;
}

/** Privacy policy and terms: blank pages at the right edge of the short hero. */
export function LegalPagesLayer() {
  return <SceneLayer Scene={BlogPagesScene} mask={RIGHT_MASK} />;
}

/** 404: the paper plane from the Contact page, looping behind the card. */
export function NotFoundPlaneLayer() {
  return <SceneLayer Scene={PaperPlaneScene} />;
}

/**
 * Home page sections: objects drifting at both sides of the centred section heading, in a band
 * across the top of the section. Desktop only: on a phone the heading fills the width and the
 * cards follow straight after, so there is no free space. Loads when the section comes near.
 */
const HOME_BAND = {
  audience: SERVICE_SCENES.town,
  systems: SERVICE_SCENES.gears,
  work: ProjectCardsScene,
  riskFree: SERVICE_SCENES.checks,
  faq: SERVICE_SCENES.chat,
};
export function HomeSectionBand({ scene, className = "h-[300px]" }: { scene: keyof typeof HOME_BAND; className?: string }) {
  return (
    <SceneLayer
      Scene={HOME_BAND[scene]}
      nearView
      desktopOnly
      className={`absolute inset-x-0 top-8 ${className}`}
      mask={SERVICE_MASK}
    />
  );
}

/** Home founder card: the founder-page orbit, kept tight so it stays in the gap beside the text. */
export function HomeFounderOrbitLayer() {
  return <SceneLayer Scene={OrbitScene} nearView className="absolute -inset-x-6 -inset-y-6" />;
}

/** About hero: a map pin over abstract canal rings, to the right of the heading. */
export function AboutMapLayer() {
  return <SceneLayer Scene={MapPinScene} mask="linear-gradient(to right, transparent 45%, black 70%)" />;
}

/**
 * WhatsApp AI hero: a dotted globe with bubbles, behind the chat mockup. Desktop only: on a
 * phone the mockup fills the width and only stray dots would show (phones still get the
 * answering-phone scene further down the page).
 */
export function WhatsAppGlobeLayer() {
  // the left edge fades out so an orbiting bubble never sits over the hero text beside it
  return (
    <SceneLayer
      Scene={GlobeScene}
      desktopOnly
      className="absolute -inset-x-6 -inset-y-16 lg:-inset-x-24 lg:-inset-y-24"
      mask="linear-gradient(to right, transparent 4%, black 26%)"
    />
  );
}

/** Founder page: blank bubbles on two orbits around the portrait. Sits behind the photo. */
export function FounderOrbitLayer() {
  return <SceneLayer Scene={OrbitScene} className="absolute -inset-x-12 -inset-y-8 md:-inset-x-16 md:-inset-y-10" />;
}

function StorefrontFallback() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="presentation">
      <rect x="40" y="170" width="240" height="12" rx="6" fill="#e2e8f0" />
      <rect x="85" y="62" width="150" height="110" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
      <rect x="80" y="54" width="160" height="10" rx="3" fill="#0f2a52" />
      <rect x="118" y="68" width="84" height="16" rx="4" fill="#0f2a52" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={86 + i * 25} y="88" width="25" height="14" fill={i % 2 ? "#ffffff" : "#3b7bf6"} stroke="#e2e8f0" />
      ))}
      <rect x="100" y="112" width="58" height="40" rx="4" fill="#fde68a" />
      <rect x="180" y="112" width="32" height="58" rx="4" fill="#1e3a8a" />
      <rect x="236" y="36" width="44" height="26" rx="10" fill="#13b4d4" />
    </svg>
  );
}

function FunnelFallback() {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" role="presentation">
      {[100, 160, 220].map((x) => (
        <g key={x}>
          <rect x={x - 25} y="14" width="50" height="34" rx="5" fill="#ffffff" stroke="#e2e8f0" />
          <rect x={x - 20} y="19" width="40" height="15" rx="3" fill="#bfd3fb" />
        </g>
      ))}
      <ellipse cx="160" cy="82" rx="58" ry="14" fill="none" stroke="#3b7bf6" strokeWidth="4" />
      <ellipse cx="160" cy="120" rx="40" ry="10" fill="none" stroke="#3b7bf6" strokeWidth="4" />
      <ellipse cx="160" cy="154" rx="23" ry="6" fill="none" stroke="#3b7bf6" strokeWidth="4" />
      <rect x="138" y="178" width="44" height="36" rx="5" fill="#f8fafc" stroke="#e2e8f0" />
      <rect x="138" y="178" width="44" height="9" rx="3" fill="#0f2a52" />
      <path d="M151 199 l6 6 l11 -12" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const BOOKED = new Set(["0-1", "2-0", "1-2", "3-1", "4-0", "2-2"]);

function CalendarFallback() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="presentation">
      <g transform="translate(70 22)">
        <rect x="0" y="0" width="180" height="150" rx="14" fill="#f8fafc" stroke="#e2e8f0" />
        <rect x="8" y="10" width="164" height="24" rx="8" fill="#0f2a52" />
        <circle cx="42" cy="2" r="6" fill="none" stroke="#94a3b8" strokeWidth="3" />
        <circle cx="138" cy="2" r="6" fill="none" stroke="#94a3b8" strokeWidth="3" />
        {Array.from({ length: 3 }, (_, r) =>
          Array.from({ length: 5 }, (_, c) => (
            <rect
              key={`${c}-${r}`}
              x={14 + c * 31.5}
              y={46 + r * 33}
              width="25"
              height="25"
              rx="5"
              fill={BOOKED.has(`${c}-${r}`) ? "#3b7bf6" : "#dbe3ee"}
            />
          )),
        )}
      </g>
    </svg>
  );
}
