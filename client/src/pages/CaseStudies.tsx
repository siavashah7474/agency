import { Link } from "wouter";
import { CtaBand, Page, PageHero } from "@/components/site/kit";
import EarlierWork from "@/components/site/EarlierWork";
import { darkFocus, textLink } from "@/components/home2027/style";
import { localizePath } from "@/i18n/routes";
import { useDigital, useL } from "@/i18n/useDigital";

const CANONICAL = "https://webimot.com/case-studies";

/** Two real projects, each as large as a page. The status is as visible as the result. */
export default function CaseStudies() {
  const { MAIN_CASES } = useDigital();
  const L = useL();
  const address = L(CANONICAL, `https://webimot.com${localizePath("/case-studies", "nl")}`, `https://webimot.com${localizePath("/case-studies", "tr")}`);
  const ordered = [...MAIN_CASES].reverse();
  return (
    <Page seo={{ path: "/case-studies", title: "Our Work: Digital Systems in Practice | Webimot", description: "Two projects: a platform prototype for food importer Gloe & Zeitz, and ongoing digital work for the Dr. Görkem Atsal Clinic in Istanbul.", keywords: "digitalization case study, CRM project, AI platform prototype, Gloe & Zeitz, Dr. Görkem Atsal Clinic, Webimot work", schema: { "@context": "https://schema.org", "@type": "CollectionPage", name: L("Our work", "Ons werk", "Çalışmalarımız"), url: address, mainEntity: { "@type": "ItemList", itemListElement: MAIN_CASES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.client, url: `${address}/${c.slug}` })) } } }}>
      <PageHero layout="plain" title={L("Two projects, told honestly.", "Twee projecten, eerlijk verteld.", "İki proje, dürüstçe anlatıldı.")} lead={L("What the problem was, what we did, what came out of it, and what is still in progress.", "Wat het probleem was, wat we deden, wat het opleverde en waar we nog mee bezig zijn.", "Sorun neydi, ne yaptık, ne çıktı ve ne hâlâ sürüyor.")} />
      {ordered.map((c, i) => {
        const dark = i === 1;
        return (
          <section key={c.slug} className={`overflow-hidden py-20 md:py-28 ${dark ? "bg-[#0c2d5a] text-white" : "bg-[#e9f0f9]"}`} aria-labelledby={`case-${c.slug}`}>
            <div className="container mx-auto px-6">
              <p className={dark ? "text-[#4fe3f7]" : "text-[#174fc0]"}>{c.kind}</p>
              <h2 id={`case-${c.slug}`} className={`mt-2 text-[2.2rem] font-semibold leading-[1.06] tracking-[-0.035em] md:text-[3.8rem] ${dark ? "" : "text-[#0b1b34]"}`}>{c.client}</h2>
              <div className={`mt-10 grid items-center gap-12 lg:gap-16 ${dark ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]" : "lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"}`}>
                <Link href={`/case-studies/${c.slug}`} className={`block rounded-xl [perspective:1800px] ${dark ? `lg:order-2 ${darkFocus}` : ""}`} tabIndex={-1} aria-hidden="true">
                  <img src={c.image.src} alt="" width={1440} height={810} loading={i === 0 ? "eager" : "lazy"} decoding="async" className={`aspect-[16/9] w-full rounded-xl object-cover object-top shadow-[0_50px_70px_-40px_rgba(4,16,40,0.8)] transition-transform duration-500 hover:[transform:none] ${dark ? "lg:[transform:rotateY(-9deg)_rotateX(3deg)]" : "lg:[transform:rotateY(9deg)_rotateX(3deg)]"}`} />
                </Link>
                <div>
                  <p className={`text-xl font-medium leading-relaxed ${dark ? "text-white" : "text-[#0b1b34]"}`}>{c.problem}</p>
                  <h3 className="mt-7 text-lg font-semibold">{c.highlightsLabel}</h3>
                  <ul className={`mt-3 space-y-2.5 border-s-[3px] border-[#35c9e2] ps-5 leading-relaxed ${dark ? "text-[#dbe7f7]" : "text-slate-700"}`}>{c.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                  <p className={`mt-6 rounded-2xl px-5 py-4 leading-relaxed ${dark ? "bg-white/10 text-[#dbe7f7]" : "bg-[#ffe9cc] text-[#5c3a0a]"}`}><strong className="font-semibold">{c.progressLabel}:</strong> {c.progress}</p>
                  <Link href={`/case-studies/${c.slug}`} data-testid={`link-case-${c.slug}`} className={dark ? `mt-6 inline-flex min-h-11 items-center rounded text-lg font-semibold underline decoration-[#4fe3f7] decoration-2 underline-offset-[6px] hover:decoration-white ${darkFocus}` : `mt-6 text-lg ${textLink}`}>{L("See what changed", "Bekijk wat er veranderde", "Neler değişti, görün")}<span className="sr-only">: {c.client}</span></Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <EarlierWork />
      <CtaBand title={L("Yours could be the third.", "Dat van u kan het derde zijn.", "Üçüncüsü sizinki olabilir.")} text={L("Tell us what your team does by hand. We start with a free check and your top 3 improvements in writing.", "Vertel ons wat uw team met de hand doet. We beginnen met een gratis check en uw 3 belangrijkste verbeteringen op papier.", "Ekibinizin elle yaptığı işi anlatın. Ücretsiz bir analiz ve en önemli 3 iyileştirmenizle, yazılı olarak başlarız.")} action={{ label: L("Tell us about your project", "Vertel over uw project", "Projenizi anlatın") }} />
    </Page>
  );
}
