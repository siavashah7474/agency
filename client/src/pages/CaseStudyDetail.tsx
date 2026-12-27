import { Link, useParams } from "wouter";
import { CtaBand, Page, PageHero, Section } from "@/components/site/kit";
import CaseStory from "@/components/digital/CaseStory";
import { textLink } from "@/components/home2027/style";
import { caseStudies } from "@/data/caseStudiesData";
import { localizePath } from "@/i18n/routes";
import { useDigital, useL } from "@/i18n/useDigital";
import NotFound from "@/pages/not-found";

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { MAIN_CASES, OFFER } = useDigital();
  const L = useL();
  const main = MAIN_CASES.find((c) => c.slug === slug);
  const original = caseStudies.find((s) => s.slug === slug);
  // The Dutch and Turkish texts of the page travel with the project's story (digitalData.nl.ts, .tr.ts).
  const page = main?.page;
  const study = original && page
    ? { ...original, ...page, link: original.link && { ...original.link, label: page.linkLabel ?? original.link.label } }
    : original;
  if (!study) return <NotFound />;

  // The two main projects also tell their story: problem, what we did, result, what is in progress.
  const canonical = `https://webimot.com/case-studies/${study.slug}`;
  const address = L(canonical, `https://webimot.com${localizePath(`/case-studies/${study.slug}`, "nl")}`, `https://webimot.com${localizePath(`/case-studies/${study.slug}`, "tr")}`);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: study.title,
    description: study.summary,
    url: address,
    about: { "@type": "Organization", name: study.client },
    publisher: { "@type": "Organization", name: "Webimot Agency", url: "https://webimot.com" },
  };

  const other = MAIN_CASES.find((c) => c.slug !== study.slug)!;
  const picture = main ? { ...main.image, width: 1440, height: 810 } : study.image;

  return (
    <Page seo={{ path: `/case-studies/${study.slug}`, title: study.title, description: study.summary, keywords: `${study.client} project, work by Webimot founder Sia Ahmadi, ${study.services.join(", ")}`, schema }}>
      <PageHero title={study.title} lead={study.summary} tone={slug === "gloe-zeitz-ai-platform" ? "blue" : "dark"}
        crumbs={[{ label: L("Our work", "Ons werk", "Çalışmalarımız"), href: "/case-studies" }, { label: study.client }]}
        note={`${study.client}, ${study.category}. ${main ? main.relation : "Earlier work by our founder"}.`}>
        {picture && (
          <figure className="[perspective:1600px]">
            <img src={picture.src} alt={picture.alt} width={picture.width} height={picture.height} decoding="async" className={`w-full rounded-xl shadow-[0_50px_70px_-34px_rgba(0,8,30,0.95)] lg:[transform:rotateY(-12deg)_rotateX(4deg)] ${main ? "aspect-[3/2] object-cover object-left-top" : "h-auto"}`} />
            {!main && study.image?.caption && <figcaption className="mt-4 text-sm text-[#a9c0df]">{study.image.caption}</figcaption>}
          </figure>
        )}
      </PageHero>

      <Section title={study.aboutHeading ?? L("About the client", "Over de klant", "Müşteri hakkında")} beside>
        <p className="text-lg leading-relaxed text-slate-600">{study.about}</p>
        <h3 className="mt-8 font-semibold text-[#0b1b34]">{L("Services and tools", "Diensten en tools", "Hizmetler ve araçlar")}</h3>
        <p className="mt-2 leading-relaxed text-slate-600">{study.services.join(", ")}.</p>
        {study.link && <a href={study.link.href} {...(study.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`mt-6 text-lg ${textLink}`}>{study.link.label}</a>}
      </Section>

      {main ? <CaseStory study={main} /> : (
        <Section tone="mist" title="The work in detail">
          <dl className="grid gap-x-14 gap-y-9 md:grid-cols-2">{study.workDone.map((item) => <div key={item.title}><dt className="text-xl font-semibold text-[#0c2d5a]">{item.title}</dt><dd className="mt-2 leading-relaxed text-slate-600">{item.description}</dd></div>)}</dl>
          {study.gallery?.map((shot) => <figure key={shot.src} className="mt-12"><img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" className="h-auto w-full rounded-xl bg-white" /><figcaption className="mt-2 text-sm text-slate-500">{shot.caption}</figcaption></figure>)}
          <p className="mt-10 text-slate-500">This page lists the work only, without performance figures or quotes.</p>
        </Section>
      )}

      {study.outlook && (
        <Section title={study.outlook.title} beside>
          <div className="space-y-4 text-lg leading-relaxed text-slate-600">{study.outlook.paragraphs.map((x) => <p key={x}>{x}</p>)}</div>
        </Section>
      )}

      <Section tone="mist" className="!py-14 md:!py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xl font-medium leading-snug text-[#0b1b34] md:text-2xl">{L("Another project", "Een ander project", "Başka bir proje")}: <Link href={`/case-studies/${other.slug}`} className={`${textLink} text-xl md:text-2xl`}>{other.client}</Link></p>
          <Link href="/case-studies" className={textLink}>{L("Back to our work", "Terug naar ons werk", "Çalışmalarımıza dönün")}</Link>
        </div>
      </Section>
      <CtaBand title={L("Which part of this do you recognise?", "Welk deel hiervan herkent u?", "Bunun hangi kısmı size tanıdık geldi?")} text={OFFER.short} action={{ label: OFFER.cta, testId: "button-case-study-cta" }} />
    </Page>
  );
}
