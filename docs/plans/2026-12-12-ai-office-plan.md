# AI Office: plan (draft for approval)

Status: plan only. No code has been written.

## What webimot.com runs on today (checked in the repo)

- Front end: Vite + React 18 + TypeScript + Tailwind + wouter, prerendered to static HTML (`npm run build:static`) and served by Vercel.
- Back end: a single Vercel serverless function, `api/index.ts` (Express). It handles the booking and contact forms and writes leads to Supabase using the service-role key, which stays on the server.
- Already installed: `framer-motion`, `@supabase/supabase-js`, `zod`, Radix UI, lucide icons.
- **Missing today:** an admin area, a login, user accounts in use, WebSockets. Vercel functions can't keep a WebSocket open.

So the "existing login" in the brief doesn't exist yet. Login has to be built, and live updates can't come from a WebSocket server on Vercel.

## Proposed approach (no new framework)

| Need | Choice | Why |
|---|---|---|
| Rendering | SVG + Framer Motion (already installed) | Fits the stack and stays crisp at any zoom. 20+ agents moving with CSS transforms runs at 60fps. PixiJS would add about 450 KB for no gain at this size. |
| Login | Supabase Auth with your email only (magic link or password) | Supabase is already used. Real data is protected by database rules, so a logged-out visitor gets nothing even if they find the page. |
| Live updates | Supabase Realtime on an `ai_office_events` table | Works with a static site on Vercel and needs no server to keep running. |
| Event intake | `POST /api/ai-office/events` in `api/index.ts`, `Authorization: Bearer <AI_OFFICE_EVENTS_TOKEN>`, payload checked with zod, rate limited | n8n, webhooks and the CRM all post here. The token and service key live only in Vercel env vars. |
| Mock activity | A simulated data source behind the same interface | The office looks alive straight away. Each agent switches to real data with one flag. |
| Page | `/admin/ai-office`, English only | Not prerendered, not in the sitemap, `noindex`, and `/admin/` added to robots.txt. |

## Data model (`shared/ai-office.ts`, shared by the client and the API)

```ts
type AgentStatus = "working" | "thinking" | "idle" | "meeting" | "awaiting_approval" | "error" | "offline";

interface Department { id: string; name: string; kind: "desk" | "shared";   // shared = meeting, coffee, reception
  props: PropId[]; position: { col: number; row: number }; color?: string; }

interface Agent { id: string; departmentId: string; name: string; role: string; avatar: AvatarSpec;
  hired: boolean; live: boolean;            // live = real events; otherwise mock
  model?: string; tools?: string[]; status: AgentStatus; currentTaskId?: string;
  tasksDoneToday: number; lastActivityAt: string; }

interface Task { id: string; title: string; brief?: string; agentIds: string[]; priority: "low" | "normal" | "high";
  deadline?: string; status: "queued" | "in_progress" | "awaiting_approval" | "done" | "failed";
  progress: number; outputs?: { label: string; url?: string; preview?: string }[]; securityChecked?: boolean; }

interface Handoff { id: string; fromAgentId: string; toAgentId: string; taskId: string; item: "document" | "envelope" | "chart"; at: string; }

interface ActivityEvent { id: string; agentId: string; type: EventType; taskId?: string; message: string;
  status?: AgentStatus; data?: Record<string, unknown>; at: string; }
```

Departments and agents come from `office.config.ts`. Adding an entry there adds a desk without any other code change. "Hire new agent" in the UI adds one too (kept in the browser for now, in Supabase later).

## Files

```
shared/ai-office.ts                     types + zod schema for incoming events
client/src/admin/ai-office/
  office.config.ts                      departments, agents, flows (edit this to add desks)
  data/OfficeDataSource.ts              interface: subscribe, assignTask, approve, pause/resume
  data/mockSource.ts                    simulation: tasks, handoffs, meetings every few seconds
  data/liveSource.ts                    Supabase Realtime + REST for agents marked live
  data/hybridSource.ts                  live for live agents, mock for the rest
  AiOfficePage.tsx                      layout, auth gate, top bar KPIs and controls
  OfficeCanvas.tsx                      SVG floor, zoom/pan, day/night, department filter
  Desk.tsx / props/*.tsx                desks, signs and themed props (original SVG)
  AgentSprite.tsx                       character + state animations + speech bubble
  HandoffLayer.tsx                      documents/envelopes travelling desk to desk
  MeetingRoom.tsx                       gathering + shared meeting card
  ActivityFeed.tsx  AgentPanel.tsx  TaskForm.tsx  AgentList.tsx (mobile + screen readers)
client/src/admin/AdminGate.tsx          Supabase login screen + session check
api/index.ts                            + POST /api/ai-office/events, GET state, POST tasks/approve
supabase/ai-office.sql                  tables, row-level security, realtime publication
docs/ai-office-README.md                connecting n8n/webhooks; Instagram agent as the worked example, curl samples
```

## Order of work

1. Office with mock data, fully clickable, behind the login. This meets most of the acceptance check.
2. Supabase tables, events endpoint and live source, with the Instagram desk switched to live.
3. Connect the Instagram agent's events (post drafted / scheduled / published, comment or DM received, reply sent, needs approval).
4. Mobile list view, accessibility pass, performance check with 24 agents.

## Things to keep in mind

- **Client demo:** the mock activity is invented. When you show the office to a client, it will display a "Demo data" label.
- **Real data:** only the Instagram desk shows real data until other automations post events.
