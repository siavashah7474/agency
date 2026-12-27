import { useState } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { useBookingModal } from "@/hooks/use-booking-modal";
import WorkflowHero from "@/components/home2027/WorkflowHero";
import PileToOrder from "@/components/home2027/PileToOrder";
import Offers from "@/components/home2027/Offers";
import ReceptionistDemo from "@/components/home2027/ReceptionistDemo";
import OfficeShowcase from "@/components/home2027/OfficeShowcase";
import { darkFocus, h2, lightFocus, onDark, textLink } from "@/components/home2027/style";
import { localizePath } from "@/i18n/routes";
import { useDigital, useL, useSiteLang, type SiteLang } from "@/i18n/useDigital";
import { useHome } from "@/i18n/useHome";

// The homepage in every language of the site. Texts: data/homeData.ts and its twins.

const SITE_URL = "https://webimot.com";
type HomeTexts = ReturnType<typeof useHome>;

const buildSchema = ({ OFFERS, HOME_FAQS }: HomeTexts, lang: SiteLang) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OfferCatalog",
      "@id": `${SITE_URL}/#services`,
      name: { en: "Services by Webimot", nl: "Diensten van Webimot", tr: "Webimot hizmetleri" }[lang],
      provider: { "@id": `${SITE_URL}/#organization` },
      itemListElement: [OFFERS.receptionist, OFFERS.automation, OFFERS.reputation].map((o) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: o.name, description: o.line, url: SITE_URL + localizePath(o.href, lang) } })),
    },
    { "@type": "FAQPage", mainEntity: HOME_FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
  ],
});

function Proof() {
  const { PROOF } = useHome();
  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="proof-heading">
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-24">
        <div>
          <h2 id="proof-heading" className={h2}>{PROOF.title}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">{PROOF.text}</p>
        </div>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {PROOF.facts.map((f) => (
            <div key={f.head}>
              <dt className="text-xl font-semibold leading-snug tracking-[-0.01em] text-[#0c2d5a]">{f.head}</dt>
              <dd className="mt-2 leading-relaxed text-slate-600">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Work() {
  const { MAIN_CASES } = useDigital();
  const L = useL();
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28" aria-labelledby="work-heading">
      <div className="container mx-auto px-6">
        <h2 id="work-heading" className={h2}>{L("Work you can look at", "Werk dat u kunt bekijken", "Bakabileceğiniz çalışmalar")}</h2>
        <div className="mt-12 space-y-20 md:mt-16 md:space-y-28">
          {MAIN_CASES.map((c, i) => (
            <article key={c.slug} className={`grid items-center gap-8 lg:gap-20 ${i % 2 ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]" : "lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"}`} data-testid={`case-${c.slug}`}>
              <div className={`[perspective:1600px] ${i % 2 ? "lg:order-2" : ""}`}>
                <div className={`overflow-hidden rounded-xl bg-[#d9e4f2] shadow-[0_50px_70px_-40px_rgba(12,45,90,0.65)] ring-1 ring-[#0c2d5a]/10 transition-transform duration-700 ease-out hover:[transform:none] ${i % 2 ? "lg:[transform:rotateY(-11deg)_rotateX(3deg)]" : "lg:[transform:rotateY(11deg)_rotateX(3deg)]"}`}>
                  <img src={c.image.src} alt={c.image.alt} width={1440} height={810} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover object-top" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34] md:text-3xl">{c.client}</h3>
                <p className="mt-1.5 text-slate-500">{c.kind}. {c.relation}.</p>
                <p className="mt-5 text-lg leading-relaxed text-slate-700">{c.problem}</p>
                <ul className="mt-5 space-y-2 border-s-[3px] border-[#35c9e2] ps-5 text-slate-700">
                  {c.highlights.map((h) => <li key={h} className="leading-relaxed">{h}</li>)}
                </ul>
                <p className="mt-5 leading-relaxed text-slate-600">{i === 0 ? c.progress : c.result}</p>
                <Link href={`/case-studies/${c.slug}`} className={`mt-6 ${textLink}`}>{L("Read what changed", "Lees wat er veranderde", "Neler değişti, okuyun")}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const { INDUSTRIES } = useHome();
  const [open, setOpen] = useState(0);
  const item = INDUSTRIES.items[open];
  return (
    <section className="bg-[#e9f0f9] py-20 md:py-28" aria-labelledby="industries-heading">
      <div className="container mx-auto px-6">
        <h2 id="industries-heading" className={h2}>{INDUSTRIES.title}</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">{INDUSTRIES.text}</p>
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          <ul className="space-y-1">
            {INDUSTRIES.items.map((it, i) => (
              <li key={it.id}>
                <button type="button" onClick={() => setOpen(i)} aria-expanded={i === open} aria-controls="industry-panel" data-testid={`button-industry-${it.id}`}
                  className={`w-full rounded-lg py-2 text-start text-xl font-semibold leading-snug tracking-[-0.02em] transition-colors sm:text-2xl lg:text-[1.9rem] ${lightFocus} ${i === open ? "text-[#1d5fe0]" : "text-[#0b1b34]/70 hover:text-[#0b1b34]"}`}>
                  {it.name}
                </button>
                {/* On phones the answer opens right under its name. */}
                {i === open && <IndustryText item={it} className="pb-5 pt-2 lg:hidden" />}
              </li>
            ))}
          </ul>
          <div id="industry-panel" className="hidden self-start rounded-[1.75rem] bg-[#0c2d5a] p-12 text-white lg:block" aria-live="polite"><IndustryText item={item} dark /></div>
        </div>
      </div>
    </section>
  );
}

// Industries with a page of their own.
const INDUSTRY_PAGES: Record<string, string> = { clinics: "/clinics", aesthetic: "/clinics" };

function IndustryText({ item, dark = false, className = "" }: { item: HomeTexts["INDUSTRIES"]["items"][number]; dark?: boolean; className?: string }) {
  const L = useL();
  const page = INDUSTRY_PAGES[item.id];
  return (
    <div className={className}>
      <p className={dark ? "text-2xl font-medium leading-snug" : "text-lg leading-snug text-slate-700"}>{item.problem}</p>
      <p className={`mt-4 leading-relaxed ${dark ? "text-lg text-[#c3d3ea]" : "text-slate-600"}`}>{item.help}</p>
      {page && <Link href={page} className={dark ? `mt-6 inline-flex min-h-11 items-center rounded font-semibold underline decoration-[#4fe3f7] decoration-2 underline-offset-[6px] hover:decoration-white ${darkFocus}` : `mt-3 ${textLink}`}>{L("See what we do for clinics", "Bekijk wat we voor klinieken doen", "Klinikler için ne yapıyoruz, görün")}</Link>}
    </div>
  );
}

function Method() {
  const { METHOD } = useHome();
  return (
    <section id="how-we-work" className="bg-white pt-20 md:pt-28" aria-labelledby="method-heading">
      <div className="container mx-auto px-6">
        <div className="grid gap-3 lg:grid-cols-2 lg:items-end">
          <h2 id="method-heading" className={h2}>{METHOD.title}</h2>
          <p className="max-w-md text-lg leading-relaxed text-slate-600 lg:justify-self-end">{METHOD.text}</p>
        </div>
        {/* The same steps up as in the first screen: every stage stands on the one before it. */}
        <ol className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-4 lg:items-end lg:gap-0">
          {METHOD.steps.map((s, i) => (
            <li key={s.name} style={{ "--rise": `${190 + i * 44}px` } as React.CSSProperties}
              className={`rounded-2xl px-6 py-6 text-white lg:h-[var(--rise)] lg:rounded-b-none lg:rounded-t-xl lg:px-7 ${["bg-[#0c2d5a]", "bg-[#123f7e]", "bg-[#1a56b0]", "bg-[#1d5fe0]"][i]}`}>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]"><span className="me-3 text-white/60">{i + 1}</span>{s.name}</h3>
              <p className="mt-2 leading-relaxed text-white/90">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Founder() {
  const { FOUNDER } = useHome();
  const L = useL();
  return (
    <section className="bg-[#e9f0f9] py-20 md:py-28" aria-labelledby="founder-heading">
      <div className="container mx-auto grid items-center gap-10 px-6 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16 lg:gap-28">
        <img src="/sia-ahmadi-720.webp" srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w" sizes="(min-width: 768px) 320px, 80vw" alt={L("Sia Ahmadi, founder of Webimot", "Sia Ahmadi, oprichter van Webimot", "Sia Ahmadi, Webimot'un kurucusu")} width={1200} height={1600} loading="lazy" decoding="async" className="w-full max-w-[300px] rounded-[1.75rem] bg-[#d3dfef] object-cover md:max-w-none" />
        <div>
          <h2 id="founder-heading" className={h2}>{FOUNDER.title}</h2>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-700 md:text-2xl md:leading-[1.5]">{FOUNDER.text}</p>
          <Link href="/sia-ahmadi" className={`mt-7 ${textLink}`}>{L("More about Sia", "Meer over Sia", "Sia hakkında daha fazla")}</Link>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const { PRICING } = useHome();
  return (
    <section id="pricing" className="bg-white py-20 md:py-28" aria-labelledby="pricing-heading">
      <div className="container mx-auto px-6">
        <h2 id="pricing-heading" className={h2}>{PRICING.title}</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">{PRICING.text}</p>
        <ol className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-12">
          {PRICING.steps.map((s) => (
            <li key={s.name}>
              <p className="text-lg text-slate-500">{s.name}</p>
              <h3 className="mt-1 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#0c2d5a] lg:text-[1.9rem]">{s.price}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Home() {
  const { openModal } = useBookingModal();
  const home = useHome();
  const { CLOSING, HOME_FAQS } = home;
  const lang = useSiteLang();
  const L = useL();
  return (
    <>
      <SEO
        title="Digital Transformation and Automation for Growing Businesses"
        description="Webimot connects your systems, automates repetitive work and improves customer management. Less manual work, more business growth. Start with a free check."
        keywords="digital transformation consultancy, business automation, AI receptionist, WhatsApp AI assistant, reputation management, CRM integration, digitalization Netherlands"
        canonicalUrl={`${SITE_URL}/`}
        schema={buildSchema(home, lang)}
      />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" className="flex-1">
          <WorkflowHero />
          <Proof />
          <PileToOrder />
          <Offers />
          <ReceptionistDemo />
          <Work />
          <OfficeShowcase />
          <Industries />
          <Method />
          <Founder />
          <Pricing />
          <section className="bg-[#e9f0f9] py-20 md:py-28" aria-labelledby="faq-heading">
            <div className="container mx-auto grid gap-8 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20">
              <h2 id="faq-heading" className={h2}>{L("Good questions", "Goede vragen", "Yerinde sorular")}</h2>
              <Accordion type="single" collapsible className="w-full">
                {HOME_FAQS.map((f, i) => (
                  <AccordionItem key={f.question} value={`faq-${i}`} className="border-[#bccfe6]">
                    <AccordionTrigger className="py-5 text-start text-lg font-semibold text-[#0b1b34] hover:no-underline">{f.question}</AccordionTrigger>
                    <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-slate-600">{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          <section className="relative overflow-hidden bg-[#071a38] py-24 text-white md:py-36" aria-labelledby="cta-heading">
            <CtaWaveLayer />
            <div className="container relative mx-auto px-6">
              <h2 id="cta-heading" className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[5.2rem]">{CLOSING.slogan}</h2>
              <div className="mt-8 flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-16" data-primary-cta>
                <p className="max-w-xl text-lg leading-relaxed text-[#c3d3ea] md:text-xl">{CLOSING.text}</p>
                <Button size="lg" onClick={() => openModal()} data-testid="button-final-check" className={`shrink-0 ${onDark} min-h-14 px-8 text-lg`}>{L("Tell us what takes time", "Vertel ons wat tijd kost", "Neyin zaman aldığını anlatın")}</Button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
