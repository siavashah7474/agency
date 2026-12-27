import { useRoute } from "wouter";
import { useTranslation } from "react-i18next";
import { Actions, Checks, CtaBand, Faq, Page, PageHero, Section, Steps, serviceSchema } from "@/components/site/kit";
import NotFound from "@/pages/not-found";
import { serviceData } from "@/data/servicesData";

// The older service pages (branding, content, funnels, reputation management, Shopify). They are no
// longer in the menu, but their addresses keep working. The main services have pages of their own in
// pages/services/. Texts: data/servicesData.ts and services.json.
export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const { t } = useTranslation();
  const slug = params?.slug ?? "";
  if (!serviceData[slug]) return <NotFound />;
  const service = serviceData[slug];
  // Displayed (translated) copy; SEO and schema below keep the English `service` fields.
  const sk = `servicesPage.services.${slug}`;
  const view = {
    title: t(`${sk}.title`, service.title),
    tagline: t(`${sk}.tagline`, service.tagline),
    what: t(`${sk}.what`, service.what),
    why: t(`${sk}.why`, service.why),
    benefits: service.benefits.map((b, i) => t(`${sk}.benefits.${i}`, b)),
    deliverables: service.deliverables.map((d, i) => t(`${sk}.deliverables.${i}`, d)),
    process: service.process.map((p, i) => ({
      title: t(`${sk}.process.${i}.title`, p.title),
      description: t(`${sk}.process.${i}.description`, p.description),
    })),
    faqs: service.faqs.map((f, i) => ({
      question: t(`${sk}.faqs.${i}.question`, f.question),
      answer: t(`${sk}.faqs.${i}.answer`, f.answer),
    })),
  };
  const book = t("servicesPage.cta.book", "Get a free digitalization check");
  return (
    <Page seo={{ path: `/services/${slug}`, title: service.title, description: service.metaDescription, keywords: `${service.title.toLowerCase()}, digitalization, business process automation`, schema: serviceSchema({ name: service.title, description: service.metaDescription, path: `/services/${slug}`, type: service.title, faqs: service.faqs }) }}>
      <PageHero tone="blue" layout="plain" title={view.title} lead={view.tagline} crumbs={[{ label: t("servicesPage.breadcrumbSystems", "Services"), href: "/systems" }, { label: view.title }]} actions={<Actions dark main={{ label: book }} />} />
      <Section title={t("servicesPage.whatIs", "What is {{title}}?", { title: view.title })} beside>
        <p className="text-lg leading-relaxed text-slate-600">{view.what}</p>
        <h3 className="mt-9 text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{t("servicesPage.whyTitle", "Why it matters")}</h3>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{view.why}</p>
      </Section>
      <Section tone="mist">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div><h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#0b1b34]">{t("servicesPage.benefitsTitle", "Key Benefits")}</h2><Checks className="mt-7" items={view.benefits} /></div>
          <div><h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#0b1b34]">{t("servicesPage.includedTitle", "What's Included")}</h2><Checks className="mt-7" items={view.deliverables} /></div>
        </div>
      </Section>
      <Section title={t("servicesPage.processTitle", "Our Process")}><Steps items={view.process.map((p) => ({ name: p.title, text: p.description }))} /></Section>
      <Faq title={t("servicesPage.faqTitle", "Frequently Asked Questions")} items={view.faqs} />
      <CtaBand title={t("servicesPage.finalCta.title", "Start with a free digitalization check.")} text={t("servicesPage.finalCta.lead", "A call and a short written summary of your top 3 improvements.", { title: view.title })} action={{ label: book }} />
    </Page>
  );
}
