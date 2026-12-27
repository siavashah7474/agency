import { ArrowDown, ArrowRight, Check } from "lucide-react";
import type { MainCase } from "@/data/digitalData";
import { useL } from "@/i18n/useDigital";

const STATUS = {
  Working: "border-emerald-200 bg-emerald-50 text-emerald-800",
  "Being tested": "border-violet-200 bg-violet-50 text-violet-800",
  "In development": "border-blue-200 bg-blue-50 text-blue-800",
} as const;
const STATUS_NL = { Working: "Werkt", "Being tested": "Wordt getest", "In development": "In ontwikkeling" } as const;
const STATUS_TR = { Working: "Çalışıyor", "Being tested": "Test ediliyor", "In development": "Geliştiriliyor" } as const;

/** The story of a main project: the problem, what changed area by area, how it went, and the result. */
export default function CaseStory({ study }: { study: MainCase }) {
  const L = useL();
  const prototype = study.changes.some((c) => c.image);
  return (
    <>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-lg font-bold text-slate-900">{L("The problem", "Het probleem", "Sorun")}</h2>
        <p className="mt-1.5 text-lg leading-relaxed text-slate-700">{study.problem}</p>
      </div>

      {!prototype && (
        <img src={study.image.src} alt={study.image.alt} width={1440} height={772} loading="lazy" decoding="async" className="h-auto w-full rounded-xl border shadow-sm" />
      )}

      <section aria-labelledby="changes-title">
        <h2 id="changes-title" className="text-2xl font-bold text-slate-900 md:text-3xl">{study.changesTitle}</h2>
        <p className="mt-2 text-lg leading-relaxed text-slate-600">{study.changesLead}</p>
        <ul className="mt-6 space-y-5">
          {study.changes.map((c) => (
            <li key={c.area} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-5 md:px-6">
                <h3 className="text-lg font-bold text-slate-900">{c.area}</h3>
                {c.status && <span className={`rounded-full border px-3 py-1 text-sm font-medium ${STATUS[c.status]}`}>{L(c.status, STATUS_NL[c.status], STATUS_TR[c.status])}</span>}
              </div>
              <div className={`grid gap-3 p-5 md:gap-4 md:px-6 ${c.before ? "md:grid-cols-[minmax(0,2fr)_24px_minmax(0,3fr)]" : ""}`}>
                {c.before && (
                  <>
                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-sm font-semibold text-slate-500">{study.beforeLabel}</p>
                      <p className="mt-1 leading-relaxed text-slate-600">{c.before}</p>
                    </div>
                    <span className="flex items-center justify-center text-slate-400" aria-hidden="true">
                      <ArrowDown className="h-5 w-5 md:hidden" /><ArrowRight className="hidden h-5 w-5 md:block" />
                    </span>
                  </>
                )}
                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-sm font-semibold text-blue-800">{c.status === "In development" ? L("What is coming", "Wat eraan komt", "Sırada ne var") : c.status === "Being tested" ? L("In test", "In test", "Testte") : c.before ? study.nowLabel : L("What Sia does", "Wat Sia doet", "Sia ne yapıyor")}</p>
                  <p className="mt-1 leading-relaxed text-slate-800">{c.now}</p>
                </div>
              </div>
              {c.image && <img src={c.image.src} alt={c.image.alt} width={1440} height={c.image.height} loading="lazy" decoding="async" className="h-auto w-full border-t border-slate-200" />}
            </li>
          ))}
        </ul>
        {prototype && <p className="mt-3 text-sm text-slate-500">{L("All data in these screens is simulated. Names of people and other companies are replaced by neutral labels.", "Alle gegevens in deze schermen zijn gesimuleerd. Namen van mensen en andere bedrijven zijn vervangen door neutrale namen.", "Bu ekranlardaki tüm veriler simüle edilmiştir. Kişi ve diğer şirket adları nötr etiketlerle değiştirilmiştir.")}</p>}
      </section>

      <section aria-labelledby="process-title">
        <h2 id="process-title" className="text-2xl font-bold text-slate-900">{study.processTitle}</h2>
        <ol className="mt-5 space-y-5">
          {study.process.map((p, i) => (
            <li key={p.title} className="flex items-start gap-4">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
              <div><h3 className="font-semibold text-slate-900">{p.title}</h3><p className="mt-1 leading-relaxed text-slate-600">{p.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="result-title" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
        <h2 id="result-title" className="text-2xl font-bold text-slate-900">{study.outcomeTitle || L("The result", "Het resultaat", "Sonuç")}</h2>
        {study.outcome.length > 0 && (
          <ul className="mt-5 space-y-3">
            {study.outcome.map((o) => <li key={o} className="flex items-start gap-3 leading-relaxed text-slate-700"><Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-700" aria-hidden="true" />{o}</li>)}
          </ul>
        )}
        <p className="mt-5 leading-relaxed text-slate-600">{!prototype ? study.result : <><strong className="font-semibold text-slate-900">{L("To be clear:", "Voor de duidelijkheid:", "Açık olmak gerekirse:")}</strong> {study.progress} {L("So it did not change the company's daily work.", "Het heeft het dagelijks werk van het bedrijf dus niet veranderd.", "Yani şirketin günlük işini değiştirmedi.")}</>}</p>
      </section>
    </>
  );
}
