import { Link } from "wouter";
import { textLink } from "@/components/home2027/style";
import { Actions, CaseTeaser, Checks, CtaBand, Facts, Faq, Page, PageHero, Section, Steps, serviceSchema } from "@/components/site/kit";
import ConnectHub from "@/components/site/demos/ConnectHub";
import { CRM } from "@/data/servicePages";
import { useL, useSiteLang } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

const PATH = "/services/crm-integrations";

/** Real proof early: this is the one service with a before and after at a client. */
export default function CrmIntegrations() {
  const t = useTexts(CRM);
  const L = useL();
  const lang = useSiteLang();
  return (
    <Page seo={{ path: PATH, title: "CRM Setup and System Integrations", description: "One CRM that fits how you sell, with your email, WhatsApp, website, calendar and accounting connected. Every enquiry gets a next step and an owner.", keywords: "CRM setup, CRM integration, system integration, connect WhatsApp to CRM, CRM for small business", schema: serviceSchema({ name: "CRM and system integrations", description: t.lead, path: PATH, type: "CRM implementation and integration", faqs: t.faqs }) }}>
      <PageHero title={t.title} lead={t.lead} crumbs={[{ label: L("Services", "Diensten", "Hizmetler"), href: "/systems" }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.main, ask: "Digital systems", testId: "button-crm" }} />}>
        <ConnectHub />
      </PageHero>
      <CaseTeaser tone="white" slug="gorkem-atsal-clinic" {...t.proof} />

      <Section tone="mist" title={t.problem.title}>
        <ul className="grid gap-4 sm:grid-cols-2">
          {t.problem.items.map((p, i) => (
            <li key={p.head} className={`rounded-3xl bg-white px-6 py-6 sm:px-8 ${i % 2 ? "rounded-ee-md" : "rounded-es-md"}`}><p className="text-xl font-semibold leading-snug tracking-[-0.01em] text-[#0b1b34]">{p.head}</p><p className="mt-2 leading-relaxed text-slate-600">{p.text}</p></li>
          ))}
        </ul>
      </Section>

      <Section title={t.work.title} lead={t.work.lead}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
          <Facts items={t.work.items} />
          <div className="self-start rounded-[1.75rem] bg-[#0c2d5a] p-8 text-white sm:p-10"><h3 className="text-2xl font-semibold tracking-[-0.02em]">{t.benefits.title}</h3><Checks dark className="mt-6" items={t.benefits.items.map((b) => `${b.head}. ${b.text}`)} /></div>
        </div>
        {lang === "tr" && <Link href="/saglik-turizmi-crm" className={`mt-10 text-lg ${textLink}`}>Yurt dışından hasta alan bir klinik misiniz? Sağlık turizmi CRM'i sayfasına bakın</Link>}
      </Section>
      <Section tone="mist" title={t.steps!.title}><Steps items={t.steps!.items} /></Section>
      <Faq tone="white" title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Digital systems" }} />
    </Page>
  );
}
