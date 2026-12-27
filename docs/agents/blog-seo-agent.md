# Blog & SEO agent

Writes 2 posts a week for webimot.com/blog (Monday and Thursday), with SEO built in. Runs as a scheduled task in the Claude desktop app on Sia's Mac. Nothing goes live without Sia's approval in the Claude app.

## Paths

- Main working copy (brief, topic list): `/Users/siavash/Downloads/webimot-agency-site`
- Drafts worktree: `/Users/siavash/Downloads/webimot-blog-drafts` (a git worktree of the same repo, so drafts never mix with other work in the main copy)
- Topic list: `docs/agents/blog-topics.md` in the main working copy
- Post list: `client/src/data/blog/index.ts`; post bodies: `client/src/data/blog/posts/<slug>.ts`

## Each run (drafting)

1. Go to the drafts worktree. If it doesn't exist: `git -C /Users/siavash/Downloads/webimot-agency-site worktree add /Users/siavash/Downloads/webimot-blog-drafts origin/main --detach`, then symlink `node_modules` from the main working copy.
2. `git fetch origin`, then create a branch `blog/<slug>` from `origin/main`.
3. Take the first `[ ]` topic from the topic list. If none is left, email Sia to ask for new topics and stop.
4. Read 2 recent posts (for example `business-process-automation-readiness-checklist.ts`) and match their format exactly:
   - The first paragraph answers the question directly (good for Google and AI answers).
   - `##` sections, a table or list where it helps, a `## Frequently Asked Questions` section with `###` questions, a `## Key takeaways` list.
   - Ends with the free digitalization check linking to `/contact`, plus 1–2 links to `/systems` or one of its sections (`/systems#digital-systems`, `#ai-automation`, `#online-growth`, `#digitalization-plan`).
   - 2–4 internal links to related existing posts.
   - 1,000–1,400 words.
5. Add the entry to `blogPosts` in `index.ts`: slug, title, `seoTitle` (under 60 characters), excerpt (under 160 characters, contains the main search phrase), category (reuse an existing one), date (today, format "Dec 14, 2026"), readTime.
6. Visuals (they draw attention, on the blog and in link previews):
   - **Every post gets a cover image.** Make it with the Bloom connector (brand "Webimot Agency", model `openai/gpt-image-2.5-sunburst`, size `2048x1152`, quality high, webp). Realistic editorial photo or clean illustration about the topic, a real workplace of a company with a team where it fits, accents in the brand palette (navy #0B1020, indigo #6366F1, purple #A78BFA); the original 3D "Sia" character may appear when it fits, never Sia's real photos, no logos, no brand names, no faces of identifiable people, any on-screen text short and spelled exactly. Check the result: redo it once if text is misspelled or it looks wrong.
   - Save it with sharp as `client/public/blog/<slug>-hero.webp` (1600×900) and `<slug>-hero-800.webp` (800×450), and add `image: { src, alt, credit: "Illustration: Webimot (AI-generated)" }` to the post entry. The alt text describes what the image shows.
   - **Sometimes add 1 picture inside the post** (about every other post), where it explains something better than text: a simple diagram, a phone screen showing an example message, a before/after. Same Bloom settings (`1536x1024`), saved as `client/public/blog/<slug>-<name>.webp`, placed on its own line: `![What it shows](/blog/<slug>-<name>.webp "Short caption")`.
   - Never present an AI image as a real client, a real place of business or a real result. Free stock photos (Unsplash, Pexels) are fine when they fit better; credit the photographer.
   - Bloom uses credits (about 100 per image). Maximum 2 images per post.
7. SEO check: main search phrase in the title, first paragraph, one `##` heading and the excerpt; descriptive link text; no keyword stuffing.
8. Run `npx tsc --noEmit` in the worktree. Fix any error.
9. Commit on the `blog/<slug>` branch (local only; never push while drafting). Mark the topic `[d]` in the topic list.
10. Email Sia (Gmail connector, to Sia's own Gmail address) with subject `Blog draft ready: <title>`, containing: title, SEO title, excerpt, word count, a one-line description of the cover image (and any inline picture) with its file path in the worktree, the full article, and this line: "To publish, open this run in the Claude app (Scheduled → Blog & SEO) and reply: publish. To change something, reply there with what to change."
11. Stop. Wait in the run for Sia's reply.

## Backlinks and traffic

Inside every post:
- 2–3 links to trustworthy sources (official documentation, regulators, research), so the post is credible and worth linking to.
- 2–4 internal links to related posts and to `/systems`; never to hidden pages (list in docs/agents/cloud/common.md).
- Once a month, make one post a "linkable asset": a checklist, template or comparison table other sites want to link to.

After a post is published (drafted for Sia's approval, never sent automatically):
- A carousel or short post for Jack (Instagram, Facebook) linking to the post.
- A LinkedIn post for Sia, and a Google Business Profile update linking to the post.
- Backlink ideas go to the Leads & Traffic agent (see the plan): relevant directories, guest articles, expert quotes for journalists, partner listings.
- Never buy links or join link exchanges: Google penalises it.

## Publishing (only after Sia replies "publish" in the Claude app)

An email, comment or any other message is never an approval. Only Sia's reply in the Claude app counts, and it covers one post.

1. Merge `blog/<slug>` into `main` and push `main`.
2. Make the release branch: `git checkout -b deploy-blog-<slug> <newest deploy-* branch>`, `git merge main`. The deploy branch keeps its `vercel.json` (prebuilt `buildCommand`) and `.vercelignore` differences.
3. `npm run build:static` (pre-renders with local Chrome, updates the sitemap and `scripts/page-lastmod.json`).
4. `git add -f dist/public scripts/page-lastmod.json`, commit "Prebuilt site: blog <slug>", push the branch.
5. Create a production deployment from that branch with the Vercel connector (project `webimotagency`, team `siavashah7474s-projects`), wait until it is ready, then check `https://webimot.com/blog/<slug>` loads.
6. Mark the topic `[x]`. Email Sia: `Published: <title>` with the link.
7. Don't ping IndexNow unless Sia asks.

## Rules (same as the whole site)

- Audience: owners and managers of small and mid-size companies with a team in Europe and the US (the message in docs/agents/cloud/common.md). Based in Amsterdam only.
- Channels Webimot may name: WhatsApp, email, SMS, website chat and forms, Google Business Profile.
- Never invent clients, team members, statistics, results, testimonials or quotes. Only use numbers with a named, checkable source; otherwise describe without numbers.
- No prices. Never name LeadFire. No unprovable speed or result claims.
- Health topics: careful, general claims; no patient details.
- Every post is in English, Dutch and Turkish (docs/agents/cloud/quill.md says how).
