import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowDown, ArrowRight, CalendarCheck, Check, LineChart, Megaphone, MessagesSquare, MonitorSmartphone, Search, Star, Wrench, type LucideIcon } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionEyebrow";
import { Button } from "@/components/ui/button";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useTranslation } from "react-i18next";
import { SYSTEMS } from "@/data/systemsData";
import { LEGACY_ANCHORS, OFFERINGS, useLocalizedOfferings, type Offering, type OfferingId, type OfferingKind } from "@/data/offeringsData";
import { serviceData } from "@/data/servicesData";
import AnsweringPhoneIllustration from "@/components/three/AnsweringPhoneIllustration";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { SystemsPathLayer } from "@/components/three/PageScenes";

const CANONICAL = "https://webimot.com/systems";

const ICONS: Record<OfferingId, LucideIcon> = {
  ads: Megaphone,
  web: MonitorSmartphone,
  "lead-follow-up": MessagesSquare,
  planning: CalendarCheck,
  reviews: Star,
};

// Services with a page of their own that are not a step on the path.
const MORE_SERVICES = ["content-creation", "branding", "funnel-automation", "shopify-ecommerce-automation"];

const HOW_WE_WORK = [
  {
    icon: Search,
    step: "1",
    title: "Free AI audit in 3 days",
    description: "Our founder maps how calls, messages, follow-up, paperwork and reporting run today and sends you the five automations worth doing first, with a plan and a quote.",
  },
  {
    icon: Wrench,
    step: "2",
    title: "Build and launch, one system at a time",
    description: "We connect your phone number, WhatsApp, website, calendar, CRM and documents, set the AI up around your services and go live system by system. The timeline comes with the quote.",
  },
  {
    icon: LineChart,
    step: "3",
    title: "Ongoing management",
    description: "We watch the numbers, adjust the AI as your business changes and add the next system when you are ready. You get a weekly report.",
  },
];

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** The numbered stop on the path. Services are outlined, AI systems are filled: the same code everywhere on the page. */
function StepNode({ step, kind, dark = false }: { step: number; kind: OfferingKind; dark?: boolean }) {
  const look =
    kind === "system"
      ? dark ? "bg-white text-slate-950" : "bg-slate-900 text-white"
      : dark ? "border-2 border-white text-white" : "border-2 border-slate-900 bg-white text-slate-900";
  return (
    <span className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold ${look}`}>
      {step}
    </span>
  );
}

interface OfferingBlockProps {
  offering: Offering;
  next?: Offering;
  dark?: boolean;
  labels: { replaces: string; includes: string; next: string };
}

/** One step on the path: the same anatomy for a service and for an AI system. */
function OfferingBlock({ offering: o, next, dark = false, labels }: OfferingBlockProps) {
  const Icon = ICONS[o.id];
  const accent = dark ? "text-secondary" : "text-blue-700";
  return (
    <article
      id={o.id}
      aria-labelledby={`${o.id}-title`}
      className={`scroll-mt-12 border-t py-12 md:py-16 ${dark ? "border-white/10" : "border-slate-200"}`}
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        {/* Left: what it is */}
        <div className="min-w-0 lg:sticky lg:top-36 lg:col-span-5 lg:self-start">
          <div className="mb-5 flex items-center gap-3">
            <StepNode step={o.step} kind={o.kind} dark={dark} />
            <Icon className={`h-6 w-6 flex-shrink-0 ${accent}`} aria-hidden="true" />
            <p className={`text-sm font-medium ${dark ? "text-white/60" : "text-slate-500"}`}>{o.moment}</p>
          </div>
          <h3 id={`${o.id}-title`} className={`text-2xl font-bold leading-tight md:text-3xl ${dark ? "text-white" : "text-slate-900"}`}>
            {o.name}
          </h3>
          <p className={`mt-1 text-sm font-medium ${accent}`}>{o.label}</p>
          <p className={`mt-5 text-xl font-semibold leading-snug ${dark ? "text-white" : "text-slate-900"}`}>{o.headline}</p>
          <p className={`mt-5 inline-flex max-w-full flex-wrap items-start gap-x-2 rounded-lg border px-3 py-2 text-sm ${dark ? "border-white/10 bg-white/5 text-white/80" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
            <span className="font-semibold">{labels.replaces}</span>
            <span>{o.replaces}</span>
          </p>
          {o.id === "lead-follow-up" && <AnsweringPhoneIllustration story="call" tone={dark ? "dark" : "light"} className="mt-8 max-w-[340px]" />}
        </div>

        {/* Right: what it does and what is in it */}
        <div className="min-w-0 lg:col-span-7">
          <p className={`text-base leading-relaxed md:text-lg ${dark ? "text-white/70" : "text-slate-600"}`}>{o.description}</p>
          <ul className="mt-6 space-y-2.5">
            {o.outcomes.map((outcome) => (
              <li key={outcome} className={`flex items-start gap-3 ${dark ? "text-white/85" : "text-slate-700"}`}>
                <Check className={`mt-0.5 h-5 w-5 flex-shrink-0 ${accent}`} aria-hidden="true" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>

          <p className={`mt-8 text-sm font-semibold ${dark ? "text-white/60" : "text-slate-500"}`}>{labels.includes}</p>
          <ul className={`mt-3 divide-y overflow-hidden rounded-2xl border ${dark ? "divide-white/10 border-white/10 bg-white/[0.03]" : "divide-slate-200 border-slate-200 bg-white"}`}>
            {o.items.map((item) => {
              const row = (
                <div className="flex items-center gap-4 px-5 py-4">
                  <div className="min-w-0 flex-1">
                    <p className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{item.name}</p>
                    <p className={`mt-0.5 text-sm leading-relaxed ${dark ? "text-white/65" : "text-slate-600"}`}>{item.oneLiner}</p>
                  </div>
                  {item.href && (
                    <ArrowRight className={`h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-1 ${accent}`} aria-hidden="true" />
                  )}
                </div>
              );
              // Only the parts with a page of their own are links.
              return (
                <li key={item.name}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`group block transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${dark ? "hover:bg-white/5" : "hover:bg-slate-50"}`}
                    >
                      {row}
                    </Link>
                  ) : (
                    row
                  )}
                </li>
              );
            })}
          </ul>

          {next && (
            <a
              href={`#${next.id}`}
              className={`mt-6 inline-flex min-h-11 flex-wrap items-center gap-x-2 rounded-md text-sm font-medium ${focusRing} ${dark ? "text-white/60 hover:text-white focus-visible:ring-offset-slate-950" : "text-slate-500 hover:text-slate-900"}`}
            >
              <span>{labels.next}</span>
              <span className={`inline-flex items-center gap-1.5 font-semibold ${dark ? "text-white" : "text-slate-900"}`}>
                <span className="font-mono text-xs">{next.step}</span>
                {next.shortName}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Systems() {
  const { openModal } = useBookingModal();
  const { t } = useTranslation();
  const { offerings, backOffice } = useLocalizedOfferings();
  const services = offerings.filter((o) => o.kind === "service");
  const aiSystems = offerings.filter((o) => o.kind === "system");
  const howWeWork = HOW_WE_WORK.map((step, i) => ({
    ...step,
    title: t(`systemsPage.howWeWork.steps.${i}.title`, step.title),
    description: t(`systemsPage.howWeWork.steps.${i}.description`, step.description),
  }));
  const learnMore = t("systemsPage.learnMore", "Learn more");
  const auditCta = t("systemsPage.auditCta", "Get your free AI audit");
  const labels = {
    replaces: t("systemsPage.replaces", "Replaces:"),
    includes: t("systemsPage.includes", "What it includes"),
    next: t("systemsPage.next", "Next on the path:"),
  };
  const legend = {
    service: t("systemsPage.legend.service", "Service we deliver for you"),
    system: t("systemsPage.legend.system", "AI system that runs every day"),
  };
  const backOfficeLabel = t("systemsPage.backOffice.eyebrow", "Back office");

  // The jump row marks the section being read, and on a phone keeps that chip in view.
  const [active, setActive] = useState<string | null>(null);
  const jumpRow = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          setActive((current) => (entry.isIntersecting ? id : current === id ? null : current));
        }
      },
      // A thin band a third of the way down the screen: one section crosses it at a time.
      { rootMargin: "-30% 0px -65% 0px" },
    );
    [...OFFERINGS.map((o) => o.id), "back-office"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const row = jumpRow.current;
    const chip = active ? row?.querySelector<HTMLElement>(`[data-jump="${active}"]`) : null;
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);
  const jumpChip = (id: string) =>
    `inline-flex min-h-11 items-center gap-2 md:min-h-9 whitespace-nowrap rounded-full border px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
      active === id
        ? "border-slate-900 bg-slate-900 text-white"
        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900"
    }`;

  // wouter doesn't scroll to URL hashes, so /systems#planning would land at the top. Links to the
  // sections of the previous four-system page (/systems#capture) land on the section that replaced them.
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      document.getElementById(LEGACY_ANCHORS[id] ?? id)?.scrollIntoView({ block: "start" });
    };
    // Wait a frame so the page has laid out before measuring.
    const frame = requestAnimationFrame(scrollToHash);
    // The router changes the address with pushState, which fires no hashchange; it sends its own event.
    const events = ["hashchange", "pushState", "replaceState"];
    events.forEach((e) => window.addEventListener(e, scrollToHash));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((e) => window.removeEventListener(e, scrollToHash));
    };
  }, []);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Services and AI systems for small and local businesses",
    description: "Ads, web and app development, and AI systems for lead follow-up, appointment planning and review management.",
    url: CANONICAL,
    serviceType: "AI Automation",
    areaServed: "Worldwide",
    provider: { "@type": "Organization", name: "Webimot Agency", url: "https://webimot.com" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services and AI systems",
      itemListElement: [
        ...OFFERINGS.map((o) => ({ name: o.name, description: o.description, id: o.id })),
        ...SYSTEMS.filter((s) => s.id === "operate" || s.id === "measure").map((s) => ({ name: s.name, description: s.description, id: s.id })),
      ].map((item, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: { "@type": "Service", name: item.name, description: item.description, url: `${CANONICAL}#${item.id}` },
      })),
    },
  };

  return (
    <>
      <SEO
        title="AI Automation Systems for Daily Work | Webimot"
        description="Ads, web and app development, and AI systems for lead follow-up, appointment planning and review management, for small and local businesses."
        keywords="AI automation systems, lead follow-up automation, appointment scheduling AI, review management, WhatsApp AI agent, missed call text back, Meta Ads, Google Ads, website development, app development, small business automation, local business automation, healthcare center automation"
        canonicalUrl={CANONICAL}
        schema={schema}
      />
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" className="flex-1">
          {/* Hero: the promise, then the whole offer as one path */}
          <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white py-16 md:py-24">
            <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
            <div className="container relative z-10 mx-auto px-6">
              <SystemsPathLayer />
              <Breadcrumbs items={[{ label: t("systemsPage.breadcrumb", "Systems") }]} />
              <SectionHeader
                as="h1"
                align="left"
                eyebrow={t("systemsPage.hero.eyebrow", "What we build")}
                title={t("systemsPage.intro.title", "From the first ad to the review.")}
                lead={t("systemsPage.intro.lead", "Two services bring customers to you. Three AI systems answer them, book their appointments and ask for the review. Start with one and add the next when it runs.")}
                className="max-w-3xl"
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-full bg-slate-900 px-7 py-2.5 text-center text-white whitespace-normal hover:bg-slate-800" onClick={() => openModal()}>
                  {auditCta} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
                <Link href="/contact" className="inline-flex">
                  <Button size="lg" variant="outline" className="w-full rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white sm:w-auto">
                    {t("systemsPage.hero.contact", "Contact us")}
                  </Button>
                </Link>
              </div>

              {/* The path: five stops in the order a customer meets them */}
              <nav aria-label={t("systemsPage.pathAria", "The customer's path")} className="mt-12 md:mt-16">
                <ol className="grid lg:grid-cols-5">
                  {offerings.map((o, i) => (
                    <li key={o.id} className="relative">
                      {i < offerings.length - 1 && (
                        <>
                          <span className="absolute bottom-0 left-5 top-10 w-px bg-slate-300 lg:hidden" aria-hidden="true" />
                          <span className="absolute left-10 right-0 top-5 hidden h-px bg-slate-300 lg:block" aria-hidden="true" />
                        </>
                      )}
                      <a href={`#${o.id}`} className={`group relative flex gap-4 rounded-xl pb-6 lg:block lg:pb-0 lg:pr-6 ${focusRing}`}>
                        <StepNode step={o.step} kind={o.kind} />
                        <span className="block min-w-0 lg:mt-4">
                          <span className="block font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">{o.shortName}</span>
                          <span className="mt-0.5 block text-sm text-slate-600">{o.moment}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
                <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 lg:mt-8">
                  <li className="flex items-center gap-2">
                    <span className="h-3 w-3 flex-shrink-0 rounded-full border-2 border-slate-900 bg-white" aria-hidden="true" />
                    {legend.service}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-3 w-3 flex-shrink-0 rounded-full bg-slate-900" aria-hidden="true" />
                    {legend.system}
                  </li>
                </ul>
              </nav>
            </div>
          </section>

          {/* The jump row and the sections it lists share one wrapper, so the row lets go when "More services" starts */}
          <div>
          {/* Jump row: sits under the sticky site header; scrolls sideways on a phone instead of stacking */}
          <nav aria-label={t("systemsPage.jumpAria", "Systems on this page")} className="sticky top-16 z-40 border-y border-slate-200 bg-white/90 backdrop-blur-md">
            <div className="container mx-auto px-6">
              <ol ref={jumpRow} className="relative flex items-center gap-2 overflow-x-auto py-2 [scrollbar-width:none] md:py-3 lg:justify-center [&::-webkit-scrollbar]:hidden">
                {offerings.map((o) => (
                  <li key={o.id} className="flex-shrink-0">
                    <a
                      href={`#${o.id}`}
                      data-jump={o.id}
                      aria-current={active === o.id ? "location" : undefined}
                      className={jumpChip(o.id)}
                    >
                      <span className="font-mono text-xs opacity-60" aria-hidden="true">{o.step}</span>
                      {o.shortName}
                    </a>
                  </li>
                ))}
                <li className="flex-shrink-0">
                  <a
                    href="#back-office"
                    data-jump="back-office"
                    aria-current={active === "back-office" ? "location" : undefined}
                    className={jumpChip("back-office")}
                  >
                    {backOfficeLabel}
                  </a>
                </li>
              </ol>
            </div>
          </nav>

          {/* Stops 1 and 2: the services */}
          <section className="bg-white pt-16 md:pt-24" aria-labelledby="services-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="services-title"
                align="left"
                eyebrow={t("systemsPage.groups.services.eyebrow", "Services")}
                title={t("systemsPage.groups.services.title", "Two services that bring customers to you")}
                lead={t("systemsPage.groups.services.lead", "We set these up and run them for you. Every enquiry they bring in goes straight to the systems below.")}
                className="mb-10 max-w-3xl md:mb-14"
              />
              {services.map((o) => (
                <OfferingBlock key={o.id} offering={o} next={offerings[o.step]} labels={labels} />
              ))}
            </div>
          </section>

          {/* Stops 3 to 5: the AI systems */}
          <section className="relative bg-slate-950 pt-16 md:pt-24" aria-labelledby="ai-systems-title">
            <div className="absolute inset-0 neural-grid-dark pointer-events-none" />
            <div className="container relative z-10 mx-auto px-6">
              <SectionHeader
                id="ai-systems-title"
                align="left"
                tone="dark"
                eyebrow={t("systemsPage.groups.systems.eyebrow", "AI systems")}
                title={t("systemsPage.groups.systems.title", "Three AI systems that run every day")}
                lead={t("systemsPage.groups.systems.lead", "Each one takes over a job your team does by hand today. Start with the one that saves you the most time.")}
                className="mb-10 max-w-3xl md:mb-14"
              />
              {aiSystems.map((o) => (
                <OfferingBlock key={o.id} offering={o} next={offerings[o.step]} dark labels={labels} />
              ))}
            </div>
          </section>

          {/* The two systems for the work customers never see */}
          <section id="back-office" className="scroll-mt-12 bg-slate-50 py-16 md:py-24" aria-labelledby="back-office-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="back-office-title"
                align="left"
                eyebrow={backOfficeLabel}
                title={t("systemsPage.backOffice.title", "Two more systems for paperwork and numbers")}
                lead={t("systemsPage.backOffice.lead", "For the work customers never see: documents, daily admin and the weekly report.")}
                className="mb-10 max-w-3xl md:mb-12"
              />
              <div className="grid gap-6 md:grid-cols-2">
                {backOffice.map((s) => (
                  <article key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="surface-card flex scroll-mt-12 flex-col p-6 md:p-8">
                    <h3 id={`${s.id}-title`} className="text-xl font-bold text-slate-900 md:text-2xl">{s.name}</h3>
                    <p className="mt-1 text-sm font-medium text-blue-700">{s.productLabel}</p>
                    <p className="mt-5 text-lg font-semibold leading-snug text-slate-900">{s.headline}</p>
                    <p className="mt-3 leading-relaxed text-slate-600">{s.description}</p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {s.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-3 text-slate-700">
                          <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-700" aria-hidden="true" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                    {s.products.filter((p) => p.href).map((p) => (
                      <Link key={p.name} href={p.href!} className={`group mt-6 inline-flex min-h-11 items-center gap-1.5 self-start rounded-md text-sm font-medium text-blue-700 hover:text-slate-900 ${focusRing}`}>
                        {p.name}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    ))}
                  </article>
                ))}
              </div>
            </div>
          </section>
          </div>

          {/* Services that are not a step on the path */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="more-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="more-title"
                align="left"
                eyebrow={t("systemsPage.more.eyebrow", "Also available")}
                title={t("systemsPage.more.title", "More services")}
                lead={t("systemsPage.more.lead", "Work we take on alongside the systems above.")}
                className="mb-10 max-w-3xl"
              />
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {MORE_SERVICES.map((slug) => {
                  const service = serviceData[slug];
                  return (
                    <li key={slug}>
                      <Link href={`/services/${slug}`} className={`group block h-full rounded-2xl ${focusRing}`}>
                        <div className="surface-card-interactive flex h-full flex-col p-5">
                          <h3 className="font-bold text-slate-900">{t(`servicesPage.services.${slug}.title`, service.title)}</h3>
                          <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">{t(`servicesPage.services.${slug}.tagline`, service.tagline)}</p>
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 group-hover:text-slate-900">
                            {learnMore} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* How we work */}
          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="how-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="how-title"
                eyebrow={t("systemsPage.howWeWork.eyebrow", "How we work")}
                title={t("systemsPage.howWeWork.title", "Audit, build, manage")}
                lead={t("systemsPage.howWeWork.lead", "No long project. We start with the system that saves you the most time and add the next one once it runs.")}
                className="mb-12"
              />
              <ol className="grid gap-6 md:grid-cols-3">
                {howWeWork.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.step} className="surface-card flex flex-col p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 font-mono text-sm font-bold text-white">{step.step}</span>
                        <Icon className="h-5 w-5 text-blue-700" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* CTA */}
          <section className="relative overflow-hidden bg-[#020817] py-16 md:py-24">
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <CtaWaveLayer />
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="container relative z-10 mx-auto max-w-3xl px-6 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">{t("systemsPage.cta.title", "Not sure which system to start with?")}</h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70">
                {t("systemsPage.cta.text", "In 3 days our founder sends you a written list of the top 5 automation opportunities in your business, with a plan and a quote. No cost, no commitment.")}
              </p>
              <Button size="lg" className="rounded-full bg-white px-7 py-2.5 text-center text-slate-900 whitespace-normal hover:bg-white/90 focus-visible:ring-offset-[#020817]" onClick={() => openModal()}>
                {auditCta} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
