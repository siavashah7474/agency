import { Actions, CtaBand, DoDont, Facts, Faq, Page, PageHero, Section, faqSchema } from "@/components/site/kit";
import ApprovalDesk from "@/components/site/demos/ApprovalDesk";
import { OfficeStage } from "@/components/home2027/OfficeShowcase";
import { OFFICE_PAGE } from "@/data/officePage";
import { useL } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

/** The public demonstration of the AI Office. Made-up data only; the real one is behind the admin login. */
export default function AiOffice() {
  const t = useTexts(OFFICE_PAGE);
  const L = useL();
  return (
    <Page seo={{ path: "/ai-office", title: "The Webimot AI Office: We Run Our Own", description: "Walk through our AI Office in 3D: eleven AI agents prepare the work, one person decides. A demonstration with made-up tasks, and what it teaches your company.", keywords: "AI office, AI agents for business, AI workforce, human in the loop, AI agent management", schema: { "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", name: t.title, description: t.lead, url: "https://webimot.com/ai-office" }, faqSchema(t.faqs)] } }}>
      <PageHero layout="stack" title={t.title} lead={t.lead} crumbs={[{ label: L("AI Office", "AI-kantoor", "Yapay zekâ ofisi") }]} actions={<Actions dark main={{ label: t.main, ask: "Business Automation", testId: "button-office-main" }} second={{ label: t.second, href: "#approve" }} />}>
        <OfficeStage />
      </PageHero>

      <Section id="approve" tone="mist" title={t.approve.title} lead={t.approve.lead} className="scroll-mt-16"><ApprovalDesk /></Section>

      <Section title={t.day.title} lead={t.day.lead} beside>
        <ol className="relative space-y-7 before:absolute before:bottom-3 before:start-[4.6rem] before:top-3 before:w-[3px] before:rounded-full before:bg-[#c9d8ec]">
          {t.day.hours.map((h, i) => {
            const you = i === 4;
            return <li key={h.time} className="relative grid grid-cols-[3.6rem_1fr] gap-x-10"><span className="pt-0.5 text-lg font-semibold tabular-nums text-[#0c2d5a]">{h.time}</span><span className={`absolute start-[4.05rem] top-1.5 h-4 w-4 rounded-full border-[3px] border-white ${you ? "bg-[#f59e0b]" : "bg-[#1d5fe0]"}`} aria-hidden="true" /><div className={you ? "-my-2 rounded-2xl bg-[#ffe9cc] px-5 py-3" : ""}><h3 className="text-lg font-semibold text-[#0b1b34]">{h.who}</h3><p className="leading-relaxed text-slate-600">{h.text}</p></div></li>;
          })}
        </ol>
      </Section>

      <Section title={t.split.title}><DoDont doTitle={t.split.doTitle} does={t.split.does} neverTitle={t.split.neverTitle} never={t.split.never} neutral /></Section>
      <Section tone="blue" title={t.learned.title}><Facts dark columns={4} items={t.learned.items} /></Section>
      <Section title={t.you.title} lead={t.you.text}><Facts columns={3} items={t.you.items} /></Section>
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Business Automation" }} />
    </Page>
  );
}
