import { useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Actions, Facts, Faq, Page, PageHero, Section, Steps, faqSchema } from "@/components/site/kit";
import { lightFocus, onLight, textLink } from "@/components/home2027/style";
import { trackEvent } from "@/components/GoogleAnalytics";
import { CHECK } from "@/data/checkPage";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useL } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

type Area = "s" | "a" | "r" | "g";

/** Five questions, answered in the browser only. Nothing is sent until the visitor sends the form. */
function QuickCheck() {
  const t = useTexts(CHECK);
  const { openModal } = useBookingModal();
  const still = useReducedMotion();
  const [picked, setPicked] = useState<number[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const total = t.questions.length;
  const at = picked.length;
  const go = (next: number[]) => {
    setPicked(next);
    if (next.length === total) trackEvent("check_finished", "check", "five_questions");
    // Keyboard and screen reader users land on the new question, not on a button that is gone.
    requestAnimationFrame(() => card.current?.focus({ preventScroll: true }));
  };

  const score: Record<Area, number> = { s: 0, a: 0, r: 0, g: 0 };
  picked.forEach((a, i) => Object.entries(t.questions[i].answers[a].points).forEach(([k, v]) => { score[k as Area] += v!; }));
  const best = (Object.keys(score) as Area[]).reduce((x, y) => (score[y] > score[x] ? y : x));
  const area = t.areas[score[best] >= 2 ? best : "none"];
  const note = [t.result.answersLabel, ...picked.map((a, i) => `${t.questions[i].q} ${t.questions[i].answers[a].text}`)].join("\n");

  return (
    <div className="rounded-[1.75rem] bg-white p-6 text-[#0b1b34] shadow-[0_50px_70px_-40px_rgba(0,8,30,0.9)] sm:p-9" data-testid="quick-check">
      <div className="flex gap-1.5" aria-hidden="true">{t.questions.map((q, i) => <span key={q.q} className={`h-1.5 flex-1 rounded-full ${i < at ? "bg-[#1d5fe0]" : "bg-[#d5e1f0]"}`} />)}</div>
      <motion.div key={at} ref={card} tabIndex={-1} initial={still || at === 0 ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} className="mt-6 min-h-[340px] outline-none">
        {at < total ? (
          <>
            <p className="font-medium text-[#1d5fe0]">{t.progress(at + 1, total)}</p>
            <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-[1.75rem]">{t.questions[at].q}</h2>
            <div className="mt-6 space-y-3">
              {t.questions[at].answers.map((a, i) => (
                <button key={a.text} type="button" onClick={() => go([...picked, i])} data-testid={`button-check-${i}`} className={`flex min-h-14 w-full items-center rounded-2xl bg-[#e9f0f9] px-5 py-3 text-start text-lg font-medium leading-snug text-[#0c2d5a] transition-colors hover:bg-[#0c2d5a] hover:text-white ${lightFocus}`}>{a.text}</button>
              ))}
            </div>
            {at > 0 && <button type="button" onClick={() => go(picked.slice(0, -1))} className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded px-1 font-medium text-slate-600 hover:text-[#0c2d5a] ${lightFocus}`}><ArrowLeft className="h-4 w-4" aria-hidden="true" />{t.back}</button>}
          </>
        ) : (
          <div role="status">
            <p className="text-lg text-slate-600">{t.result.title}</p>
            <h2 className="mt-1 text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">{area.name}.</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">{area.text}</p>
            <p className="mt-4 border-s-[3px] border-[#35c9e2] ps-4 text-[15px] leading-relaxed text-slate-600">{t.result.note}</p>
            <button type="button" onClick={() => openModal(area.ask, note)} data-testid="button-check-send" className={`mt-6 w-full ${onLight} text-base`}>{t.result.send}</button>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6">
              <Link href={area.href} className={textLink}>{t.result.read}</Link>
              <button type="button" onClick={() => go([])} className={`min-h-11 rounded px-1 font-medium text-slate-600 hover:text-[#0c2d5a] ${lightFocus}`}>{t.again}</button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function FreeCheck() {
  const t = useTexts(CHECK);
  const L = useL();
  return (
    <Page seo={{ path: "/digitalization-check", title: "Free Digitalization Check for SMEs", description: "Answer five questions for a first guess, then get your top 3 improvements in writing after a free call. You decide what to do with them.", keywords: "free digitalization check, digitalization scan SME, process improvement advice, automation advice Amsterdam", schema: { "@context": "https://schema.org", "@graph": [{ "@type": "Service", name: "Free digitalization check", description: t.lead, url: "https://webimot.com/digitalization-check", provider: { "@id": "https://webimot.com/#organization" }, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } }, faqSchema(t.faqs)] } }}>
      <PageHero tone="blue" title={t.title} lead={t.lead} crumbs={[{ label: L("Free check", "Gratis check", "Ücretsiz analiz") }]} actions={<Actions dark main={{ label: t.start, testId: "button-check-start" }} />}><QuickCheck /></PageHero>
      <Section title={t.get.title} lead={t.get.lead}><Steps items={t.get.steps} /></Section>
      <Section tone="mist" title={t.honest.title} beside><Facts items={t.honest.items} /></Section>
      <Faq tone="white" title={t.faqTitle} items={t.faqs} />
    </Page>
  );
}
