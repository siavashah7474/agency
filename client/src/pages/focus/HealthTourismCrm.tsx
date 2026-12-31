import { Actions, CaseTeaser, Checks, CtaBand, Facts, Faq, LinkList, Page, PageHero, Section, Steps, faqSchema } from "@/components/site/kit";
import PatientFile from "@/components/site/demos/PatientFile";
import { textLink } from "@/components/home2027/style";
import { ASK_ALL, CHOICE, CLOSE, DATA, FAQS, FAQ_TITLE, HERO, KVKK, LOST, MORE, PARTS, PATH, PROOF, SEO, START } from "@/data/focus/healthTourism.tr";

const ASK = "Digital systems";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: "Sağlık turizmi CRM seçimi ve kurulumu", description: HERO.lead, url: `https://webimot.com/tr${PATH}`, serviceType: "CRM danışmanlığı ve kurulumu", inLanguage: "tr", areaServed: { "@type": "Country", name: "Türkiye" }, audience: { "@type": "Audience", audienceType: "Uluslararası hasta kabul eden klinikler" }, provider: { "@id": "https://webimot.com/#organization" } },
    faqSchema(FAQS),
  ],
};

/** Turkish only. Page one of Google holds only sellers of one program; this page helps to choose between them. */
export default function HealthTourismCrm() {
  return (
    <Page seo={{ path: PATH, ...SEO, schema }}>
      <PageHero title={HERO.title} lead={HERO.lead} crumbs={[{ label: "Estetik klinikler", href: "/industries/aesthetic-clinics" }, { label: "Sağlık turizmi CRM" }]} actions={<Actions dark main={{ label: HERO.cta, ask: ASK, testId: "button-tourism-crm" }} second={{ label: HERO.second, href: "#secim" }} />}>
        <PatientFile />
      </PageHero>

      <Section title={LOST.title}><Facts columns={4} items={LOST.items} /></Section>

      <Section tone="mist" title={PARTS.title} lead={PARTS.lead}><Facts columns={4} items={PARTS.items} /></Section>

      <Section id="secim" title={CHOICE.title} lead={CHOICE.lead}>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-[1.75rem] bg-[#d5f3f8] px-7 py-9 sm:px-10"><h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b4654]">{CHOICE.ready.title}</h3><Checks className="mt-6 text-lg" items={CHOICE.ready.items} /></div>
          <div className="rounded-[1.75rem] bg-[#0c2d5a] px-7 py-9 text-white sm:px-10"><h3 className="text-2xl font-semibold tracking-[-0.02em]">{CHOICE.custom.title}</h3><Checks dark className="mt-6 text-lg" items={CHOICE.custom.items} /></div>
        </div>
        <p className="mt-9 max-w-3xl text-xl font-medium leading-relaxed text-[#0c2d5a]">{CHOICE.text}</p>
      </Section>

      <CaseTeaser slug="gorkem-atsal-clinic" {...PROOF} />

      <Section title={ASK_ALL.title} lead={ASK_ALL.lead}>
        <ol className="grid gap-x-16 md:grid-cols-2">
          {ASK_ALL.items.map((q, i) => (
            <li key={q.name} className="grid grid-cols-[2.75rem_1fr] gap-x-5 border-t border-[#c9d8ec] py-6">
              <span className="text-3xl font-semibold leading-none tabular-nums text-[#1d5fe0]" aria-hidden="true">{i + 1}</span>
              <div><h3 className="text-xl font-semibold leading-snug text-[#0c2d5a]">{q.name}</h3><p className="mt-1.5 leading-relaxed text-slate-600">{q.text}</p></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="mist" title={DATA.title} beside>
        <p className="text-lg leading-relaxed text-slate-600">{DATA.text}</p>
        <ul className="mt-6 space-y-3 border-s-[3px] border-[#35c9e2] ps-5 text-lg leading-snug text-slate-700">{DATA.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="mt-6 leading-relaxed text-slate-600">{DATA.note}</p>
        <a href={KVKK} target="_blank" rel="noopener noreferrer" className={`mt-4 ${textLink}`}>{DATA.link}</a>
      </Section>

      <Section title={START.title}><Steps items={START.items} /></Section>
      <Faq title={FAQ_TITLE} items={FAQS} />
      <Section title={MORE.title}><LinkList items={MORE.items} /></Section>
      <CtaBand title={CLOSE.title} text={CLOSE.text} action={{ label: CLOSE.cta, ask: ASK }} />
    </Page>
  );
}
