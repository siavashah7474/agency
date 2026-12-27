import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type DemoTopic } from "@/data/homeData";
import { useL } from "@/i18n/useDigital";
import { useHome } from "@/i18n/useHome";
import { h2 } from "./style";
import { trackEvent } from "@/components/GoogleAnalytics";

const TONE: Record<DemoTopic["morning"]["tone"], string> = {
  done: "bg-[#d5f3f8] text-[#0b4654]",
  call: "bg-white text-[#0c2d5a]",
  person: "bg-[#ffe6c2] text-[#6b3d00]",
};

/** Ask a closed practice something. Written answers, no AI call: free, instant and always safe. */
export default function ReceptionistDemo() {
  const reduced = useReducedMotion();
  const { DEMO } = useHome();
  const L = useL();
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState<string | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const topics = asked.map((id) => DEMO.topics.find((t) => t.id === id)!);
  const left = DEMO.topics.filter((t) => !asked.includes(t.id));

  const ask = (id: string) => {
    setAsked((a) => [...a, id]);
    setTyping(id);
    trackEvent("demo_question", "ai_receptionist", id);
  };
  useEffect(() => {
    if (!typing) return;
    const timer = window.setTimeout(() => setTyping(null), reduced ? 0 : 1100);
    return () => window.clearTimeout(timer);
  }, [typing, reduced]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [asked, typing, reduced]);

  return (
    <section id="try-it" className="overflow-hidden bg-[#e9f0f9] py-20 md:py-28" aria-labelledby="demo-heading">
      <div className="container mx-auto grid items-center gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_360px_minmax(0,1fr)] lg:gap-14">
        <div className="self-center">
          <h2 id="demo-heading" className={h2}>{DEMO.title}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-600">{DEMO.text}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-500">{DEMO.note}</p>
        </div>

        <div className="mx-auto w-full max-w-[360px] [perspective:1500px]">
          <div className="rounded-[2.6rem] bg-[#0b1b34] p-2.5 shadow-[-34px_44px_60px_-30px_rgba(12,45,90,0.55),inset_0_0_0_1.5px_rgba(255,255,255,0.14)] lg:[transform:rotateY(10deg)_rotateX(3deg)]">
            <div className="flex h-[560px] flex-col overflow-hidden rounded-[2.05rem] bg-white">
              <div className="flex items-center justify-between bg-[#0c2d5a] px-5 pb-3 pt-4 text-white">
                <p className="font-semibold">{DEMO.practice}</p>
                <p className="text-sm text-[#c3d3ea]">21:47</p>
              </div>
              <div ref={log} className="flex-1 space-y-2.5 overflow-y-auto bg-[#f3f7fc] px-3.5 py-4 text-[15px] leading-snug" role="log" aria-live="polite" data-testid="demo-log">
                <p className="max-w-[86%] rounded-2xl rounded-es-sm bg-white px-3.5 py-2.5 text-slate-800 shadow-sm">{DEMO.greeting}</p>
                {topics.map((t) => (
                  <div key={t.id} className="space-y-2.5">
                    <motion.p initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="ms-auto w-fit max-w-[84%] rounded-2xl rounded-ee-sm bg-[#1d5fe0] px-3.5 py-2.5 text-white">{t.ask}</motion.p>
                    {typing === t.id ? (
                      <p className="flex w-fit gap-1 rounded-2xl rounded-es-sm bg-white px-4 py-3.5 shadow-sm" aria-label={L("Writing", "Aan het typen", "Yazıyor")}>
                        {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400" style={{ animationDelay: `${i * 160}ms` }} />)}
                      </p>
                    ) : (
                      <p className="max-w-[86%] rounded-2xl rounded-es-sm bg-white px-3.5 py-2.5 text-slate-800 shadow-sm">{t.answer}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex min-h-[132px] flex-wrap content-center gap-2 border-t border-slate-200 bg-white p-3" role="group" aria-label={L("Choose a question", "Kies een vraag", "Bir soru seçin")}>
                {left.map((t) => (
                  <button key={t.id} type="button" disabled={!!typing} onClick={() => ask(t.id)} data-testid={`button-demo-${t.id}`}
                    className="min-h-11 rounded-full border border-[#b9cdea] px-3.5 text-start text-sm font-medium leading-tight text-[#0c2d5a] transition-colors hover:bg-[#e9f0f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50">
                    {t.ask}
                  </button>
                ))}
                {left.length === 0 && (
                  <button type="button" disabled={!!typing} onClick={() => setAsked([])} className="mx-auto min-h-11 rounded-full px-4 text-sm font-semibold text-[#0c2d5a] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{L("Start again", "Opnieuw beginnen", "Yeniden başla")}</button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="self-center lg:ps-2">
          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{L("The next morning, 08:00", "De volgende ochtend, 08:00", "Ertesi sabah, 08:00")}</h3>
          {topics.length === 0 && <p className="mt-3 leading-relaxed text-slate-600">{L("Your team's list is still empty. Choose a question on the phone.", "De lijst van uw team is nog leeg. Kies een vraag op de telefoon.", "Ekibinizin listesi henüz boş. Telefonda bir soru seçin.")}</p>}
          <ul className="mt-5 space-y-3" data-testid="demo-morning">
            <AnimatePresence>
              {topics.filter((t) => t.id !== typing).map((t) => (
                <motion.li key={t.id} initial={reduced ? false : { opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className={`rounded-xl px-4 py-3 ${TONE[t.morning.tone]}`}>
                  <span className="block font-semibold">{t.morning.label}</span>
                  <span className="text-[15px] leading-snug">{t.morning.text}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </section>
  );
}
