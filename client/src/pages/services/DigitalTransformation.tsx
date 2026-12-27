import { Actions, CaseTeaser, CtaBand, Facts, Faq, Page, PageHero, Section, Steps, serviceSchema } from "@/components/site/kit";
import ProcessMap from "@/components/site/demos/ProcessMap";
import { TRANSFORMATION } from "@/data/servicePages";
import { useL } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

const PATH = "/services/digital-transformation";
const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

/** The plan before the build: a wide process map first, then the plan itself as sheets of paper. */
export default function DigitalTransformation() {
  const t = useTexts(TRANSFORMATION);
  const L = useL();
  return (
    <Page seo={{ path: PATH, title: "Digital Transformation for Growing Businesses", description: "We map how your work really runs, find the biggest time and money leaks and write down what to fix first. Start with a free digitalization check.", keywords: "digital transformation consultancy, process mapping, digitalization plan, business process improvement", schema: serviceSchema({ name: "Digital transformation", description: t.lead, path: PATH, type: "Digital transformation consultancy", faqs: t.faqs }) }}>
      <PageHero layout="stack" title={t.title} lead={t.lead} crumbs={[{ label: L("Services", "Diensten", "Hizmetler"), href: "/systems" }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.main, ask: "Digitalization plan", testId: "button-transformation" }} second={{ label: t.second, href: "#plan" }} />}>
        <ProcessMap />
      </PageHero>

      <Section title={t.problem.title} beside><Facts items={t.problem.items} /></Section>

      <Section id="plan" tone="mist" title={t.work.title} lead={t.work.lead} className="scroll-mt-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {t.work.items.map((w, i) => (
            <li key={w.head} className={`flex min-h-[260px] flex-col rounded-[4px] bg-white p-6 shadow-[0_26px_40px_-22px_rgba(12,45,90,0.5)] transition-transform duration-500 hover:rotate-0 ${TILT[i]}`}>
              <h3 className="text-xl font-semibold leading-snug tracking-[-0.01em] text-[#0b1b34]">{w.head}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{w.text}</p>
              <PlanSketch i={i} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.steps!.title}><Steps items={t.steps!.items} /></Section>
      <Section tone="blue" title={t.benefits.title} beside><Facts items={t.benefits.items} dark /></Section>
      <CaseTeaser tone="white" slug="gloe-zeitz-ai-platform" {...t.proof} />
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Digitalization plan" }} />
    </Page>
  );
}

/** A small drawing of what is on each sheet: a map, three leaks, an order, a choice. */
function PlanSketch({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 200 64" className="mt-auto w-full pt-5" aria-hidden="true" fill="none" stroke="#1d5fe0" strokeWidth="2.5" strokeLinecap="round">
      {i === 0 && <><path d="M22 34h42M86 34h40M148 34h30" /><circle cx="13" cy="34" r="9" /><circle cx="75" cy="34" r="9" stroke="#f59e0b" fill="#ffedd1" /><circle cx="137" cy="34" r="9" /><circle cx="187" cy="34" r="9" /></>}
      {i === 1 && <><rect x="6" y="8" width="170" height="11" rx="3" fill="#f59e0b" stroke="none" /><rect x="6" y="28" width="112" height="11" rx="3" fill="#f7c36c" stroke="none" /><rect x="6" y="48" width="70" height="11" rx="3" fill="#fbdfae" stroke="none" /></>}
      {i === 2 && [0, 1, 2].map((k) => <g key={k}><circle cx={16} cy={12 + k * 21} r="8" fill={k ? "none" : "#1d5fe0"} /><path d={`M36 ${12 + k * 21}h${120 - k * 34}`} stroke={k ? "#a9c4ee" : "#1d5fe0"} /></g>)}
      {i === 3 && <><path d="M8 14l7 7 13-14" stroke="#0891a8" /><path d="M42 14h110" stroke="#a9c4ee" /><path d="M10 38l16 16M26 38L10 54" stroke="#d97706" /><path d="M42 46h84" stroke="#a9c4ee" /></>}
    </svg>
  );
}
