import { Link } from "wouter";
import { CtaBand, Facts, Page, PageHero, Section } from "@/components/site/kit";
import EarlierWork from "@/components/site/EarlierWork";
import { Button } from "@/components/ui/button";
import { darkFocus, onDark, textLink } from "@/components/home2027/style";
import { LINKEDIN, WHATSAPP_LINK } from "@/data/digitalData";
import { personSchema } from "@/data/founderSchema";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useDigital, useL, useSiteLang } from "@/i18n/useDigital";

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

/** A portrait page: the person first, then the video, then where the experience comes from. */
export default function Founder() {
  const { MAIN_CASES } = useDigital();
  const { openModal } = useBookingModal();
  const L = useL();
  const own = { en: undefined, nl: NL, tr: TR }[useSiteLang()];
  const experience = own?.experience ?? EXPERIENCE;
  const education = own?.education ?? EDUCATION;
  const languages = own?.languages ?? LANGUAGES;
  const strengths = own?.strengths ?? STRENGTHS;
  const quiet = `inline-flex min-h-12 items-center rounded-full border border-white/40 px-5 font-medium hover:bg-white/10 ${darkFocus}`;
  return (
    <Page seo={{ path: "/sia-ahmadi", title: "Sia Ahmadi | Founder of Webimot", description: "Sia Ahmadi, founder of Webimot in Amsterdam, helps small and mid-size companies turn manual, scattered work into clear digital systems.", keywords: "Sia Ahmadi, Webimot founder, digitalization consultant Amsterdam, business process digitalization", schema: { "@context": "https://schema.org", "@type": "ProfilePage", url: CANONICAL, name: "Sia Ahmadi", mainEntity: personSchema } }}>
      <PageHero title="Sia Ahmadi" lead={L("I help companies that have outgrown Excel, email and paper. I look at how the work really happens, choose the problem that costs the most, and build a clear system for it. Where AI saves real time, I add it.", "Ik help bedrijven die Excel, e-mail en papier zijn ontgroeid. Ik kijk hoe het werk echt gaat, kies het probleem dat het meeste kost en bouw daar een duidelijk systeem voor. Waar AI echt tijd bespaart, voeg ik het toe.", "Excel, e-posta ve kâğıdın artık yetmediği şirketlere yardım ediyorum. İşin gerçekte nasıl yürüdüğüne bakıyor, en pahalı sorunu seçiyor ve onun için düzenli bir sistem kuruyorum. Yapay zekânın gerçekten zaman kazandırdığı yerde onu da ekliyorum.")} note={L("Based in Amsterdam, working remotely with companies in Europe and the US.", "Gevestigd in Amsterdam, werkt op afstand met bedrijven in Europa en de VS.", "Amsterdam merkezli; Avrupa ve ABD'deki şirketlerle uzaktan çalışıyor.")}
        crumbs={[{ label: L("About", "Over ons", "Hakkımızda"), href: "/about" }, { label: "Sia Ahmadi" }]}
        actions={
          <div className="flex flex-wrap gap-3" data-primary-cta>
            <Button size="lg" onClick={() => openModal()} className={`w-full sm:w-auto ${onDark}`} data-testid="button-founder-book">{L("Plan a call with Sia", "Plan een gesprek met Sia", "Sia ile görüşme planlayın")}</Button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={quiet} data-testid="link-founder-whatsapp">WhatsApp</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer me" className={quiet} data-testid="link-founder-linkedin">LinkedIn</a>
          </div>
        }>
        <div className="relative mx-auto max-w-[24rem] lg:me-4 lg:ms-auto">
          <div className="absolute -inset-x-5 bottom-0 top-1/3 rounded-[2.25rem] bg-[#1d5fe0]" aria-hidden="true" />
          <div className="absolute -end-5 top-6 h-28 w-28 rounded-full bg-[#4fe3f7]" aria-hidden="true" />
          <img src="/sia-ahmadi-720.webp" srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w" sizes="(min-width: 1024px) 384px, 80vw" alt={L("Sia Ahmadi, founder of Webimot", "Sia Ahmadi, oprichter van Webimot", "Sia Ahmadi, Webimot'un kurucusu")} width={1200} height={1600} decoding="async" className="relative aspect-[3/4] w-full rounded-[1.75rem] object-cover" />
        </div>
      </PageHero>

      <Section title={L("Business and technology in one person", "Bedrijf en techniek in één persoon", "İş ve teknoloji tek kişide")}><Facts columns={3} items={strengths.map((s) => ({ head: s.title, text: s.text }))} /></Section>

      <Section tone="blue">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div><h2 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[2.9rem]">{L("Meet Sia", "Maak kennis met Sia", "Sia ile tanışın")}</h2><p className="mt-4 text-lg leading-relaxed text-[#c3d3ea]">{L("From Iran and Turkey to Amsterdam, in two minutes.", "Van Iran en Turkije naar Amsterdam, in twee minuten. De video is in het Engels.", "İran ve Türkiye'den Amsterdam'a, iki dakikada. Video İngilizcedir.")}</p></div>
          <video className="block aspect-video w-full rounded-2xl bg-[#04102a] shadow-[0_44px_70px_-40px_rgba(0,8,30,0.9)]" src="/videos/meet-sia.mp4" poster="/videos/meet-sia-poster-960.webp" controls playsInline preload="none" aria-label={L("Meet Sia: the story behind Webimot", "Maak kennis met Sia: het verhaal achter Webimot", "Sia ile tanışın: Webimot'un arkasındaki hikâye")} />
        </div>
      </Section>

      <Section title={L("Experience", "Ervaring", "Deneyim")}>
        <ol className="divide-y divide-[#c9d8ec] border-y border-[#c9d8ec]">
          {experience.map((e) => (
            <li key={e.org} className="grid gap-x-10 gap-y-1 py-7 md:grid-cols-[13rem_minmax(0,1.1fr)_minmax(0,1.3fr)]">
              <p className="font-medium tabular-nums text-slate-500">{e.period}</p>
              <div><h3 className="text-xl font-semibold leading-snug text-[#0b1b34]">{e.role}</h3><p className="font-medium text-[#174fc0]">{e.org}</p></div>
              <p className="leading-relaxed text-slate-600">{e.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-20">
          <div><h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{L("Education", "Opleiding", "Eğitim")}</h3><ul className="mt-5 space-y-4">{education.map((e) => <li key={e.degree}><p className="font-semibold text-[#0c2d5a]">{e.degree}</p><p className="text-slate-600">{e.school}</p></li>)}</ul></div>
          <div><h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{L("Languages", "Talen", "Diller")}</h3><p className="mt-5 text-lg leading-relaxed text-slate-600">{languages.join(", ")}</p></div>
        </div>
      </Section>

      <Section tone="mist" title={L("Main projects", "Belangrijkste projecten", "Başlıca projeler")}>
        <ul className="grid gap-12 md:grid-cols-2 md:gap-10">
          {MAIN_CASES.map((c) => (
            <li key={c.slug}>
              <img src={c.image.src} alt="" width={1440} height={810} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl object-cover object-top shadow-[0_36px_50px_-34px_rgba(4,16,40,0.7)]" />
              <Link href={`/case-studies/${c.slug}`} className={`mt-6 text-2xl ${textLink}`} data-testid={`link-founder-work-${c.slug}`}>{c.client}</Link>
              <p className="mt-1 font-medium text-slate-500">{c.relation}</p><p className="mt-2 leading-relaxed text-slate-600">{c.highlights.join(". ")}.</p>
            </li>
          ))}
        </ul>
      </Section>
      <EarlierWork />
      <CtaBand title={L("Tell Sia what costs your team the most time.", "Vertel Sia wat uw team de meeste tijd kost.", "Ekibinizin en çok zamanını neyin aldığını Sia'ya anlatın.")} text={L("Sia reads every message and answers personally.", "Sia leest elk bericht en antwoordt persoonlijk.", "Sia her mesajı okur ve kişisel olarak yanıtlar.")} action={{ label: L("Write to Sia", "Schrijf Sia", "Sia'ya yazın"), href: "/contact" }} second={{ label: L("Plan a call", "Plan een gesprek", "Görüşme planlayın"), ask: undefined }} />
    </Page>
  );
}
