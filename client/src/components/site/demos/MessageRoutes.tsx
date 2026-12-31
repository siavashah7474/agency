import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, PhoneCall, Siren } from "lucide-react";
import { DEMO, type Route } from "@/data/focus/dental.nl";
import { darkFocus } from "@/components/home2027/style";

// Dutch only (dental practices). Choose a message and watch where it ends up: a block that drops into
// the appointment book, a name on the call list, or the emergency card. Everything in it is made up.

const TAKEN = new Set(["0-1", "0-2", "1-0", "1-1", "2-0", "2-2", "2-3"]);
const LOOK: Record<Route, string> = { book: "bg-[#4fe3f7] text-[#06263a]", call: "bg-white text-[#0c2d5a]", urgent: "bg-[#ffcf8a] text-[#4d2c00]" };

export default function MessageRoutes() {
  const still = useReducedMotion();
  const [id, setId] = useState(DEMO.messages[0].id);
  const [touched, setTouched] = useState(false);
  const m = DEMO.messages.find((x) => x.id === id)!;
  const Icon = { book: CalendarCheck, call: PhoneCall, urgent: Siren }[m.route];
  const enter = still || !touched ? false : { opacity: 0, y: 14 };
  const drop = still || !touched ? false : { opacity: 0, y: -90, rotateX: -50 };
  return (
    <div data-testid="demo-routes" className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12">
      <div>
        <p className="mb-3 font-medium text-[#dbe7f7]">{DEMO.choose}</p>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1" role="group" aria-label={DEMO.choose}>
          {DEMO.messages.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} data-testid={`button-route-${x.id}`} onClick={() => { setTouched(true); setId(x.id); }}
              className={`min-h-12 rounded-xl px-4 text-start font-medium leading-tight transition-colors ${darkFocus} ${x.id === id ? "bg-white text-[#0c2d5a]" : "bg-white/10 text-[#dbe7f7] ring-1 ring-white/20 hover:bg-white/15"}`}>{x.label}</button>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <p className="mb-3 font-medium text-[#dbe7f7]">{DEMO.reply}</p>
        <motion.div key={m.id} initial={enter} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-3 text-[17px] leading-snug" aria-live="polite">
          <p className="w-fit max-w-[92%] rounded-2xl rounded-es-sm bg-white px-4 py-3 text-slate-900">{m.ask}</p>
          <p className="ms-auto w-fit max-w-[92%] rounded-2xl rounded-ee-sm bg-[#1d5fe0] px-4 py-3 text-white">{m.answer}</p>
        </motion.div>
      </div>

      <div className="min-w-0 [perspective:1500px]">
        <p className="mb-3 font-medium text-[#dbe7f7]">{DEMO.desk}</p>
        <div className="lg:[transform:rotateY(-12deg)_rotateX(6deg)] lg:[transform-style:preserve-3d]">
          <div className="rounded-2xl bg-[#0f3566] p-3 shadow-[-26px_44px_60px_-30px_rgba(0,8,30,0.85)] ring-1 ring-white/10 sm:p-4">
            <div className="grid grid-cols-[2.9rem_repeat(3,minmax(0,1fr))] gap-1.5 text-[13px] sm:text-sm">
              <span className="pb-1 font-semibold text-[#c3d3ea]">{DEMO.day}</span>
              {DEMO.chairs.map((c) => <span key={c} className="truncate pb-1 text-center font-semibold text-[#c3d3ea]">{c}</span>)}
              {DEMO.times.flatMap((time, r) => [
                <span key={time} className="self-center tabular-nums text-[#c3d3ea]">{time}</span>,
                ...DEMO.chairs.map((c, k) => {
                  const mine = m.slot && m.slot[0] === k && m.slot[1] === r;
                  const taken = TAKEN.has(`${k}-${r}`);
                  return (
                    <span key={c + time} className={`relative block h-12 rounded-lg ${taken ? "bg-[#1d4f92] text-[#c3d3ea]" : "border border-dashed border-white/25"}`}>
                      {taken && <span className="grid h-full place-items-center">{DEMO.taken}</span>}
                      {mine && <motion.span key={m.id} initial={drop} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ type: "spring", stiffness: 170, damping: 17 }} className={`absolute inset-0 grid place-items-center rounded-lg px-1 text-center font-semibold leading-tight shadow-[0_10px_18px_-6px_rgba(0,8,30,0.8)] ${LOOK.book}`}>{m.tag}</motion.span>}
                    </span>
                  );
                }),
              ])}
            </div>
          </div>
          <div className="mt-3 min-h-[4.5rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={m.id} initial={drop} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 170, damping: 18 }} className={`flex items-center gap-4 rounded-2xl px-5 py-3.5 shadow-[-14px_26px_36px_-20px_rgba(0,8,30,0.85)] ${LOOK[m.route]}`}>
                <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span><span className="block font-semibold">{m.tag}</span>{" "}<span className="block text-[15px] leading-snug">{{ book: DEMO.booked, call: DEMO.list, urgent: DEMO.urgent }[m.route]}</span></span>
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <p className="relative z-10 mt-4 text-lg font-semibold leading-snug" data-testid="text-route-result">{m.result}</p>
        <p className="relative z-10 mt-1.5 text-sm text-[#a9c0df]">{DEMO.hint}</p>
      </div>
    </div>
  );
}
