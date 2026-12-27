import { useRoute, Link, useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { categoryName, getPostBody, loadPostBody, postDate, postsIn, readTimeIn, sortedBlogPosts } from "@/data/blogData";
import { isHiddenPost, withoutHiddenLinks } from "@/data/hiddenPages";
import { Actions, Section } from "@/components/site/kit";
import { darkFocus, lightFocus, textLink } from "@/components/home2027/style";
import NotFound from "@/pages/not-found";
import { ArrowLeft } from "lucide-react";
import { useViewsLabel } from "@/hooks/use-blog-views";
import AuthorBox from "@/components/AuthorBox";
import { localizePath, type Lang } from "@/i18n/routes";
import { useDigital, useL, useSiteLang } from "@/i18n/useDigital";
import { useEffect, useState, type MouseEvent } from "react";

// Pulls question/answer pairs out of a post's FAQ section. Answers are flattened to plain
// text (no markdown) because they end up inside JSON-LD, not rendered HTML.
function extractFaqs(content: string): { question: string; answer: string }[] {
  const lines = content.split("\n");
  const start = lines.findIndex((l) => /^##\s+(frequently asked questions|faqs?|veelgestelde vragen|sık sorulan sorular)\b/i.test(l.trim()));
  if (start === -1) return [];
  const plain = (s: string) =>
    s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1").trim();
  const faqs: { question: string; answer: string }[] = [];
  let current: { question: string; answer: string[] } | null = null;
  for (const raw of lines.slice(start + 1)) {
    const line = raw.trim();
    if (/^##\s/.test(line)) break;
    if (/^###\s/.test(line)) {
      if (current) faqs.push({ question: current.question, answer: current.answer.join(" ") });
      current = { question: plain(line.replace(/^###\s+/, "")), answer: [] };
    } else if (current && line) {
      current.answer.push(plain(line.replace(/^[-*]\s+|^\d+\.\s+/, "")));
    }
  }
  if (current) faqs.push({ question: current.question, answer: current.answer.join(" ") });
  return faqs.filter((f) => f.question && f.answer);
}

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const [, navigate] = useLocation();
  const slug = params?.slug;
  const L = useL();
  const siteLang = useSiteLang();
  const { OFFER } = useDigital();
  const views = useViewsLabel(slug ?? "");

  // blogPosts is sorted newest-first, so "prev" is the newer post and "next" the older one.
  // Previous/next, related articles and categories only offer posts that are not hidden.
  const blogPosts = postsIn(siteLang).filter((p) => !isHiddenPost(p.slug));
  const translated = postsIn(siteLang).find((p) => p.slug === slug);
  // A post without a translation exists at its English address only; LangRouter sends the visitor there.
  const lang = translated ? siteLang : "en";
  const post = translated ?? sortedBlogPosts.find((p) => p.slug === slug);
  const currentIndex = blogPosts.findIndex(p => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex >= 0 && currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  // The article body is its own download. It is usually ready before the first render (the
  // app preloads it for the page being opened); otherwise it arrives a moment later.
  const [body, setBody] = useState(() => (slug ? getPostBody(slug, lang) : undefined));
  useEffect(() => {
    if (!post) return;
    let current = true;
    setBody(getPostBody(post.slug, lang));
    loadPostBody(post.slug, lang).then(
      (text) => current && setBody(text),
      () => current && setBody(""),
    );
    return () => {
      current = false;
    };
  }, [post, lang]);

  // Count one view per post per browser tab session (our own counter, /api/blog-view).
  // No cookies or visitor data: the server only adds 1 to this post's count for today.
  useEffect(() => {
    if (!post) return;
    const key = `webimot-viewed:${post.slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // Storage blocked: count anyway.
    }
    fetch("/api/blog-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: post.slug }),
      keepalive: true,
    }).catch(() => {});
  }, [post]);

  // Internal links inside the rendered markdown are plain <a> tags; route them
  // through wouter so they don't trigger a full page reload.
  const handleContentClick = (e: MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest("a");
    if (!anchor || anchor.target === "_blank") return;
    const href = anchor.getAttribute("href");
    if (!href || !href.startsWith("/")) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  if (!post) return <NotFound />;

  const cover = post.image && !post.image.titleCard ? post.image : null;
  // Same subject first, then the newest others, so there are always three.
  const others = blogPosts.filter((p) => p.slug !== post.slug);
  const next = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);

  const published = new Date(post.date);
  const publishedIso = [published.getFullYear(), published.getMonth() + 1, published.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");

  const category = categoryName(post.category, lang);
  const url = (path: string) => `https://webimot.com${localizePath(path, lang)}`;
  const pageUrl = url(`/blog/${post.slug}`);

  // Posts with a "## Frequently Asked Questions" section (### question / answer paragraphs)
  // also emit FAQPage schema, so AI search engines and Google can lift the answers directly.
  const faqs = extractFaqs(body ?? "");

  return (
    <>
      <SEO
        title={post.seoTitle ?? post.title}
        description={post.excerpt}
        keywords={`${category.toLocaleLowerCase(lang)}, ${L("digitalization, business automation", "digitalisering, bedrijfsautomatisering", "dijitalleşme, iş otomasyonu")}, Webimot blog`}
        canonicalUrl={`https://webimot.com/blog/${post.slug}`}
        ogType="article"
        ogImage={post.image ? `https://webimot.com${post.image.src}` : undefined}
        articlePublishedTime={publishedIso}
        articleAuthor="Sia Ahmadi"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "headline": post.title,
              "description": post.excerpt,
              "articleSection": category,
              "datePublished": publishedIso,
              "dateModified": publishedIso,
              "inLanguage": lang,
              "url": pageUrl,
              "mainEntityOfPage": pageUrl,
              "image": post.image ? `https://webimot.com${post.image.src}` : "https://webimot.com/og-image.png",
              "author": {
                "@type": "Person",
                "@id": "https://webimot.com/about#founder",
                "name": "Sia Ahmadi",
                "url": url("/sia-ahmadi"),
              },
              "publisher": { "@id": "https://webimot.com/#organization" },
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": url("/") },
                { "@type": "ListItem", "position": 2, "name": "Blog", "item": url("/blog") },
                { "@type": "ListItem", "position": 3, "name": post.title, "item": pageUrl },
              ],
            },
            ...(faqs.length
              ? [{
                  "@type": "FAQPage",
                  "mainEntity": faqs.map((f) => ({
                    "@type": "Question",
                    "name": f.question,
                    "acceptedAnswer": { "@type": "Answer", "text": f.answer },
                  })),
                }]
              : []),
          ],
        }}
      />
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navigation />
        <main id="main-content" className="min-w-0 flex-1">
          <header className="relative overflow-hidden bg-[#071a38] text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_85%_at_88%_100%,#1a56b5_0%,rgba(15,55,120,0.5)_40%,rgba(7,26,56,0)_78%)]" />
            <div className={`container relative mx-auto px-6 pt-8 md:pt-12 ${cover ? "pb-36 md:pb-56" : "pb-16 md:pb-20"}`}>
              <Link href="/blog" className={`inline-flex min-h-11 items-center gap-2 rounded text-[#c3d3ea] hover:text-white ${darkFocus}`}><ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />{L("Back to Blog", "Terug naar het blog", "Bloga dön")}</Link>
              <div className="mx-auto mt-6 max-w-4xl md:mt-10">
                <Link href={`/blog?category=${encodeURIComponent(post.category)}`} className={`rounded font-medium text-[#4fe3f7] hover:underline ${darkFocus}`}>{category}</Link>
                <h1 className="mt-3 text-[2.1rem] font-semibold leading-[1.1] tracking-[-0.035em] [overflow-wrap:break-word] md:text-[3.4rem] md:leading-[1.07]">{post.title}</h1>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#c3d3ea] md:text-xl">{post.excerpt}</p>
                <div className="mt-7 flex items-center gap-4" data-testid="text-blog-byline">
                  <img src="/sia-ahmadi-480.webp" alt="" width={1200} height={1600} decoding="async" className="h-12 w-12 shrink-0 rounded-full object-cover object-top" />
                  <p className="leading-snug text-[#c3d3ea]">
                    {L("By", "Door", "Yazan:")}{" "}<Link href="/sia-ahmadi" rel="author" className={`rounded font-semibold text-white underline underline-offset-4 ${darkFocus}`}>Sia Ahmadi</Link>{L(", founder of Webimot", ", oprichter van Webimot", ", Webimot kurucusu")}<br />
                    {postDate(post.date, lang)}, {readTimeIn(post.readTime, lang)}{views && <span title={views.title} data-testid="text-post-views">, {views.text}</span>}
                  </p>
                </div>
              </div>
            </div>
          </header>

          <article className="container mx-auto px-6 pb-20 md:pb-28">
            {cover ? (
              <figure className="relative mx-auto -mt-28 mb-12 max-w-5xl md:-mt-44 md:mb-16">
                <img src={cover.src} srcSet={`${cover.src.replace(/\.webp$/, "-800.webp")} 800w, ${cover.src} 1600w`} sizes="(min-width: 1100px) 1024px, 100vw" alt={cover.alt} width={1600} height={900} loading="eager" decoding="async" className="aspect-video w-full rounded-[1.25rem] object-cover shadow-[0_50px_70px_-44px_rgba(4,16,40,0.8)]" data-testid="img-blog-cover" />
                {cover.credit && <figcaption className="mt-3 text-sm text-slate-500">{cover.credit}</figcaption>}
              </figure>
            ) : <div className="pt-12 md:pt-16" />}

            <div className="mx-auto max-w-[44rem]">
              <div
                className="prose prose-lg max-w-none [overflow-wrap:break-word]
                  prose-headings:font-semibold prose-headings:tracking-[-0.02em] prose-headings:text-[#0b1b34]
                  prose-h2:mb-4 prose-h2:mt-14 prose-h2:text-[1.9rem] prose-h2:leading-[1.15]
                  prose-h3:mb-2 prose-h3:mt-9 prose-h3:text-[1.35rem] prose-h3:text-[#0c2d5a]
                  prose-p:leading-[1.75] prose-p:text-slate-700
                  prose-ul:my-5 prose-ol:my-5 prose-li:text-slate-700 prose-li:marker:text-[#1d5fe0]
                  prose-strong:text-[#0b1b34]
                  prose-img:rounded-xl
                  prose-table:my-6 prose-th:bg-[#0c2d5a] prose-th:p-3 prose-th:text-left prose-th:text-white
                  prose-td:border-b prose-td:border-[#c9d8ec] prose-td:p-3"
                onClick={handleContentClick}
                aria-busy={body === undefined}
                dangerouslySetInnerHTML={{ __html: formatContent(withoutHiddenLinks(body ?? ""), lang) }}
              />
              <AuthorBox />
            </div>
          </article>

          <section className="bg-[#0c2d5a] py-14 text-white md:py-16" aria-label={OFFER.name}>
            <div className="container mx-auto flex flex-col gap-7 px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
              <div><h2 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{OFFER.name}</h2><p className="mt-2 max-w-2xl text-lg leading-relaxed text-[#c3d3ea]">{OFFER.short}</p></div>
              <Actions dark className="shrink-0" main={{ label: OFFER.cta, testId: "button-blog-cta" }} second={{ label: L("Try the five questions", "Doe de vijf vragen", "Beş soruyu yanıtlayın"), href: "/digitalization-check" }} />
            </div>
          </section>

          <Section title={L("Read next", "Lees verder", "Sıradaki yazılar")}>
            <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
              {next.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className={`group block rounded-xl ${lightFocus}`}>
                    {p.image && <img src={p.image.src.replace(/\.webp$/, "-800.webp")} alt="" width={800} height={450} loading="lazy" decoding="async" className="aspect-video w-full rounded-xl object-cover" />}
                    <span className="mt-5 block font-medium text-[#174fc0]">{categoryName(p.category, lang)}</span>
                    <h3 className="mt-1 text-xl font-semibold leading-snug tracking-[-0.01em] text-[#0b1b34] decoration-[#35c9e2] decoration-2 underline-offset-4 group-hover:underline">{p.title}</h3>
                  </Link>
                </li>
              ))}
            </ul>
            <nav className="mt-14 grid gap-6 border-t border-[#c9d8ec] pt-8 sm:grid-cols-2 sm:gap-12" aria-label={L("Newer and older articles", "Nieuwere en oudere artikelen", "Daha yeni ve daha eski makaleler")}>
              {prevPost ? <p className="text-slate-500">{L("Newer", "Nieuwer", "Daha yeni")}<br /><Link href={`/blog/${prevPost.slug}`} className={textLink}>{prevPost.title}</Link></p> : <span />}
              {nextPost && <p className="text-slate-500 sm:text-end">{L("Older", "Ouder", "Daha eski")}<br /><Link href={`/blog/${nextPost.slug}`} className={textLink}>{nextPost.title}</Link></p>}
            </nav>
          </Section>
        </main>
        <Footer />
      </div>
    </>
  );
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function formatContent(content: string, lang: Lang): string {
  const formatInlineMarkdown = (text: string) => inlineMarkdown(text, lang);
  return content
    .split('\n')
    .map(line => {
      // A line that is only an image: ![alt](/blog/file.webp "optional caption")
      const image = /^!\[([^\]]*)\]\((\/[^\s)]+|https:\/\/[^\s)]+)(?:\s+"([^"]*)")?\)$/.exec(line.trim());
      if (image) {
        const [, alt, src, caption] = image;
        return `<figure class="my-8"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" class="w-full rounded-xl border" />${caption ? `<figcaption class="mt-2 text-sm text-center">${escapeHtml(caption)}</figcaption>` : ""}</figure>`;
      }
      if (line.startsWith('## ')) {
        return `<h2>${escapeHtml(line.slice(3))}</h2>`;
      }
      if (line.startsWith('### ')) {
        return `<h3>${escapeHtml(line.slice(4))}</h3>`;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return `<p><strong>${escapeHtml(line.slice(2, -2))}</strong></p>`;
      }
      if (line.startsWith('- ')) {
        return `<li>${formatInlineMarkdown(escapeHtml(line.slice(2)))}</li>`;
      }
      const ordered = /^\d+\.\s+(.*)$/.exec(line);
      if (ordered) {
        // Temporary tag so ordered items can be grouped separately from bullet items below.
        return `<oli>${formatInlineMarkdown(escapeHtml(ordered[1]))}</oli>`;
      }
      if (line.startsWith('|')) {
        // Skip separator rows (| --- | --- |)
        // Dropped entirely (not left as a blank line), so the header row stays in the same table as the body rows.
        if (/^\|[\s\-:|]+\|$/.test(line.trim())) return null;
        const cells = line.split('|').filter(c => c.trim() !== '').map(c => `<td>${formatInlineMarkdown(escapeHtml(c.trim()))}</td>`).join('');
        return `<tr>${cells}</tr>`;
      }
      // Empty lines, and --- dividers (the headings already separate the sections).
      if (/^-*$/.test(line.trim())) {
        return '';
      }
      return `<p>${formatInlineMarkdown(escapeHtml(line))}</p>`;
    })
    .filter((line): line is string => line !== null)
    .join('\n')
    .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
    .replace(/(<oli>.*<\/oli>\n?)+/g, (match) => `<ol>${match.replace(/<(\/?)oli>/g, '<$1li>')}</ol>`)
    .replace(/(<tr>.*<\/tr>\n?)+/g, (match) => {
      // The first row of a markdown table is its header.
      const rows = match.replace(/^<tr>(.*?)<\/tr>/, (_m, cells: string) => `<thead><tr>${cells.replace(/<(\/?)td>/g, '<$1th>')}</tr></thead><tbody>`);
      return `<div class="overflow-x-auto"><table class="w-full border-collapse my-4">${rows}</tbody></table></div>`;
    });
}

const LINK_CLASS = 'font-medium text-[#174fc0] underline decoration-[#35c9e2] decoration-2 underline-offset-4 hover:text-[#0c2d5a]';

function isInternalLink(href: string): boolean {
  return href.startsWith('/') || href.startsWith('#') || /^https?:\/\/(www\.)?(webimot|webimotagency)\.com(\/|$)/i.test(href);
}

function inlineMarkdown(text: string, lang: Lang): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) => {
      if (isInternalLink(href)) {
        // Internal links: same tab, and strip the absolute domain so wouter can handle them.
        const path = href.replace(/^https?:\/\/(www\.)?(webimot|webimotagency)\.com/i, '') || '/';
        return `<a href="${localizePath(path, lang)}" class="${LINK_CLASS}">${label}</a>`;
      }
      return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${LINK_CLASS}">${label}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
