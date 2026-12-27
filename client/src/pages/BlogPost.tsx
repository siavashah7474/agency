import { useRoute, Link, useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { sortedBlogPosts, getPostBody, loadPostBody } from "@/data/blogData";
import { isHiddenPost, withoutHiddenLinks } from "@/data/hiddenPages";
import { OFFER } from "@/data/digitalData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, ArrowLeft, ArrowRight, MessageSquare, Eye } from "lucide-react";
import { useViewsLabel } from "@/hooks/use-blog-views";
import { useBookingModal } from "@/hooks/use-booking-modal";
import AuthorBox from "@/components/AuthorBox";
import { useEffect, useState, type MouseEvent } from "react";
import { BlogPostPagesLayer } from "@/components/three/PageScenes";

// Previous/next, related articles and categories only offer posts that are not hidden.
const blogPosts = sortedBlogPosts.filter((p) => !isHiddenPost(p.slug));
const WHATSAPP_LINK = "https://wa.me/31628753175";

// Pulls question/answer pairs out of a post's FAQ section. Answers are flattened to plain
// text (no markdown) because they end up inside JSON-LD, not rendered HTML.
function extractFaqs(content: string): { question: string; answer: string }[] {
  const lines = content.split("\n");
  const start = lines.findIndex((l) => /^##\s+(frequently asked questions|faqs?)\b/i.test(l.trim()));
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
  const { openModal } = useBookingModal();
  const slug = params?.slug;
  const views = useViewsLabel(slug ?? "");

  // blogPosts is sorted newest-first, so "prev" is the newer post and "next" the older one.
  const post = sortedBlogPosts.find(p => p.slug === slug);
  const currentIndex = blogPosts.findIndex(p => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex >= 0 && currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  // The article body is its own download. It is usually ready before the first render (the
  // app preloads it for the page being opened); otherwise it arrives a moment later.
  const [body, setBody] = useState(() => (slug ? getPostBody(slug) : undefined));
  useEffect(() => {
    if (!post) return;
    let current = true;
    setBody(getPostBody(post.slug));
    loadPostBody(post.slug).then(
      (text) => current && setBody(text),
      () => current && setBody(""),
    );
    return () => {
      current = false;
    };
  }, [post]);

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

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-6">The blog post you're looking for doesn't exist.</p>
            <Link href="/blog">
              <Button>Back to Blog</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const published = new Date(post.date);
  const publishedIso = [published.getFullYear(), published.getMonth() + 1, published.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");

  // Posts with a "## Frequently Asked Questions" section (### question / answer paragraphs)
  // also emit FAQPage schema, so AI search engines and Google can lift the answers directly.
  const faqs = extractFaqs(body ?? "");

  return (
    <>
      <SEO
        title={post.seoTitle ?? post.title}
        description={post.excerpt}
        keywords={`${post.category.toLowerCase()}, digitalization, business automation, Webimot blog`}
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
              "articleSection": post.category,
              "datePublished": publishedIso,
              "dateModified": publishedIso,
              "inLanguage": "en",
              "url": `https://webimot.com/blog/${post.slug}`,
              "mainEntityOfPage": `https://webimot.com/blog/${post.slug}`,
              "image": post.image ? `https://webimot.com${post.image.src}` : "https://webimot.com/og-image.png",
              "author": {
                "@type": "Person",
                "@id": "https://webimot.com/about#founder",
                "name": "Sia Ahmadi",
                "url": "https://webimot.com/sia-ahmadi",
              },
              "publisher": { "@id": "https://webimot.com/#organization" },
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://webimot.com/" },
                { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://webimot.com/blog" },
                { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://webimot.com/blog/${post.slug}` },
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
      <div className="min-h-screen flex flex-col">
        <Navigation />
        
        <main id="main-content" className="flex-1 min-w-0">
          <section className="relative py-16 md:py-24 overflow-hidden bg-[#020817]">
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/25 rounded-full blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-secondary/15 rounded-full blur-3xl animate-float-orb-2 pointer-events-none" />
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <BlogPostPagesLayer />
            <div className="container mx-auto px-6 relative z-10">
              <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 shrink-0" />
                Back to Blog
              </Link>
              <div className="max-w-4xl">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
                  <Badge variant="secondary" className="bg-white/20 text-white border-none">
                    {post.category}
                  </Badge>
                  <span className="text-sm text-white/80 flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="text-sm text-white/80 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                  {views && (
                    <span className="text-sm text-white/80 flex items-center gap-1" title={views.title} data-testid="text-post-views">
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      {views.text}
                    </span>
                  )}
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {post.title}
                </h1>
                <p className="text-lg text-white/90">
                  {post.excerpt}
                </p>
                <p className="mt-5 flex items-center gap-3 text-sm text-white/80" data-testid="text-blog-byline">
                  <img
                    src="/sia-ahmadi-480.webp"
                    alt=""
                    width={1200}
                    height={1600}
                    decoding="async"
                    className="h-9 w-9 flex-shrink-0 rounded-full border border-white/30 object-cover object-top"
                  />
                  <span>
                    By{" "}
                    <Link href="/sia-ahmadi" rel="author" className="font-semibold text-white underline underline-offset-4 hover:text-white/80">
                      Sia Ahmadi
                    </Link>
                    , founder of Webimot
                  </span>
                </p>
              </div>
            </div>
          </section>

          <section className="py-12 md:py-16">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-3 gap-12">
                <article className="lg:col-span-2 min-w-0">
                  {post.image && !post.image.titleCard && (
                    <figure className="mb-10">
                      <img
                        src={post.image.src}
                        srcSet={`${post.image.src.replace(/\.webp$/, "-800.webp")} 800w, ${post.image.src} 1600w`}
                        sizes="(min-width: 1024px) 760px, 100vw"
                        alt={post.image.alt}
                        width={1600}
                        height={900}
                        loading="eager"
                        decoding="async"
                        className="aspect-video w-full rounded-2xl border object-cover"
                        data-testid="img-blog-cover"
                      />
                      {post.image.credit && <figcaption className="mt-2 text-xs text-muted-foreground">{post.image.credit}</figcaption>}
                    </figure>
                  )}
                  <div 
                    className="prose prose-lg max-w-none dark:prose-invert
                      prose-headings:font-bold prose-headings:text-foreground
                      prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                      prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                      prose-p:text-muted-foreground prose-p:leading-relaxed
                      prose-li:text-muted-foreground
                      prose-strong:text-foreground
                      prose-ul:my-4 prose-ol:my-4
                      prose-table:my-6
                      prose-th:bg-muted prose-th:p-3 prose-th:text-left
                      prose-td:p-3 prose-td:border-b
                      [overflow-wrap:break-word]"
                    onClick={handleContentClick}
                    aria-busy={body === undefined}
                    dangerouslySetInnerHTML={{ __html: formatContent(withoutHiddenLinks(body ?? "")) }}
                  />

                  <AuthorBox />

                  <div className="mt-12 pt-8 border-t">
                    <div className="flex flex-col sm:flex-row gap-4 justify-between">
                      {prevPost ? (
                        <Link href={`/blog/${prevPost.slug}`} className="flex-1 min-w-0">
                          <Button variant="outline" className="w-full justify-start gap-2">
                            <ArrowLeft className="h-4 w-4 shrink-0" />
                            <span className="truncate">{prevPost.title}</span>
                          </Button>
                        </Link>
                      ) : <div className="flex-1" />}
                      {nextPost && (
                        <Link href={`/blog/${nextPost.slug}`} className="flex-1 min-w-0">
                          <Button variant="outline" className="w-full justify-end gap-2">
                            <span className="truncate">{nextPost.title}</span>
                            <ArrowRight className="h-4 w-4 shrink-0" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>

                <aside className="lg:col-span-1">
                  <div className="sticky top-24 space-y-6">
                    <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                      <CardContent className="pt-6">
                        <h3 className="font-bold text-lg mb-2">{OFFER.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {OFFER.short}
                        </p>
                        <Button
                          data-testid="button-blog-cta"
                          className="mb-3 h-auto w-full whitespace-normal py-2.5"
                          onClick={() => openModal()}
                        >
                          {OFFER.cta}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <a
                          href={WHATSAPP_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button data-testid="button-blog-whatsapp" variant="outline" className="w-full">
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Chat on WhatsApp
                          </Button>
                        </a>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <h3 className="font-bold text-lg mb-4">Related Articles</h3>
                        <div className="space-y-4">
                          {blogPosts
                            .filter(p => p.slug !== slug && p.category === post.category)
                            .slice(0, 3)
                            .map((relatedPost) => (
                              <Link 
                                key={relatedPost.slug} 
                                href={`/blog/${relatedPost.slug}`}
                                className="block group"
                              >
                                <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                                  {relatedPost.title}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">{relatedPost.date}</p>
                              </Link>
                            ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <h3 className="font-bold text-lg mb-4">Categories</h3>
                        <div className="flex flex-wrap gap-2">
                          {Array.from(new Set(blogPosts.map(p => p.category))).map((category) => (
                            <Badge
                              key={category}
                              variant={post.category === category ? "default" : "outline"}
                              className="cursor-pointer hover:bg-primary/10"
                              onClick={() => navigate(`/blog?category=${encodeURIComponent(category)}`)}
                            >
                              {category}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          <section className="relative py-16 md:py-24 bg-[#020817] overflow-hidden">
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <div className="container mx-auto px-6 text-center text-white relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Find out what to fix first.
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                {OFFER.short}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  data-testid="button-blog-footer-cta"
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90"
                  onClick={() => openModal()}
                >
                  {OFFER.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <Button
                    data-testid="button-blog-footer-whatsapp"
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Chat on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </section>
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

function formatContent(content: string): string {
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
      if (line.startsWith('| ')) {
        // Skip separator rows (| --- | --- |)
        // Dropped entirely (not left as a blank line), so the header row stays in the same table as the body rows.
        if (/^\|[\s\-:|]+\|$/.test(line.trim())) return null;
        const cells = line.split('|').filter(c => c.trim() !== '').map(c => `<td>${formatInlineMarkdown(escapeHtml(c.trim()))}</td>`).join('');
        return `<tr>${cells}</tr>`;
      }
      if (line.trim() === '') {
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

const LINK_CLASS = 'font-medium underline underline-offset-2 text-primary hover:text-primary/80';

function isInternalLink(href: string): boolean {
  return href.startsWith('/') || href.startsWith('#') || /^https?:\/\/(www\.)?(webimot|webimotagency)\.com(\/|$)/i.test(href);
}

function formatInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, href: string) => {
      if (isInternalLink(href)) {
        // Internal links: same tab, and strip the absolute domain so wouter can handle them.
        const path = href.replace(/^https?:\/\/(www\.)?(webimot|webimotagency)\.com/i, '') || '/';
        return `<a href="${path}" class="${LINK_CLASS}">${label}</a>`;
      }
      return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${LINK_CLASS}">${label}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
