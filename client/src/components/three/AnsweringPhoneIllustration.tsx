import { lazy, Suspense, useRef, useState } from "react";
import { useThreeMode } from "./gate";
import type { PhoneStory } from "./AnsweringPhone";

const AnsweringPhone = lazy(() => import("./AnsweringPhone"));

/**
 * A phone that answers for you, decorative. story="call": missed call → text back.
 * story="message": a message waits unread → the reply goes out. The flat drawing is what
 * pre-rendered pages, reduced-motion visitors and browsers without WebGL see; it also holds
 * the space, so nothing shifts when the 3D version loads as the illustration comes into view.
 */
export default function AnsweringPhoneIllustration({
  story = "call",
  tone = "light",
  className = "",
}: {
  story?: PhoneStory;
  tone?: "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mode = useThreeMode(ref);
  const [ready, setReady] = useState(false);
  const dark = tone === "dark";

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none relative aspect-[5/4] w-full ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
        <StaticPhone dark={dark} story={story} />
      </div>
      {mode !== "off" && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Suspense fallback={null}>
            <AnsweringPhone lite={mode === "lite"} dark={dark} story={story} onReady={() => setReady(true)} />
          </Suspense>
        </div>
      )}
    </div>
  );
}

// The same story as one still frame.
function StaticPhone({ dark, story }: { dark: boolean; story: PhoneStory }) {
  return (
    <svg viewBox="0 0 250 200" className="h-full w-full">
      <rect x="95" y="25" width="60" height="120" rx="12" fill={dark ? "#334155" : "#0f2a52"} />
      <rect x="99" y="29" width="52" height="112" rx="8" fill="#0b1830" />
      <rect x="117" y="33" width="16" height="4" rx="2" fill="#1e3a66" />
      {story === "call" ? (
        <>
          <circle cx="125" cy="63" r="22" fill="none" stroke="#7aa7ff" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="125" cy="63" r="14" fill="#f59e0b" />
          <g transform="rotate(-28 125 64)" fill="#fff">
            <path d="M117.5 65 a7.5 7.5 0 0 1 15 0" fill="none" stroke="#fff" strokeWidth="3" />
            <rect x="114" y="64" width="7" height="4.5" rx="1.5" />
            <rect x="129" y="64" width="7" height="4.5" rx="1.5" />
          </g>
        </>
      ) : (
        <circle cx="125" cy="63" r="7" fill="#f59e0b" />
      )}
      <rect x="111" y="88" width="28" height="3.5" rx="1.75" fill="#1e3a66" />
      <rect x="116" y="96" width="18" height="3.5" rx="1.75" fill="#1e3a66" />
      {/* the reply, with typing dots */}
      <path d="M160 40 h44 a12 12 0 0 1 12 12 v10 a12 12 0 0 1 -12 12 h-30 l-12 9 l2 -9 h-4 a12 12 0 0 1 -12 -12 v-10 a12 12 0 0 1 12 -12 z" fill="#3b7bf6" />
      <circle cx="173" cy="57" r="3.5" fill="#fff" />
      <circle cx="185" cy="57" r="3.5" fill="#fff" />
      <circle cx="197" cy="57" r="3.5" fill="#fff" />
      {/* the customer's message */}
      <path d="M40 95 h38 a10 10 0 0 1 10 10 v8 a10 10 0 0 1 -10 10 h-30 l-10 7 l1 -7 a10 10 0 0 1 -9 -10 v-8 a10 10 0 0 1 10 -10 z" fill={dark ? "#e2e8f0" : "#ffffff"} stroke={dark ? "none" : "#dbe4f3"} />
      <rect x="47" y="104" width="34" height="4" rx="2" fill="#13b4d4" />
      <rect x="47" y="112" width="22" height="4" rx="2" fill="#13b4d4" />
      {/* booked */}
      <circle cx="185" cy="132" r="13" fill="#10b981" />
      <path d="M179 132 l4 4 l8 -9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
