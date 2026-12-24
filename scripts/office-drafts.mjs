#!/usr/bin/env node
// Drafts that wait for Sia's OK on webimot.com/admin/today, for the agents on Sia's Mac.
//   node scripts/office-drafts.mjs list --agent blog
//   node scripts/office-drafts.mjs take --agent blog --id <id> --out <folder>
//       hands out an approved draft ONCE: writes draft.json (the exact copy Sia approved), body.md and its files
//   node scripts/office-drafts.mjs published --agent blog --id <id> --result https://webimot.com/blog/<slug>
//   node scripts/office-drafts.mjs not-published --agent blog --id <id> --result "<what went wrong>"
// The office token is read like in office-report.mjs and is never printed.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const [cmd, ...args] = process.argv.slice(2);
const opt = (name) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
const stop = (text, code = 1) => {
  console.error(`office-drafts: ${text}`);
  process.exit(code);
};
const read = (path) => {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return undefined;
  }
};
const site = (process.env.OFFICE_URL || "https://webimot.com").replace(/\/$/, "");
const token = process.env.OFFICE_REPORT_TOKEN?.trim() || read(join(homedir(), ".config", "webimot", "office-token"))?.trim();
const agent = opt("agent");
const id = opt("id");
if (!token) stop("no office token (set OFFICE_REPORT_TOKEN or create ~/.config/webimot/office-token).", 2);
if (!agent || !["list", "take", "published", "not-published"].includes(cmd)) stop("use list, take, published or not-published, with --agent.");
if (cmd !== "list" && !id) stop("--id is missing.");
if (cmd === "take" && !opt("out")) stop("--out <folder> is missing.");
if (/published/.test(cmd) && !opt("result")) stop("--result is missing.");

async function call(path, body) {
  const r = await fetch(`${site}/api/office/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  }).catch((e) => stop(`no answer from the website (${e.cause?.code || e.name}). Try again when there is internet.`, 3));
  const json = await r.json().catch(() => ({}));
  if (!r.ok) stop(json.message || `the website answered ${r.status}.`);
  return json;
}

if (cmd === "list") console.log(JSON.stringify(await call(`items?agent=${encodeURIComponent(agent)}`), null, 1));
else if (cmd === "take") {
  const out = opt("out");
  mkdirSync(out, { recursive: true });
  const draft = await call("item-claim", { agent, id });
  // Written down first: the website hands this copy out only once.
  writeFileSync(join(out, "draft.json"), JSON.stringify(draft, null, 1));
  writeFileSync(join(out, "body.md"), draft.body);
  for (const f of draft.files) {
    const bytes = Buffer.from(await (await fetch(`${site}/api/files/${f.id}`, { signal: AbortSignal.timeout(120_000) })).arrayBuffer());
    if (createHash("sha256").update(bytes).digest("hex") !== f.sha256) stop(`the file ${f.id} is not the one Sia approved. Don't publish; report not-published.`);
    writeFileSync(join(out, f.id), bytes);
  }
  console.log(JSON.stringify({ ...draft, body: `${draft.body.length} characters, in body.md`, folder: out }, null, 1));
} else {
  await call("item-done", { agent, id, result: opt("result"), failed: cmd === "not-published" });
  console.log(JSON.stringify({ ok: true }));
}
