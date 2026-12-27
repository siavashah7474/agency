import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionEyebrow";
import { SystemsPathLayer } from "@/components/three/PageScenes";
import { CheckButton, FinalCta, OfferSection, SERVICE_ICONS, StepsSection } from "@/components/digital/sections";
import { LEGACY_ANCHORS, type DigitalService } from "@/data/digitalData";
import { useDigital, useL } from "@/i18n/useDigital";
import { localizePath } from "@/i18n/routes";

// The address stays /systems: /services has redirected here permanently for a long time, and turning
// that around would trap returning visitors in a loop.
const CANONICAL = "https://webimot.com/systems";
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function ServiceBlock({ service, dark }: { service: DigitalService; dark: boolean }) {
  const L = useL();
  const Icon = SERVICE_ICONS[service.id];
  const accent = dark ? "text-secondary" : "text-blue-700";
  return (
    <section id={service.id} aria-labelledby={`${service.id}-title`} className={`relative -scroll-mt-4 py-16 md:py-24 ${dark ? "bg-slate-950" : "bg-white"}`}>
      {dark && <div className="absolute inset-0 neural-grid-dark pointer-events-none" />}
      <div className="container relative z-10 mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-5">
          <Icon className={`mb-5 h-8 w-8 ${accent}`} aria-hidden="true" />
          <h2 id={`${service.id}-title`} className={`text-3xl font-bold leading-tight md:text-4xl ${dark ? "text-white" : "text-slate-900"}`}>{service.name}</h2>
          <p className={`mt-4 text-xl font-semibold leading-snug ${dark ? "text-white" : "text-slate-900"}`}>{service.headline}</p>
          <p className={`mt-5 rounded-lg border px-4 py-3 text-sm leading-relaxed ${dark ? "border-white/10 bg-white/5 text-white/80" : "border-slate-200 bg-slate-50 text-slate-700"}`}>
            <span className="font-semibold">{L("The problem:", "Het probleem:", "Sorun:")}</span> {service.problem.charAt(0).toLowerCase() + service.problem.slice(1)}.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <p className={`text-lg leading-relaxed ${dark ? "text-white/75" : "text-slate-600"}`}>{service.description}</p>
          <ul className="mt-6 space-y-2.5">
            {service.outcomes.map((outcome) => (
              <li key={outcome} className={`flex items-start gap-3 ${dark ? "text-white/85" : "text-slate-700"}`}>
                <Check className={`mt-0.5 h-5 w-5 flex-shrink-0 ${accent}`} aria-hidden="true" /><span>{outcome}</span>
              </li>
            ))}
          </ul>
          <h3 className={`mt-8 text-sm font-semibold ${dark ? "text-white/70" : "text-slate-600"}`}>{L("What it includes", "Wat erbij hoort", "Neler dahil")}</h3>
          <ul className={`mt-3 divide-y overflow-hidden rounded-2xl border ${dark ? "divide-white/10 border-white/10 bg-white/[0.03]" : "divide-slate-200 border-slate-200 bg-white"}`}>
            {service.parts.map((part) => {
              const row = (
                <span className="flex items-center gap-4 px-5 py-4">
                  <span className="min-w-0 flex-1">
                    <span className={`block font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{part.name}</span>
                    <span className={`mt-0.5 block text-sm leading-relaxed ${dark ? "text-white/70" : "text-slate-600"}`}>{part.text}</span>
                  </span>
                  {part.href && <ArrowRight className={`h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-1 ${accent}`} aria-hidden="true" />}
                </span>
              );
              return (
                <li key={part.name}>
                  {part.href ? (
                    <Link href={part.href} className={`group block transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${dark ? "hover:bg-white/5" : "hover:bg-slate-50"}`}>{row}</Link>
                  ) : row}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const { SERVICES } = useDigital();
  const L = useL();
  const address = L(CANONICAL, `https://webimot.com${localizePath("/systems", "nl")}`, `https://webimot.com${localizePath("/systems", "tr")}`);
  // The router doesn't scroll to #sections by itself. Addresses of the previous page's sections
  // (/systems#capture) land on the service that covers them now.
  useEffect(() => {
    const go = () => {
      const id = window.location.hash.slice(1);
      if (id) document.getElementById(LEGACY_ANCHORS[id] ?? id)?.scrollIntoView({ block: "start" });
    };
    const frame = requestAnimationFrame(go);
    const events = ["hashchange", "pushState", "replaceState"];
    events.forEach((e) => window.addEventListener(e, go));
    return () => { cancelAnimationFrame(frame); events.forEach((e) => window.removeEventListener(e, go)); };
  }, []);

  return (
    <>
      <SEO
        title="Services: Digital Systems, AI, Online Growth | Webimot"
        description="Four services for companies with a team: digital systems, AI and automation, online growth, and a digitalization plan that shows what to fix first."
        keywords="digitalization services, CRM development, dashboards, internal tools, AI automation, document processing, website development, Google Ads, Meta Ads, process mapping"
        canonicalUrl={CANONICAL}
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: L("Digitalization services", "Digitaliseringsdiensten", "Dijitalleşme hizmetleri"),
          url: address,
          serviceType: L("Digitalization", "Digitalisering", "Dijitalleşme"),
          provider: { "@id": "https://webimot.com/#organization" },
          areaServed: ["Europe", "United States"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: L("Services", "Diensten", "Hizmetler"),
            itemListElement: SERVICES.map((s, i) => ({ "@type": "Offer", position: i + 1, itemOffered: { "@type": "Service", name: s.name, description: s.description, url: `${address}#${s.id}` } })),
          },
        }}
      />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" className="flex-1">
          <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white py-16 md:py-24">
            <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
            <div className="container relative z-10 mx-auto max-w-6xl px-6">
              <SystemsPathLayer />
              <Breadcrumbs items={[{ label: L("Services", "Diensten", "Hizmetler") }]} />
              <SectionHeader as="h1" align="left" title={L("From scattered work to one clear system.", "Van versnipperd werk naar één duidelijk systeem.", "Dağınık işten tek ve net bir sisteme.")} lead={L("Four services. Start with the one that solves your biggest problem, and add the next when it runs well.", "Vier diensten. Begin met de dienst die uw grootste probleem oplost, en voeg de volgende toe als alles goed loopt.", "Dört hizmet. En büyük sorununuzu çözenle başlayın, iyi yürüyünce sıradakini ekleyin.")} className="max-w-3xl" />
              <div className="mt-8"><CheckButton testId="button-services-check" /></div>
              <nav aria-label={L("Services on this page", "Diensten op deze pagina", "Bu sayfadaki hizmetler")} className="mt-12">
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {SERVICES.map((service) => {
                    const Icon = SERVICE_ICONS[service.id];
                    return (
                      <li key={service.id}>
                        <a href={`#${service.id}`} className={`surface-card-interactive flex h-full min-h-14 items-center gap-3 px-4 py-3 font-semibold text-slate-900 ${focusRing}`}>
                          <Icon className="h-5 w-5 flex-shrink-0 text-blue-700" aria-hidden="true" />{service.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </section>
          {SERVICES.map((service, i) => <ServiceBlock key={service.id} service={service} dark={i % 2 === 1} />)}
          <StepsSection className="bg-slate-50" />
          <OfferSection />
          <FinalCta title={L("Not sure where to start?", "Weet u niet waar u moet beginnen?", "Nereden başlayacağınızdan emin değil misiniz?")} />
        </main>
        <Footer />
      </div>
    </>
  );
}
