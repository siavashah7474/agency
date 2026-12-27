// Blog data. The list of posts (title, date, excerpt…) is in ./blog/index.ts and ships with
// the blog pages; each article body is its own file in ./blog/posts/ and is downloaded only
// when that article is opened. Dutch and Turkish have the same shape: ./blog/index.nl.ts and ./blog/nl/.
import type { SiteLang } from "@/i18n/useDigital";
import { blogPosts, type BlogPost, type PostText } from "./blog/index";
import { postTexts as nl } from "./blog/index.nl";
import { postTexts as tr } from "./blog/index.tr";

export { blogPosts, type BlogPost };

/** Blog posts sorted newest first (dates are strings like "Oct 30, 2025"). */
export const sortedBlogPosts: BlogPost[] = [...blogPosts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

const TEXTS: Record<Exclude<SiteLang, "en">, Record<string, PostText>> = { nl, tr };
const CREDIT = { nl: ["Illustratie: Webimot", " (gemaakt met AI)"], tr: ["Görsel: Webimot", " (yapay zekâ ile hazırlandı)"] };

function translate(post: BlogPost, text: PostText, lang: "nl" | "tr"): BlogPost {
  const { image } = post;
  return {
    ...post,
    title: text.title,
    seoTitle: text.seoTitle,
    excerpt: text.excerpt,
    image: image && {
      ...image,
      src: image.titleCard || image.hasText ? image.src.replace("/blog/", `/blog/${lang}/`) : image.src,
      alt: text.alt ?? text.title,
      credit: image.credit && CREDIT[lang][0] + (image.credit.includes("AI-generated") ? CREDIT[lang][1] : ""),
    },
  };
}

const lists: Partial<Record<SiteLang, BlogPost[]>> = { en: sortedBlogPosts };
/** The posts that exist in a language, newest first. Category and date stay as in English: show them with the functions below. */
export function postsIn(lang: SiteLang): BlogPost[] {
  return (lists[lang] ??= sortedBlogPosts.flatMap((p) => {
    const text = lang !== "en" && TEXTS[lang][p.slug];
    return text ? [translate(p, text, lang)] : [];
  }));
}

const CATEGORIES: Record<string, [nl: string, tr: string]> = {
  "AI Automation": ["AI-automatisering", "Yapay zekâ otomasyonu"],
  "Business Automation": ["Bedrijfsautomatisering", "İş otomasyonu"],
  "Business Strategy": ["Strategie", "İş stratejisi"],
  "Paid Advertising": ["Online adverteren", "Dijital reklam"],
  "Reputation Management": ["Reviews en reputatie", "İtibar yönetimi"],
  "Social Media": ["Social media", "Sosyal medya"],
};
export const categoryName = (category: string, lang: SiteLang): string =>
  lang === "en" ? category : CATEGORIES[category]?.[lang === "nl" ? 0 : 1] ?? category;

const MONTHS = {
  nl: ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"],
  tr: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
};
/** "Dec 24, 2026" → "24 dec 2026". */
export function postDate(date: string, lang: SiteLang): string {
  if (lang === "en") return date;
  const d = new Date(date);
  return `${d.getDate()} ${MONTHS[lang][d.getMonth()]} ${d.getFullYear()}`;
}
/** "6 min read" → "6 min leestijd". */
export const readTimeIn = (readTime: string, lang: SiteLang): string =>
  lang === "en" ? readTime : readTime.replace(/ min read$/, lang === "nl" ? " min leestijd" : " dk okuma");

const bodyLoaders = import.meta.glob<string>(["./blog/posts/*.ts", "./blog/nl/*.ts", "./blog/tr/*.ts"], { import: "default" });
const bodies = new Map<string, string>();
const pending = new Map<string, Promise<string>>();
const fileOf = (slug: string, lang: SiteLang) => `./blog/${lang === "en" ? "posts" : lang}/${slug}.ts`;

/** The article body if it has already been downloaded. */
export const getPostBody = (slug: string, lang: SiteLang = "en"): string | undefined => bodies.get(fileOf(slug, lang));

/** Downloads one article body (once). Rejects if the post has no body file in that language. */
export function loadPostBody(slug: string, lang: SiteLang = "en"): Promise<string> {
  const file = fileOf(slug, lang);
  const ready = bodies.get(file);
  if (ready !== undefined) return Promise.resolve(ready);
  let job = pending.get(file);
  if (!job) {
    const load = bodyLoaders[file];
    job = load
      ? load().then((body) => {
          bodies.set(file, body);
          return body;
        })
      : Promise.reject(new Error(`No article body: ${file}`));
    pending.set(file, job);
  }
  return job;
}
