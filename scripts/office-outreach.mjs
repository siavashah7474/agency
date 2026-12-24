#!/usr/bin/env node
// Put Atlas's email plan on the AI Office calendar.
//
//   node scripts/office-outreach.mjs plan.json
//
// plan.json is a list of { id, sendAt (ISO with offset), tz (IANA), kind: "new"|"followup",
// business, country, email, language, subject, note, body,
// status: planned|waiting_ok|scheduled|sent|skipped|cancelled, clientId? (CRM ID; default: id before ":") }.
// The same id updates the same email.
// The token is read like office-report.mjs and is never printed.

import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const file = process.argv[2];
if (!file) {
  console.error("office-outreach: give a JSON file.");
  process.exit(2);
}
const read = (p) => {
  try {
    return readFileSync(p, "utf8").trim();
  } catch {
    return "";
  }
};
const token = process.env.OFFICE_REPORT_TOKEN?.trim() || read(join(homedir(), ".config", "webimot", "office-token"));
if (!token) {
  console.error("office-outreach: no office token. Skipping.");
  process.exit(2);
}
const base = (process.env.OFFICE_URL || "https://webimot.com").replace(/\/$/, "");
const items = JSON.parse(readFileSync(file, "utf8"));

// The server takes at most 20 kB a request.
const batches = [[]];
for (const item of items) {
  const next = [...batches.at(-1), item];
  if (batches.at(-1).length && Buffer.byteLength(JSON.stringify({ items: next })) > 18_000) batches.push([item]);
  else batches[batches.length - 1] = next;
}
let saved = 0;
for (const batch of batches.filter((b) => b.length)) {
  const res = await fetch(`${base}/api/office/outreach`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ items: batch }),
  });
  const text = await res.text();
  if (!res.ok) {
    console.error(`office-outreach: HTTP ${res.status} ${text} (${saved} of ${items.length} saved)`);
    process.exit(1);
  }
  saved += JSON.parse(text).saved;
}
console.log(`office-outreach: ${saved} of ${items.length} emails saved.`);
