import { Link } from "wouter";
import { ArrowRight, GraduationCap, Languages, Linkedin, MapPin, MessageSquare } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionEyebrow, { SectionHeader } from "@/components/SectionEyebrow";
import { Button } from "@/components/ui/button";
import { FounderOrbitLayer } from "@/components/three/PageScenes";
import { CheckButton, EarlierExperience, FinalCta } from "@/components/digital/sections";
import { LINKEDIN, WHATSAPP_LINK } from "@/data/digitalData";
import { useDigital, useL, useSiteLang } from "@/i18n/useDigital";
import { personSchema } from "@/data/founderSchema";

const CANONICAL = "https://webimot.com/sia-ahmadi";

// Only facts Sia confirmed. The two earlier Istanbul clinics have no dates, so none are shown.
const EXPERIENCE = [
  { period: "January 2025 – present", role: "Founder", org: "Webimot, Amsterdam", text: "Digital systems, AI and automation, online growth and digitalization plans for small and mid-size companies." },
  { period: "November 2023 – present", role: "Website, ads, CRM and sales process", org: "Dr. Görkem Atsal Clinic, Istanbul", text: "Ongoing work: website, Meta and Google Ads, CRM setup and support, sales process and IT support." },
  { period: "2021 – 2024", role: "Digital marketing", org: "WaveMed", text: "Digital marketing for a US healthcare startup." },
  { period: "", role: "International patient sales lead", org: "Ariana Health Clinic, Istanbul", text: "Led international patient sales." },
  { period: "", role: "Sales and marketing", org: "BHT Clinic (Tema Hospital), Istanbul", text: "Sales and marketing for a private clinic." },
];

const EDUCATION = [
  { degree: "MSc Consultancy and Entrepreneurship", school: "Rotterdam Business School, completed December 2026" },
  { degree: "MSc Information Technology", school: "Azad University" },
];
const LANGUAGES = ["English", "Turkish", "Persian", "Kurdish", "Dutch (basic)"];

const STRENGTHS = [
  { title: "Understands the business side", text: "Years in sales and marketing taught Sia where time, customers and money get lost between departments." },
  { title: "Understands the technology", text: "Sia builds the systems too: CRMs, dashboards, websites, automations and AI agents." },
  { title: "Works with your team", text: "The people who do the work know where it hurts. Sia talks to them first and tests with them later." },
];

const NL = {
  experience: [
    { period: "Januari 2025 – heden", role: "Oprichter", org: "Webimot, Amsterdam", text: "Digitale systemen, AI en automatisering, online groei en digitaliseringsplannen voor kleine en middelgrote bedrijven." },
    { period: "November 2023 – heden", role: "Website, advertenties, CRM en salesproces", org: "Dr. Görkem Atsal Clinic, Istanbul", text: "Lopend werk: website, Meta en Google Ads, CRM opzetten en ondersteunen, salesproces en IT-ondersteuning." },
    { period: "2021 – 2024", role: "Digitale marketing", org: "WaveMed", text: "Digitale marketing voor een Amerikaanse zorgstart-up." },
    { period: "", role: "Hoofd internationale patiëntensales", org: "Ariana Health Clinic, Istanbul", text: "Gaf leiding aan de internationale patiëntensales." },
    { period: "", role: "Sales en marketing", org: "BHT Clinic (Tema Hospital), Istanbul", text: "Sales en marketing voor een privékliniek." },
  ] satisfies typeof EXPERIENCE,
  education: [
    { degree: "MSc Consultancy and Entrepreneurship", school: "Rotterdam Business School, afgerond in december 2026" },
    { degree: "MSc Information Technology", school: "Azad University" },
  ] satisfies typeof EDUCATION,
  languages: ["Engels", "Turks", "Perzisch", "Koerdisch", "Nederlands (basis)"],
  strengths: [
    { title: "Begrijpt de zakelijke kant", text: "Door jaren in sales en marketing weet Sia waar tijd, klanten en geld verloren gaan tussen afdelingen." },
    { title: "Begrijpt de techniek", text: "Sia bouwt de systemen ook zelf: CRM's, dashboards, websites, automatiseringen en AI-agents." },
    { title: "Werkt met uw team", text: "De mensen die het werk doen, weten waar het knelt. Sia praat eerst met hen en test later met hen." },
  ] satisfies typeof STRENGTHS,
};

const TR: typeof NL = {
  experience: [
    { period: "Ocak 2025 – bugün", role: "Kurucu", org: "Webimot, Amsterdam", text: "Küçük ve orta ölçekli şirketler için dijital sistemler, yapay zekâ ve otomasyon, dijital büyüme ve dijitalleşme planları." },
    { period: "Kasım 2023 – bugün", role: "Web sitesi, reklam, CRM ve satış süreci", org: "Dr. Görkem Atsal Clinic, İstanbul", text: "Devam eden çalışma: web sitesi, Meta ve Google Ads, CRM kurulumu ve desteği, satış süreci ve BT desteği." },
    { period: "2021 – 2024", role: "Dijital pazarlama", org: "WaveMed", text: "ABD merkezli bir sağlık girişimi için dijital pazarlama." },
    { period: "", role: "Uluslararası hasta satış sorumlusu", org: "Ariana Health Clinic, İstanbul", text: "Uluslararası hasta satışlarını yönetti." },
    { period: "", role: "Satış ve pazarlama", org: "BHT Clinic (Tema Hospital), İstanbul", text: "Özel bir klinik için satış ve pazarlama." },
  ],
  education: [
    { degree: "MSc Consultancy and Entrepreneurship", school: "Rotterdam Business School, Aralık 2026'da tamamlandı" },
    { degree: "Bilgi Teknolojileri yüksek lisansı", school: "Azad Üniversitesi" },
  ],
  languages: ["İngilizce", "Türkçe", "Farsça", "Kürtçe", "Felemenkçe (temel)"],
  strengths: [
    { title: "İşin ticari tarafını anlar", text: "Satış ve pazarlamada geçen yıllar Sia'ya zamanın, müşterinin ve paranın bölümler arasında nerede kaybolduğunu öğretti." },
    { title: "Teknolojiyi anlar", text: "Sistemleri de Sia kurar: CRM'ler, panolar, web siteleri, otomasyonlar ve yapay zekâ ajanları." },
    { title: "Ekibinizle çalışır", text: "Neyin sıkıntı verdiğini işi yapanlar bilir. Sia önce onlarla konuşur, sonra onlarla test eder." },
  ],
};

export default function Founder() {
  const { MAIN_CASES } = useDigital();
  const L = useL();
  const own = { en: undefined, nl: NL, tr: TR }[useSiteLang()];
  const experience = own?.experience ?? EXPERIENCE;
  const education = own?.education ?? EDUCATION;
  const languages = own?.languages ?? LANGUAGES;
  const strengths = own?.strengths ?? STRENGTHS;
  return (
    <>
      <SEO
        title="Sia Ahmadi | Founder of Webimot"
        description="Sia Ahmadi, founder of Webimot in Amsterdam, helps small and mid-size companies turn manual, scattered work into clear digital systems."
        keywords="Sia Ahmadi, Webimot founder, digitalization consultant Amsterdam, business process digitalization"
        canonicalUrl={CANONICAL}
        schema={{ "@context": "https://schema.org", "@type": "ProfilePage", url: CANONICAL, name: "Sia Ahmadi", mainEntity: personSchema }}
      />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" className="flex-1">
          <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white py-12 md:py-20">
            <div className="pointer-events-none absolute end-0 top-0 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 neural-grid-adaptive" />
            <div className="container relative z-10 mx-auto px-6">
              <Breadcrumbs items={[{ label: L("About", "Over ons", "Hakkımızda"), href: "/about" }, { label: "Sia Ahmadi" }]} />
              <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
                <div className="min-w-0">
                  <SectionEyebrow className="mb-4">{L("Founder of Webimot", "Oprichter van Webimot", "Webimot'un kurucusu")}</SectionEyebrow>
                  <h1 className="text-4xl font-bold leading-[1.1] text-slate-900 md:text-5xl lg:text-6xl">Sia Ahmadi</h1>
                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{L("I help companies that have outgrown Excel, email and paper. I look at how the work really happens, choose the problem that costs the most, and build a clear system for it. Where AI saves real time, I add it.", "Ik help bedrijven die Excel, e-mail en papier zijn ontgroeid. Ik kijk hoe het werk echt gaat, kies het probleem dat het meeste kost en bouw daar een duidelijk systeem voor. Waar AI echt tijd bespaart, voeg ik het toe.", "Excel, e-posta ve kâğıdın artık yetmediği şirketlere yardım ediyorum. İşin gerçekte nasıl yürüdüğüne bakıyor, en pahalı sorunu seçiyor ve onun için düzenli bir sistem kuruyorum. Yapay zekânın gerçekten zaman kazandırdığı yerde onu da ekliyorum.")}</p>
                  <p className="mt-4 flex items-start gap-2 text-sm text-slate-600"><MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-500" aria-hidden="true" />{L("Based in Amsterdam, working remotely with companies in Europe and the US.", "Gevestigd in Amsterdam, werkt op afstand met bedrijven in Europa en de VS.", "Amsterdam merkezli; Avrupa ve ABD'deki şirketlerle uzaktan çalışıyor.")}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <CheckButton testId="button-founder-book" />
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex" data-testid="link-founder-whatsapp">
                      <Button size="lg" variant="outline" className="w-full rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white sm:w-auto" tabIndex={-1}><MessageSquare className="me-2 h-4 w-4" aria-hidden="true" />WhatsApp</Button>
                    </a>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer me" className="inline-flex" data-testid="link-founder-linkedin">
                      <Button size="lg" variant="outline" className="w-full rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white sm:w-auto" tabIndex={-1}><Linkedin className="me-2 h-4 w-4" aria-hidden="true" />LinkedIn</Button>
                    </a>
                  </div>
                </div>
                <div className="relative order-first mx-auto w-full max-w-[260px] md:order-none md:max-w-none">
                  <FounderOrbitLayer />
                  <img src="/sia-ahmadi-720.webp" srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w" sizes="(min-width: 768px) 380px, 260px" alt={L("Sia Ahmadi, founder of Webimot", "Sia Ahmadi, oprichter van Webimot", "Sia Ahmadi, Webimot'un kurucusu")} width={1200} height={1600} decoding="async" className="relative h-auto w-full rounded-2xl border border-slate-200 object-cover shadow-lg" />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white py-16 md:py-24" aria-labelledby="strengths-title">
            <div className="container mx-auto max-w-6xl px-6">
              <SectionHeader id="strengths-title" title={L("Business and technology in one person", "Bedrijf en techniek in één persoon", "İş ve teknoloji tek kişide")} className="mb-12" />
              <ul className="grid gap-5 md:grid-cols-3">
                {strengths.map((s) => (
                  <li key={s.title} className="surface-card p-6 md:p-7"><h3 className="text-lg font-bold text-slate-900">{s.title}</h3><p className="mt-2 leading-relaxed text-slate-600">{s.text}</p></li>
                ))}
              </ul>
            </div>
          </section>

          <section className="relative overflow-hidden bg-slate-950 py-16 md:py-24" aria-labelledby="video-title">
            <div className="pointer-events-none absolute inset-0 neural-grid-dark" />
            <div className="container relative z-10 mx-auto max-w-4xl px-6">
              <SectionHeader id="video-title" tone="dark" title={L("Meet Sia", "Maak kennis met Sia", "Sia ile tanışın")} lead={L("From Iran and Turkey to Amsterdam, in two minutes.", "Van Iran en Turkije naar Amsterdam, in twee minuten. De video is in het Engels.", "İran ve Türkiye'den Amsterdam'a, iki dakikada. Video İngilizcedir.")} className="mb-8" />
              <video className="block aspect-video w-full rounded-2xl border border-white/10 bg-slate-950" src="/videos/meet-sia.mp4" poster="/videos/meet-sia-poster-960.webp" controls playsInline preload="none" aria-label={L("Meet Sia: the story behind Webimot", "Maak kennis met Sia: het verhaal achter Webimot", "Sia ile tanışın: Webimot'un arkasındaki hikâye")} />
            </div>
          </section>

          <section className="bg-white py-16 md:py-24" aria-labelledby="experience-title">
            <div className="container mx-auto max-w-3xl px-6">
              <SectionHeader id="experience-title" title={L("Experience", "Ervaring", "Deneyim")} className="mb-12" />
              <ol className="relative space-y-8 border-s border-slate-200 ps-6 md:ps-8">
                {experience.map((e) => (
                  <li key={e.org} className="relative">
                    <span className="absolute -start-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-primary ring-1 ring-slate-200 md:-start-[39px]" aria-hidden="true" />
                    {e.period && <p className="mb-1 text-sm font-medium text-slate-500">{e.period}</p>}
                    <h3 className="text-lg font-bold text-slate-900">{e.role}</h3>
                    <p className="font-medium text-primary">{e.org}</p>
                    <p className="mt-2 leading-relaxed text-slate-600">{e.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="bg-slate-50 py-16 md:py-24" aria-label={L("Education and languages", "Opleiding en talen", "Eğitim ve diller")}>
            <div className="container mx-auto grid max-w-5xl gap-5 px-6 md:grid-cols-2">
              <div className="surface-card p-6 md:p-7">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900"><GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />{L("Education", "Opleiding", "Eğitim")}</h2>
                <ul className="space-y-4">{education.map((e) => <li key={e.degree}><p className="font-semibold text-slate-900">{e.degree}</p><p className="text-sm text-slate-600">{e.school}</p></li>)}</ul>
              </div>
              <div className="surface-card p-6 md:p-7">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900"><Languages className="h-5 w-5 text-primary" aria-hidden="true" />{L("Languages", "Talen", "Diller")}</h2>
                <ul className="flex flex-wrap gap-2">{languages.map((l) => <li key={l} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">{l}</li>)}</ul>
              </div>
            </div>
          </section>

          <section className="bg-white pt-16 md:pt-24" aria-labelledby="work-title">
            <div className="container mx-auto max-w-5xl px-6 pb-16 md:pb-24">
              <SectionHeader id="work-title" title={L("Main projects", "Belangrijkste projecten", "Başlıca projeler")} className="mb-10" />
              <ul className="grid gap-5 md:grid-cols-2">
                {MAIN_CASES.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/case-studies/${c.slug}`} className="surface-card-interactive group flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" data-testid={`link-founder-work-${c.slug}`}>
                      <span className="text-sm font-medium text-blue-700">{c.relation}</span>
                      <span className="mt-1 text-lg font-bold text-slate-900 group-hover:text-primary">{c.client}</span>
                      <span className="mt-2 flex-1 leading-relaxed text-slate-600">{c.highlights.join(". ")}.</span>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">{L("See what changed", "Bekijk wat er veranderde", "Neler değişti, görün")} <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <EarlierExperience />
          <FinalCta title={L("Tell Sia what costs your team the most time.", "Vertel Sia wat uw team de meeste tijd kost.", "Ekibinizin en çok zamanını neyin aldığını Sia'ya anlatın.")} />
        </main>
        <Footer />
      </div>
    </>
  );
}
