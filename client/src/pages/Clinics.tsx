import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, X, HelpCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionEyebrow";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { AUDIENCES, SYSTEMS, type SystemId } from "@/data/systemsData";
import { caseStudies } from "@/data/caseStudiesData";
import { ClinicsCalendar } from "@/components/three/PageScenes";

const CANONICAL = "https://webimot.com/clinics";
const audience = AUDIENCES[0];

const CHALLENGES = [
  "The phone rings while the front desk is with a patient. The caller does not leave a message and books somewhere else.",
  "Appointment requests arrive by WhatsApp, text and the website after closing time and wait until the next morning.",
  "Staff answer the same questions about opening hours, services and how to prepare for a visit many times a day.",
  "People who asked about a treatment and did not book never hear from the practice again. There is no consistent follow-up.",
  "Intake forms and invoices are typed in by hand, and nobody knows how many enquiries actually became appointments.",
];

// The four systems, applied to a healthcare center.
const LADDER: Record<SystemId, { title: string; detail: string }> = {
  capture: {
    title: "A missed call gets a text back, the appointment request is answered and the visit is booked into your calendar.",
    detail: "The AI assistant runs on your practice's own WhatsApp or SMS number and on your website chat. It answers routine questions about opening hours, services and how to prepare for a visit, asks what the appointment is for and books it into your calendar. Anything medical goes to your staff.",
  },
  convert: {
    title: "Follow-up for everyone who asked about a treatment and did not book.",
    detail: "Multi-step follow-up across WhatsApp, email and SMS until the person books or opts out. Past patients already in your system can be contacted again with a personal message. It stops the moment someone replies.",
  },
  operate: {
    title: "Intake forms and invoices processed by AI, not by your front desk.",
    detail: "Documents are read the day they arrive, the data goes into your practice system and your team gets a flag only when something is missing. Appointment reminders go out automatically.",
  },
  measure: {
    title: "A weekly report on enquiries and appointments.",
    detail: "Every Monday: how many enquiries came in and through which channel, how many became appointments and what to fix this week. Plain English, no dashboards.",
  },
};

// The section on /systems for each system: capture and follow-up share one.
const SYSTEMS_ANCHOR: Record<SystemId, string> = {
  capture: "lead-follow-up",
  convert: "lead-follow-up",
  operate: "operate",
  measure: "measure",
};

const FAQS = [
  {
    question: "Does the AI run on our own number?",
    answer: "Yes. We connect it to your practice's existing WhatsApp Business or SMS number and your website chat, so patients keep writing to the number they already know. Your team sees every conversation and can take over at any point.",
  },
  {
    question: "Which languages does it handle?",
    answer: "40+ languages, detected automatically from the first message, so patients who prefer Spanish, Turkish, Arabic or another language are covered too.",
  },
  {
    question: "Is it safe to use in a medical setting?",
    answer: "The AI handles scheduling, reminders and routine questions such as opening hours and how to prepare for a visit. It never gives a diagnosis, treatment advice or the price of a treatment: those always come from your staff, and any medical question is handed to a person.",
  },
  {
    question: "How long does it take to go live?",
    answer: "The free AI audit takes 3 days. How long the build takes depends on what the audit finds: one channel connected to your calendar is a much smaller job than all four systems. You get a timeline together with the quote, before you commit to anything.",
  },
  {
    question: "What does it cost?",
    answer: "Pricing is quoted after the free audit. The audit shows which of the four systems would actually save your team time, and the quote covers only those, so you see the full cost before you decide. The audit itself is free and there is no obligation to go ahead.",
  },
  {
    question: "How is patient data handled?",
    answer: "Under EU data protection rules (GDPR). Conversations are never shared with third parties or used to train public models, and patient data stays in your own WhatsApp Business account and systems.",
  },
];

// How an engagement starts: the free audit, then a plan and a quote.
const START_STEPS = [
  { title: "A free AI audit in 3 days", desc: "Our founder reviews how calls, messages, follow-up and paperwork run in your practice today and names the top 5 automation opportunities, free of charge." },
  { title: "A written plan and a quote", desc: "Each opportunity comes with what it involves and a timeline. Pricing is quoted after the audit and covers only the systems that would save your team time." },
  { title: "Built and run by the founder", desc: "Sia does the audit, the build and the launch himself, and trains your team to use it. You only go ahead if the plan makes sense for your practice." },
];

// Client projects for clinics. Only confirmed work is listed in caseStudiesData.
const clinicProjects = caseStudies.filter((cs) => cs.category === "Clinic");

export default function Clinics() {
  const { openModal } = useBookingModal();
  const { t } = useTranslation();
  const sysName = (id: SystemId, name: string) => t(`clinicsPage.systems.${id}.name`, name);
  const faqs = FAQS.map((f, i) => ({ ...f, question: t(`clinicsPage.faqs.${i}.question`, f.question), answer: t(`clinicsPage.faqs.${i}.answer`, f.answer) }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "AI automation systems for healthcare centers",
        description: audience.description,
        url: CANONICAL,
        serviceType: "AI Automation",
        areaServed: "Worldwide",
        audience: { "@type": "Audience", audienceType: "Dental and medical practices, aesthetic and specialist clinics, physiotherapy and wellness centers" },
        provider: { "@type": "Organization", name: "Webimot Agency", url: "https://webimot.com" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Four AI automation systems for healthcare centers",
          itemListElement: SYSTEMS.map((s) => ({
            "@type": "Offer",
            position: s.step,
            itemOffered: { "@type": "Service", name: s.name, description: LADDER[s.id].title, url: `https://webimot.com/systems#${SYSTEMS_ANCHOR[s.id]}` },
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
        title="AI Automation for Healthcare Centers | Webimot"
        description="AI systems for dental and medical practices, clinics and wellness centers: appointment requests answered day or night, follow-up sent, paperwork handled. Free AI audit."
        keywords="AI for healthcare centers, AI receptionist for dental practices, AI receptionist for clinics, clinic appointment automation, missed call text back for clinics, patient follow-up automation, WhatsApp AI for clinics, medical practice automation"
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
              <Breadcrumbs items={[{ label: t("clinicsPage.breadcrumb", "Healthcare") }]} />
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                  <SectionHeader
                    as="h1"
                    align="left"
                    eyebrow={<><span aria-hidden="true">{audience.emoji}</span> {t("clinicsPage.audience.name", audience.name)}</>}
                    title={t("clinicsPage.hero.title", "AI automation systems for healthcare centers.")}
                    lead={`${t("clinicsPage.audience.tagline", audience.tagline)} ${t("clinicsPage.audience.description", audience.description)}`}
                    className="max-w-3xl"
                  />
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button size="lg" className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800" onClick={() => openModal()}>
                      {t("clinicsPage.hero.ctaPrimary", "Get your free AI audit")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Link href="/systems" className="inline-flex">
                      <Button size="lg" variant="outline" className="w-full rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white sm:w-auto">
                        {t("clinicsPage.hero.ctaSecondary", "See the four systems")}
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="min-w-0 lg:col-span-5">
                  <dl className="grid grid-cols-2 gap-4">
                    {[
                      { value: "24/7", label: "Calls and messages answered, day and night" },
                      { value: "4", label: "Channels: WhatsApp, SMS, web chat and Google" },
                      { value: "40+", label: "Languages the AI can reply in" },
                      { value: "3 days", label: "From first call to your free AI audit" },
                    ].map((s, i) => ({ value: t(`clinicsPage.hero.stats.${i}.value`, s.value), label: t(`clinicsPage.hero.stats.${i}.label`, s.label) })).map((s) => (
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
                eyebrow={t("clinicsPage.challenges.eyebrow", "What goes wrong today")}
                title={t("clinicsPage.challenges.title", "Where practices lose patients")}
                lead={t("clinicsPage.challenges.lead", "Practices lose appointments to missed calls, slow replies and missing follow-up, not to the quality of care. None of it is a medical problem.")}
                className="mb-10"
              />
              <ul className="space-y-3">
                {CHALLENGES.map((c, i) => t(`clinicsPage.challenges.items.${i}`, c)).map((c) => (
                  <li key={c} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                    <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400" aria-hidden="true" />
                    <p className="leading-relaxed text-white/75">{c}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* The four systems, applied to a healthcare center */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="ladder-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="ladder-title"
                eyebrow={t("clinicsPage.ladder.eyebrow", "How it works")}
                title={t("clinicsPage.ladder.title", "The four systems, applied to a healthcare center")}
                lead={t("clinicsPage.ladder.lead", "Start with the capture system on your phone number, WhatsApp and website. Add the next one once it runs.")}
                className="mb-8"
              />
              <ClinicsCalendar className="mx-auto mb-10 aspect-[16/10] max-w-[440px]" />
              <ol className="grid gap-6 md:grid-cols-2">
                {SYSTEMS.map((s) => (
                  <li key={s.id} className="surface-card flex flex-col p-6 md:p-7">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-sm font-bold text-white">{s.step}</span>
                      <span className="text-2xl" aria-hidden="true">{s.emoji}</span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900">{sysName(s.id, s.name)}</h3>
                        <p className="text-xs font-medium text-blue-700">{t(`clinicsPage.systems.${s.id}.productLabel`, s.productLabel)}</p>
                      </div>
                    </div>
                    <p className="mb-3 text-lg font-semibold leading-snug text-slate-900">{t(`clinicsPage.ladder.items.${s.id}.title`, LADDER[s.id].title)}</p>
                    <p className="flex-1 text-sm leading-relaxed text-slate-600">{t(`clinicsPage.ladder.items.${s.id}.detail`, LADDER[s.id].detail)}</p>
                    <Link href={`/systems#${SYSTEMS_ANCHOR[s.id]}`} className="mt-4 inline-flex min-h-11 items-center gap-1 self-start text-sm font-medium text-blue-700 hover:text-slate-900 md:min-h-0">
                      {t(`clinicsPage.systems.${s.id}.about`, `About the ${s.name.toLowerCase()}`)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* How it starts: the free audit, then a plan and a quote */}
          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="start-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="start-title"
                eyebrow={t("clinicsPage.start.eyebrow", "How we start")}
                title={t("clinicsPage.start.title", "Start with a free AI audit")}
                lead={t("clinicsPage.start.lead", "Nothing is built until you have seen what it would do for your practice and what it would cost.")}
                className="mb-10"
              />
              <ol className="grid gap-6 md:grid-cols-3">
                {START_STEPS.map((step, i) => ({ title: t(`clinicsPage.start.steps.${i}.title`, step.title), desc: t(`clinicsPage.start.steps.${i}.desc`, step.desc) })).map((step, i) => (
                  <li key={step.title} className="surface-card flex flex-col p-6 md:p-7">
                    <span className="mb-4 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-sm font-bold text-white">{i + 1}</span>
                    <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                  </li>
                ))}
              </ol>
              <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
                {t("clinicsPage.start.note", "Most practices start with the capture system on WhatsApp.")}{" "}
                <Link href="/products/whatsapp-ai" className="inline-flex min-h-11 items-center font-medium text-blue-700 underline-offset-2 hover:underline md:inline md:min-h-0">{t("clinicsPage.start.productLink", "See the WhatsApp AI page")}</Link>.
              </p>
            </div>
          </section>

          {/* Medical and privacy guardrails */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="guardrails-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="guardrails-title"
                eyebrow={t("clinicsPage.guardrails.eyebrow", "Medical and privacy guardrails")}
                title={t("clinicsPage.guardrails.title", "What the AI does, and what it never does")}
                lead={t("clinicsPage.guardrails.lead", "The AI is a front desk, not a clinician. It prepares requests for your team; your staff make every medical decision.")}
                className="mb-10"
              />
              <ul className="grid gap-4 md:grid-cols-2">
                {[
                  { title: "Scheduling and routine questions only", desc: "It answers practical questions, takes appointment requests, sends reminders and prepares the details for your front desk." },
                  { title: "Never a diagnosis", desc: "It does not diagnose, advise on treatment or confirm the price of a treatment. Anything medical is passed to your staff." },
                  { title: "Human handoff", desc: "Medical questions, complaints and anything outside its instructions go straight to a person, with a summary. Your team can take over any conversation." },
                  { title: "Data protection", desc: "Patient data is handled under EU data protection rules (GDPR) and never shared with third parties. Conversations stay in your own WhatsApp Business account and systems." },
                ].map((g, i) => ({ title: t(`clinicsPage.guardrails.items.${i}.title`, g.title), desc: t(`clinicsPage.guardrails.items.${i}.desc`, g.desc) })).map((g) => (
                  <li key={g.title} className="surface-card flex items-start gap-3 p-5">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold text-slate-900">{g.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{g.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Client project */}
          {clinicProjects.length > 0 && (
            <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="work-title">
              <div className="container mx-auto max-w-5xl px-6">
                <SectionHeader
                  id="work-title"
                  eyebrow={t("clinicsPage.work.eyebrow", "Our work")}
                  title={t("clinicsPage.work.title", "Clinic work by our founder")}
                  lead={t("clinicsPage.work.lead", "Since 2021 our founder, Sia Ahmadi, has worked in sales and marketing for private clinics. These are projects he delivered.")}
                  className="mb-10"
                />
                <div className="grid gap-6 md:grid-cols-2">
                  {clinicProjects.map((cs) => (
                    <Link key={cs.slug} href={`/case-studies/${cs.slug}`} className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <article className="surface-card-interactive flex h-full flex-col p-6 md:p-7">
                        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">{t("clinicsPage.work.label", "Work by our founder")}</p>
                        <h3 className="mb-3 text-xl font-bold leading-snug text-slate-900">{cs.client}</h3>
                        <p className="mb-4 text-sm leading-relaxed text-slate-600">{t(`clinicsPage.caseStudies.${cs.slug}.summary`, cs.summary)}</p>
                        <ul className="grid flex-1 content-start gap-2 sm:grid-cols-2">
                          {cs.workDone.map((item, i) => (
                            <li key={item.title} className="flex items-start gap-2 text-sm text-slate-700">
                              <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" />
                              <span>{t(`clinicsPage.caseStudies.${cs.slug}.workDone.${i}`, item.title)}</span>
                            </li>
                          ))}
                        </ul>
                        <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-blue-700 group-hover:text-slate-900">
                          {t("clinicsPage.work.readMore", "Read the project write-up")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </article>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Who it's for */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="examples-title">
            <div className="container mx-auto max-w-3xl px-6 text-center">
              <SectionHeader id="examples-title" eyebrow={t("clinicsPage.examples.eyebrow", "Who it's for")} title={t("clinicsPage.examples.title", "Built for practices like yours")} className="mb-8" />
              <ul className="flex flex-wrap justify-center gap-2.5">
                {audience.examples.map((e, i) => t(`clinicsPage.audience.examples.${i}`, e)).map((e) => (
                  <li key={e} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-slate-500">{t("clinicsPage.examples.note", "Single practices and small groups whose front desk cannot answer everything at once.")}</p>
            </div>
          </section>

          {/* FAQ */}
          <section className="bg-muted/30 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="container mx-auto max-w-3xl px-6">
              <div className="mb-10 text-center">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="text-sm font-medium">{t("clinicsPage.faq.badge", "FAQ")}</span>
                </div>
                <h2 id="faq-title" className="text-3xl font-bold md:text-4xl">{t("clinicsPage.faq.title", "Questions practices ask us")}</h2>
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
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">{t("clinicsPage.cta.title", "Start with a free AI audit of your practice.")}</h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70">
                {t("clinicsPage.cta.text", "In 3 days you get a written list of the top automation opportunities in your practice, from our founder. No cost, no commitment.")}
              </p>
              <ul className="mx-auto mb-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/60">
                {["Free AI audit in 3 days", "Done by the founder, not a sales team", "Your team can take over any conversation"].map((item, i) => t(`clinicsPage.cta.points.${i}`, item)).map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-secondary" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" className="rounded-full bg-white px-7 text-slate-900 hover:bg-white/90 focus-visible:ring-offset-[#020817]" onClick={() => openModal()}>
                {t("clinicsPage.cta.button", "Get my free AI audit")} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
