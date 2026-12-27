import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { WorkCardsLayer } from "@/components/three/PageScenes";
import { CaseCard, EarlierExperience, FinalCta } from "@/components/digital/sections";
import { useDigital, useL } from "@/i18n/useDigital";
import { localizePath } from "@/i18n/routes";

const CANONICAL = "https://webimot.com/case-studies";

export default function CaseStudies() {
  const { MAIN_CASES } = useDigital();
  const L = useL();
  const address = L(CANONICAL, `https://webimot.com${localizePath("/case-studies", "nl")}`, `https://webimot.com${localizePath("/case-studies", "tr")}`);
  return (
    <>
      <SEO
        title="Our Work: Digital Systems in Practice | Webimot"
        description="Two projects: a platform prototype for food importer Gloe & Zeitz, and ongoing digital work for the Dr. Görkem Atsal Clinic in Istanbul."
        keywords="digitalization case study, CRM project, AI platform prototype, Gloe & Zeitz, Dr. Görkem Atsal Clinic, Webimot work"
        canonicalUrl={CANONICAL}
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: L("Our work", "Ons werk", "Çalışmalarımız"),
          url: address,
          mainEntity: { "@type": "ItemList", itemListElement: MAIN_CASES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.client, url: `${address}/${c.slug}` })) },
        }}
      />
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main id="main-content" className="flex-1">
          <section className="relative overflow-hidden bg-[#020817] py-20 md:py-28">
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <WorkCardsLayer />
            <div className="container relative z-10 mx-auto px-6 text-center text-white">
              <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">{L("Our work", "Ons werk", "Çalışmalarımız")}</h1>
              <p className="mx-auto max-w-2xl text-lg text-white/80 md:text-xl">{L("What the problem was, what we did, what came out of it, and what is still in progress.", "Wat het probleem was, wat we deden, wat het opleverde en waar we nog mee bezig zijn.", "Sorun neydi, ne yaptık, ne elde edildi ve neler hâlâ sürüyor.")}</p>
            </div>
          </section>
          <section className="bg-white py-16 md:py-24" aria-label={L("Main projects", "Belangrijkste projecten", "Başlıca projeler")}>
            <div className="container mx-auto grid max-w-6xl gap-6 px-6 lg:grid-cols-2">
              {MAIN_CASES.map((study) => <CaseCard key={study.slug} study={study} headingLevel="h2" />)}
            </div>
          </section>
          <EarlierExperience />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </>
  );
}
