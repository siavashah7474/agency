// Pages that no longer fit the positioning. They still open at their own address, but nothing links
// to them, search engines are asked not to list them and they are left out of the sitemap.
// `pages` maps each one to the page that covers its subject now. scripts/prerender.mjs reads the same file.
import hidden from "./hidden-pages.json";

const PAGES = hidden.pages as Record<string, string>;
const POSTS = new Set(hidden.posts);

export const isHiddenPost = (slug: string) => POSTS.has(slug);
export const isHiddenPath = (path: string) =>
  path in PAGES || (path.startsWith("/blog/") && POSTS.has(path.slice("/blog/".length)));

/** Article text without links to hidden pages: a hidden page's link goes to its successor, a hidden post's link becomes plain text. */
export function withoutHiddenLinks(markdown: string): string {
  return markdown.replace(/(?<!!)\[([^\]]+)\]\((?:https:\/\/webimot\.com)?(\/[a-z0-9/-]*)(#[a-z-]+)?\)/g, (all, text, path) => {
    if (path in PAGES) return `[${text}](${PAGES[path]})`;
    return isHiddenPath(path) ? text : all;
  });
}
