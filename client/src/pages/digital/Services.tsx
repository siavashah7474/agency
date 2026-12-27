import { useEffect } from "react";
import { Link } from "wouter";
import { Actions, CtaBand, LinkList, Page, PageHero, Section, Steps } from "@/components/site/kit";
import LayerStack from "@/components/site/demos/LayerStack";
import { darkFocus } from "@/components/home2027/style";
import { LEGACY_ANCHORS } from "@/data/digitalData";
import { localizePath } from "@/i18n/routes";
import { useHome } from "@/i18n/useHome";
import { useDigital, useL } from "@/i18n/useDigital";

// The address stays /systems: /services has redirected here permanently for a long time, and turning
// that around would trap returning visitors in a loop.
const CANONICAL = "https://webimot.com/systems";

/** Four layers of a business, read from the ground up. Each one links to a page of its own. */
export default function Services() {
  const { SERVICES, PRODUCTS } = useDigital();
  const { METHOD } = useHome();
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

  const schema = {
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
        };
  const industries = [
    { name: L("Medical and dental clinics", "Medische en tandheelkundige klinieken", "Tıp ve diş klinikleri"), text: L("Messages after hours, and a morning list for the front desk.", "Berichten na sluitingstijd, en een ochtendlijst voor de receptie.", "Mesai dışı mesajlar ve resepsiyon için sabah listesi."), href: "/clinics" },
    { name: L("Aesthetic clinics", "Esthetische klinieken", "Estetik klinikler"), text: L("Patients from abroad, from the first message to coming home.", "Patiënten uit het buitenland, van het eerste bericht tot weer thuis.", "Yurt dışından hastalar, ilk mesajdan eve dönüşe."), href: "/industries/aesthetic-clinics" },
    { name: L("Real estate", "Makelaars", "Emlak"), text: L("Viewing requests planned in minutes, buyers followed up.", "Bezichtigingen in minuten gepland, kopers opgevolgd.", "Dakikalar içinde planlanan gösterimler, takip edilen alıcılar."), href: "/industries/real-estate" },
    { name: L("Professional services", "Zakelijke dienstverlening", "Profesyonel hizmetler"), text: L("An intake that asks for the missing papers by itself.", "Een intake die zelf om de ontbrekende stukken vraagt.", "Eksik belgeleri kendisi isteyen bir müşteri kabul süreci."), href: "/industries/professional-services" },
    { name: L("Growing companies", "Groeiende bedrijven", "Büyüyen şirketler"), text: L("Orders, stock and prices out of loose spreadsheets.", "Orders, voorraad en prijzen uit losse spreadsheets.", "Dağınık tablolardan çıkan sipariş, stok ve fiyatlar."), href: "/industries/growing-companies" },
  ];

  return (
    <Page seo={{ path: "/systems", title: "Services: Digital Systems, AI, Online Growth | Webimot", description: "Four services for companies with a team: digital systems, AI and automation, online growth, and a digitalization plan that shows what to fix first.", keywords: "digitalization services, CRM development, dashboards, internal tools, AI automation, document processing, website development, Google Ads, Meta Ads, process mapping", schema }}>
      <PageHero layout="plain" title={L("From scattered work to one clear system.", "Van versnipperd werk naar één duidelijk systeem.", "Dağınık işten tek ve net bir sisteme.")} lead={L("Four services. Start with the one that solves your biggest problem, and add the next when it runs well.", "Vier diensten. Begin met de dienst die uw grootste probleem oplost, en voeg de volgende toe als alles goed loopt.", "Dört hizmet. En büyük sorununuzu çözenle başlayın, iyi yürüyünce sıradakini ekleyin.")}
        crumbs={[{ label: L("Services", "Diensten", "Hizmetler") }]}
        actions={<Actions dark main={{ label: L("Find out where to start", "Ontdek waar u moet beginnen", "Nereden başlayacağınızı öğrenin"), href: "/digitalization-check", testId: "button-services-check" }} />} />

      {/* No overflow-hidden here: the 3D layers stay in view while the text scrolls. */}
      <section className="bg-white py-16 md:py-24" aria-label={L("The four services", "De vier diensten", "Dört hizmet")}><div className="container mx-auto px-6"><LayerStack /></div></section>

      <Section tone="blue" id="products" title={L("Two products of our own", "Twee eigen producten", "Kendi iki ürünümüz")} lead={L("Each solves one clear problem and is part of a service above.", "Elk product lost één duidelijk probleem op en hoort bij een dienst hierboven.", "Her biri net bir sorunu çözer ve yukarıdaki bir hizmetin parçasıdır.")} className="scroll-mt-16">
        <ul className="grid gap-12 md:grid-cols-2 md:gap-20">
          {PRODUCTS.map((p) => <li key={p.id} className="border-t-[3px] border-[#4fe3f7] pt-6"><Link href={p.href} data-testid={`card-product-${p.id}`} className={`rounded text-3xl font-semibold tracking-[-0.03em] decoration-[#4fe3f7] decoration-2 underline-offset-[8px] hover:underline md:text-4xl ${darkFocus}`}>{p.name}</Link><p className="mt-4 text-lg leading-relaxed text-[#c3d3ea]">{p.text}</p></li>)}
        </ul>
      </Section>

      <Section tone="mist" title={L("The same services, seen from your industry", "Dezelfde diensten, gezien vanuit uw branche", "Aynı hizmetler, sektörünüzün gözünden")}><LinkList items={industries} /></Section>
      <Section title={METHOD.title} lead={METHOD.text}><Steps items={METHOD.steps} /></Section>
      <CtaBand title={L("Not sure where to start?", "Weet u niet waar u moet beginnen?", "Nereden başlayacağınızdan emin değil misiniz?")} text={L("Tell us what bothers you most. You get your top 3 improvements in writing.", "Vertel wat u het meest dwarszit. U krijgt uw 3 belangrijkste verbeteringen op papier.", "Sizi en çok neyin zorladığını anlatın. En önemli 3 iyileştirmenizi yazılı olarak alırsınız.")} action={{ label: L("Tell us about it", "Vertel erover", "Bize anlatın") }} />
    </Page>
  );
}
