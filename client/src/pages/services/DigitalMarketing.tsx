import { Actions, CaseTeaser, CtaBand, Facts, Faq, LinkList, Page, PageHero, Section, serviceSchema } from "@/components/site/kit";
import CostCalculator from "@/components/site/demos/CostCalculator";
import { MARKETING } from "@/data/servicePages";
import { useL } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

const PATH = "/services/digital-marketing";

/** One number leads the page: what a new customer costs. The channels come second. */
export default function DigitalMarketing() {
  const t = useTexts(MARKETING);
  const L = useL();
  return (
    <Page seo={{ path: PATH, title: "Digital Marketing You Can Measure", description: "Google Ads, Meta Ads, SEO and reviews, followed from the first click to the sale. Work out what a new customer costs you, and see what works.", keywords: "digital marketing, Google Ads, Meta Ads, SEO, cost per customer, marketing for small business", schema: serviceSchema({ name: "Digital marketing", description: t.lead, path: PATH, type: "Digital marketing", faqs: t.faqs }) }}>
      <PageHero title={t.title} lead={t.lead} crumbs={[{ label: L("Services", "Diensten", "Hizmetler"), href: "/systems" }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.main, ask: "Online growth", testId: "button-marketing" }} />}>
        <CostCalculator />
      </PageHero>
      <Section title={t.channels.title}><LinkList items={t.channels.items} /></Section>
      <Section tone="blue" title={t.problem.title}><Facts dark items={t.problem.items} columns={4} /></Section>
      <Section title={t.work.title} lead={t.work.lead} beside>
        <ol className="space-y-6 border-s-[3px] border-[#35c9e2] ps-7">{t.work.items.map((w) => <li key={w.head}><h3 className="text-xl font-semibold text-[#0b1b34]">{w.head}</h3><p className="mt-1 text-lg leading-relaxed text-slate-600">{w.text}</p></li>)}</ol>
      </Section>
      <CaseTeaser tone="mist" slug="gorkem-atsal-clinic" {...t.proof} />
      <Section title={t.benefits.title}><Facts items={t.benefits.items} columns={3} /></Section>
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Online growth" }} />
    </Page>
  );
}
