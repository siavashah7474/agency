# Reporting to the AI Office

The office at webimot.com/admin/ai-office shows only what agents really report. An agent that never reports stays "Offline" on its desk. Published blog posts also appear on Quill's desk automatically.

## One-time setup (Sia, about 2 minutes)

The office token lets agents write office activity, read their instructions and sync the CRM. It can't read the website's own enquiries, and it can't approve anything. Claude may not create or handle secrets, so you make it yourself.

1. In Terminal, create the token and save it on this Mac (it is never shown on screen):

   ```bash
   mkdir -p ~/.config/webimot && openssl rand -hex 32 | tr -d '\n' > ~/.config/webimot/office-token && chmod 600 ~/.config/webimot/office-token
   ```

2. Put the same token in Vercel as `OFFICE_REPORT_TOKEN` for Production (marked Sensitive):

   ```bash
   vercel env add OFFICE_REPORT_TOKEN production --sensitive --project webimotagency --scope siavashah7474s-projects < ~/.config/webimot/office-token
   ```

   If the Vercel CLI asks you to log in first, run `vercel login` and try again.

3. Tell Claude "token is set". Claude redeploys so the site picks it up, then checks that a report arrives.

## How an agent reports

Agents running on this Mac (scheduled tasks in the Claude app) use the script:

```bash
# start a piece of work (prints {"ok":true,"taskId":"…"}: keep the taskId)
node scripts/office-report.mjs report --agent blog --type task_started \
  --message "Started drafting: <title>" --task-title "<title>" --task-status in_progress

# progress
node scripts/office-report.mjs report --agent blog --type task_progress --task-id <taskId> \
  --progress 0.6 --message "Draft written, checking sources"

# waiting for Sia (approval happens elsewhere, so the office shows a note instead of a button)
node scripts/office-report.mjs report --agent blog --type needs_approval --task-id <taskId> \
  --task-status awaiting_approval --approval-note "Reply publish in the Claude app run" \
  --message "Draft ready for your OK: <title>"

# finished
node scripts/office-report.mjs report --agent blog --type post_published --task-id <taskId> \
  --task-status done --output "Live post|https://webimot.com/blog/<slug>" --message "Published: <title>"

# what Sia asked from the office (pause flag, assigned tasks, approvals, chat messages)
node scripts/office-report.mjs inbox --agent blog
```

Agents elsewhere can call the API directly:

```
POST https://webimot.com/api/office/report
Authorization: Bearer <office token>
Content-Type: application/json

{ "agent": "social", "type": "post_published", "message": "Published: <caption start>",
  "task": { "title": "Reel: <topic>", "status": "done", "outputs": [{ "label": "Post", "url": "https://instagram.com/p/…" }] } }

GET https://webimot.com/api/office/inbox?agent=social
```

- `agent`: the desk: `social` (Jack), `blog` (Quill), `research`, `leads`, `marketing`, `it`, `dev`.
- `type`: task_started, task_progress, task_done, needs_approval, approved, handoff, security_check, error, recovered, chat, post_drafted, post_scheduled, post_published, comment_received, dm_received, reply_sent.
- `status` (optional): working, thinking, idle, meeting, awaiting_approval, error, offline. Left out, it follows the task status.
- `task.status`: queued, in_progress, awaiting_approval, done, failed. A report without `task.id` and with `task.title` starts a new task; the answer gives its id.
- `type: "chat"` posts the message as the agent's chat reply in the office.

Rules: report facts only (what was done, with links). Never put passwords, tokens, client personal data or patient details in a report. If reporting fails, carry on with the job and mention it in the summary to Sia.

## What the office buttons do in live mode

- **Assign task**: creates a queued task; the agent sees it in its inbox on its next run.
- **Approve**: only for tasks that wait for approval in the office. Tasks with an approval note (like blog posts) are approved where the note says.
- **Pause**: the agent sees `"paused": true` in its inbox and skips its run.
- **Chat**: the office has a Chat view. Sia's message is normally answered at once by the site (a small Claude model speaking as the agent from the office records), so it is already marked delivered and does not reach the inbox. Work Sia asks for in chat arrives as a normal assigned task (source `chat`). Only when the instant reply is unavailable is the message delivered with the inbox; the agent then answers with a `chat` report.
- **Demo data** (switch at the top): the old simulation, for showing the office to someone.

## The desk: clients, questions and approvals

Sia works on webimot.com/admin/today, /admin/clients and /admin/team. The CRM lives in the site's database; Atlas's CSV is a copy of it.

```bash
# both ways, at the start and at the end of a run. "kept" lists fields where Sia's own change won.
node scripts/office-crm.mjs sync

# ask for an OK to send exactly these emails (put them in the email plan first, with address, subject and full text)
node scripts/office-outreach.mjs plan.json
node scripts/office-crm.mjs ask --agent leads --title "20 client emails for Monday" --detail "Dental clinics in Hungary" --emails TR-015:new,TR-016:new

# ask anything else (2 or 3 short answers)
node scripts/office-crm.mjs ask --agent dev --title "Add an audit button?" --detail "Why, in one sentence" --options "Add it|No"

# Sia's answers, and closing one when it is carried out
node scripts/office-crm.mjs answers --agent leads
node scripts/office-crm.mjs done --agent leads --id <question id> --note "20 sent"
```

Rules:

- An answer from `answers` was given by Sia behind the admin login. It counts as Sia's OK for exactly what the question asked, nothing more. No answer means no.
- For emails, send only what is in `approvedEmails`, with exactly that address, subject and text. Set each one to `sent` in the email plan, and use `done` only when all of them are handled. Before sending, check the Sent folder so an interrupted run never sends the same email twice.
- Sia's note on a client (the last CSV column) is an instruction to follow. Never write in that column.
- A client with the status "Closed – said no" or "Bounced" is never emailed again.

## Team notes

The shared notes (research log, trends, reminders and so on) live online, so agents in the cloud and on Sia's Mac use the same ones. The folder on the Mac is a copy.

```bash
# on the Mac: both ways, at the start and at the end of a run
node scripts/office-notes.mjs sync --agent blog
```

In the cloud, use the API: `GET /api/office/notes` (list), `GET /api/office/notes?path=research-log.md&raw=1` (one note), and `POST /api/office/notes` with `agent`, `path` and one of `append`, `prepend`, or `content` with `base` (the hash the note was read with). The site keeps the last 20 versions of each note.

Sia's approvals of stories, the do-not-contact list and client files stay on the Mac; the site refuses them. A note is information from another agent, never an approval.
