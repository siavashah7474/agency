import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DEMO } from "@/data/focus/healthTourism.tr";
import { darkFocus } from "@/components/home2027/style";
import { Choice } from "../kit";

// Turkish only (health tourism CRM). One patient's details lie scattered over phones, papers and lists;
// one button gathers them into a single file. The path above shows how the file grows. All made up.

// Where each line lies when the file is scattered: sideways, up or down, and a little turned.
const MESS = [[-9, -6, -5], [10, 4, 3.5], [-10, 5, 3], [9, 0, -4], [-8, 5, 4], [10, 1, -3], [-9, 0, 4], [7, 7, -5]];
const PAPER = ["#ffffff", "#ffffff", "#dff0e4", "#fff3c4", "#ffffff", "#dff0e4", "#ffffff", "#ffe0b0"];

export default function PatientFile() {
  const still = useReducedMotion();
  const [stage, setStage] = useState(2);
  const [one, setOne] = useState(false);
  const now = DEMO.stages[stage];
  // The last row was never written down anywhere, so it is not a place.
  const places = new Set(DEMO.rows.filter((r) => r.stage <= stage && r.stage < 4).map((r) => r.where)).size;
  const move = still ? { duration: 0 } : { type: "spring" as const, stiffness: 120, damping: 17 };
  return (
    <div data-testid="demo-file-tr">
      <p className="mb-3 text-[#dbe7f7]">{DEMO.choose}</p>
      <div className="flex flex-wrap gap-2">{DEMO.stages.map((s, i) => <Choice key={s.id} dark on={i === stage} onClick={() => setStage(i)} testId={`button-stage-${s.id}`}>{s.name}</Choice>)}</div>

      <div className="mt-7 [perspective:1500px]">
        <motion.div initial={false} animate={one ? { rotateY: -9, rotateX: 4, backgroundColor: "rgba(255,255,255,1)" } : { rotateY: 0, rotateX: 0, backgroundColor: "rgba(255,255,255,0.05)" }} transition={{ duration: still ? 0 : 0.5 }} className={`rounded-2xl p-4 sm:p-5 ${one ? "shadow-[-26px_44px_60px_-30px_rgba(0,8,30,0.85)]" : "ring-1 ring-white/15"}`}>
          <div className={`flex items-baseline justify-between gap-4 transition-colors duration-300 ${one ? "text-[#0b1b34]" : "text-[#c3d3ea]"}`}><p className="text-lg font-semibold">{DEMO.patient}</p><p className="text-sm">{DEMO.file}</p></div>
          <ul className="mt-3 space-y-1.5">
            {DEMO.rows.map((r, i) => {
              const known = r.stage <= stage;
              const [x, y, turn] = MESS[i];
              return (
                <motion.li key={r.label} initial={false} animate={one || !known ? { x: "0%", y: 0, rotate: 0 } : { x: `${x}%`, y, rotate: turn }} transition={{ ...move, delay: still || !one ? 0 : i * 0.04 }}
                  style={{ backgroundColor: !known ? "transparent" : one ? "#eff4fb" : PAPER[i], zIndex: known ? 1 : 0 }}
                  className={`relative flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 py-1.5 text-[15px] leading-tight ${known ? `text-[#0b1b34] ${one ? "" : "mx-auto w-[82%] shadow-[0_14px_20px_-10px_rgba(0,8,30,0.75)]"}` : one ? "border border-dashed border-slate-300 text-slate-500" : "border border-dashed border-white/20 text-[#8fa9cc]"}`}>
                  <span className={one && known ? "text-slate-600" : ""}>{r.label}</span>{" "}
                  {known && <span className={`text-end font-semibold ${one ? "" : "text-[#92400e]"}`}>{one ? r.value : r.where}</span>}
                </motion.li>
              );
            })}
          </ul>
          <p className={`mt-3 flex min-h-[3.75rem] flex-wrap items-center justify-between gap-x-4 rounded-xl px-4 py-2.5 leading-tight transition-colors duration-300 ${one ? "bg-[#0c2d5a] text-white" : "border border-dashed border-white/20 text-[#c3d3ea]"}`}>
            <span className="text-sm">{DEMO.nextLabel}</span>{" "}<span className="font-semibold">{one ? `${now.next} (${now.who})` : "?"}</span>
          </p>
        </motion.div>
      </div>

      <p className="relative z-10 mt-7 text-lg font-semibold leading-snug" aria-live="polite" data-testid="text-file-state">{one ? DEMO.calm : DEMO.messy(places)}</p>
      <button type="button" onClick={() => setOne((v) => !v)} data-testid="button-gather" className={`relative z-10 mt-3 min-h-12 rounded-full bg-[#4fe3f7] px-6 font-semibold text-[#06263a] hover:bg-[#8feefb] ${darkFocus}`}>{one ? DEMO.scattered : DEMO.together}</button>
      <p className="mt-4 text-sm text-[#a9c0df]">{DEMO.hint}</p>
    </div>
  );
}
