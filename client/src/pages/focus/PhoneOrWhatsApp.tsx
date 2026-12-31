import { Link } from "wouter";
import { MessageCircle, Phone } from "lucide-react";
import { Checks, CtaBand, DoDont, Faq, Page, PageHero, Section, faqSchema } from "@/components/site/kit";
import ContactBalance from "@/components/site/demos/ContactBalance";
import { textLink } from "@/components/home2027/style";
import { ASK_ALL, CLOSE, FAQS, FAQ_TITLE, FIT, HERO, NEITHER, OURS, PATH, SEO, TABLE } from "@/data/focus/phoneOrWhatsapp.nl";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", name: SEO.title, description: SEO.description, url: `https://webimot.com/nl${PATH}`, inLanguage: "nl", publisher: { "@id": "https://webimot.com/#organization" } },
    faqSchema(FAQS),
  ],
};

/** Dutch only. A comparison that may advise against our own product: the test first, then the table. */
export default function PhoneOrWhatsApp() {
  return (
    <Page seo={{ path: PATH, ...SEO, schema }}>
      <PageHero tone="blue" layout="stack" title={HERO.title} lead={HERO.lead} note={HERO.note} crumbs={[{ label: "AI Receptionist", href: "/products/whatsapp-ai" }, { label: "Telefoon of WhatsApp" }]}>
        <ContactBalance />
      </PageHero>

      <Section id="verschil" title={TABLE.title} lead={TABLE.lead}>
        {/* One real table. On a phone every row becomes a small block with the two answers under each other. */}
        <table className="block w-full text-start lg:table">
          <thead className="sr-only lg:not-sr-only lg:table-header-group">
            <tr className="text-xl text-[#0b1b34]">
              <td className="w-[22%]" />
              <th scope="col" className="rounded-t-2xl bg-[#fff1dc] px-7 pb-4 pt-6 text-start font-semibold"><span className="flex items-center gap-3"><Phone className="h-5 w-5 text-[#b45309]" aria-hidden="true" />{TABLE.head[1]}</span></th>
              <th scope="col" className="rounded-t-2xl border-s-8 border-white bg-[#e3f6f9] px-7 pb-4 pt-6 text-start font-semibold"><span className="flex items-center gap-3"><MessageCircle className="h-5 w-5 text-[#0b6b7d]" aria-hidden="true" />{TABLE.head[2]}</span></th>
            </tr>
          </thead>
          <tbody className="block space-y-8 lg:table-row-group">
            {TABLE.rows.map(([what, phone, chat], i) => {
              const last = i === TABLE.rows.length - 1;
              return (
                <tr key={what} className="block lg:table-row lg:align-top">
                  <th scope="row" className="block pb-3 text-start text-lg font-semibold leading-snug text-[#0c2d5a] lg:table-cell lg:border-t lg:border-[#c9d8ec] lg:py-5 lg:pe-6">{what}</th>
                  <td className={`block rounded-t-2xl bg-[#fff1dc] px-5 py-4 leading-relaxed text-slate-700 lg:table-cell lg:rounded-t-none lg:border-t lg:border-[#f3dcb8] lg:px-7 lg:py-5 ${last ? "lg:rounded-b-2xl" : ""}`}><span className="block text-sm font-semibold text-[#8a4b08] lg:hidden">{TABLE.head[1]}</span>{" "}{phone}</td>
                  <td className={`block rounded-b-2xl bg-[#e3f6f9] px-5 py-4 leading-relaxed text-slate-700 lg:table-cell lg:border-s-8 lg:border-t lg:border-s-white lg:border-t-[#bfe6ec] lg:px-7 lg:py-5 ${last ? "" : "lg:rounded-b-none"}`}><span className="block text-sm font-semibold text-[#0b5563] lg:hidden">{TABLE.head[2]}</span>{" "}{chat}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Section>

      <Section tone="mist" title={FIT.title}>
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          {[FIT.phone, FIT.chat].map((f) => <div key={f.title}><h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{f.title}</h3><Checks className="mt-5 text-lg" items={f.items} /></div>)}
        </div>
      </Section>

      <Section tone="dark" title={NEITHER.title} beside>
        <p className="text-lg leading-relaxed text-[#c3d3ea]">{NEITHER.text}</p>
        <Checks dark className="mt-7 text-lg" items={NEITHER.items.map((n) => `${n}.`)} />
      </Section>

      <Section id="vragen" title={ASK_ALL.title} lead={ASK_ALL.lead}>
        <ol className="grid gap-x-16 md:grid-cols-2">
          {ASK_ALL.items.map((q, i) => (
            <li key={q.name} className="grid grid-cols-[2.75rem_1fr] gap-x-5 border-t border-[#c9d8ec] py-6">
              <span className="text-3xl font-semibold leading-none tabular-nums text-[#1d5fe0]" aria-hidden="true">{i + 1}</span>
              <div><h3 className="text-xl font-semibold leading-snug text-[#0c2d5a]">{q.name}</h3><p className="mt-1.5 leading-relaxed text-slate-600">{q.text}</p></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="mist" title={OURS.title}>
        <DoDont doTitle={OURS.doTitle} does={OURS.does} neverTitle={OURS.dontTitle} never={OURS.dont} />
        <ul className="mt-9 flex flex-col gap-x-12 gap-y-3 text-lg md:flex-row">{OURS.links.map((l) => <li key={l.href}><Link href={l.href} className={textLink}>{l.name}</Link></li>)}</ul>
      </Section>

      <Faq tone="white" title={FAQ_TITLE} items={FAQS} />
      <CtaBand title={CLOSE.title} text={CLOSE.text} action={{ label: CLOSE.cta, ask: "AI Receptionist" }} />
    </Page>
  );
}
