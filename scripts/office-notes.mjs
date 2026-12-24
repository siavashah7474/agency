#!/usr/bin/env node
// Keep the shared notes folder on Sia's Mac and the team notes on webimot.com the same.
//
//   node scripts/office-notes.mjs sync --agent blog      both ways: run it at the start and at the end of a run
//   node scripts/office-notes.mjs status                 what differs, without changing anything
//
// Only text notes the agents share travel. Client files (leads/), Sia's approvals, the do-not-contact
// list, drafts, images and scripts stay on the Mac. If a note changed on both sides, both changes are kept
// (a line-by-line merge). Notes are never deleted. The folder is ~/Documents/webimot-office (or --dir).
// The office token is read like in office-report.mjs and is never printed.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";

const [command, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i++) if (rest[i].startsWith("--")) args[rest[i].slice(2)] = rest[i + 1] && !rest[i + 1].startsWith("--") ? rest[++i] : "true";
const stop = (message, code = 1) => {
  console.error(`office-notes: ${message}`);
  process.exit(code);
};
const read = (p) => {
  try {
    return readFileSync(p, "utf8");
  } catch {
    return undefined;
  }
};
const token = process.env.OFFICE_REPORT_TOKEN?.trim() || read(join(homedir(), ".config", "webimot", "office-token"))?.trim();
if (!token) stop("no office token (set OFFICE_REPORT_TOKEN or create ~/.config/webimot/office-token).", 2);
const base = (process.env.OFFICE_URL || "https://webimot.com").replace(/\/$/, "");
const dir = args.dir || join(homedir(), "Documents", "webimot-office");
const memory = join(dir, ".notes-synced"); // each note as it was on both sides after the last sync
if (!existsSync(dir)) stop(`the notes folder ${dir} doesn't exist.`, 2);

// Notes in the folder itself, in social/ and in echo-output/. Nothing else.
const FOLDERS = ["", "social", "echo-output"];
// Never online: Sia's approvals of Jack's stories, who may not be emailed, and old client lists.
const MAC_ONLY = new Set(["social/approved-stories.md", "do-not-contact.md", "outreach-queue.md", "leads.md"]);
const shared = (path) => !MAC_ONLY.has(path) && /^[A-Za-z0-9][A-Za-z0-9_-]*(\/[A-Za-z0-9][A-Za-z0-9._-]*)?\.md$/.test(path) && FOLDERS.includes(path.includes("/") ? path.split("/")[0] : "");
const hash = (text) => createHash("sha256").update(text, "utf8").digest("hex").slice(0, 16);

async function call(path, body, retry = true) {
  let res;
  try {
    res = await send(path, body);
  } catch (err) {
    if (!retry) throw Object.assign(new Error("no connection to the website"), { offline: true });
    await new Promise((r) => setTimeout(r, 3000));
    return call(path, body, false);
  }
  const text = await res.text();
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status} ${text.slice(0, 300)}`), { status: res.status });
  return JSON.parse(text);
}
const send = (path, body) =>
  fetch(base + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20_000),
  });

/** Writes through a temporary file, and only if the note is still what we read before. */
function save(path, text, expected) {
  const file = join(dir, path);
  if (read(file) !== expected) throw new Error(`${path} changed on this Mac while syncing; it is left alone. Run sync again.`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(`${file}.tmp`, text);
  renameSync(`${file}.tmp`, file);
}
function remember(path, text) {
  const file = join(memory, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}
/** Both sides changed: keep the lines of both. */
function merge(mine, before, theirs) {
  const tmp = mkdtempSync(join(tmpdir(), "office-notes-"));
  try {
    const f = { a: join(tmp, "mine"), o: join(tmp, "before"), b: join(tmp, "theirs") };
    const nl = (t) => (t === "" || t.endsWith("\n") ? t : `${t}\n`);
    writeFileSync(f.a, nl(mine));
    writeFileSync(f.o, nl(before));
    writeFileSync(f.b, nl(theirs));
    return execFileSync("git", ["merge-file", "-p", "--union", f.a, f.o, f.b], { encoding: "utf8", maxBuffer: 50 * 1024 * 1024 });
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

async function syncNote(path, online, agent, dry) {
  const mine = read(join(dir, path));
  const before = read(join(memory, path));
  if (mine !== undefined && online && hash(mine) === online.hash) {
    if (!dry && before !== mine) remember(path, mine);
    return undefined;
  }
  if (mine === undefined && !online) return undefined;
  const localChanged = mine !== undefined && mine !== before;
  const onlineChanged = !!online && (before === undefined || online.hash !== hash(before));
  if (!localChanged && !onlineChanged) {
    if (mine !== undefined) return undefined;
    // The note is missing here but unchanged online: bring it back below.
  }
  const what = !online || (localChanged && !onlineChanged) ? "sent" : !localChanged ? "received" : "merged";
  if (dry) return what;

  if (what === "sent") {
    if (mine.trim() === "") return undefined;
    await call("/api/office/notes", { agent, path, content: mine, base: online?.hash ?? "" });
    remember(path, mine);
    return what;
  }
  const { content: theirs, hash: theirHash } = await call(`/api/office/notes?path=${encodeURIComponent(path)}`);
  if (what === "received") {
    save(path, theirs, mine);
    remember(path, theirs);
    return what;
  }
  const both = merge(mine, before ?? "", theirs);
  if (both !== theirs) await call("/api/office/notes", { agent, path, content: both, base: theirHash });
  save(path, both, mine);
  remember(path, both);
  return what;
}

async function sync(dry) {
  const agent = args.agent || "assistant";
  const paths = new Set();
  for (const folder of FOLDERS) {
    for (const name of existsSync(join(dir, folder)) ? readdirSync(join(dir, folder)) : []) {
      const path = folder ? `${folder}/${name}` : name;
      if (shared(path)) paths.add(path);
    }
  }
  const online = new Map((await call("/api/office/notes")).notes.filter((n) => shared(n.path)).map((n) => [n.path, n]));
  for (const p of online.keys()) paths.add(p);

  const result = { sent: [], received: [], merged: [], problems: [] };
  for (const path of [...paths].sort()) {
    for (let attempt = 1; ; attempt++) {
      try {
        const what = await syncNote(path, online.get(path), agent, dry);
        if (what) result[what].push(path);
        break;
      } catch (err) {
        // Someone wrote this note online a moment ago: look again, once or twice.
        if (err.status === 409 && attempt < 3) {
          const fresh = (await call("/api/office/notes")).notes.find((n) => n.path === path);
          if (fresh) online.set(path, fresh);
          continue;
        }
        if (err.offline) throw new Error(`no connection to the website; ${result.sent.length + result.received.length + result.merged.length} notes were synced before it dropped. Run sync again later: nothing is lost.`);
        result.problems.push(`${path}: ${err.message}`);
        break;
      }
    }
  }
  console.log(JSON.stringify({ notes: paths.size, ...result }, null, 1));
  if (result.problems.length) process.exit(1);
}

try {
  if (command === "sync") await sync(false);
  else if (command === "status") await sync(true);
  else stop("use sync or status.", 2);
} catch (err) {
  stop(err.message);
}
