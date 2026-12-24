#!/usr/bin/env node
// Keep Atlas's spreadsheet and the CRM on webimot.com the same, and ask Sia for an OK.
//
//   node scripts/office-crm.mjs sync                    both ways: run it at the start and at the end of a run
//   node scripts/office-crm.mjs ask --agent leads --title "20 client emails for Monday" \
//        --detail "Dental clinics in Hungary" --emails TR-015:new,TR-016:new
//   node scripts/office-crm.mjs ask --agent dev --title "Add an audit button?" --options "Add it|No"
//   node scripts/office-crm.mjs answers --agent leads   Sia's answers; approvedEmails is the exact text to send
//   node scripts/office-crm.mjs done --agent leads --id <question id> --note "20 sent"
//
// sync: changes made in the CSV since the last sync go to the website, then the CSV is rewritten
// with everything on the website. If Sia changed the same field on the website, Sia's value wins
// (it is listed as "kept"). Rows are never deleted. The CSV before each sync is kept as a backup.
//
// The CSV is ~/Documents/webimot-office/leads/webimot-crm.csv (or --file). The office token is read
// like in office-report.mjs and is never printed.

import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

const [command, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i++) if (rest[i].startsWith("--")) args[rest[i].slice(2)] = rest[i + 1] && !rest[i + 1].startsWith("--") ? rest[++i] : "true";

const stop = (message, code = 1) => {
  console.error(`office-crm: ${message}`);
  process.exit(code);
};
const read = (p) => {
  try {
    return readFileSync(p, "utf8").trim();
  } catch {
    return "";
  }
};
const token = process.env.OFFICE_REPORT_TOKEN?.trim() || read(join(homedir(), ".config", "webimot", "office-token"));
if (!token) stop("no office token (set OFFICE_REPORT_TOKEN or create ~/.config/webimot/office-token).", 2);
const base = (process.env.OFFICE_URL || "https://webimot.com").replace(/\/$/, "");

async function call(path, body) {
  const res = await fetch(base + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status} ${text.slice(0, 500)}`);
  return JSON.parse(text);
}

// Column in the CSV → name in the API.
const COLUMNS = [
  ["ID", "id"], ["Business", "business"], ["Segment", "segment"], ["Sector", "sector"], ["Country", "country"], ["City", "city"],
  ["Language", "language"], ["Website", "website"], ["Business email (published)", "email"], ["Where the email is published", "emailSource"],
  ["Company type checked", "companyCheck"], ["Fit (1-3)", "fit"], ["What Atlas saw", "seen"], ["Product to pitch", "pitch"], ["Status", "status"],
  ["First contact date", "firstContact"], ["Last contact date", "lastContact"], ["Follow-ups sent", "followUps"], ["Next step", "nextStep"],
  ["Next follow-up date", "nextFollowUp"], ["Email subject", "subject"], ["Notes / replies", "notes"], ["Source batch", "batch"],
  ["Sia's note (read only)", "siaNote"],
];

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else cell += c;
  }
  if (quoted) throw new Error("the CSV has a quote that never closes.");
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const cellOut = (v) => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const value = (v) => (v === null || v === undefined ? "" : String(v));

function readClients(file) {
  const [head, ...rows] = parseCsv(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  const unknown = head.filter((h) => !COLUMNS.some(([name]) => name === h));
  if (unknown.length) throw new Error(`unknown columns in the CSV: ${unknown.join(", ")}. Nothing was changed.`);
  const missing = COLUMNS.filter(([name, key]) => key !== "siaNote" && !head.includes(name));
  if (missing.length) throw new Error(`missing columns in the CSV: ${missing.map(([n]) => n).join(", ")}. Nothing was changed.`);
  const seen = new Set();
  return rows.map((cells, i) => {
    if (cells.length !== head.length) throw new Error(`row ${i + 2} has ${cells.length} cells instead of ${head.length}. Nothing was changed.`);
    const c = Object.fromEntries(COLUMNS.map(([name, key]) => [key, head.includes(name) ? cells[head.indexOf(name)].trim() : ""]));
    if (!c.id) throw new Error(`row ${i + 2} has no ID. Nothing was changed.`);
    if (seen.has(c.id)) throw new Error(`the ID ${c.id} is used twice. Nothing was changed.`);
    seen.add(c.id);
    return c;
  });
}

async function sync() {
  const file = args.file || join(homedir(), "Documents", "webimot-office", "leads", "webimot-crm.csv");
  const memoryFile = join(dirname(file), ".webimot-crm.synced.json"); // what both sides looked like after the last sync
  const before = existsSync(file) ? readFileSync(file, "utf8") : "";
  const local = before ? readClients(file) : [];
  const memory = existsSync(memoryFile) ? JSON.parse(readFileSync(memoryFile, "utf8")) : { at: undefined, clients: {} };

  // Only what changed here since the last sync. Without a last sync, the website decides about
  // clients it already has.
  const known = memory.at ? null : new Set((await call("/api/office/crm")).clients.map((c) => c.id));
  const changes = [];
  for (const c of local) {
    const old = memory.clients[c.id];
    if (!old && known?.has(c.id)) continue;
    const { id, siaNote: _readOnly, ...fields } = c;
    const changed = old ? Object.fromEntries(Object.entries(fields).filter(([k, v]) => v !== value(old[k]))) : fields;
    if (Object.keys(changed).length) changes.push({ id, ...changed });
  }

  const batches = [[]]; // the server takes at most 20 kB a request
  for (const item of changes) {
    const next = [...batches.at(-1), item];
    if (batches.at(-1).length && Buffer.byteLength(JSON.stringify({ since: memory.at, items: next })) > 18_000) batches.push([item]);
    else batches[batches.length - 1] = next;
  }
  const kept = [];
  for (const items of batches.filter((b) => b.length)) kept.push(...(await call("/api/office/crm", { since: memory.at, items })).kept);

  const { at, clients } = await call("/api/office/crm");
  const rows = clients.map((c) => Object.fromEntries(COLUMNS.map(([, key]) => [key, value(c[key])])));
  const order = new Map(local.map((c, i) => [c.id, i]));
  rows.sort((a, b) => (order.get(a.id) ?? 1e9) - (order.get(b.id) ?? 1e9)); // keep the spreadsheet's own order
  const lost = local.filter((c) => !rows.some((r) => r.id === c.id));
  if (lost.length) throw new Error(`${lost.length} clients didn't arrive on the website (${lost.slice(0, 5).map((c) => c.id).join(", ")}). The CSV is unchanged.`);
  if ((existsSync(file) ? readFileSync(file, "utf8") : "") !== before) throw new Error("the CSV changed while syncing. It is unchanged by this sync; run it again.");

  if (before) writeFileSync(join(dirname(file), ".webimot-crm.backup.csv"), before);
  const eol = before.includes("\r\n") ? "\r\n" : "\n";
  const csv = [COLUMNS.map(([name]) => name), ...rows.map((r) => COLUMNS.map(([, key]) => r[key]))].map((r) => r.map(cellOut).join(",")).join(eol) + eol;
  writeFileSync(`${file}.tmp`, csv);
  renameSync(`${file}.tmp`, file);
  writeFileSync(memoryFile, JSON.stringify({ at, clients: Object.fromEntries(rows.map((r) => [r.id, r])) }));

  const fromSite = rows.filter((r) => { const o = local.find((c) => c.id === r.id); return !o || Object.keys(r).some((k) => r[k] !== o[k]); }).map((r) => r.id);
  console.log(JSON.stringify({ clients: rows.length, sentToWebsite: changes.length, changedInCsv: fromSite, kept }, null, 1));
}

try {
  if (command === "sync") await sync();
  else if (command === "ask") {
    if (!args.agent || !args.title) stop("ask needs --agent and --title.", 2);
    console.log(JSON.stringify(await call("/api/office/ask", {
      agent: args.agent, title: args.title, detail: args.detail,
      options: args.options?.split("|").map((o) => o.trim()),
      emailIds: args.emails?.split(",").map((e) => e.trim()).filter(Boolean),
    })));
  } else if (command === "answers") {
    if (!args.agent) stop("answers needs --agent.", 2);
    console.log(JSON.stringify(await call(`/api/office/answers?agent=${encodeURIComponent(args.agent)}`), null, 1));
  } else if (command === "done") {
    if (!args.agent || !args.id) stop("done needs --agent and --id.", 2);
    console.log(JSON.stringify(await call("/api/office/ask-done", { agent: args.agent, id: args.id, note: args.note })));
  } else stop("use sync, ask, answers or done.", 2);
} catch (err) {
  stop(err.message);
}
