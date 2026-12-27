import { Component, lazy, Suspense, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { pickThreeMode } from "@/components/three/gate";
import { useL } from "@/i18n/useDigital";
import { useHome } from "@/i18n/useHome";
import { darkFocus } from "./style";

// The office is a picture until the visitor asks for the real 3D scene, so it costs nothing before that.
const OfficeScene = lazy(() => import("./OfficeScene"));

class Fallback extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** The picture that becomes the real 3D office, with the story of one piece of work under it. */
export function OfficeStage() {
  const reduced = useReducedMotion();
  const { OFFICE } = useHome();
  const L = useL();
  const picture = L("/home/ai-office", "/home/ai-office-nl", "/home/ai-office-tr");
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [note, setNote] = useState("");

  const start = () => {
    if (!reduced && pickThreeMode() === "off") return setNote(L("This browser can't show the 3D office. The steps below tell the same story.", "Deze browser kan het 3D-kantoor niet tonen. De stappen hieronder vertellen hetzelfde verhaal.", "Bu tarayıcı 3D ofisi gösteremiyor. Aşağıdaki adımlar aynı hikâyeyi anlatıyor."));
    setNote("");
    setOpen(true);
  };

  return (
    <div id="ai-office" className="scroll-mt-20">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#cfe0f5]">
          <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]">
            <img src={`${picture}.webp`} srcSet={`${picture}-900.webp 900w, ${picture}.webp 1800w`} sizes="(min-width: 1280px) 1232px, 100vw" width={1800} height={900} loading="lazy" decoding="async" alt={L("The Webimot AI Office in 3D: rooms for research, writing, design, security and more, each with an AI agent at a desk.", "Het AI-kantoor van Webimot in 3D: kamers voor onderzoek, teksten, ontwerp, veiligheid en meer, elk met een AI-agent aan een bureau.", "Webimot yapay zekâ ofisi 3D olarak: araştırma, yazı, tasarım, güvenlik ve diğer odalar, her birinde masasında bir yapay zekâ ajanı.")} className="absolute inset-0 h-full w-full object-cover" />
            {open && (
              <Fallback onError={() => { setOpen(false); setNote(L("The 3D office could not start here. The steps below tell the same story.", "Het 3D-kantoor kon hier niet starten. De stappen hieronder vertellen hetzelfde verhaal.", "3D ofis burada başlatılamadı. Aşağıdaki adımlar aynı hikâyeyi anlatıyor.")); }}>
                <Suspense fallback={<p className="absolute inset-x-0 bottom-6 mx-auto w-fit rounded-full bg-[#0c2d5a] px-4 py-2 text-sm" role="status">{L("Opening the office…", "Het kantoor gaat open…", "Ofis açılıyor…")}</p>}>
                  <div className="absolute inset-0"><OfficeScene step={step} reduced={!!reduced} /></div>
                </Suspense>
              </Fallback>
            )}
          </div>
          <button type="button" onClick={open ? () => setOpen(false) : start} data-testid="button-office-toggle"
            className={`relative flex min-h-14 w-full items-center justify-center bg-[#1d5fe0] px-6 font-semibold text-white hover:bg-[#2a6df0] sm:absolute sm:right-6 sm:top-6 sm:min-h-12 sm:w-auto sm:rounded-full sm:bg-[#0c2d5a] sm:shadow-lg sm:hover:bg-[#123f7e] ${darkFocus}`}>
            {open ? OFFICE.close : OFFICE.open}
          </button>
        </div>
        {note && <p className="mt-4 text-[#c3d3ea]" role="status">{note}</p>}

        <ol className="mt-8 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-5">
          {OFFICE.story.map((s, i) => (
            <li key={s.agent}>
              <button type="button" onClick={() => setStep(i)} aria-pressed={i === step} data-testid={`button-office-${s.agent}`}
                className={`h-full w-full border-t-[3px] py-4 text-start transition-colors ${darkFocus} ${i === step ? "border-[#4fe3f7]" : "border-white/20 hover:border-white/50"}`}>
                <span className="block font-semibold">{s.who}</span>
                <span className={`mt-1 block text-[15px] leading-snug ${i === step ? "text-white" : "text-[#a9c0df]"}`}>{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-[#a9c0df]">{OFFICE.note}</p>
    </div>
  );
}

export default function OfficeShowcase() {
  const { OFFICE } = useHome();
  const L = useL();
  return (
    <section className="overflow-hidden bg-[#071a38] py-20 text-white md:py-28" aria-labelledby="office-heading">
      <div className="container mx-auto px-6">
        <div className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20">
          <h2 id="office-heading" className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[3rem] md:leading-[1.08] lg:text-[3.6rem]">{OFFICE.title}</h2>
          <div>
            <p className="max-w-lg text-lg leading-relaxed text-[#c3d3ea]">{OFFICE.text}</p>
            <Link href="/ai-office" className={`mt-4 inline-flex min-h-11 items-center rounded font-semibold underline decoration-[#4fe3f7] decoration-2 underline-offset-[6px] hover:decoration-white ${darkFocus}`}>{L("How our AI Office works", "Hoe ons AI-kantoor werkt", "Yapay zekâ ofisimiz nasıl çalışıyor")}</Link>
          </div>
        </div>
        <OfficeStage />
      </div>
    </section>
  );
}
