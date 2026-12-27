// One blog post in English, Dutch and Turkish, written as one text (the form is in quill.md).
//   node docs/agents/cloud/blog-post.mjs check post.md            Quill: is it complete, and do the three versions match?
//   node docs/agents/cloud/blog-post.mjs add taken.json <site>    release job: puts an approved post in the site's files
// `check` stops at "Fix" lines. "Look at" lines can be right: read each one in the text and decide.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";

// The categories the site has in all three languages (client/src/data/blogData.ts).
const CATEGORIES = ["AI Automation", "Business Automation", "Business Strategy", "Paid Advertising", "Reputation Management", "SEO", "Social Media"];
const LANGS = {
  en: { name: "English", needs: ["Slug", "SEO title", "Excerpt", "Category", "Read time"], faq: "## Frequently Asked Questions", short: "## Key takeaways" },
  nl: { name: "Dutch", mark: "=== Nederlands ===", needs: ["Title", "SEO title", "Excerpt"], faq: "## Veelgestelde vragen", short: "## Kort samengevat" },
  tr: { name: "Turkish", mark: "=== Türkçe ===", needs: ["Title", "SEO title", "Excerpt"], faq: "## Sık sorulan sorular", short: "## Kısaca" },
};
const SLIPS = {
  nl: [/(?<!\p{L})(jij|jou|jouw|jullie)(?!\p{L})/giu, /(?<!\p{L})(the|and|with|your|you|from|this|that|which|booking|enquiry|enquiries)(?!\p{L})/giu],
  tr: [/(?<!\p{L})(sen|senin|sana|seni)(?!\p{L})/giu, /(?<!\p{L})(the|and|with|your|you|for|from|this|that|which|booking|enquiry|lead|leads)(?!\p{L})/giu, /(?<!\p{L})yapay zeka/giu],
};

/** "Name: value" lines, then ---, then the text. */
function part(text) {
  const [, head = "", body = ""] = text.trim().match(/^([\s\S]*?)\n---[ \t]*\n([\s\S]*)$/) ?? [];
  const lines = Object.fromEntries([...head.matchAll(/^([A-Za-z ]+):[ \t]*(.+?)[ \t]*$/gm)].map((m) => [m[1], m[2]]));
  return { lines, body: body.trim() };
}
function read(text) {
  const [en, ...rest] = text.replace(/\r/g, "").split(/^(?==== )/m);
  const post = { en: part(en) };
  for (const lang of ["nl", "tr"]) {
    const found = rest.find((r) => r.startsWith(LANGS[lang].mark));
    if (found) post[lang] = part(found.slice(LANGS[lang].mark.length));
  }
  return post;
}

const all = (text, re) => [...text.matchAll(re)].map((m) => m[1] ?? m[0]);
const shape = (body) => ({
  headings: all(body, /^(#{1,6}) /gm).join(" "),
  "list lines": all(body, /^\s*(?:[-*]|\d+\.) /gm).length,
  "table rows": all(body, /^\|.*\|\s*$/gm).length,
  "pictures": all(body, /!\[[^\]]*\]\(([^)\s]+)/g).length,
});
const links = (body) => all(body, /(?<!!)\[[^\]]*\]\(([^)\s]+)/g).map((l) => l.replace(/([?&])hl=[a-z-]+&?/i, "$1").replace(/[?&]$/, "")).sort();
const numbers = (body) => new Set(all(body.replace(/\]\([^)]*\)/g, "]"), /\d+(?:[.,:]\d+)*/g).map((n) => n.replace(/[.,:]/g, "")));
const minus = (a, b) => { const left = [...b]; return a.filter((x) => { const i = left.indexOf(x); if (i < 0) return true; left.splice(i, 1); return false; }); };

function check(text) {
  const fix = [], look = [], post = read(text);
  if (text.length > 60_000) fix.push(`the whole text has ${text.length} characters; the office takes 60,000`);
  for (const [lang, L] of Object.entries(LANGS)) {
    const p = post[lang];
    if (!p) { fix.push(`${L.name} is missing (its part starts with ${L.mark})`); continue; }
    for (const n of L.needs) if (!p.lines[n]) fix.push(`${L.name}: the line "${n}:" is missing`);
    if (!p.body) { fix.push(`${L.name}: no text after ---`); continue; }
    for (const [n, max] of [["SEO title", 60], ["Excerpt", 160]]) if ((p.lines[n]?.length ?? 0) > max) fix.push(`${L.name}: "${n}" has ${p.lines[n].length} characters, at most ${max}`);
    if (/^# /m.test(p.body)) fix.push(`${L.name}: take the title out of the text`);
    for (const h of [L.faq, L.short]) if (!p.body.split("\n").includes(h)) fix.push(`${L.name}: the heading "${h}" is missing or written differently`);
    for (const re of SLIPS[lang] ?? []) for (const m of p.body.replace(/\]\([^)]*\)/g, "]").matchAll(re)) look.push(`${L.name}: "${m[0]}" in "…${m.input.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\n/g, " ")}…"`);
    if (lang === "en" || !post.en.body) continue;
    const a = shape(post.en.body), b = shape(p.body);
    for (const k of Object.keys(a)) if (a[k] !== b[k]) fix.push(`${L.name}: ${k} differ from English (English ${a[k]}, ${L.name} ${b[k]})`);
    const gone = minus(links(post.en.body), links(p.body)), extra = minus(links(p.body), links(post.en.body));
    // Links on our own site stay the same (the site adds /nl and /tr itself); a source may have a page in the language.
    const own = (l) => /^(\/|#|https:\/\/(www\.)?webimot\.com)/.test(l);
    for (const [list, what] of [[gone, "links missing"], [extra, "links that English doesn't have"]]) {
      if (list.some(own)) fix.push(`${L.name}: ${what}: ${list.filter(own).join(", ")}`);
      if (!list.every(own)) look.push(`${L.name}: ${what}: ${list.filter((l) => !own(l)).join(", ")}`);
    }
    const n1 = numbers(post.en.body), n2 = numbers(p.body);
    const n = [...[...n1].filter((x) => !n2.has(x)).map((x) => `${x} only in English`), ...[...n2].filter((x) => !n1.has(x)).map((x) => `${x} only in ${L.name}`)];
    if (n.length) look.push(`${L.name}: numbers ${n.join(", ")}`);
  }
  const { Slug: slug, Category: category, "Read time": time } = post.en.lines;
  if (slug && !/^[a-z0-9]+(-[a-z0-9]+)+$/.test(slug)) fix.push("Slug: only small letters, digits and dashes");
  if (category && !CATEGORIES.includes(category)) fix.push(`Category: use one of ${CATEGORIES.join(", ")}`);
  if (time && !/^\d+ min read$/.test(time)) fix.push('Read time: like "6 min read"');
  return { post, fix, look };
}

/** Puts `text` right after the line that starts the list, so the newest post comes first. */
function insert(file, start, text) {
  const old = readFileSync(file, "utf8"), at = old.indexOf(start);
  if (at < 0) throw new Error(`${file}: "${start}" not found`);
  writeFileSync(file, old.slice(0, at + start.length) + text + old.slice(at + start.length));
}
const entry = (values, pad) => Object.entries(values).filter(([, v]) => v !== undefined).map(([k, v]) => `${pad}${k}: ${typeof v === "object" ? `{\n${entry(v, pad + "  ")}\n${pad}}` : JSON.stringify(v)},`).join("\n");

async function add(taken, site) {
  const { title, body, files = [] } = JSON.parse(readFileSync(taken, "utf8"));
  const { post, fix } = check(body ?? "");
  // A draft from before 28 Dec 2026 is English only and stays that way.
  const langs = post.nl || post.tr ? ["en", "nl", "tr"] : ["en"];
  const wrong = langs.length === 3 ? fix : LANGS.en.needs.filter((n) => !post.en.lines[n]).map((n) => `the line "${n}:" is missing`);
  if (!title || !post.en.body) wrong.push("no title or no text");
  if (files.length !== langs.length) wrong.push(`${files.length} covers for ${langs.length} languages`);
  if (files.some((f) => !f.alt)) wrong.push("a cover has no description (alt)");
  const at = (...p) => join(resolve(site), ...p), data = "client/src/data/blog", slug = post.en.lines.Slug;
  const routesFile = at("client/src/i18n/translated-routes.json");
  if (!wrong.length && existsSync(at(data, "posts", `${slug}.ts`))) wrong.push(`the address ${slug} is already used`);
  if (wrong.length) throw new Error(`Nothing was changed.\n- ${wrong.join("\n- ")}`);

  // The pictures first: when one can't be fetched, no text has been written yet.
  const sharp = createRequire(at("package.json"))("sharp");
  const covers = files.map((f, i) => {
    // curl, not fetch: the cloud environment signs in to webimot.com on this route.
    const r = spawnSync("curl", ["-sSL", "--fail", new URL(f.url, "https://webimot.com").href], { maxBuffer: 50e6 });
    if (r.status !== 0) throw new Error(`Nothing was changed. The ${LANGS[langs[i]].name} cover can't be fetched: ${r.stderr}`);
    return r.stdout;
  });
  for (const [i, lang] of langs.entries()) {
    const out = at("client/public/blog", lang === "en" ? "" : lang, `${slug}-hero.webp`);
    mkdirSync(dirname(out), { recursive: true });
    const { width, height } = await sharp(covers[i]).metadata();
    if (width !== 1600 || height !== 900) throw new Error(`The ${LANGS[lang].name} cover is ${width}x${height}, not 1600x900. Start again with a clean folder.`);
    writeFileSync(out, covers[i]);
    await sharp(covers[i]).resize(800).webp({ quality: 82 }).toFile(out.replace(/\.webp$/, "-800.webp"));
  }

  const code = (t) => t.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  for (const lang of langs) {
    const [folder, page, list] = lang === "en" ? ["posts", "/blog", "../index.ts"] : [lang, `/${lang}/blog`, `../index.${lang}.ts`];
    writeFileSync(at(data, folder, `${slug}.ts`), `// Article body (markdown) for ${page}/${slug}. Title${lang === "en" ? ", date" : ""} and excerpt live in ${list}.\nexport default \`\n${code(post[lang].body)}\n\`;\n`);
    if (lang === "en") continue;
    const l = post[lang].lines;
    insert(at(data, `index.${lang}.ts`), "export const postTexts: Record<string, PostText> = {", `\n  ${JSON.stringify(slug)}: {\n${entry({ title: l.Title, seoTitle: l["SEO title"], excerpt: l.Excerpt, alt: files[langs.indexOf(lang)].alt }, "    ")}\n  },`);
  }
  const l = post.en.lines, date = new Date().toLocaleDateString("en-US", { timeZone: "Europe/Amsterdam", month: "short", day: "numeric", year: "numeric" });
  const image = { src: `/blog/${slug}-hero.webp`, alt: files[0].alt, credit: "Illustration: Webimot", hasText: langs.length === 3 || undefined };
  if (image.hasText === undefined) delete image.hasText;
  insert(at(data, "index.ts"), "export const blogPosts: BlogPost[] = [", `\n  {\n${entry({ slug, title, seoTitle: l["SEO title"], excerpt: l.Excerpt, category: l.Category, date, readTime: l["Read time"], image }, "    ")}\n  },`);
  if (langs.length === 3) {
    const routes = JSON.parse(readFileSync(routesFile, "utf8"));
    for (const lang of ["nl", "tr"]) routes[lang].splice(routes[lang].indexOf("/blog") + 1, 0, `/blog/${slug}`);
    writeFileSync(routesFile, JSON.stringify(routes, null, 2) + "\n");
  }
  console.log(langs.map((lang) => `${lang === "en" ? "" : `/${lang}`}/blog/${slug}`).join("\n"));
}

const [job, file, site] = process.argv.slice(2);
if (job === "check" && file) {
  const { post, fix, look } = check(readFileSync(file, "utf8"));
  for (const x of fix) console.log(`Fix: ${x}`);
  for (const x of look) console.log(`Look at: ${x}`);
  console.log(`Words: ${Object.entries(post).map(([k, p]) => `${LANGS[k].name} ${p.body.split(/\s+/).filter(Boolean).length}`).join(", ")}`);
  console.log(fix.length ? "Not ready yet." : "Ready to send.");
  process.exitCode = fix.length ? 1 : 0;
} else if (job === "add" && file && site) {
  await add(file, site).catch((e) => { console.error(e.message); process.exitCode = 1; });
} else {
  console.error("Use: node blog-post.mjs check post.md | add taken.json <site folder>");
  process.exitCode = 1;
}
