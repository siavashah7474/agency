import { Link } from "wouter";
import { CtaBand, LinkList, Page, PageHero, Section, Actions } from "@/components/site/kit";
import { darkFocus } from "@/components/home2027/style";
import { LINKEDIN, SERVICE_PAGES } from "@/data/digitalData";
import { personSchema } from "@/data/founderSchema";
import { useDigital, useL, useSiteLang } from "@/i18n/useDigital";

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

/** Who is behind Webimot: one person, a team of agents, and what we believe. */
export default function About() {
  const { PROFILE, SERVICES } = useDigital();
  const L = useL();
  const lang = useSiteLang();
  const portrait = L("Sia Ahmadi, founder of Webimot", "Sia Ahmadi, oprichter van Webimot", "Sia Ahmadi, Webimot'un kurucusu");
  return (
    <Page seo={{ path: "/about", title: "About Webimot | Digitalization Partner in Amsterdam", description: "Webimot helps small and mid-size companies in Europe and the US turn manual, scattered work into clear digital systems. Led by founder Sia Ahmadi.", keywords: "about Webimot, digitalization partner Amsterdam, digitalization for SMEs, Sia Ahmadi", schema: { "@context": "https://schema.org", "@type": "AboutPage", url: "https://webimot.com/about", mainEntity: personSchema } }}>
      <PageHero tone="blue" title={L("A small company, on purpose.", "Een klein bedrijf, met opzet.", "Bilerek küçük bir şirket.")} lead={L("Webimot is a digitalization partner for small and mid-size companies in Europe and the US. We turn manual and scattered work into clear digital systems, then use AI where it really helps.", "Webimot is een digitaliseringspartner voor kleine en middelgrote bedrijven in Europa en de VS. We maken van handmatig en versnipperd werk duidelijke digitale systemen, en gebruiken daarna AI waar het echt helpt.", "Webimot, Avrupa ve ABD'deki küçük ve orta ölçekli şirketler için bir dijitalleşme ortağıdır. Elle yapılan, dağınık işi düzenli dijital sistemlere dönüştürür, sonra yapay zekâyı gerçekten işe yaradığı yerde kullanırız.")}
        actions={<Actions dark main={{ label: L("Meet us in a free call", "Leer ons kennen in een gratis gesprek", "Ücretsiz bir görüşmede tanışalım"), testId: "button-about-main" }} second={{ label: L("See our work", "Bekijk ons werk", "Çalışmalarımızı görün"), href: "/case-studies" }} />}>
        {/* One person and a team of AI agents: the real shape of the company. */}
        <div className="relative mx-auto aspect-[10/9] w-full max-w-xl">
          <Link href="/ai-office" className={`absolute inset-y-[8%] end-0 w-[78%] overflow-hidden rounded-[1.75rem] ${darkFocus}`}>
            <img src="/home/ai-office-900.webp" alt={L("Our AI Office in 3D, with a desk for every agent", "Ons AI-kantoor in 3D, met een bureau voor elke agent", "Her ajan için bir masa bulunan 3D yapay zekâ ofisimiz")} width={900} height={506} decoding="async" className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04102a] to-transparent pb-4 pe-5 ps-[36%] pt-14 text-end font-semibold leading-tight">{L("Eleven AI agents prepare", "Elf AI-agents bereiden voor", "On bir yapay zekâ ajanı hazırlar")}</span>
          </Link>
          <figure className="absolute bottom-0 start-0 w-[44%] overflow-hidden rounded-[1.5rem] shadow-[0_40px_60px_-20px_rgba(0,8,30,0.9)]">
            <img src="/sia-ahmadi-720.webp" srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w" sizes="260px" alt={portrait} width={1200} height={1600} decoding="async" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04102a] to-transparent px-4 pb-3 pt-12 font-semibold leading-tight">{L("One person decides", "Eén mens beslist", "Kararı bir insan verir")}</figcaption>
          </figure>
        </div>
      </PageHero>

      <Section title={L("Who we work for", "Voor wie we werken", "Kimler için çalışıyoruz")} beside>
        <p className="text-xl leading-relaxed text-[#0b1b34] md:text-2xl md:leading-relaxed">{L("Owners and managers of companies with a team, where a lot of the work still runs on Excel, email, WhatsApp and paper. The business has grown, but the way of working has not.", "Eigenaren en managers van bedrijven met een team, waar veel werk nog loopt via Excel, e-mail, WhatsApp en papier. Het bedrijf is gegroeid, maar de manier van werken niet.", "Ekibi olan ve işin büyük kısmını hâlâ Excel, e-posta, WhatsApp ve kâğıtla yürüten şirketlerin sahipleri ve yöneticileri. İş büyüdü ama çalışma şekli aynı kaldı.")}</p>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">{L("We help with more than sales. Operations, data, reporting and your online presence belong together, so we look at the whole picture first.", "We helpen met meer dan verkoop. Processen, gegevens, rapporten en uw online zichtbaarheid horen bij elkaar. Daarom kijken we eerst naar het geheel.", "Yalnızca satışta yardımcı olmuyoruz. Operasyon, veri, raporlama ve dijital görünürlüğünüz birbirine bağlıdır; bu yüzden önce bütüne bakarız.")}</p>
      </Section>

      <Section tone="dark" title={L("What we believe", "Waar we in geloven", "Neye inanıyoruz")}>
        <ol className="space-y-12 md:space-y-16">
          {({ en: BELIEFS, nl: BELIEFS_NL, tr: BELIEFS_TR })[lang].map((b, i) => (
            <li key={b.title} className="md:ms-[calc(var(--i)*9%)] md:max-w-2xl" style={{ "--i": i } as React.CSSProperties}><h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-[2.2rem]">{b.title}</h3><p className="mt-3 text-lg leading-relaxed text-[#c3d3ea]">{b.text}</p></li>
          ))}
        </ol>
      </Section>

      <Section tone="mist" id="founder" title={L("Sia Ahmadi, founder", "Sia Ahmadi, oprichter", "Sia Ahmadi, kurucu")} beside className="scroll-mt-16">
        <p className="text-lg leading-relaxed text-slate-700">{PROFILE.text}</p>
        <ul className="mt-6 space-y-2.5 border-s-[3px] border-[#1d5fe0] ps-5 leading-relaxed text-slate-700">{PROFILE.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        <div className="mt-7"><Actions main={{ label: L("See Sia's full profile", "Bekijk het volledige profiel van Sia", "Sia'nın tüm profilini görün"), href: "/sia-ahmadi", testId: "link-founder-profile" }} /></div>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer me" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#0c2d5a] underline underline-offset-4">{L("Sia on LinkedIn", "Sia op LinkedIn", "LinkedIn'de Sia")}</a>
      </Section>

      <Section title={L("What we can do for you", "Wat we voor u kunnen doen", "Sizin için neler yapabiliriz")}>
        <LinkList columns={2} items={SERVICES.map((s) => ({ name: s.name, text: s.problem, href: SERVICE_PAGES[s.id] }))} />
      </Section>
      <CtaBand title={L("You talk to the person who does the work.", "U praat met degene die het werk doet.", "İşi yapan kişiyle konuşursunuz.")} text={L("The first call is free, and you get your top 3 improvements in writing.", "Het eerste gesprek is gratis, en u krijgt uw 3 belangrijkste verbeteringen op papier.", "İlk görüşme ücretsizdir ve en önemli 3 iyileştirmenizi yazılı olarak alırsınız.")} action={{ label: L("Plan a first call", "Plan een eerste gesprek", "İlk görüşmeyi planlayın") }} />
    </Page>
  );
}
