# Blog analytics: setup (one time)

What it does:
- **On the public blog:** each post card and post header shows "N views" once the post passes 10 views. The data comes from `/api/blog-views`.
- **In the admin area:** `/admin/blog-analytics` lists every post with its views, Google search impressions, clicks, CTR and average position. The data comes from `/api/blog-stats`, which only signed-in admins can read.

## 0. Our own counter (on, nothing to set up)
Each blog post page sends `POST /api/blog-view` once per browser-tab visit. The server adds 1 to that post's count for today in the Supabase table `blog_views` (slug, day, views), which it creates itself the first time. It keeps no IP address, cookie or visitor data. Bots and link previews are skipped, and one address counts at most 60 views per 15 minutes. It shows as "Views (ours, 30 d)" in the admin, and feeds the public "N views" labels until Vercel or Google Analytics is connected. It only counts from the day it went live (14 Dec 2026).

The other sources each switch on by themselves once their settings are in Vercel (Project **webimotagency** → Settings → Environment Variables, environment **Production**). After adding variables, the next release picks them up.

## 1. Vercel Web Analytics (views, last 30 days)
1. Vercel → project **webimotagency** → **Analytics** tab → **Enable**. The site already loads the script (`/_vercel/insights/script.js`). It sets no cookies.
2. Vercel → your avatar → **Account Settings → Tokens** → **Create Token**. Scope: the team "siavashah7474's projects". Pick an expiry you're comfortable with.
3. Add the variable `VERCEL_ANALYTICS_TOKEN` = that token.

On the Hobby plan, Vercel keeps 31 days, so these are "views in the last 30 days".

## 2. Google (all-time views + search impressions)
1. Go to console.cloud.google.com and create a project (for example "webimot-analytics").
2. Under **APIs & Services → Library**, enable **Google Analytics Data API** and **Google Search Console API**.
3. Under **IAM & Admin → Service Accounts**, create a service account (no roles needed). Then **Keys → Add key → JSON** and download the file.
4. **Google Analytics:** Admin → Property → **Property access management** → add the service account's email as **Viewer**. Copy the **Property ID** (a number) from Admin → Property details.
5. **Search Console:** Settings → **Users and permissions** → **Add user** → the service account's email, permission **Restricted**. Check that webimot.com is verified there.
6. Add these variables:
   - `GOOGLE_SERVICE_ACCOUNT_JSON` = the whole content of the JSON file
   - `GA4_PROPERTY_ID` = the property ID number
   - `GSC_SITE_URL` = `sc-domain:webimot.com` for a domain property, or `https://webimot.com/` for a URL-prefix property

Once Google Analytics is connected, the public "N views" labels use its all-time numbers instead of Vercel's 30 days.

## 3. Admin sign-in (needed for the admin page on webimot.com)
The admin area uses Supabase login, as explained in `client/src/admin/AdminGate.tsx`.
- **For the page:** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` and optionally `VITE_ADMIN_EMAILS`.
- **For the stats API:** `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (already used for storing leads) and `ADMIN_EMAILS`, or it reuses `VITE_ADMIN_EMAILS`.

The admin area is not on webimot.com yet: it lives on the `ai-office` branch.

## Dashboard (since 15 Dec 2026)
Above the post table, `/admin/blog-analytics` shows page views, visitors, Google search impressions and clicks, impressions per day, most viewed pages, how visitors arrive, top Google searches and visitor countries. Each panel turns live by itself once its source is connected. Until then it shows a snapshot read by hand from the Vercel, Google Analytics and Search Console dashboards (`SNAPSHOT` in `api/index.ts`; first read 14 Dec 2026, refreshed 15 Dec 2026), marked "Snapshot" with its date. The Google search section also shows Search Console's "24 hours" view (`gsc.recent`), which has fresher numbers than the 3-month report. The same snapshot fills the per-post columns of a source that is off.

To refresh the snapshot before the live sources work: read the same numbers again (Vercel via `vercel api /v1/query/web-analytics/visits/aggregate`, Google in the browser), update `SNAPSHOT` and its `at` date, and release.

## Notes
- **Read-only:** everything is read-only. Numbers are cached for 1 hour.
- **Before data arrives:** labels stay hidden, and the admin page shows "—" with each source marked "not connected".
- **Using the numbers:** the Blog & SEO agent and Jack can use the admin numbers to choose topics and which posts to promote.

## Site-wide page counter (since 15 Dec 2026)

Sia chose to count traffic without Vercel's token. Every public page now reports a view to our
own API, and the "Live traffic" section of `/admin/blog-analytics` reads from it.

- **Browser:** `client/src/components/PageViewCounter.tsx` posts `{path}` to `/api/page-view` on
  every page open (first load and in-app navigation). The first page of a visit also sends
  `visit: true` and the referring site's host name. A visit starts when someone arrives from
  outside webimot.com; a reload, the back button or an internal link continues the same visit.
  Nothing is stored in the browser. Admin pages, pre-rendering, and browsers signed in to the
  admin area send nothing.
- **Server:** `/api/page-view` in `api/index.ts` adds 1 to `public.page_views (path, day)` and,
  for a visit, to `public.page_dims (day, kind, name)` with kind `visit`, `ref`, `country`
  (Vercel's `x-vercel-ip-country` header) and `device` (from the user agent). No IP address, user
  agent or identifier is stored. Bots are skipped, one address counts at most 60 views per
  15 minutes, and a day holds at most 400 different names per table. The tables are created on
  the first view and have row level security on with no policies, like `blog_views`.
- **What it can't tell you:** unique visitors (it counts visits, not people), time on page, or
  anything about one visitor. A language switch on the same page is not a new view.
- The privacy policy (section 5) describes the counter. Keep the two in step.
- The Vercel token is optional now. If a valid `VERCEL_ANALYTICS_TOKEN` is ever saved, the Vercel
  panels under "Earlier numbers" turn live by themselves.

