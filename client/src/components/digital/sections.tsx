import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, BarChart3, Bot, Brain, Check, Database, FileSpreadsheet, Globe, Keyboard, Map, Megaphone, MessageSquare, Star, TrendingUp, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionEyebrow";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { HomeSectionBand } from "@/components/three/PageScenes";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useLiveRender } from "@/lib/prerender";
import { STEPS, type MainCase, type PROBLEMS, type Product, type ServiceId } from "@/data/digitalData";
import { useDigital, useL } from "@/i18n/useDigital";

// Sections of the English site that appear on more than one page. Same cards, colours and spacing
// as the rest of the site; the wording comes from data/digitalData.ts and its Dutch twin.

const cardFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function CheckButton({ testId, tone = "dark", className = "" }: { testId: string; tone?: "dark" | "light"; className?: string }) {
  const { openModal } = useBookingModal();
  const { OFFER } = useDigital();
  const look = tone === "dark" ? "bg-slate-900 text-white hover:bg-slate-800" : "bg-white text-slate-900 hover:bg-white/90 focus-visible:ring-offset-[#020817]";
  return (
    <Button data-testid={testId} size="lg" className={`h-auto min-h-11 whitespace-normal rounded-full px-7 py-2.5 text-center ${look} ${className}`} onClick={() => openModal()}>
      {OFFER.cta} <ArrowRight className="ms-2 h-4 w-4 flex-shrink-0" aria-hidden="true" />
    </Button>
  );
}

const PROBLEM_ICONS: Record<(typeof PROBLEMS)[number]["id"], LucideIcon> = {
  data: FileSpreadsheet, typing: Keyboard, reports: BarChart3, website: Globe, ads: Megaphone, knowledge: Brain,
};

export function ProblemsSection() {
  const { PROBLEMS } = useDigital();
  const L = useL();
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 md:py-24" aria-labelledby="problems-heading">
      <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
      <HomeSectionBand scene="audience" />
      <div className="container relative z-10 mx-auto px-6">
        <SectionHeader id="problems-heading" title={L("Does this sound familiar?", "Herkent u dit?", "Tanıdık geldi mi?")} lead={L("Most of it is not about people. It is about how the work is set up.", "Meestal ligt het niet aan de mensen, maar aan hoe het werk is ingericht.", "Çoğu zaman sorun insanlarda değil, işin kuruluş biçimindedir.")} className="mb-12" />
        <ul className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map(({ id, title, text }) => {
            const Icon = PROBLEM_ICONS[id];
            return (
              <li key={id} className="surface-card p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold leading-snug text-slate-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function CaseRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-slate-900">{label}</dt>
      <dd className="mt-1 leading-relaxed text-slate-600">{children}</dd>
    </div>
  );
}

export function CaseCard({ study, headingLevel: Heading = "h3" }: { study: MainCase; headingLevel?: "h2" | "h3" }) {
  const L = useL();
  return (
    <article className="surface-card flex h-full flex-col overflow-hidden" data-testid={`card-case-${study.slug}`}>
      <img src={study.image.src} alt={study.image.alt} width={1440} height={772} loading="lazy" decoding="async" className="aspect-[16/9] w-full border-b border-slate-200 object-cover object-top" />
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-sm font-medium text-blue-700">{study.relation}</p>
        <Heading className="mt-1 text-2xl font-bold leading-tight text-slate-900">{study.client}</Heading>
        <p className="mt-1 text-sm text-slate-500">{study.kind}</p>
        <dl className="mt-6 flex-1 space-y-4">
          <CaseRow label={L("Problem", "Probleem", "Sorun")}>{study.problem}</CaseRow>
          <CaseRow label={study.highlightsLabel}>
            <ul className="space-y-1.5">
              {study.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5"><Check className="mt-1 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" /><span>{h}</span></li>
              ))}
            </ul>
          </CaseRow>
          <CaseRow label={L("Result", "Resultaat", "Sonuç")}>
            {study.result}
          </CaseRow>
          <CaseRow label={study.progressLabel}>{study.progress}</CaseRow>
        </dl>
        <Link href={`/case-studies/${study.slug}`} className={`group mt-6 inline-flex min-h-11 items-center gap-1.5 self-start rounded-md text-sm font-semibold text-primary hover:text-slate-900 ${cardFocus}`}>
          {L("See what changed", "Bekijk wat er veranderde", "Neler değişti, görün")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function CasesSection() {
  const { MAIN_CASES } = useDigital();
  const L = useL();
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24" aria-labelledby="cases-heading">
      <HomeSectionBand scene="work" className="h-[260px]" />
      <div className="container relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeader id="cases-heading" title={L("Our work", "Ons werk", "Çalışmalarımız")} lead={L("A digital platform designed with a food importer, and a clinic Sia works with today.", "Een digitaal platform, ontworpen met een voedingsimporteur, en een kliniek waar Sia nu mee werkt.", "Bir gıda ithalatçısıyla tasarlanan dijital bir platform ve Sia'nın bugün birlikte çalıştığı bir klinik.")} className="mb-12" />
        <div className="grid gap-6 lg:grid-cols-2">
          {MAIN_CASES.map((study) => <CaseCard key={study.slug} study={study} />)}
        </div>
      </div>
    </section>
  );
}

export function EarlierExperience() {
  const { EARLIER } = useDigital();
  return (
    <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="earlier-heading">
      <div className="container mx-auto max-w-5xl px-6">
        <SectionHeader id="earlier-heading" align="left" title={EARLIER.title} lead={EARLIER.text} className="mb-8" />
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {EARLIER.items.map((item) => (
            <li key={item.name} className="grid gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
              <span className="font-semibold text-slate-900">{item.name}</span>
              <span className="leading-relaxed text-slate-600">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  "digital-systems": Database, "ai-automation": Bot, "online-growth": TrendingUp, "digitalization-plan": Map,
};

export const PRODUCT_ICONS: Record<Product["id"], LucideIcon> = { "whatsapp-ai": MessageSquare, "reputation-ai": Star };

/** The two products, each with the service it belongs to. */
function ProductCards() {
  const { PRODUCTS, SERVICES } = useDigital();
  const L = useL();
  return (
    <div className="mx-auto mt-14 max-w-6xl" id="products">
      <h3 className="text-2xl font-bold text-slate-900">{L("Two AI products", "Twee AI-producten", "İki yapay zekâ ürünü")}</h3>
      <p className="mt-2 text-lg text-slate-600">{L("Each solves one clear problem and is part of a service above.", "Elk product lost één duidelijk probleem op en hoort bij een dienst hierboven.", "Her biri net bir sorunu çözer ve yukarıdaki bir hizmetin parçasıdır.")}</p>
      <ul className="mt-6 grid gap-5 md:grid-cols-2">
        {PRODUCTS.map((product) => {
          const Icon = PRODUCT_ICONS[product.id];
          return (
            <li key={product.id}>
              <Link href={product.href} className={`group block h-full rounded-2xl ${cardFocus}`} data-testid={`card-product-${product.id}`}>
                <article className="surface-card-interactive flex h-full gap-5 p-6">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary" aria-hidden="true"><Icon className="h-5 w-5" /></span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-sm font-medium text-blue-700">{SERVICES.find((s) => s.id === product.service)?.name}</p>
                    <h4 className="mt-0.5 text-xl font-bold leading-snug text-slate-900">{product.name}</h4>
                    <p className="mt-2 font-medium leading-snug text-slate-800">{product.headline}</p>
                    <p className="mt-2 flex-1 leading-relaxed text-slate-600">{product.text}</p>
                    <span className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-slate-900">
                      {L(`See ${product.name}`, `Bekijk ${product.name}`, `${product.name} sayfasını görün`)}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ServicesSection({ products = false }: { products?: boolean }) {
  const { SERVICES } = useDigital();
  const L = useL();
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 md:py-24" aria-labelledby="services-heading">
      <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
      <HomeSectionBand scene="systems" />
      <div className="container relative z-10 mx-auto px-6">
        <SectionHeader id="services-heading" title={L("What we do", "Wat we doen", "Ne yapıyoruz")} lead={L("Four services. Start with the one you need most.", "Vier diensten. Begin met de dienst die u het hardst nodig heeft.", "Dört hizmet. En çok ihtiyaç duyduğunuzla başlayın.")} className="mb-12" />
        <ul className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            return (
              <li key={service.id}>
                <Link href={`/systems#${service.id}`} className={`group block h-full rounded-2xl ${cardFocus}`} data-testid={`card-service-${service.id}`}>
                  <article className="surface-card-interactive flex h-full flex-col p-6">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white" aria-hidden="true"><Icon className="h-5 w-5" /></span>
                    <h3 className="text-xl font-bold leading-snug text-slate-900">{service.name}</h3>
                    <p className="mt-3 font-medium leading-snug text-slate-800">{service.headline}</p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{service.label}.</p>
                    <span className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-slate-900">
                      {L("See what's included", "Bekijk wat erbij hoort", "Neler dahil, görün")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </article>
                </Link>
              </li>
            );
          })}
        </ul>
        {products && <ProductCards />}
      </div>
    </section>
  );
}

// On first scroll into view the line draws itself and the steps light up in order; static when motion is reduced.
const RAIL_SECONDS = 1.4;
const stepDelay = (i: number) => 0.15 + (RAIL_SECONDS / (STEPS.length - 1)) * i;

export function StepsSection({ className = "bg-white" }: { className?: string }) {
  const { STEPS } = useDigital();
  const L = useL();
  const reduceMotion = useReducedMotion();
  const live = useLiveRender();
  const animate = !reduceMotion && live;
  const viewport = { once: true, amount: 0.35 } as const;
  return (
    <section id="how-we-work" className={`-scroll-mt-4 py-16 md:py-24 ${className}`} aria-labelledby="steps-heading">
      <div className="container mx-auto max-w-6xl px-6">
        <SectionHeader id="steps-heading" title={L("How we work", "Hoe we werken", "Nasıl çalışıyoruz")} lead={L("One problem at a time, together with the people who do the work.", "Eén probleem tegelijk, samen met de mensen die het werk doen.", "Her seferinde tek sorun, işi yapan kişilerle birlikte.")} className="mb-12" />
        <div className="relative mb-6 hidden h-6 lg:block" aria-hidden="true">
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 24" preserveAspectRatio="none">
            <line x1="125" y1="12" x2="875" y2="12" className="stroke-slate-200" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <motion.line x1="125" y1="12" x2="875" y2="12" className="stroke-secondary" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke"
              initial={animate ? { pathLength: 0 } : false} whileInView={{ pathLength: 1 }} viewport={viewport} transition={{ duration: RAIL_SECONDS, ease: "easeInOut", delay: 0.15 }} />
          </svg>
          {STEPS.map((step, i) => (
            <motion.span key={step.name} className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-200 bg-white" style={{ left: `${12.5 + i * 25}%` }}
              initial={animate ? { scale: 0.8 } : false}
              whileInView={animate ? { scale: [0.8, 1.5, 1], borderColor: "hsl(var(--secondary))", backgroundColor: "hsl(var(--secondary))" } : {}}
              viewport={viewport} transition={{ duration: 0.45, delay: stepDelay(i) }} />
          ))}
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.name} className="surface-card p-6">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 font-mono text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="text-lg font-bold text-slate-900">{step.name}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function OfferSection() {
  const { OFFER } = useDigital();
  const L = useL();
  return (
    <section className="bg-white py-16 md:py-24" aria-labelledby="offer-heading">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white px-5 py-12 sm:px-8 md:px-12 md:py-16">
          <HomeSectionBand scene="riskFree" className="h-[320px]" />
          <div className="relative z-10">
            <SectionHeader id="offer-heading" title={L("Start small", "Begin klein", "Küçük başlayın")} lead={L("First find out what is worth fixing. Then fix one thing well.", "Zoek eerst uit wat de moeite waard is. Pak daarna één ding goed aan.", "Önce neyin düzeltmeye değer olduğunu bulun. Sonra tek bir şeyi iyi düzeltin.")} className="mb-10" />
            <ol className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
              <li className="surface-card flex flex-col border-emerald-100 p-6 md:p-8">
                <p className="text-sm font-semibold text-emerald-800">{L("Step 1", "Stap 1", "1. adım")}</p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{OFFER.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600">{OFFER.short}</p>
                <p className="mt-6 text-3xl font-bold text-slate-900">{L("Free", "Gratis", "Ücretsiz")}</p>
              </li>
              <li className="surface-card flex flex-col border-emerald-100 p-6 md:p-8">
                <p className="text-sm font-semibold text-emerald-800">{L("Step 2", "Stap 2", "2. adım")}</p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{L("Your first project", "Uw eerste project", "İlk projeniz")}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-slate-600">{L("One system that solves one clear problem. You see the full price before you decide.", "Eén systeem dat één duidelijk probleem oplost. U ziet de volledige prijs voordat u beslist.", "Net bir sorunu çözen tek bir sistem. Karar vermeden önce fiyatın tamamını görürsünüz.")}</p>
                <p className="mt-6 text-3xl font-bold text-slate-900">{L("Price after the check", "Prijs na de check", "Fiyat analizden sonra")}</p>
              </li>
            </ol>
            <div className="mt-10 text-center"><CheckButton testId="button-offer-check" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title, text }: { title?: string; text?: string }) {
  const { OFFER } = useDigital();
  const L = useL();
  return (
    <section className="relative overflow-hidden bg-[#020817] py-20 md:py-28" aria-labelledby="cta-heading">
      <div className="absolute inset-0 neural-grid pointer-events-none" />
      <CtaWaveLayer />
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="container relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 id="cta-heading" className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">{title ?? L("Find out what to fix first.", "Ontdek wat u eerst moet aanpakken.", "Önce neyi düzelteceğinizi öğrenin.")}</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70">{text ?? OFFER.short}</p>
        <CheckButton testId="button-final-check" tone="light" />
      </div>
    </section>
  );
}
