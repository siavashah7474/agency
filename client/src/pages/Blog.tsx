import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Choice, CtaBand, Page, PageHero, Section } from "@/components/site/kit";
import { darkFocus, lightFocus } from "@/components/home2027/style";
import { sortedBlogPosts } from "@/data/blogData";
import { isHiddenPost } from "@/data/hiddenPages";
import { useViewsLabel } from "@/hooks/use-blog-views";

// Newest first. The first one is the lead story, the rest is a reading list.
const posts = sortedBlogPosts.filter((post) => !isHiddenPost(post.slug));
const categories = Array.from(new Set(posts.map((p) => p.category)));
type Post = (typeof posts)[number];

function Meta({ post, className = "" }: { post: Post; className?: string }) {
  const views = useViewsLabel(post.slug);
  return (
    <p className={className}>
      <span className="sr-only">Published </span>{post.date}{post.readTime && `, ${post.readTime}`}{views && <span title={views.title} data-testid={`text-views-${post.slug}`}>{`, ${views.text}`}</span>}
    </p>
  );
}

const small = (src: string) => src.replace(/\.webp$/, "-800.webp");

export default function Blog() {
  const [category, setCategory] = useState<string | null>(null);

  // Articles link to /blog?category=…; read after the first render, so the prerendered page matches.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("category");
    if (wanted && categories.includes(wanted)) setCategory(wanted);
  }, []);
  const choose = (next: string | null) => {
    setCategory(next);
    window.history.replaceState(window.history.state, "", next ? `/blog?category=${encodeURIComponent(next)}` : "/blog");
  };

  const shown = useMemo(() => (category ? posts.filter((p) => p.category === category) : posts), [category]);
  const [lead, ...rest] = shown;

  return (
    <Page seo={{ path: "/blog", title: "Blog: Practical Guides to Digitalization", description: "Practical guides for companies that want less manual work: automation, documents, reporting, websites and ads, in plain language.", keywords: "digitalization blog, business automation, document processing, reporting, workflow automation, websites, Google Ads, Meta Ads" }}>
      <PageHero layout="plain" title="Less manual work, explained." lead="Practical guides on automation, documents, reporting, websites and ads. Written in plain language, for people who run a company."
        actions={
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a subject">
            <Choice dark on={category === null} onClick={() => choose(null)} testId="button-category-all">All</Choice>
            {categories.map((c) => <Choice key={c} dark on={category === c} onClick={() => choose(c)} testId={`button-category-${c.toLowerCase().replace(/\s+/g, "-")}`}>{c} <span className="ms-1 opacity-70">{posts.filter((p) => p.category === c).length}</span></Choice>)}
          </div>
        } />

      {lead && (
        <section className="bg-[#0c2d5a] text-white" aria-label="Newest article">
          <Link href={`/blog/${lead.slug}`} data-testid={`button-read-${lead.slug}`} className={`group grid lg:grid-cols-[3fr_2fr] ${darkFocus}`}>
            {lead.image && <img src={lead.image.src} srcSet={`${small(lead.image.src)} 800w, ${lead.image.src} 1600w`} sizes="(min-width: 1024px) 60vw, 100vw" alt="" width={1600} height={900} decoding="async" className="aspect-video h-full w-full object-cover" />}
            <span className="flex flex-col justify-center px-6 py-10 md:px-12 lg:py-10 xl:px-14">
              <span className="text-[#4fe3f7]">{lead.category}</span>
              <h2 className="mt-3 text-[1.8rem] font-semibold leading-[1.14] tracking-[-0.03em] [overflow-wrap:break-word] decoration-[#4fe3f7] decoration-2 underline-offset-[6px] group-hover:underline md:text-[2.6rem]">{lead.title}</h2>
              <span className="mt-4 max-w-xl text-lg leading-relaxed text-[#c3d3ea]">{lead.excerpt}</span>
              <Meta post={lead} className="mt-5 text-[#a9c0df]" />
            </span>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <Section className="!py-14 md:!py-20">
          <h2 className="sr-only">{category ? `More about ${category}` : "All articles"}</h2>
          <ul className="divide-y divide-[#c9d8ec]">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} data-testid={`button-read-${p.slug}`} className={`group grid items-center gap-x-10 gap-y-4 rounded py-8 md:grid-cols-[15rem_1fr] lg:grid-cols-[19rem_1fr] ${lightFocus}`}>
                  {p.image ? <img src={small(p.image.src)} alt="" width={800} height={450} loading="lazy" decoding="async" className="aspect-video w-full rounded-xl object-cover" /> : <span className="hidden aspect-video rounded-xl bg-[#e9f0f9] md:block" aria-hidden="true" />}
                  <span className="min-w-0">
                    <span className="font-medium text-[#174fc0]">{p.category}</span>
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
      <CtaBand title="Rather talk than read?" text="Tell us what costs your team the most time. You get your top 3 improvements in writing, for free." action={{ label: "Get a free digitalization check" }} second={{ label: "Try the five questions", href: "/digitalization-check" }} />
    </Page>
  );
}
