import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Choice, CtaBand, Page, PageHero, Section } from "@/components/site/kit";
import { darkFocus, lightFocus } from "@/components/home2027/style";
import { categoryName, postDate, postsIn, readTimeIn, type BlogPost } from "@/data/blogData";
import { isHiddenPost } from "@/data/hiddenPages";
import { useViewsLabel } from "@/hooks/use-blog-views";
import { localizePath } from "@/i18n/routes";
import { useL, useSiteLang } from "@/i18n/useDigital";

// Newest first. The first one is the lead story, the rest is a reading list.
const shownIn = (lang: ReturnType<typeof useSiteLang>) => postsIn(lang).filter((post) => !isHiddenPost(post.slug));

function Meta({ post, className = "" }: { post: BlogPost; className?: string }) {
  const L = useL();
  const lang = useSiteLang();
  const views = useViewsLabel(post.slug);
  return (
    <p className={className}>
      <span className="sr-only">{L("Published", "Gepubliceerd op", "Yayın tarihi:")} </span>{postDate(post.date, lang)}{post.readTime && `, ${readTimeIn(post.readTime, lang)}`}{views && <span title={views.title} data-testid={`text-views-${post.slug}`}>{`, ${views.text}`}</span>}
    </p>
  );
}

const small = (src: string) => src.replace(/\.webp$/, "-800.webp");

export default function Blog() {
  const L = useL();
  const lang = useSiteLang();
  const posts = useMemo(() => shownIn(lang), [lang]);
  const categories = useMemo(() => Array.from(new Set(posts.map((p) => p.category))), [posts]);
  const [category, setCategory] = useState<string | null>(null);

  // Articles link to /blog?category=…; read after the first render, so the prerendered page matches.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("category");
    if (wanted && categories.includes(wanted)) setCategory(wanted);
  }, [categories]);
  const choose = (next: string | null) => {
    setCategory(next);
    window.history.replaceState(window.history.state, "", localizePath(next ? `/blog?category=${encodeURIComponent(next)}` : "/blog", lang));
  };

  const shown = useMemo(() => (category ? posts.filter((p) => p.category === category) : posts), [category, posts]);
  const [lead, ...rest] = shown;

  return (
    <Page seo={{ path: "/blog", title: "Blog: Practical Guides to Digitalization", description: "Practical guides for companies that want less manual work: automation, documents, reporting, websites and ads, in plain language.", keywords: "digitalization blog, business automation, document processing, reporting, workflow automation, websites, Google Ads, Meta Ads" }}>
      <PageHero layout="plain" title={L("Less manual work, explained.", "Minder handwerk, helder uitgelegd.", "Daha az elle iş, sade bir dille.")}
        lead={L("Practical guides on automation, documents, reporting, websites and ads. Written in plain language, for people who run a company.", "Praktische gidsen over automatisering, documenten, rapportages, websites en advertenties. In gewone taal, voor mensen die een bedrijf leiden.", "Otomasyon, belgeler, raporlama, web siteleri ve reklamlar üzerine uygulamalı rehberler. İşletme yönetenler için sade bir dille yazıldı.")}
        actions={
          <div className="flex flex-wrap gap-2" role="group" aria-label={L("Choose a subject", "Kies een onderwerp", "Bir konu seçin")}>
            <Choice dark on={category === null} onClick={() => choose(null)} testId="button-category-all">{L("All", "Alles", "Tümü")}</Choice>
            {categories.map((c) => <Choice key={c} dark on={category === c} onClick={() => choose(c)} testId={`button-category-${c.toLowerCase().replace(/\s+/g, "-")}`}>{categoryName(c, lang)} <span className="ms-1 opacity-70">{posts.filter((p) => p.category === c).length}</span></Choice>)}
          </div>
        } />

      {lead && (
        <section className="bg-[#0c2d5a] text-white" aria-label={L("Newest article", "Nieuwste artikel", "En yeni makale")}>
          <Link href={`/blog/${lead.slug}`} data-testid={`button-read-${lead.slug}`} className={`group grid lg:grid-cols-[3fr_2fr] ${darkFocus}`}>
            {lead.image && <img src={lead.image.src} srcSet={`${small(lead.image.src)} 800w, ${lead.image.src} 1600w`} sizes="(min-width: 1024px) 60vw, 100vw" alt="" width={1600} height={900} decoding="async" className="aspect-video h-full w-full object-cover" />}
            <span className="flex flex-col justify-center px-6 py-10 md:px-12 lg:py-10 xl:px-14">
              <span className="text-[#4fe3f7]">{categoryName(lead.category, lang)}</span>
              <h2 className="mt-3 text-[1.8rem] font-semibold leading-[1.14] tracking-[-0.03em] [overflow-wrap:break-word] decoration-[#4fe3f7] decoration-2 underline-offset-[6px] group-hover:underline md:text-[2.6rem]">{lead.title}</h2>
              <span className="mt-4 max-w-xl text-lg leading-relaxed text-[#c3d3ea]">{lead.excerpt}</span>
              <Meta post={lead} className="mt-5 text-[#a9c0df]" />
            </span>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <Section className="!py-14 md:!py-20">
          <h2 className="sr-only">{category ? L(`More about ${category}`, `Meer over ${categoryName(category, lang)}`, `${categoryName(category, lang)} hakkında daha fazlası`) : L("All articles", "Alle artikelen", "Tüm makaleler")}</h2>
          <ul className="divide-y divide-[#c9d8ec]">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} data-testid={`button-read-${p.slug}`} className={`group grid items-center gap-x-10 gap-y-4 rounded py-8 md:grid-cols-[15rem_1fr] lg:grid-cols-[19rem_1fr] ${lightFocus}`}>
                  {p.image ? <img src={small(p.image.src)} alt="" width={800} height={450} loading="lazy" decoding="async" className="aspect-video w-full rounded-xl object-cover" /> : <span className="hidden aspect-video rounded-xl bg-[#e9f0f9] md:block" aria-hidden="true" />}
                  <span className="min-w-0">
                    <span className="font-medium text-[#174fc0]">{categoryName(p.category, lang)}</span>
                    <h3 className="mt-1.5 text-[1.4rem] font-semibold leading-snug tracking-[-0.02em] text-[#0b1b34] decoration-[#35c9e2] decoration-2 underline-offset-4 [overflow-wrap:break-word] group-hover:underline md:text-[1.75rem]">{p.title}</h3>
                    <span className="mt-2 line-clamp-2 max-w-3xl leading-relaxed text-slate-600">{p.excerpt}</span>
                    <Meta post={p} className="mt-2.5 text-[15px] text-slate-500" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <CtaBand title={L("Rather talk than read?", "Liever praten dan lezen?", "Okumak yerine konuşmayı mı tercih edersiniz?")}
        text={L("Tell us what costs your team the most time. You get your top 3 improvements in writing, for free.", "Vertel ons wat uw team de meeste tijd kost. U krijgt uw 3 belangrijkste verbeteringen op papier, gratis.", "Ekibinizin en çok zamanını neyin aldığını anlatın. En önemli 3 iyileştirmenizi yazılı ve ücretsiz olarak alın.")}
        action={{ label: L("Get a free digitalization check", "Gratis digitaliseringscheck", "Ücretsiz dijitalleşme analizi") }} second={{ label: L("Try the five questions", "Doe de vijf vragen", "Beş soruyu yanıtlayın"), href: "/digitalization-check" }} />
    </Page>
  );
}
