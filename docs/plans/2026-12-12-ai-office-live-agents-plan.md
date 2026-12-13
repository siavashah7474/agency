# AI Office: from demo to a working team (plan and costs)

Status: plan only. Decided 2026-12-12: the office stays a demo for now. This is what it would take to make it real.
Builds on [2026-12-12-ai-office-plan.md](2026-12-12-ai-office-plan.md). Prices checked 2026-12-12 in USD; monthly volumes are assumptions.

## Where it stands

- `/admin/ai-office`: 3D office on simulated data (`data/mockSource.ts`), behind a Supabase email/password login (`client/src/admin/AdminGate.tsx`).
- The office reads everything through `OfficeDataSource`, so real data can replace the simulation without changing the screen.
- Nothing is connected: no agent posts, writes or replies to anything.

## Rules every agent follows (your social media agent included)

These are the standing Webimot rules from earlier work. Your own social media agent gets this section as its brief, so Instagram and Facebook stay in line with the website.

- **Who we serve:** small businesses, healthcare centers, real estate agencies and local businesses. Location: Amsterdam only.
- **Channels we may name:** WhatsApp, SMS and missed-call text-back, website chat and forms, Google Business Profile.
- **Never invent anything:** no made-up team members, clients, metrics, testimonials, quotes or capabilities.
- **Work and case studies:** only confirmed facts (what was built and for whom). No metrics, quotes or outcomes unless the client has confirmed them in writing. Clinic names appear only as work history.
- **No prices** anywhere. **LeadFire is never named.**
- **Health content:** careful claims; no patient details handled in DMs or comments.
- **Approval first:** nothing public goes out (post, blog, outreach email, code change) without a human clicking Approve.
- **Honesty about AI:** the public site doesn't advertise an "AI team" beyond what is actually running.

## The team

| Agent | Job | How often | Output |
|---|---|---|---|
| Social media (your existing agent) | Instagram and Facebook posts, comments and DMs, following the rules above | Its own schedule | Its activity shows read-only on the office's Social Media desk |
| Blog & SEO (one room) | 2 blog posts a week for webimot.com, topics from R&D and marketing; SEO for every post and SEO fixes for the site from the traffic data | Monday and Thursday; SEO fixes weekly | Draft as a pull request with a Vercel preview; you approve and merge; hero image from Bloom |
| IT & security | Daily check: site up, contact form working, broken links, SSL expiry, security headers, dependency vulnerabilities, Vercel errors | Every morning; deeper review monthly | Short daily report; anything wrong is flagged, fixes come as pull requests for approval |
| R&D | Research: keeps finding new data and ideas: sector news for clinics, real estate and local business, competitors, Google and Meta changes, new tools | Daily scan | Research log the other agents read |
| Leads & traffic | Finds Amsterdam businesses in the target groups that could use Webimot; tracks website traffic and search rankings; drafts replies to contact-form leads; builds backlinks: business directories (Google Business Profile, Bing Places, Apple Business Connect, Trustpilot, Clutch), guest articles on Amsterdam and industry sites, expert quotes for journalists, partner listings, client credit links only with the client's permission | Weekdays; traffic report weekly | Lead list and backlink outreach, drafted for you to send; traffic report that goes to Blog & SEO |
| Marketing team | Turns research, traffic and social results into new ideas: campaigns, blog topics, site improvements | Weekly (Monday) | Idea list; the ones you pick become tasks for the other agents |
| Website & app development | Reviews webimot.com for speed, mobile, accessibility, SEO and conversion; proposes improvements and future app or product ideas; builds the ones you approve | Weekly review; builds on request | Improvement list; approved changes as pull requests with a preview |

Leads are businesses' public contact details only (website, Google Business Profile). Outreach is drafted, never sent automatically, and opt-outs are respected (GDPR).

## Phases

| # | Phase | Delivers | Needs from you | Size |
|---|---|---|---|---|
| 1 | Put the demo online | `/admin` live behind the login, still simulated | Admin user in Supabase, sign-ups turned off, `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` in Vercel | ½ day |
| 2 | Live data backbone | Supabase tables for tasks, approvals, activity and the research log, with row-level security; office updates live; agents not yet live stay simulated | – | 1–2 days |
| 3 | Social media (existing agent) | The rules brief for your agent; its real activity on the Social Media desk, read-only | Which tool it is; read access via its API, or Instagram/Facebook data through Meta (Windsor.ai already has read access to the Instagram account) | ½–1 day, no Meta approval wait |
| 4 | Blog & SEO | 2 posts a week with SEO, plus weekly SEO fixes, as pull requests → Vercel preview → you merge | GitHub token limited to the repo | 1–2 days |
| 5 | IT & security | Daily checks (mostly plain code, no AI cost) plus a short AI-written report | – | 1–2 days |
| 6 | R&D | Daily research into the research log | – | 1 day |
| 7 | Leads & traffic | Lead list with drafted outreach, contact-form reply drafts, weekly traffic and SEO report | Google Search Console access for webimot.com (free) | 2–3 days |
| 8 | Marketing team | Weekly idea list; picked ideas become tasks | – | 1 day |
| 9 | Website & app development | Weekly site review and improvement list; approved changes as pull requests | – | 1 day |
| 10 | Safety and schedules | All schedules, monthly spend cap, error alerts | – | ½ day |

Each phase works on its own; it's fine to stop after any of them.

Agents would run as Claude Managed Agents (Anthropic hosts the agent loop and workspace; beta; bills running time on top of tokens and keeps session history until deleted). The alternative is calling the Claude API from our own Vercel function.

## Monthly costs

### Fixed

| Item | Cost | Notes |
|---|---|---|
| Supabase | $0 now → $25/month once agents run | Free projects pause after a week of inactivity; Pro doesn't pause |
| Vercel | $0 if already on Pro, otherwise $20/user/month | Hobby is non-commercial only, so webimot.com belongs on Pro anyway |
| Instagram / Meta API, GitHub, Google Business Profile API | $0 | |

### AI usage

Claude Opus 5.5: $4 per million input tokens, $20 per million output tokens. Managed Agents adds $0.08 per hour while a session is running.

| Work per month (assumed) | Cost each | Monthly |
|---|---|---|
| 30 Instagram post drafts, revisions included | ~$0.10 | ~$3 |
| 300 comment/DM reply drafts | ~$0.02 | ~$6 |
| 8 blog posts | ~$0.50 | ~$4 |
| 100 lead reply drafts | ~$0.03 | ~$3 |
| Daily planning and weekly report runs | ~$0.15 | ~$5 |
| Agent running time, ~20 hours | $0.08/hour | ~$2 |
| **AI subtotal** | | **~$23; budget $30–60** |

**Total: about $50–105 a month** (AI + Supabase Pro, plus Vercel Pro if not already on it).

> First estimate from 2026-12-12, kept for reference. Superseded by "Realistic monthly budget" below: Instagram and Facebook now run on your own agent, and the AI work is covered by the Max plan's API credit.

### Not included

- Images: Claude writes posts but doesn't make images. They come from your own photos or Canva plan.
- Web research by agents: billed separately, about $10 per 1,000 searches (third-party figure).
- Build cost: phases 1–10 are about 10–15 working days in Claude Code; no separate developer fee.

## Realistic monthly budget (updated 2026-12-13)

Based on what is already paid for, the seven-agent team above (2 blog posts a week, daily IT and security checks, daily research, leads and traffic on weekdays, weekly marketing ideas), and Instagram/Facebook run by your existing social media agent.

### Already paid

| Item | Monthly | Covers |
|---|---|---|
| Claude Max plan | €100 | Work done in Claude Code with you. Also includes the $100 API credit below. |
| Claude API credit (included with Max) | $0 extra | $100 of credit each month for the Claude API, Managed Agents and the Agent SDK: everything the office agents run on. Does not cover interactive Claude Code. |
| Bloom | $20 | Images for blog posts. 2 blogs a week is about 8 hero images a month. |
| Social media agent | your existing cost | Instagram and Facebook. Not built or paid for by this plan. |

#### The Max API credit

- $100 every billing cycle, separate from the plan's normal usage limits. Unused credit expires at the end of each cycle; it doesn't roll over.
- When it runs out, API requests stop until the next cycle, unless auto-reload or bought credit is turned on. That makes it a built-in spend cap.
- Claim it once: claude.ai → Settings → Billing → API credits → "Link organization", then pick or create a Claude Console organization and accept the credit terms. You need to have been on Max for 7 days. Only one organization can be linked; changing it needs support.
- Not yet checked: the Supplemental Credit Terms (https://www.anthropic.com/legal/credit-terms), for any limits on business use.

### AI work for the full team

Assumed volumes; web search about $10 per 1,000 searches.

| Agent | Work per month | Monthly |
|---|---|---|
| Blog & SEO | 8 posts with SEO + 4 weekly SEO fix runs | ~$9 |
| IT & security | 30 daily reports + 1 deeper review (the checks themselves are plain code) | ~$4 |
| R&D | 30 daily scans, ~15 searches each | ~$15 |
| Leads & traffic | ~22 weekday runs + lead reply drafts + 4 traffic reports | ~$16 |
| Marketing team | 4 weekly idea sessions | ~$5 |
| Website & app development | 4 weekly reviews (building approved changes happens with you in Claude Code) | ~$6 |
| Agent running time | ~40 hours at $0.08 | ~$3 |
| **Total** | | **~$58; range $45–80** |

That fits inside the $100 Max credit, with room to spare. Running the routine jobs (IT reports, research scans) on Sonnet 5.5 instead of Opus 5.5 brings it down to about $30–45.

### Economy setup (recommended start)

| Item | Monthly extra | Notes |
|---|---|---|
| Claude API | $0 | Covered by the Max credit |
| Supabase | $0 | Free plan. It pauses after a week without use; daily agent runs keep it awake. Move to Pro ($25) only if it pauses. |
| Vercel | $0–20 | $0 if webimot.com is already on Pro. Vercel's Hobby plan is for non-commercial use only, so a business site belongs on Pro ($20). |
| Blogs, 2 a week | $0 | AI work from the credit, images from Bloom. Each post goes up as a draft (pull request) for approval before it is published. |
| Meta, GitHub, Google Business Profile | $0 | |

**Economy extra: about $0–20 a month. All-in: about €100 (Claude) + $20 (Bloom) + your social media agent.**

### Comfortable setup

Same as economy, plus Supabase Pro ($25) so the data never pauses, and Vercel Pro if not already on it.

**Extra: about $25–45 a month.**

### What could push it up

- AI use above the $100 credit (heavy agent use or long research runs). Agents stop at the limit unless auto-reload is on.
- Agent web research: about $10 per 1,000 searches.
- Paid lead data such as Clay (about $185+ a month), or an SEO tool subscription for deeper traffic data. Not needed to start: public business listings and Google Search Console are free.
- Paid ad tools such as AdManage. Only relevant once paid ads run.

## Ways to spend less (your choice)

- A cheaper model for high-volume simple work: Sonnet 5.5 is half the price of Opus 5.5, Haiku 5.5 a small fraction. Stretches the $100 credit further.
- Prompt caching for the brand-voice instructions every request repeats.
- Start with the blog agent only (phases 1, 2 and 4) on the economy setup.

## Sources

- [Claude Managed Agents announcement](https://claude.com/blog/claude-managed-agents)
- [Managed Agents pricing breakdown (TrueFoundry)](https://www.truefoundry.com/blog/claude-managed-agents-pricing)
- [Managed Agents pricing 2026 (WaveSpeed)](https://wavespeed.ai/blog/posts/claude-managed-agents-pricing-2026/)
- [Supabase pricing](https://supabase.com/pricing) · [Supabase billing FAQ](https://supabase.com/docs/guides/platform/billing-faq)
- [Monthly API credits for Max, Ultra and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans) · [What is the Max plan?](https://support.claude.com/en/articles/11049741-choosing-a-claude-plan) · [Agent SDK with your plan](https://support.claude.com/en/articles/15036540-use-the-claude-agent-sdk-with-your-plan)
- [Vercel pricing](https://vercel.com/pricing) · [Hobby plan](https://vercel.com/docs/plans/hobby) · [Pro plan](https://vercel.com/docs/plans/pro-plan)
