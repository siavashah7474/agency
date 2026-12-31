import { useState } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { TEST } from "@/data/focus/phoneOrWhatsapp.nl";
import { darkFocus } from "@/components/home2027/style";
import { Choice } from "../kit";

// Dutch only (phone or WhatsApp). Four answers put weights on a scale; the side that goes down fits better.
// Nothing is sent or stored.

const link = `mt-4 inline-flex min-h-11 items-center rounded font-semibold underline decoration-[#4fe3f7] decoration-2 underline-offset-[6px] hover:decoration-white ${darkFocus}`;

export default function ContactBalance() {
  const still = useReducedMotion();
  const [picked, setPicked] = useState<Record<string, number>>({});
  const answers = TEST.questions.map((q) => q.options[picked[q.id]]).filter(Boolean);
  const load = (side: "phone" | "chat") => answers.reduce((n, a) => n + (a.side === side ? a.weight ?? 0 : 0), 0);
  const phone = load("phone");
  const chat = load("chat");
  const diff = chat - phone;
  const left = TEST.questions.length - answers.length;
  const done = left === 0;
  const result = TEST.results[diff >= 2 ? "chat" : diff <= -2 ? "phone" : "both"];
  const tilt = Math.max(-14, Math.min(14, diff * 4));
  const spring = still ? { duration: 0 } : { type: "spring" as const, stiffness: 90, damping: 11 };

  const pan = (side: "phone" | "chat", n: number) => {
    const Icon = side === "phone" ? Phone : MessageCircle;
    return (
      <motion.div initial={false} animate={{ rotate: -tilt }} transition={spring} className={`absolute bottom-full flex w-[7.5rem] flex-col items-center sm:w-36 ${side === "phone" ? "start-0 origin-bottom" : "end-0 origin-bottom"}`}>
        <span className="mb-1.5 flex h-[5.75rem] flex-col-reverse items-center gap-1" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => <motion.span key={i} initial={still ? false : { opacity: 0, y: -46 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeIn" }} className={`h-3.5 rounded-[4px] shadow-[0_3px_0_rgba(0,8,30,0.45)] ${side === "phone" ? "bg-[#ffb84d]" : "bg-[#4fe3f7]"}`} style={{ width: `${4.6 - i * 0.55}rem` }} />)}
        </span>
        <span className={`flex w-full items-center justify-center gap-2 rounded-xl px-3 py-3.5 font-semibold shadow-[0_7px_0_rgba(0,8,30,0.4),0_26px_30px_-14px_rgba(0,8,30,0.8)] ${side === "phone" ? "bg-[#ffdca8] text-[#4d2c00]" : "bg-white text-[#0c2d5a]"}`}><Icon className="h-5 w-5 shrink-0" aria-hidden="true" />{TEST[side]}</span>
      </motion.div>
    );
  };

  return (
    <div data-testid="demo-balance" className="grid gap-x-20 gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[auto_1fr]">
      <div className="order-2 space-y-6 lg:order-none lg:row-span-2">
        {TEST.questions.map((q) => (
          <fieldset key={q.id}>
            <legend className="mb-2.5 text-lg font-medium text-white">{q.ask}</legend>
            <div className="flex flex-wrap gap-2">{q.options.map((o, i) => <Choice key={o.label} dark on={picked[q.id] === i} onClick={() => setPicked((p) => ({ ...p, [q.id]: i }))} testId={`button-${q.id}-${i}`}>{o.label}</Choice>)}</div>
          </fieldset>
        ))}
      </div>

      <div className="relative order-1 lg:order-none">
        {!answers.length && <p className="absolute inset-x-0 top-6 text-center text-xl font-semibold leading-snug lg:top-10">{TEST.start}</p>}
        <div className="mx-auto max-w-lg pt-40 [perspective:1300px] lg:pt-44">
          <div className="[transform:rotateX(14deg)]" role="img" aria-label={`${TEST.phone} ${phone}, ${TEST.chat} ${chat}`}>
            <motion.div initial={false} animate={{ rotate: tilt }} transition={spring} className="relative h-4 origin-center rounded-full bg-gradient-to-b from-[#5b93f5] to-[#1d5fe0] shadow-[0_8px_0_#123f8f,0_40px_40px_-10px_rgba(0,8,30,0.7)]">
              {pan("phone", phone)}
              {pan("chat", chat)}
            </motion.div>
            <div className="mx-auto h-24 w-28 bg-gradient-to-b from-[#2f6fe6] to-[#0f3d86] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
            <div className="mx-auto h-2.5 w-52 rounded-full bg-[#0f3d86]" />
          </div>
        </div>
      </div>
      <div className="order-3 lg:order-none">
        <div aria-live="polite">
          {done ? (
            <motion.div key={result.title} initial={still ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <p className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl" data-testid="text-balance-result">{result.title}</p>
              <p className="mt-3 max-w-lg text-lg leading-relaxed text-[#dbe7f7]">{result.text}</p>
              <span className="flex flex-wrap gap-x-7">
                {result.href.startsWith("#") ? <a href={result.href} className={link}>{result.cta}</a> : <Link href={result.href} className={link}>{result.cta}</Link>}
                <button type="button" onClick={() => setPicked({})} className={`mt-4 min-h-11 rounded font-medium text-[#c3d3ea] hover:text-white ${darkFocus}`}>{TEST.again}</button>
              </span>
            </motion.div>
          ) : <p className="text-xl font-semibold leading-snug">{left === 1 ? "Nog één vraag." : `Nog ${left} vragen.`}</p>}
        </div>
        <p className="mt-3 text-sm text-[#a9c0df]">{TEST.hint}</p>
      </div>
    </div>
  );
}
