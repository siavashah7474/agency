import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Actions, CaseTeaser, Checks, CtaBand, DoDont, Facts, Faq, Page, PageHero, Section, Steps, faqSchema } from "@/components/site/kit";
import ClosedHours from "@/components/site/demos/ClosedHours";
import ReceptionistDemo from "@/components/home2027/ReceptionistDemo";
import DemoVideo from "@/components/whatsapp-ai/DemoVideo";
import { textLink } from "@/components/home2027/style";
import { CLINICS } from "@/data/clinicsData";
import { DESIGNED_FOR, EXTRAS, FAQS, GUARDRAILS, NOT_FOR, POSTS, SOLUTIONS, STEPS, USE_CASES } from "@/data/whatsappAiPage";
import { useDigital, useL, useSiteLang } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

const PATH = "/products/whatsapp-ai";
const ASK = "AI Receptionist";

/** What search engines read about the page. The questions are the ones the visitor sees, in the visitor's language. */
const schemaFor = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "AI Receptionist",
      alternateName: "Webimot WhatsApp AI",
      description: "AI assistant on a business's own WhatsApp Business number. It answers messages after closing time, asks the qualifying questions, books appointments and hands over to a person when needed.",
      url: `https://webimot.com${PATH}`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "WhatsApp Business",
      audience: { "@type": "Audience", audienceType: "Clinics and small and mid-size companies" },
      provider: { "@type": "Organization", name: "Webimot Agency", url: "https://webimot.com" },
      featureList: [...SOLUTIONS, ...EXTRAS].map((f) => f.title),
    },
    faqSchema(faqs),
  ],
});

/** The flagship product. The visitor's own opening hours lead the page, then the assistant itself. */
export default function WhatsAppAIPage() {
  const { t } = useTranslation();
  const L = useL();
  const lang = useSiteLang();
  const { PRODUCTS } = useDigital();
  const clinics = useTexts(CLINICS);
  const k = (key: string, english: string) => t(`whatsappAiPage.${key}`, english);
  const name = PRODUCTS[0].name;
  // A language can add questions of its own (faq.extra), after the second one.
  const extra = t("whatsappAiPage.faq.extra", { returnObjects: true, defaultValue: [] }) as { question: string; answer: string }[];
  const shared = FAQS.map((f, i) => ({ question: k(`faq.items.${i}.question`, f.question), answer: k(`faq.items.${i}.answer`, f.answer) }));
  const faqs = [...shared.slice(0, 2), ...(Array.isArray(extra) ? extra : []), ...shared.slice(2)];
  const demo = L("Plan a demo", "Plan een demo", "Demo planlayın");

  return (
    <Page seo={{ path: PATH, title: "AI Receptionist on WhatsApp for Clinics and Businesses", description: "An AI receptionist on your own WhatsApp number. It answers after closing time, books appointments and hands over to your team. Now in test at a private clinic.", keywords: "WhatsApp AI agent, AI receptionist, WhatsApp Business AI assistant, WhatsApp appointment booking, after hours customer messages", schema: schemaFor(faqs) }}>
      <PageHero layout="stack" title={<>{k("hero.title", "Stop losing customers to")} {k("hero.titleHighlight", "unanswered WhatsApp messages")}</>} lead={k("hero.lead", "An AI assistant on your own WhatsApp Business number. It answers when your team cannot, in the customer's language, asks the questions you would ask, books the appointment and hands over to a person when needed. It is now being tested at a private clinic, and we set it up for each business separately.")}
        crumbs={[{ label: k("breadcrumb.systems", "Services"), href: "/systems" }, { label: name }]}
        actions={<Actions dark main={{ label: demo, ask: ASK, testId: "button-receptionist-demo" }} second={{ label: L("Try the assistant", "Probeer de assistent", "Asistanı deneyin"), href: "#try-it" }} />}>
        <ClosedHours />
      </PageHero>

      <ReceptionistDemo />

      <Section id="how" title={k("solution.title", "An AI assistant on your own WhatsApp number")} lead={k("solution.lead", "We connect an AI assistant to your WhatsApp Business number and set it up around your services, prices and opening hours. It handles each message as it arrives, in the customer's language, day or night.")}>
        <Facts columns={3} items={[...SOLUTIONS.map((s, i) => ({ head: k(`solution.items.${i}.title`, s.title), text: k(`solution.items.${i}.description`, s.description) })), ...EXTRAS.map((s, i) => ({ head: k(`solution.extras.${i}.title`, s.title), text: k(`solution.extras.${i}.description`, s.description) }))]} />
      </Section>

      <Section tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
          <div><h2 className="text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[2.6rem]">{L("See it in a clinic", "Zie het in een kliniek", "Bir klinikte görün")}</h2><p className="mt-4 text-lg leading-relaxed text-[#c3d3ea]">{k("video.caption", "The demo video shows a clinic example. Your assistant is set up around your own business.")}</p></div>
          <DemoVideo texts={{ posterText: k("video.posterText", "Click to watch the video"), playLabel: k("video.playLabel", "Play the WhatsApp AI demo video (loads YouTube)"), closeLabel: k("video.closeLabel", "Close the video"), iframeTitle: k("video.iframeTitle", "WhatsApp AI demo video"), regionLabel: k("video.regionLabel", "Demo video") }} />
        </div>
      </Section>

      <Section title={k("guardrails.title", "What the AI does, and what it never does")} lead={k("guardrails.lead", "The AI works like a front desk. It answers, asks and books within the rules you set. Decisions stay with your team.")}>
        <DoDont doTitle={clinics.rules.doesTitle} does={clinics.rules.does} neverTitle={clinics.rules.neverTitle} never={clinics.rules.never} />
        <div className="mt-12"><Facts items={GUARDRAILS.slice(1).map((g, i) => ({ head: k(`guardrails.items.${i + 1}.title`, g.title), text: k(`guardrails.items.${i + 1}.description`, g.description) }))} columns={3} /></div>
      </Section>

      <Section tone="mist" title={k("howItWorks.title", "A simple 4-step process")}><Steps items={STEPS.map((s, i) => ({ name: k(`howItWorks.steps.${i}.title`, s.title), text: k(`howItWorks.steps.${i}.description`, s.description) }))} /></Section>

      <Section title={k("whoIsItFor.title", "Is the WhatsApp AI right for your business?")}>
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div><h3 className="text-2xl font-semibold text-[#0b1b34]">{k("whoIsItFor.designedForTitle", "Designed for")}</h3><Checks className="mt-5 text-lg" items={DESIGNED_FOR.map((d, i) => k(`whoIsItFor.designedFor.${i}`, d))} /></div>
          <div><h3 className="text-2xl font-semibold text-[#0b1b34]">{k("whoIsItFor.notForTitle", "Not for")}</h3><ul className="mt-5 space-y-3 border-s-[3px] border-[#f59e0b] ps-5 text-lg leading-relaxed text-slate-700">{NOT_FOR.map((d, i) => <li key={d}>{k(`whoIsItFor.notFor.${i}`, d)}</li>)}</ul></div>
        </div>
        <dl className="mt-14 grid gap-4 md:grid-cols-3">
          {USE_CASES.map((u, i) => <div key={u.industry} className="rounded-3xl bg-[#e9f0f9] p-7"><dt className="text-xl font-semibold text-[#0c2d5a]">{k(`whoIsItFor.other.items.${i}.industry`, u.industry)}</dt><dd className="mt-2 leading-relaxed text-slate-600">{k(`whoIsItFor.other.items.${i}.useCase`, u.useCase)}</dd></div>)}
        </dl>
        <Link href="/clinics" className={`mt-8 text-lg ${textLink}`}>{L("See what we do for clinics", "Bekijk wat we voor klinieken doen", "Klinikler için ne yapıyoruz, görün")}</Link>
        {lang === "nl" && <Link href="/ai-receptionist-telefoon-of-whatsapp" className={`mt-3 text-lg sm:ms-10 ${textLink}`}>Bellen uw klanten liever? Vergelijk telefoon en WhatsApp</Link>}
      </Section>

      <CaseTeaser slug="gorkem-atsal-clinic" {...clinics.work} />
      <Faq title={k("faq.title", "Frequently asked questions")} items={faqs} />

      <Section title={k("blog.title", "From the blog")} beside>
        <ul className="space-y-7">{POSTS.map((p, i) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className={`${textLink} text-xl leading-snug`}>{k(`blog.posts.${i}.title`, p.title)}</Link><p className="mt-1.5 leading-relaxed text-slate-600">{k(`blog.posts.${i}.description`, p.description)}</p></li>)}</ul>
      </Section>

      <CtaBand title={L("See it answer as your business.", "Zie hoe hij antwoordt als uw bedrijf.", "İşletmeniz gibi yanıt verdiğini görün.")} text={clinics.closing.text} action={{ label: demo, ask: ASK }} />
    </Page>
  );
}
