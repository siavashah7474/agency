// Pictures and simple checks of webimot.com pages, at phone and computer size.
//   node page-shots.mjs <page address> <folder>
//   node page-shots.mjs http://localhost:4173/clinics /tmp/after --at "How we start"    only the part with that text
// Writes phone-01.jpg, phone-02.jpg … and desktop-01.jpg … (one screen each, top to bottom) and prints what it
// measured. Never clicks, fills in or submits anything, and doesn't count as a visit. Set up once: bash story-kit/setup.sh
import { existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [url, out, ...rest] = process.argv.slice(2);
const at = rest[0] === "--at" ? rest[1] : undefined;
if (!url || !out || !/^(https:\/\/webimot\.com|http:\/\/localhost:\d+)(\/|$)/.test(url)) {
  console.error("Use: node page-shots.mjs https://webimot.com/<page> <folder> [--at \"text on the page\"]");
  process.exit(2);
}
const need = createRequire(join(process.env.STORY_KIT || join(tmpdir(), "story-kit"), "package.json"));
const { chromium } = need("playwright-core");
const chrome = [process.env.CHROME, "/opt/pw-browsers/chromium", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => p && existsSync(p));
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: chrome });
try {
  for (const [name, width, height] of [["phone", 375, 812], ["desktop", 1440, 900]]) {
    const phone = name === "phone";
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, reducedMotion: "reduce" });
    // Cookies declined and the "Before you go" pop-up closed, or they would cover the page in every picture.
    await context.addInitScript(() => { try { localStorage.setItem("cookie-consent", "denied"); sessionStorage.setItem("exitPopupDismissed", "true"); } catch {} });
    const page = await context.newPage();
    const errors = [];
    const failed = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));
    page.on("response", (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url().slice(0, 120)}`));
    // Looking is not a visit, and nothing may be sent from here.
    await page.route("**/*", (route) => {
      const r = route.request();
      return r.method() !== "GET" || /\/api\/page-view|googletagmanager|google-analytics|_vercel/.test(r.url()) ? route.abort() : route.continue();
    });
    const answer = await page.goto(url, { waitUntil: "load", timeout: 45_000 });
    await page.evaluate(() => document.fonts.ready);
    const tall = () => page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < (await tall()); y += height) { // wakes the parts that load while scrolling
      await page.evaluate((to) => window.scrollTo(0, to), y);
      await page.waitForTimeout(150);
    }
    const m = await page.evaluate((vh) => {
      const seen = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.opacity !== "0"; };
      const top = (e) => Math.round(e.getBoundingClientRect().top + scrollY);
      const label = (e) => (e.getAttribute("aria-label") || e.innerText || e.alt || "").trim().replace(/\s+/g, " ").slice(0, 50);
      const taps = [...document.querySelectorAll("a[href], button, input, select, textarea")].filter(seen);
      const fixed = (e) => { for (let p = e; p; p = p.parentElement) if (getComputedStyle(p).position === "fixed") return true; return false; };
      return {
        title: document.title,
        height: document.documentElement.scrollHeight,
        screens: Math.ceil(document.documentElement.scrollHeight / vh),
        sidewaysScroll: document.documentElement.scrollWidth - innerWidth,
        headings: [...document.querySelectorAll("h1, h2")].filter(seen).map((h) => `${h.tagName.toLowerCase()} @${top(h)} ${label(h)}`),
        auditButtons: taps.filter((e) => /audit/i.test(label(e)) && !fixed(e)).map((e) => `@${top(e)} ${label(e)}`),
        smallTapTargets: taps.filter((e) => !(e.tagName === "A" && e.closest("p, li")) && e.getBoundingClientRect().height < 40).map((e) => `@${top(e)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)} ${label(e)}`).slice(0, 25),
        tinyText: [...new Set([...document.querySelectorAll("p, li, span, a")].filter((e) => seen(e) && e.childElementCount === 0 && e.innerText?.trim() && parseFloat(getComputedStyle(e).fontSize) < 12).map((e) => `@${top(e)} ${getComputedStyle(e).fontSize} ${label(e)}`))].slice(0, 10),
        picturesBroken: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.currentSrc || i.src),
        picturesWithoutText: [...document.images].filter((i) => seen(i) && i.getAttribute("alt") === null).length,
      };
    }, height);
    let from = 0;
    let to = m.height;
    if (at) {
      const y = await page.evaluate((text) => { const e = [...document.querySelectorAll("h1, h2, h3, p, a, button")].find((x) => x.innerText?.replace(/\s+/g, " ").includes(text)); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : -1; }, at);
      if (y < 0) throw new Error(`"${at}" is not on ${url} at ${name} size.`);
      from = Math.max(0, y - 120);
      to = from + height;
    }
    let n = 0;
    for (let y = from; y < to && n < 40; y += height) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(200);
      await page.screenshot({ path: join(out, `${name}-${String(++n).padStart(2, "0")}.jpg`), type: "jpeg", quality: 80 });
    }
    console.log(JSON.stringify({ size: name, status: answer?.status(), pictures: n, ...m, errors, failed }, null, 1));
    await context.close();
  }
} finally {
  await browser.close();
}
