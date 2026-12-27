import { useParams } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { caseStudies } from "@/data/caseStudiesData";
import { ArrowRight, CheckCircle, Building } from "lucide-react";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { ProjectDetailCardsLayer } from "@/components/three/PageScenes";
import CaseStory from "@/components/digital/CaseStory";
import { useDigital, useL } from "@/i18n/useDigital";
import { localizePath } from "@/i18n/routes";

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { openModal } = useBookingModal();
  const { MAIN_CASES, OFFER } = useDigital();
  const L = useL();
  const main = MAIN_CASES.find((c) => c.slug === slug);
  const original = caseStudies.find(s => s.slug === slug);
  // The Dutch texts of the page travel with the project's story (digitalData.nl.ts).
  const page = main?.page;
  const study = original && page
    ? { ...original, ...page, link: original.link && { ...original.link, label: page.linkLabel ?? original.link.label } }
    : original;

  if (!study) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Project not found</h1>
            <Link href="/case-studies">
              <Button>See our work</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // The two main projects also tell their story: problem, what we did, result, what is in progress.
  const canonical = `https://webimot.com/case-studies/${study.slug}`;
  const address = L(canonical, `https://webimot.com${localizePath(`/case-studies/${study.slug}`, "nl")}`, `https://webimot.com${localizePath(`/case-studies/${study.slug}`, "tr")}`);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: study.title,
    description: study.summary,
    url: address,
    about: { "@type": "Organization", name: study.client },
    publisher: { "@type": "Organization", name: "Webimot Agency", url: "https://webimot.com" },
  };

  return (
    <>
      <SEO
        title={study.title}
        description={study.summary}
        keywords={`${study.client} project, work by Webimot founder Sia Ahmadi, ${study.services.join(", ")}`}
        canonicalUrl={canonical}
        schema={schema}
      />
      <div className="min-h-screen flex flex-col">
        <Navigation />

        <main id="main-content" className="flex-1">
          <section className="relative py-20 md:py-28 overflow-hidden bg-[#020817]">
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-secondary/15 rounded-full blur-3xl animate-float-orb-2 pointer-events-none" />
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <ProjectDetailCardsLayer />
            <div className="container mx-auto px-6 text-white relative z-10">
              <Breadcrumbs variant="dark" items={[
                { label: L("Our work", "Ons werk", "Çalışmalarımız"), href: "/case-studies" },
                { label: study.client }
              ]} />

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
                  {main ? main.relation : "Earlier work by our founder"}
                </span>
                <span className="flex items-center gap-1 text-sm text-white/80">
                  <Building className="h-4 w-4" aria-hidden="true" />
                  {study.client} · {study.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 max-w-4xl">
                {study.title}
              </h1>

              <p className="max-w-3xl text-lg text-white/80">{study.summary}</p>
            </div>
          </section>

          <section className="py-12 md:py-16">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-10">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">{study.aboutHeading ?? L("About the client", "Over de klant", "Müşteri hakkında")}</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {study.about}
                    </p>
                  </div>

                  {main && <CaseStory study={main} />}

                  {!main && study.image && (
                    <figure>
                      <img
                        src={study.image.src}
                        alt={study.image.alt}
                        width={study.image.width}
                        height={study.image.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto rounded-xl border shadow-sm"
                      />
                      {study.image.caption && (
                        <figcaption className="mt-2 text-sm text-muted-foreground">{study.image.caption}</figcaption>
                      )}
                    </figure>
                  )}

                  {!main && (
                    <div>
                      <h2 className="text-2xl font-bold mb-4">The work in detail</h2>
                      <ul className="space-y-4">
                        {study.workDone.map((item) => (
                          <li key={item.title} className="flex items-start gap-3">
                            <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                            <div>
                              <h3 className="font-semibold">{item.title}</h3>
                              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {!main && study.gallery?.map((shot) => (
                    <figure key={shot.src}>
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto rounded-xl border bg-white shadow-sm"
                      />
                      <figcaption className="mt-2 text-sm text-muted-foreground">{shot.caption}</figcaption>
                    </figure>
                  ))}

                  {study.outlook && (
                    <div>
                      <h2 className="text-2xl font-bold mb-4">{study.outlook.title}</h2>
                      <div className="space-y-4">
                        {study.outlook.paragraphs.map((paragraph, i) => (
                          <p key={i} className="text-muted-foreground leading-relaxed">{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  {study.link && (
                    <p>
                      <a
                        href={study.link.href}
                        {...(study.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="font-medium text-primary underline underline-offset-2"
                      >
                        {study.link.label}
                      </a>
                    </p>
                  )}

                  {!main && (
                    <p className="text-sm text-muted-foreground">This page lists the work only, without performance figures or quotes.</p>
                  )}
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardContent className="pt-6">
                      <h3 className="font-semibold mb-4">{L("Services and tools", "Diensten en tools", "Hizmetler ve araçlar")}</h3>
                      <ul className="space-y-2">
                        {study.services.map((service) => (
                          <li key={service} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
                            {service}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary text-primary-foreground">
                    <CardContent className="pt-6">
                      <h3 className="font-semibold mb-2">{L("Start with a free digitalization check", "Begin met een gratis digitaliseringscheck", "Ücretsiz bir dijitalleşme analiziyle başlayın")}</h3>
                      <p className="text-sm opacity-90 mb-4">
                        {OFFER.short}
                      </p>
                      <Button
                        variant="secondary"
                        className="h-auto w-full whitespace-normal bg-white py-2.5 text-slate-900 hover:bg-white/90"
                        data-testid="button-case-study-cta"
                        onClick={() => openModal()}
                      >
                        {OFFER.cta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>

                  {caseStudies
                    .filter((other) => other.slug !== study.slug && MAIN_CASES.some((c) => c.slug === other.slug))
                    .map((other) => (
                      <Card key={other.slug}>
                        <CardContent className="pt-6">
                          <span className="text-xs font-medium text-primary mb-2 block">{L("Another project", "Een ander project", "Başka bir proje")}</span>
                          <h3 className="font-semibold mb-3">{other.client}</h3>
                          <Link href={`/case-studies/${other.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                            {L("See this project", "Bekijk dit project", "Bu projeyi görün")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </CardContent>
                      </Card>
                    ))}

                  <Link href="/case-studies" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                    {L("Back to our work", "Terug naar ons werk", "Çalışmalarımıza dönün")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
