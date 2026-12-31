import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Actions, CaseTeaser, Checks, CtaBand, DoDont, Facts, Faq, Page, PageHero, Section, serviceSchema } from "@/components/site/kit";
import { FileScene, SheetScene, TravelScene, ViewingScene } from "@/components/site/demos/IndustryScenes";
import { textLink } from "@/components/home2027/style";
import { AESTHETIC, GROWING, PROFESSIONAL, REAL_ESTATE } from "@/data/industryPages";
import { useL, useSiteLang } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

// Four industry pages, each with its own order and its own demonstration. Medical and dental clinics
// have a page of their own: pages/digital/Clinics.tsx.

const schemaFor = (name: string, description: string, path: string, audience: string, faqs: { question: string; answer: string }[]) => serviceSchema({ name, description, path, type: name, audience, faqs });

/** Follows one patient from the first message to coming home. */
export function AestheticClinics() {
  const t = useTexts(AESTHETIC);
  const L = useL();
  const lang = useSiteLang();
  const path = "/industries/aesthetic-clinics";
  return (
    <Page seo={{ path, title: "Digital Systems for Aesthetic Clinics", description: "For aesthetic, dental and hair clinics with patients from abroad: a first answer in the patient's language, one patient file and clear follow-up.", keywords: "aesthetic clinic software, medical tourism CRM, AI assistant for aesthetic clinics, international patient coordination, hair clinic WhatsApp", schema: schemaFor("Digital systems for aesthetic clinics", t.lead, path, "Aesthetic, dental and hair clinics", t.faqs) }}>
      <PageHero title={t.title} lead={t.lead} crumbs={[{ label: L("Industries", "Branches", "Sektörler") }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.cta, ask: "AI Receptionist", testId: "button-industry" }} />}><TravelScene /></PageHero>
      <Section title={t.problem.title}><Facts columns={3} items={t.problem.items} /></Section>
      <Section tone="mist" title={t.solution.title} lead={t.solution.lead}>
        <ol className="grid gap-8 lg:grid-cols-5 lg:gap-0">
          {t.solution.items.map((s, i) => (
            <li key={s.head} className="relative ps-14 lg:pe-6 lg:ps-0 lg:pt-14">
              {i < 4 && <span className="absolute start-[1.2rem] top-11 h-[calc(100%-0.75rem)] w-[3px] bg-[#35c9e2] lg:start-11 lg:top-[1.2rem] lg:h-[3px] lg:w-[calc(100%-2.75rem)]" aria-hidden="true" />}
              <span className="absolute start-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-[#0c2d5a] text-lg font-semibold text-white" aria-hidden="true">{i + 1}</span>
              <h3 className="pt-2 text-xl font-semibold leading-snug text-[#0b1b34] lg:pt-3">{s.head}</h3><p className="mt-1.5 leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title={t.special.title}><DoDont doTitle={t.special.a} does={t.special.aItems} neverTitle={t.special.b} never={t.special.bItems} /></Section>
      <CaseTeaser slug="gorkem-atsal-clinic" {...t.proof!} />
      <Section title={t.benefits.title} beside>
        <Checks className="text-lg" items={t.benefits.items} />
        <Link href="/clinics" className={`mt-8 text-lg ${textLink}`}>{L("Medical or dental clinic in your own city? See the page for clinics", "Een huisarts-, tandarts- of andere kliniek in uw eigen stad? Bekijk de pagina voor klinieken", "Kendi şehrinizde bir tıp ya da diş kliniği misiniz? Klinikler sayfasına bakın")}</Link>
        {lang === "tr" && <Link href="/saglik-turizmi-crm" className={`mt-3 text-lg ${textLink}`}>Sağlık turizmi CRM'i nasıl seçilir ve kurulur?</Link>}
      </Section>
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "AI Receptionist" }} />
    </Page>
  );
}

/** A Saturday to plan, then the same request told twice. */
export function RealEstate() {
  const t = useTexts(REAL_ESTATE);
  const L = useL();
  const path = "/industries/real-estate";
  const line = (s: string) => { const m = s.match(/^(.*?\d\d:\d\d|İki gün sonra|\S+ \S+ later|Twee dagen later|\S+) (.*)$/); return m ? [m[1], m[2]] : ["", s]; };
  const columns = [{ title: t.special.a, items: t.special.aItems, good: true }, { title: t.special.b, items: t.special.bItems, good: false }];
  return (
    <Page seo={{ path, title: "Digital Systems for Real Estate Agencies", description: "Viewing requests from portals, WhatsApp, the website and the phone in one list. Viewings planned, buyers followed up and sellers kept up to date.", keywords: "real estate viewing planning, estate agency CRM, property enquiry automation, viewing requests, real estate follow-up", schema: schemaFor("Digital systems for real estate agencies", t.lead, path, "Real estate agencies", t.faqs) }}>
      <PageHero tone="blue" title={t.title} lead={t.lead} crumbs={[{ label: L("Industries", "Branches", "Sektörler") }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.cta, ask: "Business Automation", testId: "button-industry" }} />}><ViewingScene /></PageHero>
      <Section title={t.special.title} lead={t.special.lead}>
        <div className="grid gap-5 lg:grid-cols-2">
          {columns.map((c) => (
            <div key={c.title} className={`rounded-[1.75rem] px-6 py-9 sm:px-10 ${c.good ? "bg-[#0c2d5a] text-white" : "bg-[#ffe9cc] text-[#4d2c00]"}`}>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">{c.title}</h3>
              <ol className="mt-6 space-y-4">{c.items.map((s) => { const [when, what] = line(s); return <li key={s} className="grid gap-x-5 sm:grid-cols-[9.5rem_1fr]"><span className={`font-semibold tabular-nums ${c.good ? "text-[#4fe3f7]" : "text-[#92400e]"}`}>{when}</span>{" "}<span className={`leading-snug ${c.good ? "text-[#dbe7f7]" : "text-[#5c3a0a]"}`}>{what}</span></li>; })}</ol>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="mist" title={t.problem.title} beside><Facts items={t.problem.items} /></Section>
      <Section title={t.solution.title} lead={t.solution.lead}><Facts columns={3} items={t.solution.items} /></Section>
      <Section tone="dark" className="!py-16 md:!py-20"><div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20"><h2 className="text-3xl font-semibold tracking-[-0.025em] md:text-4xl">{t.benefits.title}</h2><Checks dark className="text-lg" items={t.benefits.items} /></div></Section>
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Business Automation" }} />
    </Page>
  );
}

/** The missing papers first; then what is prepared and what stays a decision. */
export function ProfessionalServices() {
  const t = useTexts(PROFESSIONAL);
  const L = useL();
  const path = "/industries/professional-services";
  return (
    <Page seo={{ path, title: "Client Intake for Professional Services", description: "For accountants, law firms and consultants: a client intake that knows what is missing, sends one friendly reminder and shows when a file is complete.", keywords: "client intake automation, document collection accountants, law firm intake software, digital intake consultants, document reminders", schema: schemaFor("Digital intake for professional services", t.lead, path, "Accountants, law firms and consultants", t.faqs) }}>
      <PageHero title={t.title} lead={t.lead} crumbs={[{ label: L("Industries", "Branches", "Sektörler") }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.cta, ask: "Business Automation", testId: "button-industry" }} />}><FileScene /></PageHero>
      <Section tone="mist" title={t.problem.title}>
        <div className="grid gap-5 lg:grid-cols-3">{t.problem.items.map((p, i) => <div key={p.head} className={`bg-white px-7 py-8 shadow-[0_26px_40px_-34px_rgba(12,45,90,0.6)] ${["lg:rotate-[-1.2deg]", "lg:translate-y-5", "lg:rotate-[1.2deg]"][i]}`}><h3 className="text-xl font-semibold leading-snug text-[#0c2d5a]">{p.head}</h3><p className="mt-2 leading-relaxed text-slate-600">{p.text}</p></div>)}</div>
      </Section>
      <Section title={t.solution.title} lead={t.solution.lead} beside><Facts items={t.solution.items} /></Section>
      <Section tone="blue" title={t.special.title} lead={t.special.lead}>
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
          <div><h3 className="text-2xl font-semibold">{t.special.a}</h3><Checks dark className="mt-5 text-lg" items={t.special.aItems} /></div>
          <ArrowRight className="h-12 w-12 rotate-90 text-[#4fe3f7] lg:rotate-0" aria-hidden="true" />
          <div className="rounded-[1.75rem] bg-white p-8 text-[#0b1b34]"><h3 className="text-2xl font-semibold">{t.special.b}</h3><ul className="mt-5 space-y-3 text-lg leading-snug">{t.special.bItems.map((b) => <li key={b} className="border-s-[3px] border-[#1d5fe0] ps-4">{b}</li>)}</ul></div>
        </div>
      </Section>
      <Section title={t.benefits.title} beside><Checks className="text-lg" items={t.benefits.items} /></Section>
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Business Automation" }} />
    </Page>
  );
}

/** Three files become one list; then an honest test of whether a new system is needed at all. */
export function GrowingCompanies() {
  const t = useTexts(GROWING);
  const L = useL();
  const path = "/industries/growing-companies";
  return (
    <Page seo={{ path, title: "Digital Systems for Growing Companies", description: "When spreadsheets no longer fit: orders, stock and prices in one clear system, built one step at a time. For wholesalers, workshops, shops and services.", keywords: "replace spreadsheets, digital systems for small business, order management for SMEs, stock and price list software, digitalization for growing companies", schema: schemaFor("Digital systems for growing companies", t.lead, path, "Small and mid-size companies", t.faqs) }}>
      <PageHero title={t.title} lead={t.lead} crumbs={[{ label: L("Industries", "Branches", "Sektörler") }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.cta, ask: "Digital systems", testId: "button-industry" }} />}><SheetScene /></PageHero>
      <Section title={t.problem.title} beside>
        <ul className="divide-y divide-[#c9d8ec] border-y border-[#c9d8ec]">{t.problem.items.map((p) => <li key={p.head} className="grid gap-x-10 gap-y-1 py-6 sm:grid-cols-2"><h3 className="text-xl font-semibold leading-snug text-[#0c2d5a]">{p.head}</h3><p className="leading-relaxed text-slate-600">{p.text}</p></li>)}</ul>
      </Section>
      <Section tone="mist" title={t.solution.title} lead={t.solution.lead}>
        <ol className="space-y-3">{t.solution.items.map((s, i) => <li key={s.head} className="lg:ms-[calc(var(--i)*5rem)]" style={{ "--i": i } as React.CSSProperties}><div className="grid max-w-3xl gap-x-8 gap-y-1 rounded-2xl px-6 py-5 text-white sm:grid-cols-[11rem_1fr] sm:px-8" style={{ backgroundColor: ["#0c2d5a", "#124289", "#1851b5", "#1d5fe0"][i] }}><h3 className="text-xl font-semibold">{s.head}</h3><p className="leading-relaxed text-white/90">{s.text}</p></div></li>)}</ol>
      </Section>
      <Section title={t.special.title} lead={t.special.lead}><DoDont doTitle={t.special.a} does={t.special.aItems} neverTitle={t.special.b} never={t.special.bItems} neutral /></Section>
      <CaseTeaser slug="gloe-zeitz-ai-platform" screen={1} {...t.proof!} />
      <Section title={t.benefits.title} beside>
        <Checks className="text-lg" items={t.benefits.items} />
        <Link href="/services/digital-transformation" className={`mt-8 text-lg ${textLink}`}>{L("See how a digital transformation goes", "Bekijk hoe een digitale transformatie gaat", "Dijital dönüşüm nasıl ilerler, görün")}</Link>
      </Section>
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Digital systems" }} />
    </Page>
  );
}
