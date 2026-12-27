import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import AIOpsHub from "@/components/AIOpsHub";
import HeroBubblesLayer from "@/components/three/HeroBubblesLayer";
import { HomeFounderOrbitLayer, HomeSectionBand } from "@/components/three/PageScenes";
import { SectionHeader } from "@/components/SectionEyebrow";
import { CasesSection, CheckButton, FinalCta, OfferSection, ProblemsSection, ServicesSection, StepsSection } from "@/components/digital/sections";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useDigital, useL } from "@/i18n/useDigital";
import { localizePath } from "@/i18n/routes";

const SITE_URL = "https://webimot.com";

const buildSchema = ({ SERVICES, FAQS }: ReturnType<typeof useDigital>, services: string, name: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#services`,
      name,
      provider: { "@id": `${SITE_URL}/#organization` },
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description, url: `${SITE_URL}${services}#${s.id}` },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ],
});

export default function Home() {
  const digital = useDigital();
  const { FAQS, PROFILE, PROMISE } = digital;
  const L = useL();
  return (
    <>
      <SEO
        title="Digitalization Partner for Small and Mid-Size Companies"
        description="We map how your business runs, turn Excel, email and paper into clear digital systems, and automate with AI where it helps. Start with a free check."
        keywords="digitalization partner, digitalization for SMEs, business process digitalization, CRM and dashboards, workflow automation, AI for small and mid-size companies, digitalization Netherlands"
        canonicalUrl={`${SITE_URL}/`}
        schema={buildSchema(digital, L("/systems", localizePath("/systems", "nl")), L("Digitalization services by Webimot", "Digitaliseringsdiensten van Webimot"))}
      />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" className="flex-1">
          <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white py-16 md:py-24">
            <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-secondary/10 blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl animate-float-orb-2 pointer-events-none" />
            <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
            <HeroBubblesLayer />
            <div className="container relative z-10 mx-auto px-6">
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
                <div className="min-w-0">
                  <h1 className="mb-6 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 md:text-5xl lg:text-[3.4rem]">
                    {PROMISE.headline} <span className="text-gradient-ai">{PROMISE.headlineAccent}</span>
                  </h1>
                  <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl">{PROMISE.subline}</p>
                  <CheckButton testId="button-hero-check" />
                </div>
                <div className="min-w-0"><AIOpsHub /></div>
              </div>
            </div>
          </section>

          <ProblemsSection />
          <CasesSection />
          <ServicesSection products />
          <StepsSection />

          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="founder-heading">
            <div className="container mx-auto max-w-5xl px-6">
              <div className="surface-card grid items-center gap-8 p-6 md:grid-cols-[260px_1fr] md:gap-12 md:p-10">
                <div className="relative mx-auto w-full max-w-[260px] md:mx-0">
                  <HomeFounderOrbitLayer />
                  <img src="/sia-ahmadi-720.webp" srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w" sizes="260px" alt={L("Sia Ahmadi, founder of Webimot", "Sia Ahmadi, oprichter van Webimot")} width={1200} height={1600} loading="lazy" decoding="async" className="relative w-full rounded-2xl border border-slate-200 object-cover" />
                </div>
                <div className="min-w-0">
                  <h2 id="founder-heading" className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">{PROFILE.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-600">{PROFILE.text}</p>
                  <ul className="mt-5 space-y-2.5">
                    {PROFILE.facts.map((fact) => (
                      <li key={fact} className="flex items-start gap-3 text-slate-700"><Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-700" aria-hidden="true" /><span>{fact}</span></li>
                    ))}
                  </ul>
                  <Link href="/sia-ahmadi" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline" data-testid="link-founder-bio">
                    {L("More about Sia", "Meer over Sia")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <OfferSection />

          <section className="relative overflow-hidden bg-slate-50 py-16 md:py-24" aria-labelledby="faq-heading">
            <HomeSectionBand scene="faq" className="h-[280px]" />
            <div className="container relative z-10 mx-auto max-w-3xl px-6">
              <SectionHeader id="faq-heading" title={L("Questions", "Vragen")} className="mb-10" />
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((faq, i) => (
                  <AccordionItem key={faq.question} value={`faq-${i}`}>
                    <AccordionTrigger className="text-start text-base font-medium hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-slate-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          <FinalCta />
        </main>
        <Footer />
      </div>
    </>
  );
}
