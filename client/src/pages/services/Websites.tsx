import { Actions, CaseTeaser, CtaBand, Facts, Faq, Page, PageHero, Section, serviceSchema } from "@/components/site/kit";
import BrowserCompare from "@/components/site/demos/BrowserCompare";
import { WEBSITES } from "@/data/servicePages";
import { useL } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

const PATH = "/services/website-development";

/** Show, then tell: the comparison, the real project, and the work as the page of a website being built. */
export default function Websites() {
  const t = useTexts(WEBSITES);
  const L = useL();
  return (
    <Page seo={{ path: PATH, title: "Website Development for Businesses", description: "Websites that say what you do, load quickly on a phone and send every enquiry to one place. In more than one language if you need it. One fixed price.", keywords: "website development, business website, website redesign, multilingual website, website Amsterdam", schema: serviceSchema({ name: "Website development", description: t.lead, path: PATH, type: "Website development", faqs: t.faqs }) }}>
      <PageHero title={t.title} lead={t.lead} crumbs={[{ label: L("Services", "Diensten", "Hizmetler"), href: "/systems" }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.main, ask: "Online growth", testId: "button-website" }} />}>
        <BrowserCompare />
      </PageHero>
      <Section title={t.problem.title} beside><Facts items={t.problem.items} /></Section>
      <CaseTeaser slug="gorkem-atsal-clinic" {...t.proof} />

      <Section title={t.work.title} lead={t.work.lead}>
        <div className="overflow-hidden rounded-[1.75rem] bg-[#e9f0f9]">
          <div className="flex h-11 items-center gap-1.5 bg-[#0c2d5a] px-5" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-white/40" />)}</div>
          <ol className="grid md:grid-cols-2">
            {t.work.items.map((w, i) => (
              <li key={w.head} className={`p-7 sm:p-10 ${i === 0 ? "bg-[#1d5fe0] text-white" : i === 3 ? "bg-[#d5f3f8]" : ""}`}><h3 className="text-2xl font-semibold leading-snug tracking-[-0.02em]">{w.head}</h3><p className={`mt-2 text-lg leading-relaxed ${i === 0 ? "text-white/90" : "text-slate-600"}`}>{w.text}</p></li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="mist" title={t.steps!.title} beside>
        <ol className="space-y-7">
          {t.steps!.items.map((s, i) => (
            <li key={s.name} className="grid grid-cols-[2.75rem_1fr] gap-5"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#1d5fe0] text-lg font-semibold text-white" aria-hidden="true">{i + 1}</span><div><h3 className="text-xl font-semibold text-[#0b1b34]">{s.name}</h3><p className="mt-1 text-lg leading-relaxed text-slate-600">{s.text}</p></div></li>
          ))}
        </ol>
      </Section>
      <Section title={t.benefits.title}><Facts items={t.benefits.items} columns={3} /></Section>
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Online growth" }} />
    </Page>
  );
}
