// Makes a picture (or a short moving story) from a scene file.
//   node render.mjs scene.js out.png                    1080x1920 story
//   node render.mjs scene.js out.png --size post        1080x1350 feed post or carousel slide
//   node render.mjs scene.js out.webp --size cover      1600x900 blog cover (plus out-800.webp)
//   node render.mjs scene.js out.mp4 --seconds 6        moving story: the camera swings, objects float
// It stops with a message when text doesn't fit. Set up once: bash setup.sh
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const mods = process.env.STORY_KIT || join(tmpdir(), "story-kit");
const need = createRequire(join(mods, "package.json"));
const { chromium } = need("playwright-core");
const [scene, out, ...rest] = process.argv.slice(2);
const opt = (name, fallback) => (rest.includes(`--${name}`) ? rest[rest.indexOf(`--${name}`) + 1] : fallback);
const size = opt("size", "story");
const [width, height] = { story: [1080, 1920], post: [1080, 1350], cover: [1600, 900] }[size] ?? [];
if (!scene || !out || !width) throw new Error("Use: node render.mjs scene.js out.png [--size story|post|cover] [--seconds 6]");

const chrome = [process.env.CHROME, "/opt/pw-browsers/chromium", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => p && existsSync(p));
const css = [["inter", [500, 600, 700, 800]], ["space-grotesk", [700]]].flatMap(([f, ws]) => ws.map((w) => `@import url("${pathToFileURL(need.resolve(`@fontsource/${f}/${w}.css`))}");`)).join("\n");

const browser = await chromium.launch({ executablePath: chrome, args: ["--allow-file-access-from-files"] });
try {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(pathToFileURL(join(here, "story.html")).href);
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ path: resolve(scene) });
  await page.evaluate((s) => show(s), size);
  await page.evaluate(() => Promise.all(["700 80px 'Space Grotesk'", "500 30px Inter", "600 30px Inter", "700 30px Inter", "800 30px Inter"].map((f) => document.fonts.load(f))).then(() => document.fonts.ready));
  const wrong = [...errors, ...(await page.evaluate(() => problems()))];
  if (!(await page.evaluate(() => document.fonts.check("700 80px 'Space Grotesk'") && document.fonts.check("800 30px Inter")))) wrong.push("the fonts didn't load");
  if (wrong.length) throw new Error(`Fix the scene first:\n- ${wrong.join("\n- ")}`);
  if (/\.mp4$/.test(out)) {
    const seconds = Math.min(Number(opt("seconds", 6)), 15);
    const fps = 25;
    const dir = mkdtempSync(join(tmpdir(), "frames-"));
    for (let i = 0; i < seconds * fps; i++) {
      await page.evaluate((t) => at(t), i / (seconds * fps));
      await page.screenshot({ path: join(dir, `${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
    }
    const r = spawnSync(process.env.FFMPEG || "ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(dir, "%04d.jpg"), "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-c:a", "aac", "-movflags", "+faststart", out], { encoding: "utf8" });
    if (r.status !== 0) throw new Error(r.stderr || r.error?.message || "ffmpeg failed");
  } else if (/\.webp$/.test(out)) {
    const sharp = need("sharp");
    const png = await page.screenshot();
    writeFileSync(out, await sharp(png).webp({ quality: 84 }).toBuffer());
    if (size === "cover") writeFileSync(out.replace(/\.webp$/, "-800.webp"), await sharp(png).resize(800).webp({ quality: 82 }).toBuffer());
  } else await page.screenshot({ path: out });
  console.log(`${out} ${width}x${height}`);
} finally {
  await browser.close();
}
