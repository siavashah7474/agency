import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useLiveRender } from "@/lib/prerender";
import { useThreeMode } from "@/components/three/gate";
import { type Block, type FlowStep } from "@/data/homeData";
import { useL } from "@/i18n/useDigital";
import { useHome } from "@/i18n/useHome";
import { darkFocus } from "./style";

const WorkflowScene = lazy(() => import("./WorkflowScene"));

function BlockView({ b }: { b: Block }) {
  if (b.t === "bubble")
    return (
      <p className={`w-fit max-w-full rounded-2xl px-3.5 py-2.5 text-[15px] font-medium leading-snug ${b.side === "in" ? "rounded-es-sm bg-[#e8eef7] text-slate-900" : "ms-auto rounded-ee-sm bg-[#1d5fe0] text-white"}`}>{b.text}</p>
    );
  if (b.t === "row")
    return (
      <p className="flex items-center justify-between rounded-lg bg-[#eff4fb] px-3 py-2.5 text-sm text-slate-600">
        {b.label} <span className="text-base font-semibold text-primary">{b.value}</span>
      </p>
    );
  if (b.t === "stars")
    return (
      <p className="flex gap-1 text-xl leading-none" aria-label={`${b.n} / 5`} role="img">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className={i < b.n ? "text-amber-500" : "text-slate-200"}>★</span>)}
      </p>
    );
  if (b.t === "button") return <p className="rounded-full bg-[#1d5fe0] py-2 text-center text-sm font-semibold text-white">{b.text}</p>;
  return <p className="text-[15px] leading-snug text-slate-800">{b.text}</p>;
}

/** The same card as in the 3D scene, as ordinary HTML: phones, reduced motion and the first paint. */
function FlowCard({ step, lit, className = "" }: { step: FlowStep; lit: boolean; className?: string }) {
  return (
    <div className={`flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-[0_24px_40px_-18px_rgba(0,8,30,0.7)] transition-opacity duration-500 ${lit ? "opacity-100" : "opacity-60"} ${className}`}>
      <p className="text-[13px] font-medium text-[#1d5fe0]">{step.place}</p>
      <p className="-mt-1.5 text-xl font-semibold text-[#0b1b34]">{step.title}</p>
      {step.blocks.map((b, i) => <BlockView key={i} b={b} />)}
    </div>
  );
}

const FLOW_MS = 3000;

export default function WorkflowHero() {
  const { openModal } = useBookingModal();
  const { HERO, WORKFLOWS } = useHome();
  const L = useL();
  const reduced = useReducedMotion();
  const live = useLiveRender();
  const mode = useThreeMode();
  const [which, setWhich] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [wide, setWide] = useState(false);
  const clock = useRef(0);
  const flow = WORKFLOWS[which];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const three = wide && mode !== "off";

  // Without the 3D scene the steps still walk by themselves, unless motion is reduced.
  useEffect(() => {
    if (three || !live || reduced || paused) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), FLOW_MS);
    return () => window.clearInterval(id);
  }, [three, live, reduced, paused, which]);

  const choose = (i: number) => {
    setWhich(i);
    setStep(0);
    clock.current = 0;
  };
  const goTo = (i: number) => {
    setStep(i);
    clock.current = 0.35 + i * 2.6;
  };
  const ready = useCallback(() => setDrawn(true), []);
  const seeDemo = () => document.getElementById("try-it")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });

  return (
    <section className="relative overflow-hidden bg-[#071a38] text-white" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_78%_100%,#1a56b5_0%,rgba(15,55,120,0.55)_38%,rgba(7,26,56,0)_75%)]" />
      <div className="container relative mx-auto px-6 pt-12 md:pt-14 lg:pt-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
          <h1 id="hero-heading" className="text-[2.55rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[3.9rem] xl:text-[4.35rem]">
            {HERO.line1} <span className="bg-gradient-to-r from-[#6ea8ff] to-[#35d6ee] bg-clip-text pb-[0.16em] text-transparent sm:block sm:whitespace-nowrap">{HERO.line2}</span>
          </h1>
          <div className="lg:pt-2">
            <p className="text-xl font-medium leading-snug [text-wrap:balance] md:text-2xl">{HERO.support}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-[#c3d3ea]">{HERO.text}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start xl:flex-row" data-primary-cta>
              <Button data-testid="button-hero-check" size="lg" onClick={() => openModal()} className={`h-auto min-h-12 rounded-full bg-white px-5 text-base font-semibold text-[#0c2d5a] hover:bg-[#dcebff] ${darkFocus}`}>
                {L("Get a free digitalization check", "Vraag een gratis check aan", "Ücretsiz analiz isteyin")}
              </Button>
              <Button data-testid="button-hero-demo" size="lg" variant="outline" onClick={seeDemo} className={`h-auto min-h-12 rounded-full bg-transparent [border-color:rgba(255,255,255,0.4)] px-5 text-base font-medium text-white hover:bg-white/10 hover:text-white ${darkFocus}`}>
                {L("Try the assistant", "Probeer de assistent", "Asistanı deneyin")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* The scene. The HTML cards are there from the first paint and make way for the 3D version. */}
      <div className="relative mt-8 h-[262px] md:mt-6 md:h-[clamp(290px,33vw,480px)] lg:-mt-4" data-testid="hero-workflow">
        <div className={`container mx-auto h-full px-6 transition-opacity duration-500 ${three && drawn ? "invisible opacity-0" : "opacity-100"}`}>
          <div className="relative mx-auto h-full max-w-[340px] [perspective:1100px] md:hidden" aria-hidden="true">
            {flow.steps.map((s, i) => {
              const off = i - step;
              return (
                <div key={i} className="absolute inset-x-0 top-0 transition-[transform,opacity] duration-700 ease-out"
                  style={{ transform: off < 0 ? "translate3d(-112%,20px,-160px) rotateY(38deg)" : `translate3d(${off * 26}px,${off * 20}px,${off * -110}px) rotateY(-7deg)`, opacity: off < 0 ? 0 : 1 - off * 0.18, zIndex: 10 - off }}>
                  <FlowCard step={s} lit={off <= 0} className="h-[196px]" />
                </div>
              );
            })}
          </div>
          <div className="mx-auto hidden h-full max-w-[1120px] grid-cols-4 items-end gap-5 pb-6 md:grid" aria-hidden="true">
            {flow.steps.map((s, i) => (
              <div key={i} style={{ transform: `translateY(${(3 - i) * 14 - 24}px)` }}><FlowCard step={s} lit={i <= step} className="min-h-[210px]" /></div>
            ))}
          </div>
        </div>
        {three && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${drawn ? "opacity-100" : "opacity-0"}`}>
            <Suspense fallback={null}>
              <WorkflowScene workflow={flow} clockRef={clock} paused={paused} onStep={setStep} onReady={ready} />
            </Suspense>
          </div>
        )}
      </div>

      <div className="relative border-t border-white/10 bg-[#061530]/70 backdrop-blur-sm">
        <div className="container mx-auto grid gap-4 px-6 py-4 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10">
          <div role="group" aria-label={L("Choose an example", "Kies een voorbeeld", "Bir örnek seçin")} className="-mx-1 flex gap-1 overflow-x-auto px-1">
            {WORKFLOWS.map((w, i) => (
              <button key={w.id} type="button" aria-pressed={i === which} onClick={() => choose(i)} data-testid={`button-flow-${w.id}`}
                className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors ${darkFocus} ${i === which ? "bg-white text-[#0c2d5a]" : "text-[#c3d3ea] hover:bg-white/10 hover:text-white"}`}>
                {w.tab}
              </button>
            ))}
          </div>
          <p className="min-h-[3rem] text-[15px] leading-relaxed text-[#dbe7f7] lg:min-h-0" data-testid="text-flow-caption">{flow.steps[step].caption}</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center" role="group" aria-label={L("Steps of this example", "Stappen van dit voorbeeld", "Bu örneğin adımları")}>
              {flow.steps.map((s, i) => (
                <button key={i} type="button" aria-label={`${L("Step", "Stap", "Adım")} ${i + 1}: ${s.place}`} aria-current={i === step ? "step" : undefined} onClick={() => goTo(i)} className={`grid h-9 w-9 place-items-center rounded-full ${darkFocus}`}>
                  <span className={`h-2.5 rounded-full transition-all duration-300 ${i === step ? "w-6 bg-[#4fe3f7]" : i < step ? "w-2.5 bg-[#4fe3f7]/60" : "w-2.5 bg-white/30"}`} />
                </button>
              ))}
            </div>
            {!reduced && (
              <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? L("Play the example", "Voorbeeld afspelen", "Örneği oynat") : L("Pause the example", "Voorbeeld pauzeren", "Örneği duraklat")} className={`grid h-10 w-10 place-items-center rounded-full text-[#c3d3ea] hover:bg-white/10 hover:text-white ${darkFocus}`}>
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
