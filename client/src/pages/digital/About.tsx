import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { AboutMapLayer } from "@/components/three/PageScenes";
import { FinalCta, ServicesSection, StepsSection } from "@/components/digital/sections";
import { LINKEDIN } from "@/data/digitalData";
import { useDigital, useL, useSiteLang } from "@/i18n/useDigital";
import { personSchema } from "@/data/founderSchema";

const BELIEFS = [
  { title: "The problem first, then the technology", text: "We start with how work really happens. Only then do we choose a system, or decide that you don't need a new one." },
  { title: "One thing at a time", text: "A big project that changes everything at once often gets stuck. We build one system, test it with your team, and go on from there." },
  { title: "AI where it helps, not everywhere", text: "AI is good at reading, sorting and drafting. Your people check what matters and make the decisions." },
];
const BELIEFS_NL: typeof BELIEFS = [
  { title: "Eerst het probleem, dan de techniek", text: "We beginnen bij hoe het werk echt gaat. Pas daarna kiezen we een systeem, of besluiten we dat u geen nieuw systeem nodig heeft." },
  { title: "Eén ding tegelijk", text: "Een groot project dat alles tegelijk verandert, loopt vaak vast. We bouwen één systeem, testen het met uw team en gaan vanaf daar verder." },
  { title: "AI waar het helpt, niet overal", text: "AI is goed in lezen, sorteren en concepten maken. Uw mensen controleren wat belangrijk is en nemen de beslissingen." },
];

const BELIEFS_TR: typeof BELIEFS = [
  { title: "Önce sorun, sonra teknoloji", text: "İşin gerçekte nasıl yürüdüğüyle başlarız. Ancak ondan sonra bir sistem seçer ya da yenisine ihtiyacınız olmadığına karar veririz." },
  { title: "Her seferinde tek şey", text: "Her şeyi birden değiştiren büyük bir proje çoğu zaman takılır. Tek bir sistem kurar, ekibinizle test eder ve oradan devam ederiz." },
  { title: "Yapay zekâ her yerde değil, işe yaradığı yerde", text: "Yapay zekâ okumada, ayırmada ve taslak hazırlamada iyidir. Önemli olanı sizin çalışanlarınız kontrol eder, kararları onlar verir." },
];

export default function About() {
  const { PROFILE } = useDigital();
  const L = useL();
  const lang = useSiteLang();
  return (
    <>
      <SEO
        title="About Webimot | Digitalization Partner in Amsterdam"
        description="Webimot helps small and mid-size companies in Europe and the US turn manual, scattered work into clear digital systems. Led by founder Sia Ahmadi."
        keywords="about Webimot, digitalization partner Amsterdam, digitalization for SMEs, Sia Ahmadi"
        canonicalUrl="https://webimot.com/about"
        schema={{ "@context": "https://schema.org", "@type": "AboutPage", url: "https://webimot.com/about", mainEntity: personSchema }}
      />
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main id="main-content" className="flex-1">
          {/* Hero */}
          <section className="relative py-20 md:py-32 overflow-hidden bg-[#020817]">
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-secondary/15 rounded-full blur-3xl animate-float-orb-2 pointer-events-none" />
            <div className="absolute top-2/3 right-1/6 w-64 h-64 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <AboutMapLayer />
            <div className="container mx-auto px-6 text-center text-white relative z-10">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{L("About Webimot", "Over Webimot", "Webimot hakkında")}</h1>
              <p className="text-lg md:text-xl text-white/75 max-w-3xl mx-auto">{L("Webimot is a digitalization partner for small and mid-size companies in Europe and the US. We turn manual and scattered work into clear digital systems, then use AI where it really helps.", "Webimot is een digitaliseringspartner voor kleine en middelgrote bedrijven in Europa en de VS. We maken van handmatig en versnipperd werk duidelijke digitale systemen, en gebruiken daarna AI waar het echt helpt.", "Webimot, Avrupa ve ABD'deki küçük ve orta ölçekli şirketler için bir dijitalleşme ortağıdır. Elle yapılan, dağınık işi düzenli dijital sistemlere dönüştürür, sonra yapay zekâyı gerçekten işe yaradığı yerde kullanırız.")}</p>
            </div>
          </section>

          <section className="bg-white py-16 md:py-24" aria-labelledby="who-heading">
            <div className="container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 id="who-heading" className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{L("Who we work for", "Voor wie we werken", "Kimler için çalışıyoruz")}</h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">{L("Owners and managers of companies with a team, where a lot of the work still runs on Excel, email, WhatsApp and paper. The business has grown, but the way of working has not.", "Eigenaren en managers van bedrijven met een team, waar veel werk nog loopt via Excel, e-mail, WhatsApp en papier. Het bedrijf is gegroeid, maar de manier van werken niet.", "Ekibi olan ve işin büyük kısmını hâlâ Excel, e-posta, WhatsApp ve kâğıtla yürüten şirketlerin sahipleri ve yöneticileri. İş büyüdü ama çalışma şekli aynı kaldı.")}</p>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{L("We help with more than sales. Operations, data, reporting and your online presence belong together, so we look at the whole picture first.", "We helpen met meer dan verkoop. Processen, gegevens, rapporten en uw online zichtbaarheid horen bij elkaar. Daarom kijken we eerst naar het geheel.", "Yalnızca satışta yardımcı olmuyoruz. Operasyon, veri, raporlama ve dijital görünürlüğünüz birbirine bağlıdır; bu yüzden önce bütüne bakarız.")}</p>
              </div>
              <ul className="space-y-6">
                {({ en: BELIEFS, nl: BELIEFS_NL, tr: BELIEFS_TR })[lang].map((b) => (
                  <li key={b.title} className="border-s-2 border-secondary ps-5">
                    <h3 className="text-lg font-bold text-slate-900">{b.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-slate-600">{b.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="founder" className="relative -scroll-mt-4 overflow-hidden bg-slate-950 py-16 md:py-24" aria-labelledby="founder-heading">
            <div className="absolute inset-0 neural-grid-dark pointer-events-none" />
            <div className="container relative z-10 mx-auto grid max-w-5xl items-start gap-10 px-6 md:grid-cols-[300px_1fr] md:gap-14">
              <img src="/sia-ahmadi-720.webp" srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w" sizes="300px" alt={L("Sia Ahmadi, founder of Webimot", "Sia Ahmadi, oprichter van Webimot", "Sia Ahmadi, Webimot'un kurucusu")} width={1200} height={1600} loading="lazy" decoding="async" className="mx-auto w-full max-w-[300px] rounded-2xl object-cover md:mx-0" />
              <div className="min-w-0">
                <h2 id="founder-heading" className="text-3xl font-bold leading-tight text-white md:text-4xl">{L("Sia Ahmadi, founder", "Sia Ahmadi, oprichter", "Sia Ahmadi, kurucu")}</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/75">{PROFILE.text}</p>
                <ul className="mt-6 space-y-2.5">
                  {PROFILE.facts.map((fact) => (
                    <li key={fact} className="flex items-start gap-3 text-white/85"><Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" /><span>{fact}</span></li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                  <Link href="/sia-ahmadi" className="inline-flex min-h-11 items-center gap-2 font-medium text-white underline underline-offset-4 hover:text-white/80" data-testid="link-founder-profile">{L("See Sia's full profile", "Bekijk het volledige profiel van Sia", "Sia'nın tüm profilini görün")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer me" className="inline-flex min-h-11 items-center gap-2 font-medium text-white underline underline-offset-4 hover:text-white/80">{L("Sia on LinkedIn", "Sia op LinkedIn", "LinkedIn'de Sia")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                </div>
              </div>
            </div>
          </section>

          <ServicesSection />
          <StepsSection />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </>
  );
}
