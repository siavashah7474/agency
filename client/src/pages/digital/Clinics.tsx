import { Link } from "wouter";
import { Check, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { NightLine } from "@/components/home2027/Offers";
import ReceptionistDemo from "@/components/home2027/ReceptionistDemo";
import { darkFocus, h2, lightFocus, onDark, textLink } from "@/components/home2027/style";
import { CLINICS } from "@/data/clinicsData";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { localizePath } from "@/i18n/routes";
import { useDigital, useSiteLang } from "@/i18n/useDigital";

const CANONICAL = "https://webimot.com/clinics";

/** The page for the first industry Webimot sells to: medical, dental and aesthetic clinics. */
export default function Clinics() {
  const { openModal } = useBookingModal();
  const lang = useSiteLang();
  const c = CLINICS[lang];
  const { MAIN_CASES } = useDigital();
  const clinic = MAIN_CASES.find((m) => m.slug === "gorkem-atsal-clinic")!;
  const book = () => openModal("AI Receptionist");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: c.hero.title,
        description: c.hero.lead,
        url: `https://webimot.com${localizePath("/clinics", lang)}`,
        serviceType: "AI receptionist for clinics",
        audience: { "@type": "Audience", audienceType: "Medical, dental and aesthetic clinics" },
        provider: { "@id": "https://webimot.com/#organization" },
      },
      { "@type": "FAQPage", mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ],
  };

  return (
    <>
      <SEO
        title="AI Receptionist for Medical and Dental Clinics"
        description="An AI receptionist on your clinic's own WhatsApp number. It answers after closing time, books first visits and leaves a morning list. Never medical advice."
        keywords="AI receptionist for clinics, AI receptionist for dental practices, WhatsApp assistant for clinics, clinic appointment booking, after hours patient messages"
        canonicalUrl={CANONICAL}
        schema={schema}
      />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" className="flex-1">
          <section className="relative overflow-hidden bg-[#071a38] text-white" aria-labelledby="clinic-heading">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_80%_at_85%_100%,#1a56b5_0%,rgba(15,55,120,0.5)_40%,rgba(7,26,56,0)_78%)]" />
            <div className="container relative mx-auto px-6 pb-14 pt-14 md:pb-20 md:pt-20">
              <h1 id="clinic-heading" className="max-w-4xl text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[4.6rem]">{c.hero.title}</h1>
              <div className="mt-6 grid gap-7 md:mt-8 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-end lg:gap-16">
                <p className="max-w-2xl text-lg leading-relaxed text-[#c3d3ea] md:text-xl">{c.hero.lead}</p>
                <div className="flex flex-col gap-3 sm:flex-row" data-primary-cta>
                  <Button size="lg" onClick={book} className={onDark} data-testid="button-clinics-demo">{c.hero.cta}</Button>
                  <a href="#try-it" className={`inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-5 font-medium hover:bg-white/10 ${darkFocus}`}>{c.hero.second}</a>
                </div>
              </div>
              <NightLine />
            </div>
          </section>

          <section className="bg-white py-20 md:py-28" aria-labelledby="clinic-problems">
            <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-20">
              <h2 id="clinic-problems" className={h2}>{c.problems.title}</h2>
              <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
                {c.problems.items.map((p) => (
                  <div key={p.head}>
                    <dt className="text-xl font-semibold leading-snug tracking-[-0.01em] text-[#0c2d5a]">{p.head}</dt>
                    <dd className="mt-2 leading-relaxed text-slate-600">{p.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <ReceptionistDemo />

          <section className="bg-white py-20 md:py-28" aria-labelledby="clinic-rules">
            <div className="container mx-auto px-6">
              <h2 id="clinic-rules" className={`max-w-3xl ${h2}`}>{c.rules.title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{c.rules.lead}</p>
              <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-[1.35fr_1fr]">
                <div className="rounded-[1.75rem] bg-[#0c2d5a] px-6 py-9 text-white sm:px-10">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em]">{c.rules.doesTitle}</h3>
                  <ul className="mt-6 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                    {c.rules.does.map((t) => <li key={t} className="flex gap-3 leading-relaxed text-[#dbe7f7]"><Check className="mt-1 h-4 w-4 shrink-0 text-[#4fe3f7]" aria-hidden="true" />{t}</li>)}
                  </ul>
                </div>
                <div className="rounded-[1.75rem] bg-[#ffe9cc] px-6 py-9 sm:px-10">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#4d2c00]">{c.rules.neverTitle}</h3>
                  <ul className="mt-6 space-y-3.5">
                    {c.rules.never.map((t) => <li key={t} className="flex gap-3 leading-relaxed text-[#5c3a0a]"><X className="mt-1 h-4 w-4 shrink-0 text-[#b45309]" aria-hidden="true" />{t}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#e9f0f9] py-20 md:py-28" aria-labelledby="clinic-start">
            <div className="container mx-auto px-6">
              <h2 id="clinic-start" className={`max-w-3xl ${h2}`}>{c.start.title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{c.start.lead}</p>
              <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-10">
                {c.start.steps.map((s, i) => (
                  <li key={s.name}>
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1d5fe0] text-lg font-semibold text-white" aria-hidden="true">{i + 1}</span>
                    <h3 className="mt-4 text-xl font-semibold text-[#0b1b34]">{s.name}</h3>
                    <p className="mt-1.5 leading-relaxed text-slate-600">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="bg-white py-20 md:py-28" aria-label={c.data.title}>
            <div className="container mx-auto grid gap-14 px-6 lg:grid-cols-2 lg:gap-24">
              {[c.data, c.travel].map((block) => (
                <div key={block.title}>
                  <h2 className="text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[#0b1b34] md:text-[2.25rem] md:leading-[1.12]">{block.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-600">{block.text}</p>
                  <ul className="mt-6 space-y-3 border-s-[3px] border-[#35c9e2] ps-5 text-slate-700">
                    {block.points.map((p) => <li key={p} className="leading-relaxed">{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="overflow-hidden bg-[#071a38] py-20 text-white md:py-28" aria-labelledby="clinic-work">
            <div className="container mx-auto grid items-center gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
              <div>
                <h2 id="clinic-work" className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[2.75rem] md:leading-[1.08]">{c.work.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-[#c3d3ea]">{c.work.text}</p>
                <Link href="/case-studies/gorkem-atsal-clinic" className={`mt-7 inline-flex min-h-11 items-center rounded font-semibold underline decoration-[#4fe3f7] decoration-2 underline-offset-[6px] hover:decoration-white ${darkFocus}`}>{c.work.link}</Link>
              </div>
              <div className="[perspective:1600px]">
                <img src={clinic.image.src} alt={clinic.image.alt} width={1440} height={810} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl object-cover object-top shadow-[0_50px_70px_-40px_rgba(0,0,0,0.8)] lg:[transform:rotateY(-11deg)_rotateX(3deg)]" />
              </div>
            </div>
          </section>

          <section className="bg-white py-20 md:py-28" aria-labelledby="clinic-more">
            <div className="container mx-auto px-6">
              <h2 id="clinic-more" className={h2}>{c.more.title}</h2>
              <ul className="mt-10 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-12">
                {c.more.items.map((m) => (
                  <li key={m.name}>
                    <Link href={m.href} className={`${textLink} text-xl`}>{m.name}</Link>
                    <p className="mt-2 leading-relaxed text-slate-600">{m.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="bg-[#e9f0f9] py-20 md:py-28" aria-labelledby="clinic-faq">
            <div className="container mx-auto grid gap-8 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-20">
              <h2 id="clinic-faq" className={h2}>{c.faqTitle}</h2>
              <Accordion type="single" collapsible className="w-full">
                {c.faqs.map((f, i) => (
                  <AccordionItem key={f.question} value={`faq-${i}`} className="border-[#bccfe6]">
                    <AccordionTrigger className={`rounded py-5 text-start text-lg font-semibold text-[#0b1b34] hover:no-underline ${lightFocus}`}>{f.question}</AccordionTrigger>
                    <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-slate-600">{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          <section className="relative overflow-hidden bg-[#071a38] py-24 text-white md:py-32" aria-labelledby="clinic-cta">
            <CtaWaveLayer />
            <div className="container relative mx-auto px-6">
              <h2 id="clinic-cta" className="max-w-4xl text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl">{c.closing.title}</h2>
              <div className="mt-8 flex flex-col gap-7 md:flex-row md:items-center md:justify-between md:gap-16" data-primary-cta>
                <p className="max-w-xl text-lg leading-relaxed text-[#c3d3ea] md:text-xl">{c.closing.text}</p>
                <Button size="lg" onClick={book} className={`shrink-0 ${onDark} min-h-14 px-8 text-lg`} data-testid="button-clinics-final">{c.closing.cta}</Button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
