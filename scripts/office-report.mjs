#!/usr/bin/env node
// Report to the Webimot AI Office, or read what Sia asked an agent to do.
//
//   node scripts/office-report.mjs report --agent blog --type task_started \
//     --message "Started drafting: <title>" --task-title "<title>" --task-status in_progress
//   node scripts/office-report.mjs report --agent blog --type needs_approval --task-id <id> \
//     --task-status awaiting_approval --message "Draft ready: <title>" \
//     --approval-note "Reply publish in the Claude app run" --output "Draft email|"
//   node scripts/office-report.mjs inbox --agent blog
//
// The office token is read from OFFICE_REPORT_TOKEN or ~/.config/webimot/office-token and is
// never printed. Reporting is best effort: if it fails, the agent carries on with its job.

import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const [command, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i++) {
  const key = rest[i];
  if (!key.startsWith("--")) continue;
  const value = rest[i + 1] && !rest[i + 1].startsWith("--") ? rest[++i] : "true";
  if (key === "--output") (args.output ??= []).push(value);
  else args[key.slice(2)] = value;
}

function token() {
  if (process.env.OFFICE_REPORT_TOKEN) return process.env.OFFICE_REPORT_TOKEN.trim();
  try {
    return readFileSync(join(homedir(), ".config", "webimot", "office-token"), "utf8").trim();
  } catch {
    return "";
  }
}

const base = (process.env.OFFICE_URL || "https://webimot.com").replace(/\/$/, "");
const auth = token();
if (!auth) {
  console.error("office-report: no office token (set OFFICE_REPORT_TOKEN or create ~/.config/webimot/office-token). Skipping.");
  process.exit(2);
}
if (!args.agent) {
  console.error("office-report: --agent is required (e.g. blog, social, it).");
  process.exit(2);
}

async function main() {
  let res;
  if (command === "inbox") {
    res = await fetch(`${base}/api/office/inbox?agent=${encodeURIComponent(args.agent)}`, {
      headers: { Authorization: `Bearer ${auth}` },
    });
  } else if (command === "report") {
    const hasTask = ["task-id", "task-title", "task-status", "progress", "task-brief", "approval-note"].some((k) => args[k]) || args.output;
    const body = {
      agent: args.agent,
      type: args.type,
      message: args.message,
      status: args.status,
      task: hasTask
        ? {
            id: args["task-id"],
            title: args["task-title"],
            brief: args["task-brief"],
            status: args["task-status"],
            progress: args.progress !== undefined ? Number(args.progress) : undefined,
            approvalNote: args["approval-note"],
            outputs: args.output?.map((o) => {
              const [label, url] = o.split("|");
              return { label, url: url || undefined };
            }),
          }
        : undefined,
    };
    res = await fetch(`${base}/api/office/report`, {
      method: "POST",
      headers: { Authorization: `Bearer ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } else {
    console.error("office-report: use `report` or `inbox`.");
    process.exit(2);
  }
  const text = await res.text();
  if (!res.ok) {
    console.error(`office-report: HTTP ${res.status} ${text}`);
    process.exit(1);
  }
  console.log(text);
}

main().catch((err) => {
  console.error(`office-report: ${err.message}`);
  process.exit(1);
});
