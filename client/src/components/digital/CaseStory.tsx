import { ArrowRight } from "lucide-react";
import { Checks, Section, Steps } from "@/components/site/kit";
import type { MainCase } from "@/data/digitalData";
import { useL } from "@/i18n/useDigital";

const STATUS = { Working: "bg-[#c9f1f7] text-[#0b4654]", "Being tested": "bg-[#ffe6c2] text-[#6b3d00]", "In development": "bg-[#dbe6fb] text-[#123f7e]" } as const;
const STATUS_NL = { Working: "Werkt", "Being tested": "Wordt getest", "In development": "In ontwikkeling" } as const;
const STATUS_TR = { Working: "Çalışıyor", "Being tested": "Test ediliyor", "In development": "Geliştiriliyor" } as const;

/** The story of a main project: the problem, what changed area by area, how it went, and the result. */
export default function CaseStory({ study }: { study: MainCase }) {
  const L = useL();
  const prototype = study.changes.some((c) => c.image);
  return (
    <>
      <section className="bg-[#ffe9cc] py-14 md:py-20" aria-labelledby="problem-title">
        <div className="container mx-auto px-6">
          <h2 id="problem-title" className="text-lg font-semibold text-[#92400e]">{L("The problem", "Het probleem", "Sorun")}</h2>
          <p className="mt-3 max-w-4xl text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#4d2c00] md:text-4xl md:leading-[1.2]">{study.problem}</p>
        </div>
      </section>

      <Section title={study.changesTitle} lead={study.changesLead}>
        <ul className={prototype ? "space-y-20 md:space-y-28" : "divide-y divide-[#c9d8ec] border-y border-[#c9d8ec]"}>
          {study.changes.map((c, i) => {
            const texts = (
              <>
                {c.before && <div><p className="font-semibold text-slate-500">{study.beforeLabel}</p><p className="mt-1 leading-relaxed text-slate-600">{c.before}</p></div>}
                <div className={c.before || prototype ? "" : "md:col-span-2"}><p className="font-semibold text-[#174fc0]">{c.status === "In development" ? L("What is coming", "Wat eraan komt", "Sırada ne var") : c.status === "Being tested" ? L("In test", "In test", "Testte") : c.before ? study.nowLabel : L("What Sia does", "Wat Sia doet", "Sia ne yapıyor")}</p><p className="mt-1 text-lg leading-relaxed text-[#0b1b34]">{c.now}</p></div>
              </>
            );
            return c.image ? (
              <li key={c.area} className={`grid items-center gap-8 lg:gap-16 ${i % 2 ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" : "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"}`}>
                <div className={`[perspective:1800px] ${i % 2 ? "lg:order-2" : ""}`}><img src={c.image.src} alt={c.image.alt} width={1440} height={c.image.height} loading="lazy" decoding="async" className={`h-auto w-full rounded-xl shadow-[0_44px_60px_-38px_rgba(4,16,40,0.75)] ${i % 2 ? "lg:[transform:rotateY(-6deg)]" : "lg:[transform:rotateY(6deg)]"}`} /></div>
                <div><h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-[#0b1b34]">{c.area}</h3><div className="mt-5 space-y-5">{texts}</div></div>
              </li>
            ) : (
              <li key={c.area} className="grid gap-x-12 gap-y-4 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
                <div><h3 className="text-xl font-semibold leading-snug text-[#0c2d5a]">{c.area}</h3>{c.status && <span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-semibold ${STATUS[c.status]}`}>{L(c.status, STATUS_NL[c.status], STATUS_TR[c.status])}</span>}</div>
                <div className="relative grid gap-x-16 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">{texts}{c.before && <ArrowRight className="absolute left-[calc(41.7%-2.6rem)] top-1 hidden h-6 w-6 text-[#35c9e2] md:block" aria-hidden="true" />}</div>
              </li>
            );
          })}
        </ul>
        {prototype && <p className="mt-10 text-slate-500">{L("All data in these screens is simulated. Names of people and other companies are replaced by neutral labels.", "Alle gegevens in deze schermen zijn gesimuleerd. Namen van mensen en andere bedrijven zijn vervangen door neutrale namen.", "Bu ekranlardaki tüm veriler simüle edilmiştir. Kişi ve diğer şirket adları nötr etiketlerle değiştirilmiştir.")}</p>}
      </Section>

      <Section tone="mist" title={study.processTitle}><Steps items={study.process.map((p) => ({ name: p.title, text: p.text }))} /></Section>

      <Section tone="dark" title={study.outcomeTitle || L("The result", "Het resultaat", "Sonuç")} beside>
        {study.outcome.length > 0 && <Checks dark className="mb-8 text-lg" items={study.outcome} />}
        <p className={prototype ? "leading-relaxed text-[#c3d3ea]" : "text-2xl font-medium leading-snug md:text-3xl"}>{!prototype ? study.result : <><strong className="font-semibold text-white">{L("To be clear:", "Voor de duidelijkheid:", "Açık olmak gerekirse:")}</strong> {study.progress} {L("So it did not change the company's daily work.", "Het heeft het dagelijks werk van het bedrijf dus niet veranderd.", "Yani şirketin günlük işini değiştirmedi.")}</>}</p>
        {!prototype && <p className="mt-6 leading-relaxed text-[#c3d3ea]"><strong className="font-semibold text-white">{study.progressLabel}:</strong> {study.progress}</p>}
      </Section>
    </>
  );
}
