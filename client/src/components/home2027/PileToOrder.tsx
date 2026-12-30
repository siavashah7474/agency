import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useLiveRender } from "@/lib/prerender";
import { type PileItem } from "@/data/homeData";
import { useHome } from "@/i18n/useHome";

// Scrolling tidies the pile: the same six things, first as they arrive and then in one system.
// With reduced motion, and in the static HTML, the tidy version is shown at once.

// Where each thing lies on the pile: offset from its tidy place in % of the board, and its tilt.
const MESS = [
  { x: 22, y: 74, r: -12, z: 50 },
  { x: -26, y: 88, r: 8, z: 15 },
  { x: 14, y: 34, r: -6, z: 70 },
  { x: -18, y: -44, r: 12, z: 85 },
  { x: 30, y: -34, r: -14, z: 105 },
  { x: -46, y: -92, r: 10, z: 30 },
];

const LOOKS: Record<PileItem["messy"]["kind"], string> = {
  chat: "rounded-2xl rounded-es-sm bg-[#d9f7e3] text-[#0d3b22]",
  sheet: "rounded-md bg-white text-slate-800 [background-image:linear-gradient(#d5e6da_1px,transparent_1px),linear-gradient(90deg,#d5e6da_1px,transparent_1px)] [background-size:56px_22px]",
  paper: "rounded-[3px] bg-[#fbfbf8] text-slate-800",
  note: "rounded-[3px] bg-[#ffe27a] text-[#4a3700]",
  review: "rounded-xl bg-white text-slate-800",
  mail: "rounded-lg bg-[#e6edfb] text-[#0c2d5a]",
};

function Item({ item, i, p }: { item: PileItem; i: number; p: MotionValue<number> }) {
  const m = MESS[i];
  // Each thing leaves the pile a little after the one before it.
  const start = 0.12 + i * 0.07;
  const t = useTransform(p, [start, start + 0.36], [0, 1], { clamp: true });
  const transform = useTransform(t, (v) => {
    const e = 1 - v * v * (3 - 2 * v);
    return `translate3d(${m.x * e}%,${m.y * e}%,${m.z * e}px) rotateX(${14 * e}deg) rotateZ(${m.r * e}deg)`;
  });
  const messy = useTransform(t, [0.55, 0.9], [1, 0]);
  const tidy = useTransform(t, [0.4, 0.55], [0, 1]);
  return (
    <motion.li className="relative h-[104px] [transform-style:preserve-3d] sm:h-[120px]" style={{ transform, zIndex: Math.round(m.z / 10) }}>
      <motion.div aria-hidden="true" style={{ opacity: messy }} className={`absolute inset-0 flex flex-col justify-center overflow-hidden px-4 shadow-[0_18px_30px_-14px_rgba(12,45,90,0.45)] ${LOOKS[item.messy.kind]}`}>
        <span className="truncate text-sm font-semibold sm:text-base">{item.messy.head}</span>
        <span className="mt-0.5 text-sm leading-snug">{item.messy.text}</span>
      </motion.div>
      <motion.div style={{ opacity: tidy }} className="absolute inset-0 flex flex-col justify-between rounded-xl bg-white p-3.5 ring-1 ring-[#cfdcee] sm:p-4">
        <span className="text-[13px] font-medium text-[#1d5fe0]">{item.tidy.area}</span>
        <span className="text-sm font-semibold leading-tight text-[#0b1b34] sm:text-base">{item.tidy.text}</span>
        <span className="text-[13px] font-medium text-[#0b6b7d]">{item.tidy.state}</span>
      </motion.div>
    </motion.li>
  );
}

export default function PileToOrder() {
  const ref = useRef<HTMLElement>(null);
  const { PILE } = useHome();
  const reduced = useReducedMotion();
  const live = useLiveRender();
  const moving = live && !reduced;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const spring = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const done = useTransform(spring, () => 1);
  const [after, setAfter] = useState(true);
  useEffect(() => {
    if (!moving) return setAfter(true);
    const on = (v: number) => setAfter(v > 0.58);
    on(spring.get());
    return spring.on("change", on);
  }, [moving, spring]);
  const p = moving ? spring : done;

  return (
    <section ref={ref} className={`relative bg-[#e9f0f9] ${moving ? "h-[230vh]" : ""}`} aria-labelledby="pile-heading">
      <div className={`flex flex-col justify-center overflow-hidden ${moving ? "sticky top-16 h-[calc(100svh-4rem)]" : "py-20 md:py-28"}`}>
        <div className="container mx-auto grid items-center gap-8 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="grid">
            {[{ on: !after, h: PILE.before, t: PILE.beforeText }, { on: after, h: PILE.after, t: PILE.afterText }].map((s, i) => (
              <div key={s.h} className={`col-start-1 row-start-1 transition-opacity duration-500 ${s.on ? "opacity-100" : "opacity-0"}`} aria-hidden={i === 0 ? true : undefined}>
                <h2 id={i === 1 ? "pile-heading" : undefined} className="max-w-md text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0b1b34] sm:text-[2.25rem] lg:text-[3.2rem]">{s.h}</h2>
                <p className="mt-3 max-w-sm text-lg leading-relaxed text-slate-600 md:mt-5">{s.t}</p>
              </div>
            ))}
          </div>
          <div className="[perspective:1400px]">
            <ul className={`grid grid-cols-2 gap-2.5 rounded-3xl p-2.5 transition-colors duration-700 [transform-style:preserve-3d] sm:gap-4 sm:p-5 ${after ? "bg-[#0c2d5a]" : "bg-transparent"}`}>
              {PILE.items.map((item, i) => <Item key={item.id} item={item} i={i} p={p} />)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
