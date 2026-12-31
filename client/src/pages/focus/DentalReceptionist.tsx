import { Link } from "wouter";
import { Actions, CaseTeaser, CtaBand, DoDont, Facts, Faq, LinkList, Page, PageHero, Section, Steps, faqSchema } from "@/components/site/kit";
import MessageRoutes from "@/components/site/demos/MessageRoutes";
import { lightFocus, textLink } from "@/components/home2027/style";
import { CLOSE, FAQS, FAQ_TITLE, HERO, HONEST, KNMG, KNMT, MORE, PATH, PRIVACY, PROOF, ROUTES, SEO, START, TASKS, URGENT } from "@/data/focus/dental.nl";

const ASK = "AI Receptionist";
const PANEL = ["bg-[#d5f3f8] text-[#0b4654]", "bg-[#0c2d5a] text-white", "bg-[#ffe0b0] text-[#4d2c00]"];
const outside = { target: "_blank", rel: "noopener noreferrer" } as const;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: "AI-receptionist voor tandartspraktijken", description: HERO.lead, url: `https://webimot.com/nl${PATH}`, serviceType: "AI-receptionist op WhatsApp", inLanguage: "nl", areaServed: { "@type": "Country", name: "Nederland" }, audience: { "@type": "Audience", audienceType: "Tandartspraktijken" }, provider: { "@id": "https://webimot.com/#organization" } },
    faqSchema(FAQS),
  ],
};

/** Dutch only. The three routes a message can take lead the page; what the assistant cannot do is said out loud. */
export default function DentalReceptionist() {
  return (
    <Page seo={{ path: PATH, ...SEO, schema }}>
      <PageHero layout="stack" title={HERO.title} lead={HERO.lead} note={HERO.note} crumbs={[{ label: "Klinieken", href: "/clinics" }, { label: "Tandartspraktijken" }]} actions={<Actions dark main={{ label: HERO.cta, ask: ASK, testId: "button-dental-demo" }} second={{ label: HERO.second, href: "#routes" }} />}>
        <MessageRoutes />
      </PageHero>

      <Section id="routes" title={ROUTES.title} lead={ROUTES.lead}>
        <ol className="grid gap-5 lg:grid-cols-3">
          {ROUTES.items.map((r, i) => (
            <li key={r.name} className={`rounded-[1.75rem] px-7 py-8 ${PANEL[i]} ${["", "lg:translate-y-6", "lg:translate-y-12"][i]}`}>
              <h3 className="text-2xl font-semibold tracking-[-0.02em]">{r.name}</h3>
              <p className="mt-3 text-lg leading-snug">{r.example}</p>
              <dl className="mt-6 space-y-4 leading-relaxed">
                <div><dt className="font-semibold">De assistent</dt><dd>{r.he}</dd></div>
                <div><dt className="font-semibold">Uw team</dt><dd>{r.you}</dd></div>
              </dl>
            </li>
          ))}
        </ol>
        <div className="hidden h-12 lg:block" aria-hidden="true" />
      </Section>

      <Section tone="mist" title={TASKS.title}><Facts columns={3} items={TASKS.items} /></Section>

      <Section tone="dark" title={URGENT.title} beside>
        <p className="text-lg leading-relaxed text-[#c3d3ea]">{URGENT.text}</p>
        <ul className="mt-7 space-y-4 border-s-[3px] border-[#ffb84d] ps-6 text-lg leading-snug text-[#dbe7f7]">{URGENT.points.map((p) => <li key={p}>{p}.</li>)}</ul>
        <a href={KNMT} {...outside} className="mt-8 inline-flex min-h-11 items-center rounded font-semibold underline decoration-[#4fe3f7] decoration-2 underline-offset-[6px] hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">{URGENT.link}</a>
      </Section>

      <Section title={PRIVACY.title} lead={PRIVACY.lead}>
        <DoDont doTitle={PRIVACY.yesTitle} does={PRIVACY.yes} neverTitle={PRIVACY.noTitle} never={PRIVACY.no} />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div><p className="leading-relaxed text-slate-600">{PRIVACY.text}</p><a href={KNMG} {...outside} className={`mt-4 ${textLink}`}>{PRIVACY.link}</a></div>
          <div><h3 className="text-xl font-semibold text-[#0c2d5a]">{PRIVACY.pointsTitle}</h3><ul className="mt-4 space-y-3 border-s-[3px] border-[#35c9e2] ps-5 leading-relaxed text-slate-700">{PRIVACY.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
        </div>
      </Section>

      <Section tone="mist" title={HONEST.title}>
        <ul className="divide-y divide-[#bccfe6] border-y border-[#bccfe6]">
          {HONEST.items.map((h) => (
            <li key={h.head} className="grid gap-x-14 gap-y-2 py-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <h3 className="text-xl font-semibold leading-snug text-[#0c2d5a]">{h.head}</h3>
              <div><p className="text-lg leading-relaxed text-slate-600">{h.text}</p>{h.href && <Link href={h.href} className={`mt-2 ${textLink} ${lightFocus}`}>{h.link}</Link>}</div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={START.title}><Steps items={START.items} /></Section>
      <CaseTeaser slug="gorkem-atsal-clinic" {...PROOF} />
      <Faq title={FAQ_TITLE} items={FAQS} />
      <Section title={MORE.title}><LinkList items={MORE.items} /></Section>
      <CtaBand title={CLOSE.title} text={CLOSE.text} action={{ label: CLOSE.cta, ask: ASK }} />
    </Page>
  );
}
