import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, X, HelpCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionEyebrow";
import { SmallBusinessStorefront } from "@/components/three/PageScenes";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { AUDIENCES, SYSTEMS, type SystemId } from "@/data/systemsData";

const CANONICAL = "https://webimot.com/small-business";
const audience = AUDIENCES[1];

const CHALLENGES = [
  "You cannot answer the phone, WhatsApp and the website around the clock, so evening and weekend enquiries wait until Monday.",
  "Calls you miss while you are with a customer or out on a job go to whoever picks up next.",
  "Leads go cold because nobody has time to follow up a second and third time.",
  "Admin eats hours every week: reminders, invoices, data entry, reports.",
  "There is no clear picture of what is working across sales and marketing, so decisions are made on gut feeling.",
];

// The four systems, applied to a small business.
const LADDER: Record<SystemId, { title: string; detail: string }> = {
  capture: {
    title: "Every call, text and message answered right away, evenings and weekends included.",
    detail: "An AI assistant on your WhatsApp or SMS number and your website chat answers questions, texts back the callers you missed, asks the qualifying questions you would ask and books the call, job or viewing straight into your calendar.",
  },
  convert: {
    title: "Follow-up for the leads that did not answer, and reactivation of the ones you already have.",
    detail: "Multi-step follow-up across WhatsApp, email and SMS until the lead replies or opts out. Old contacts in your CRM or inbox get personalised reactivation messages, and the ones who answer are handed to you.",
  },
  operate: {
    title: "Invoices, intake forms and data entry handled by AI agents instead of your team.",
    detail: "Incoming documents are read, the data goes into your accounting, CRM or spreadsheet and the routine reminders your team sends by hand go out automatically. You check only what is flagged.",
  },
  measure: {
    title: "One weekly report on leads, sales and team performance instead of five dashboards.",
    detail: "Every Monday morning: enquiries by channel, response times, conversion and what to fix this week. Pulled from your tools and written in plain English.",
  },
};

// One card per example business, each with concrete automations.
const EXAMPLES: { emoji: string; name: string; tagline: string; automations: string[] }[] = [
  {
    emoji: "🏠",
    name: "Real estate agencies",
    tagline: "Answer every buyer and seller while they are still looking.",
    automations: [
      "Website, ad and WhatsApp enquiries answered right away, buyers asked about budget and timing, viewings booked into the agent's calendar",
      "Follow-up over the months a sale takes, plus a fresh message to buyers and sellers who went quiet",
      "Weekly report on which listings, ads and channels bring in leads",
    ],
  },
  {
    emoji: "🧰",
    name: "Home services",
    tagline: "Stop losing jobs to missed calls.",
    automations: [
      "Callers you miss while on a job get a text back, the job details are taken and the visit is booked",
      "Quote follow-ups, appointment reminders and review requests sent automatically",
      "Weekly summary of enquiries, booked jobs and the channel each one came from",
    ],
  },
  {
    emoji: "💇",
    name: "Salons and studios",
    tagline: "Keep the diary full without picking up the phone mid-appointment.",
    automations: [
      "Booking questions answered on WhatsApp, SMS and web chat while you are with a client",
      "Reminders before appointments and a message to clients who have not been back in a while",
      "Your Google Business Profile kept up to date, with reviews and messages answered",
    ],
  },
  {
    emoji: "⚖️",
    name: "Professional services",
    tagline: "Less admin, and every enquiry followed up.",
    automations: [
      "Contracts, invoices and intake forms read by AI, the data entered into your CRM, missing items flagged",
      "New enquiries answered, asked the right questions and passed to the right person",
      "Follow-up for every prospect who did not go ahead after the first call",
    ],
  },
];

const FAQS = [
  {
    question: "We are a small team. Is this not built for bigger companies?",
    answer: "It is built for small teams that run on phone calls, messages, email and spreadsheets. You can start with one system, the capture system, and add the next one once it runs. No IT department needed.",
  },
  {
    question: "Which tools does it connect to?",
    answer: "WhatsApp Business, your SMS number, your website chat and forms, Google Business Profile, Meta and Google Ads leads, Google or Outlook calendars, common CRMs (HubSpot, Pipedrive, Zoho and others), Shopify, Google Sheets, accounting tools and email. If you use something unusual, we look at how to connect it during the audit.",
  },
  {
    question: "What happens when the AI cannot answer something?",
    answer: "It hands the conversation to a person on your team with a summary of what was said, and tells the customer someone will follow up. You can take over any conversation at any time.",
  },
  {
    question: "How quickly does it go live and what does it cost?",
    answer: "The free AI audit takes 3 days. How long the build takes depends on what the audit finds, and you get a timeline together with the quote. Pricing is quoted after the audit and covers only the systems that would save you time, so you see the full cost before you decide.",
  },
];

export default function SmallBusiness() {
  const { openModal } = useBookingModal();
  const { t } = useTranslation();
  const faqs = FAQS.map((f, i) => ({ ...f, question: t(`smallBusinessPage.faqs.${i}.question`, f.question), answer: t(`smallBusinessPage.faqs.${i}.answer`, f.answer) }));
  const examples = EXAMPLES.map((ex, i) => ({
    ...ex,
    name: t(`smallBusinessPage.examples.items.${i}.name`, ex.name),
    tagline: t(`smallBusinessPage.examples.items.${i}.tagline`, ex.tagline),
    automations: ex.automations.map((a, j) => t(`smallBusinessPage.examples.items.${i}.automations.${j}`, a)),
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "AI automation systems for small and local businesses",
        description: audience.description,
        url: CANONICAL,
        serviceType: "AI Automation",
        areaServed: "Worldwide",
        audience: { "@type": "Audience", audienceType: "Small and local businesses: real estate agencies, home services, salons and studios, professional services" },
        provider: { "@type": "Organization", name: "Webimot Agency", url: "https://webimot.com" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Four AI automation systems for small businesses",
          itemListElement: SYSTEMS.map((s) => ({
            "@type": "Offer",
            position: s.step,
            itemOffered: { "@type": "Service", name: s.name, description: LADDER[s.id].title, url: `https://webimot.com/systems#${s.id}` },
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
    ],
  };

  return (
    <>
      <SEO
        title="AI Automation Systems for Small Businesses | Webimot"
        description="AI systems for small and local businesses and real estate agencies: calls and messages answered day or night, automatic follow-up and a weekly report."
        keywords="small business AI automation, local business automation, missed call text back, WhatsApp AI for small business, lead follow-up automation, real estate AI, AI for home services, AI for salons, document processing AI, weekly business report"
        canonicalUrl={CANONICAL}
        schema={schema}
      />
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white py-16 md:py-24">
            <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
            <div className="container relative z-10 mx-auto px-6">
              <Breadcrumbs items={[{ label: t("smallBusinessPage.breadcrumb", "Small Business") }]} />
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                  <SectionHeader
                    as="h1"
                    align="left"
                    eyebrow={<><span aria-hidden="true">{audience.emoji}</span> {t("smallBusinessPage.audience.name", audience.name)}</>}
                    title={t("smallBusinessPage.hero.title", "AI automation systems for small and local businesses.")}
                    lead={`${t("smallBusinessPage.audience.tagline", audience.tagline)} ${t("smallBusinessPage.audience.description", audience.description)}`}
                    className="max-w-3xl"
                  />
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button size="lg" className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800" onClick={() => openModal()}>
                      {t("smallBusinessPage.hero.ctaPrimary", "Get your free AI audit")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Link href="/systems" className="inline-flex">
                      <Button size="lg" variant="outline" className="w-full rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white sm:w-auto">
                        {t("smallBusinessPage.hero.ctaSecondary", "See the four systems")}
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="min-w-0 lg:col-span-5">
                  <dl className="grid grid-cols-2 gap-4">
                    {[
                      { value: "24/7", label: "Evenings and weekends covered" },
                      { value: "3 days", label: "To your free AI audit" },
                      { value: "4", label: "Systems, added one at a time" },
                      { value: "Weekly", label: "Report written for you" },
                    ].map((s, i) => ({ value: t(`smallBusinessPage.hero.stats.${i}.value`, s.value), label: t(`smallBusinessPage.hero.stats.${i}.label`, s.label) })).map((s) => (
                      <div key={s.label} className="surface-card flex flex-col p-5">
                        <dt className="order-2 text-sm text-slate-600">{s.label}</dt>
                        <dd className="order-1 text-2xl font-bold text-slate-900 md:text-3xl">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* What goes wrong today */}
          <section className="relative overflow-hidden bg-slate-950 py-16 md:py-24" aria-labelledby="challenges-title">
            <div className="absolute inset-0 neural-grid-dark pointer-events-none" />
            <div className="container relative z-10 mx-auto max-w-3xl px-6">
              <SectionHeader
                id="challenges-title"
                tone="dark"
                eyebrow={t("smallBusinessPage.challenges.eyebrow", "What goes wrong today")}
                title={t("smallBusinessPage.challenges.title", "Where small businesses lose time and customers")}
                lead={t("smallBusinessPage.challenges.lead", "You compete with companies that have ten times the staff. The gap is not talent, it is hours in the day.")}
                className="mb-10"
              />
              <ul className="space-y-3">
                {CHALLENGES.map((c, i) => t(`smallBusinessPage.challenges.items.${i}`, c)).map((c) => (
                  <li key={c} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                    <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400" aria-hidden="true" />
                    <p className="leading-relaxed text-white/75">{c}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* The four systems, applied */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="ladder-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="ladder-title"
                eyebrow={t("smallBusinessPage.ladder.eyebrow", "How it works")}
                title={t("smallBusinessPage.ladder.title", "The four systems, applied to a small business")}
                lead={t("smallBusinessPage.ladder.lead", "Start with the system that saves you the most time. Add the next one once it runs.")}
                className="mb-8"
              />
              <SmallBusinessStorefront className="mx-auto mb-10 aspect-[16/10] max-w-[440px]" />
              <ol className="grid gap-6 md:grid-cols-2">
                {SYSTEMS.map((s) => (
                  <li key={s.id} className="surface-card flex flex-col p-6 md:p-7">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-sm font-bold text-white">{s.step}</span>
                      <span className="text-2xl" aria-hidden="true">{s.emoji}</span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900">{t(`smallBusinessPage.systems.${s.id}.name`, s.name)}</h3>
                        <p className="text-xs font-medium text-blue-700">{t(`smallBusinessPage.systems.${s.id}.productLabel`, s.productLabel)}</p>
                      </div>
                    </div>
                    <p className="mb-3 text-lg font-semibold leading-snug text-slate-900">{t(`smallBusinessPage.ladder.items.${s.id}.title`, LADDER[s.id].title)}</p>
                    <p className="flex-1 text-sm leading-relaxed text-slate-600">{t(`smallBusinessPage.ladder.items.${s.id}.detail`, LADDER[s.id].detail)}</p>
                    <Link href={`/systems#${s.id}`} className="mt-4 inline-flex min-h-11 items-center gap-1 self-start text-sm font-medium text-blue-700 hover:text-slate-900 md:min-h-0">
                      {t(`smallBusinessPage.systems.${s.id}.about`, `About the ${s.name.toLowerCase()}`)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Examples */}
          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="examples-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="examples-title"
                eyebrow={t("smallBusinessPage.examples.eyebrow", "Examples")}
                title={t("smallBusinessPage.examples.title", "What it looks like in your business")}
                lead={t("smallBusinessPage.examples.lead", "The same four systems, set up differently for each kind of business.")}
                className="mb-12"
              />
              <div className="grid gap-6 md:grid-cols-2">
                {examples.map((ex) => (
                  <article key={ex.name} className="surface-card flex flex-col p-6 md:p-7">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="text-3xl" aria-hidden="true">{ex.emoji}</span>
                      <h3 className="text-lg font-bold text-slate-900">{ex.name}</h3>
                    </div>
                    <p className="mb-4 text-sm font-medium text-blue-700">{ex.tagline}</p>
                    <ul className="space-y-2.5">
                      {ex.automations.map((a) => (
                        <li key={a} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
                {audience.examples.map((e, i) => t(`smallBusinessPage.audience.examples.${i}`, e)).map((e) => (
                  <li key={e} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* FAQ */}
          <section className="bg-muted/30 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="container mx-auto max-w-3xl px-6">
              <div className="mb-10 text-center">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="text-sm font-medium">{t("smallBusinessPage.faq.badge", "FAQ")}</span>
                </div>
                <h2 id="faq-title" className="text-3xl font-bold md:text-4xl">{t("smallBusinessPage.faq.title", "Questions small businesses ask us")}</h2>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={faq.question} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left text-base font-medium hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* CTA */}
          <section className="relative overflow-hidden bg-[#020817] py-16 md:py-24">
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="container relative z-10 mx-auto max-w-3xl px-6 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">{t("smallBusinessPage.cta.title", "Find out what to automate first")}</h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70">
                {t("smallBusinessPage.cta.text", "In 3 days our founder sends you a written list of the top 5 automation opportunities in your business, with a plan and a quote. No cost, no commitment.")}
              </p>
              <ul className="mx-auto mb-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/60">
                {["Free audit, no credit card", "Done by the founder, not a sales team", "You own what we build"].map((item, i) => t(`smallBusinessPage.cta.points.${i}`, item)).map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-secondary" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="rounded-full bg-white px-7 text-slate-900 hover:bg-white/90 focus-visible:ring-offset-[#020817]" onClick={() => openModal()}>
                {t("smallBusinessPage.cta.button", "Get my free AI audit")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
