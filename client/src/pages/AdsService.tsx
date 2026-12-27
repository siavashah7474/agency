import { Link, useRoute } from "wouter";
import { useTranslation } from "react-i18next";
import { Actions, CaseTeaser, Checks, CtaBand, Faq, Page, PageHero, Section } from "@/components/site/kit";
import AdPreview from "@/components/site/demos/AdPreview";
import { ADS_PAGES, isAdsSlug, type AdsSlug } from "@/data/adsData";
import { MARKETING } from "@/data/servicePages";
import { useL } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

// Google Ads and Meta Ads. The same facts, two different pages: Google starts with the search and the
// work, Meta with the feed and the road from the ad to the sale. Texts: data/adsData.ts and ads.json.

// The path from ad to booked appointment: the part that sets these campaigns apart.
const FUNNEL = [
  { step: "1", title: "The ad", desc: "Shown to people who are likely to need what you offer." },
  { step: "2", title: "The enquiry", desc: "A lead form, a phone call, your website or a click that opens WhatsApp." },
  { step: "3", title: "Into your CRM", desc: "The enquiry arrives in your system, together with the ad it came from." },
  { step: "4", title: "Follow-up", desc: "Your team sees who is next. Reminders make sure nobody is forgotten." },
  { step: "5", title: "Sale", desc: "The result goes back to the ad platform, so it learns what a real customer looks like." },
];

export default function AdsService() {
  const [, params] = useRoute("/services/:slug");
  const slug: AdsSlug = params?.slug && isAdsSlug(params.slug) ? params.slug : "meta-ads";
  const page = ADS_PAGES[slug];
  const other = ADS_PAGES[slug === "meta-ads" ? "google-ads" : "meta-ads"];
  const { t } = useTranslation();
  const k = `adsPage.${slug}`;
  const platform = page.platform;
  const tp = {
    eyebrow: t(`${k}.eyebrow`, page.eyebrow),
    headline: t(`${k}.headline`, page.headline),
    lead: t(`${k}.lead`, page.lead),
    problems: page.problems.map((p, i) => t(`${k}.problems.${i}`, p)),
    deliverables: page.deliverables.map((d, i) => ({
      title: t(`${k}.deliverables.${i}.title`, d.title),
      desc: t(`${k}.deliverables.${i}.desc`, d.desc),
    })),
    method: page.method.map((m, i) => ({
      label: t(`${k}.method.${i}.label`, m.label),
      points: m.points.map((p, j) => t(`${k}.method.${i}.points.${j}`, p)),
    })),
    policy: {
      title: t(`${k}.policy.title`, page.policy.title),
      desc: t(`${k}.policy.desc`, page.policy.desc),
    },
    faqs: page.faqs.map((f, i) => ({
      question: t(`adsPage.faqs.${i}.question`, { defaultValue: f.question, platform }),
      answer: t(`adsPage.faqs.${i}.answer`, { defaultValue: f.answer, platform }),
    })),
  };
  const funnel = FUNNEL.map((f, i) => ({
    ...f,
    title: t(`adsPage.funnel.${i}.title`, f.title),
    desc: t(`adsPage.funnel.${i}.desc`, f.desc),
  }));
  const heroChecks = ["Free digitalization check", "Run by our founder, not a sales team", "Your own ad account", "Weekly report in plain language"].map((item, i) =>
    t(`adsPage.hero.checks.${i}`, item),
  );
  const canonical = `https://webimot.com/services/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${page.platform} Ads management`,
        description: page.seoDescription,
        url: canonical,
        serviceType: `${page.platform} Ads management`,
        areaServed: "Worldwide",
        audience: { "@type": "Audience", audienceType: "Small and mid-size companies" },
        provider: { "@id": "https://webimot.com/#organization" },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
    ],
  };

  const L = useL();
  const marketing = useTexts(MARKETING);
  const google = slug === "google-ads";
  const book = t("adsPage.cta.book", "Get a free digitalization check");

  const problems = (
    <Section key="problems" tone="mist" title={t("adsPage.problemsSection.title", "Why {{platform}} ads often don't turn into customers", { platform })} lead={t("adsPage.problemsSection.lead", "The ads are rarely the only problem. Money also leaks between the click and the sale.")}>
      <ol className="grid gap-x-14 gap-y-8 md:grid-cols-2">
        {tp.problems.map((p) => <li key={p} className="border-s-[3px] border-[#f59e0b] ps-6 text-lg leading-relaxed text-slate-700">{p}</li>)}
      </ol>
    </Section>
  );
  const road = (
    <Section key="road" tone="blue" title={t("adsPage.funnelSection.title", "From the ad to the sale, in one view")} lead={t("adsPage.funnelSection.lead", "A lead is not a customer yet. We connect your ads to your CRM, so you can follow each enquiry and see which ads bring customers.")}>
      <ol className="grid gap-3 lg:grid-cols-5 lg:items-end">
        {funnel.map((f, i) => (
          <li key={f.step} className="rounded-2xl bg-white/[0.09] px-5 py-5 lg:h-[var(--h)] lg:rounded-b-none" style={{ "--h": `${280 - i * 22}px`, backgroundColor: i === 4 ? "#1d5fe0" : undefined } as React.CSSProperties}>
            <h3 className="text-xl font-semibold leading-snug"><span className={`me-2 ${i === 4 ? "text-white" : "text-white/85"}`}>{i + 1}</span>{f.title}</h3><p className={`mt-2 leading-snug ${i === 4 ? "text-white" : "text-[#dbe7f7]"}`}>{f.desc}</p>
          </li>
        ))}
      </ol>
      <p className="mt-7 text-[#c3d3ea]">{t("adsPage.funnelSection.optional", "No CRM yet? Ads management also works on its own.")} <Link href="/services/crm-integrations" className="font-semibold text-white underline decoration-[#4fe3f7] decoration-2 underline-offset-4">{t("adsPage.funnelSection.optionalLink", "See digital systems")}</Link></p>
    </Section>
  );
  const included = (
    <Section key="included" title={t("adsPage.included.title", "{{platform}} Ads management, done for you", { platform })}>
      <dl className={google ? "grid gap-x-14 gap-y-9 md:grid-cols-2" : "grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3"}>
        {tp.deliverables.map((d) => <div key={d.title}><dt className="text-xl font-semibold leading-snug text-[#0c2d5a]">{d.title}</dt><dd className="mt-2 leading-relaxed text-slate-600">{d.desc}</dd></div>)}
      </dl>
    </Section>
  );
  const method = (
    <Section key="method" tone={google ? "mist" : "white"} title={t("adsPage.methodSection.title", "Research, target, then convert")}>
      <ol className="grid gap-10 lg:grid-cols-3 lg:gap-14">
        {tp.method.map((m, i) => <li key={m.label}><h3 className="flex items-center gap-3 text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#1d5fe0] text-lg text-white" aria-hidden="true">{i + 1}</span>{m.label}</h3><Checks className="mt-5" items={m.points} /></li>)}
      </ol>
    </Section>
  );
  const policy = (
    <Section key="policy" tone={google ? "white" : "mist"} className="!py-14 md:!py-20"><div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20"><h2 className="text-2xl font-semibold leading-snug tracking-[-0.02em] text-[#0b1b34] md:text-3xl">{tp.policy.title}</h2><p className="text-lg leading-relaxed text-slate-600">{tp.policy.desc}</p></div></Section>
  );

  return (
    <Page seo={{ title: page.seoTitle, description: page.seoDescription, keywords: page.keywords, path: `/services/${slug}`, schema }}>
      <PageHero title={tp.headline} lead={tp.lead} note={heroChecks.slice(1).join(". ") + "."}
        crumbs={[{ label: t("adsPage.breadcrumbSystems", "Services"), href: "/systems" }, { label: marketing.crumb, href: "/services/digital-marketing" }, { label: `${platform} Ads` }]}
        actions={<Actions dark main={{ label: L(`Have my ${platform} Ads checked`, `Laat mijn ${platform} Ads nakijken`, `${platform} reklamlarımı inceleyin`), ask: "Online growth", testId: `button-${slug}` }} second={{ label: t("adsPage.faqSection.otherLink", "See {{platform}} Ads management", { platform: other.platform }), href: `/services/${other.slug}` }} />}>
        <AdPreview key={slug} kind={slug} />
      </PageHero>
      {google ? [problems, included, road, method] : [road, problems, included, method]}
      <CaseTeaser slug="gorkem-atsal-clinic" title={marketing.proof.title} text={t("adsPage.caseBox.desc", "Our founder, Sia Ahmadi, runs the {{platform}} campaigns for this clinic. He runs yours himself too.", { platform })} link={marketing.proof.link} />
      {policy}
      <Faq tone={google ? "mist" : "white"} title={t("adsPage.faqSection.title", "Questions about {{platform}} Ads", { platform })} items={tp.faqs} />
      <CtaBand title={t("adsPage.finalCta.title", "Start your {{platform}} ads with a free digitalization check", { platform })} text={t("adsPage.finalCta.lead", "A call and a short written summary of your top 3 improvements. Tell us you want ads, and we look at your campaigns and tracking too.")} action={{ label: book, ask: "Online growth" }} second={{ label: L("What does a customer cost me?", "Wat kost een klant mij?", "Bir müşteri bana kaça mal oluyor?"), href: "/services/digital-marketing" }} />
    </Page>
  );
}
