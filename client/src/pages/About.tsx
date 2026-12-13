import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import {
  Target, Users, Zap, Globe, Award, TrendingUp,
  Building, Wrench, ArrowRight,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { useDir } from "@/i18n/useDir";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useLocalizedSystemsData } from "@/data/systemsData";
import { AboutMapLayer } from "@/components/three/PageScenes";

const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/sia-ahmadi/";

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: "https://webimot.com/about",
  mainEntity: {
    "@type": "Person",
    "@id": "https://webimot.com/about#founder",
    name: "Sia Ahmadi",
    jobTitle: "Founder, entrepreneur and AI automation specialist",
    description:
      "Entrepreneur, business developer, AI automation specialist and digital transformation consultant who builds AI automation for small and local businesses. Background in sales and marketing for private clinics since 2021, sales funnels, ads optimisation and business visibility.",
    hasOccupation: [
      { "@type": "Occupation", name: "Entrepreneur" },
      { "@type": "Occupation", name: "Business developer" },
      { "@type": "Occupation", name: "AI automation specialist" },
      { "@type": "Occupation", name: "Digital transformation consultant" },
    ],
    knowsAbout: [
      "Healthcare marketing",
      "Local business marketing",
      "Sales funnels",
      "Meta Ads optimisation",
      "Google Ads optimisation",
      "Search and AI search visibility",
      "AI automation",
      "Digital transformation",
      "Business development",
    ],
    image: "https://webimot.com/sia-ahmadi-1200.jpg",
    worksFor: { "@id": "https://webimot.com/#organization" },
    homeLocation: { "@type": "City", name: "Amsterdam" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Rotterdam Business School" },
      { "@type": "CollegeOrUniversity", name: "Azad University" },
    ],
    knowsLanguage: ["English", "Turkish", "Persian", "Kurdish", "Dutch"],
    sameAs: [FOUNDER_LINKEDIN],
  },
};

export default function About() {
  const { t } = useTranslation();
  const dir = useDir();
  const { openModal } = useBookingModal();
  const { homeAudiences } = useLocalizedSystemsData();
  const deliver = t("about.deliver", { returnObjects: true }) as string[];
  const realEstateItems = t("about.realEstate.items", { returnObjects: true }) as string[];
  const serviceBItems = t("about.serviceB.items", { returnObjects: true }) as string[];

  return (
    <>
      <SEO
        title="About Webimot | Founder-Led AI Automation Agency"
        description="Webimot is a founder-led AI automation agency in Amsterdam. We build AI systems for small businesses, healthcare centers, real estate and local businesses."
        keywords="AI automation agency Amsterdam, AI automation for small business, AI for healthcare centers, AI for real estate agencies, AI for local businesses, founder-led AI agency, Sia Ahmadi, about Webimot"
        canonicalUrl="https://webimot.com/about"
        schema={founderSchema}
      />
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main id="main-content" dir={dir} className="flex-1">

          {/* Hero */}
          <section className="relative py-20 md:py-32 overflow-hidden bg-[#020817]">
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-secondary/15 rounded-full blur-3xl animate-float-orb-2 pointer-events-none" />
            <div className="absolute top-2/3 right-1/6 w-64 h-64 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <AboutMapLayer />
            <div className="container mx-auto px-6 text-center text-white relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/15 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <Target className="h-4 w-4" />
                {t("about.badge")}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{t("about.title")}</h1>
              <p className="text-lg md:text-xl text-white/75 max-w-3xl mx-auto">{t("about.subtitle")}</p>
            </div>
          </section>

          {/* Focus */}
          <section className="py-16 md:py-24 bg-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 neural-grid-dark pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
            <div className="container mx-auto px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">{t("about.focusTitle")}</h2>
                  <p className="text-lg text-white/60 mb-4">{t("about.focusP1")}</p>
                  <p className="text-lg text-white/60">{t("about.focusP2")}</p>
                </div>
                <div className="bg-white/4 border border-white/8 rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4 text-white">{t("about.deliverTitle")}</h3>
                  <ul className="space-y-3">
                    {deliver.map((item, i) => {
                      const Icon = [TrendingUp, Zap, Target, Award][i];
                      return (
                        <li key={i} className="flex items-start gap-3">
                          <div className="h-6 w-6 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Icon className="h-3 w-3 text-secondary" />
                          </div>
                          <span className="text-white/70">{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Founder */}
          <section id="founder" className="scroll-mt-24 py-16 md:py-24 bg-[#020817] relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
              <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[320px_1fr] md:gap-14 items-start">
                <img
                  src="/sia-ahmadi-720.webp"
                  srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w"
                  sizes="320px"
                  alt={t("aboutPage.founderImageAlt", "Sia Ahmadi, founder of Webimot Agency")}
                  width={1200}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="w-full max-w-[320px] mx-auto md:mx-0 rounded-2xl object-cover shadow-lg"
                />
                <div className="min-w-0">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/15 rounded-full text-sm font-medium text-white mb-6">
                  <Users className="h-4 w-4" />
                  {t("about.founder.badge")}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2 text-white">{t("about.founder.name")}</h2>
                <p className="text-base text-secondary mb-6">{t("about.founder.role")}</p>
                <p className="text-lg text-white/70 mb-6">{t("about.founder.p1")}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                <Link
                  href="/sia-ahmadi"
                  className="inline-flex items-center gap-2 font-medium text-white underline underline-offset-4 hover:text-white/80"
                  data-testid="link-founder-profile"
                >
                  {t("founderPage.aboutLink", "See Sia's full profile")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
                <a
                  href={FOUNDER_LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-2 font-medium text-white underline underline-offset-4 hover:text-white/80"
                >
                  {t("about.founder.linkedin")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </a>
                </div>
                </div>
              </div>
            </div>
          </section>

          {/* Who we help: the four audiences, shared with the home page (systemsData) */}
          <section className="py-16 md:py-24 bg-[#020817] relative overflow-hidden" aria-labelledby="about-audience-heading">
            <div className="absolute inset-0 neural-grid pointer-events-none opacity-60" />
            <div className="container mx-auto px-6 relative z-10">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-sm font-semibold mb-4">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  {t("about.audienceBadge")}
                </div>
                <h2 id="about-audience-heading" className="text-3xl md:text-4xl font-bold mb-4 text-white">{t("about.audienceTitle")}</h2>
                <p className="text-lg text-white/50 max-w-3xl mx-auto">{t("about.audienceSubtitle")}</p>
              </div>
              <ul className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {homeAudiences.map((audience) => (
                  <li key={audience.id} className="flex">
                    <Link
                      href={audience.href}
                      className="group flex w-full flex-col bg-white/4 border border-white/8 rounded-2xl p-6 hover:border-emerald-500/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                      data-testid={`card-about-audience-${audience.id}`}
                    >
                      <span className="text-3xl leading-none mb-4" aria-hidden="true">{audience.emoji}</span>
                      <h3 dir="auto" className="font-semibold text-lg mb-2 text-white">{audience.name}</h3>
                      <p dir="auto" className="text-sm font-medium text-white/80 mb-2">{audience.tagline}</p>
                      <p dir="auto" className="text-sm text-white/50 mb-4">{audience.description}</p>
                      <ul className="mb-5 flex flex-wrap gap-2" aria-label={t("home.audience.examplesLabel")}>
                        {audience.examples.map((example, i) => (
                          <li key={i} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">{example}</li>
                        ))}
                      </ul>
                      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 group-hover:text-emerald-300">
                        {t(`home.audience.links.${audience.id}`)}
                        <ArrowRight className="h-4 w-4 flex-shrink-0 rtl:rotate-180" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Examples: real estate and local service businesses */}
          <section className="py-16 md:py-24 bg-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 neural-grid-dark pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
            <div className="container mx-auto px-6 relative z-10">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 text-secondary rounded-full text-sm font-semibold mb-4">
                  <Globe className="h-4 w-4" />
                  {t("about.reBadge")}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">{t("about.reTitle")}</h2>
                <p className="text-lg text-white/50 max-w-3xl mx-auto">{t("about.reSubtitle")}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="bg-white/4 border border-white/8 rounded-2xl p-6 hover:border-blue-500/25 transition-colors">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <Building className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl text-white">{t("about.realEstate.title")}</h3>
                      <p className="text-sm text-white/40">{t("about.realEstate.subtitle")}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-white/55">
                    {realEstateItems.map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-secondary">•</span>{item}</li>)}
                  </ul>
                </div>
                <div className="bg-white/4 border border-white/8 rounded-2xl p-6 hover:border-purple-500/25 transition-colors">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                      <Wrench className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl text-white">{t("about.serviceB.title")}</h3>
                      <p className="text-sm text-white/40">{t("about.serviceB.subtitle")}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-white/55">
                    {serviceBItems.map((item, i) => <li key={i} className="flex items-start gap-2"><span className="text-secondary">•</span>{item}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Our work */}
          <section className="py-16 md:py-24 bg-[#020817] relative overflow-hidden">
            <div className="absolute inset-0 neural-grid pointer-events-none opacity-50" />
            <div className="container mx-auto px-6 relative z-10">
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">{t("about.teamTitle")}</h2>
                <p className="text-lg text-white/60 mb-8">{t("about.teamP")}</p>
                <Button
                  data-testid="button-about-cta"
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                  onClick={() => openModal()}
                >
                  {t("about.teamCta")}
                  <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                </Button>
                <p className="mt-5 text-sm text-white/50">{t("about.teamNote")}</p>
              </div>
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </>
  );
}
