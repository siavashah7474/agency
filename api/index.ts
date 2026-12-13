import type { VercelRequest, VercelResponse } from "@vercel/node";
import express from "express";
import nodemailer from "nodemailer";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createSign } from "node:crypto";
import postgres from "postgres";

// Form values are kept as typed (minus control characters) for the database, the email
// subject and addresses, and escaped with esc() only where they go into email HTML.
// Escaping first would store "O'Brien" as "O&#x27;Brien" and break addresses containing & or '.
function sanitizeInput(input: string): string {
  return input.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim();
}

function esc(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

const SITE_NAME = "Webimot Agency";
const REPLY_TO = process.env.REPLY_TO_EMAIL || "webimot.info@gmail.com";
const LEAD_NOTIFICATION_EMAIL =
  process.env.LEAD_NOTIFICATION_EMAIL || "webimot.info@gmail.com";

const smtpUser = process.env.GMAIL_USER || process.env.SMTP_USER;
const smtpPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;

const transporter =
  smtpUser && smtpPass
    ? nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: { user: smtpUser, pass: smtpPass },
      })
    : null;

// Leads are written to Supabase first so a mail outage never loses one.
// Tables: bookings(name, email, phone, service, message) and contacts(name, email, phone, message).
// The Vercel ↔ Supabase integration sets these names itself (no keys are copied by hand).
const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
const supabasePublicKey =
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

async function storeLead(table: "bookings" | "contacts", row: Record<string, string | null>): Promise<boolean> {
  if (!supabase) {
    console.warn("Supabase not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to store leads.");
    return false;
  }
  const { error } = await supabase.from(table).insert(row);
  if (error) {
    console.error(`Failed to store lead in ${table}:`, error.message);
    return false;
  }
  return true;
}

// Only mention storage in lead emails once Supabase is configured; until then email is the record.
const storageNote = (stored: boolean) =>
  supabase ? `<p><strong>Stored in database:</strong> ${stored ? "yes" : "NO — check Supabase"}</p>` : "";

async function sendMail(to: string, subject: string, html: string, replyTo?: string): Promise<boolean> {
  if (!transporter) {
    console.warn("SMTP not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD (or SMTP_USER/SMTP_PASS).");
    return false;
  }
  try {
    await transporter.sendMail({ from: `"${SITE_NAME}" <${smtpUser}>`, to, replyTo, subject, html });
    return true;
  } catch (err) {
    console.error(`Failed to send mail "${subject}":`, err);
    return false;
  }
}

const sendLeadEmail = (subject: string, html: string, replyTo: string) =>
  sendMail(LEAD_NOTIFICATION_EMAIL, subject, html, replyTo);

// Short acknowledgement so the visitor has something in their inbox right away.
const sendVisitorConfirmation = (email: string, name: string, kind: "booking" | "contact") =>
  sendMail(
    email,
    kind === "booking" ? "We received your free AI audit request" : "We received your message",
    `<p>Hi ${esc(name)},</p>
     <p>Thanks for reaching out to ${SITE_NAME}. ${
       kind === "booking"
         ? "We'll reply with available times for a short first call. Your free AI audit follows within 3 days of that call."
         : "We'll get back to you within 24 hours."
     }</p>
     <p>Need us sooner? Message us on WhatsApp: <a href="https://wa.me/31628753175">+31 6 2875 3175</a></p>
     <p>— The Webimot team<br/><a href="https://webimot.com">webimot.com</a></p>`,
    REPLY_TO,
  );

// Best-effort per-IP limiter. Serverless instances don't share memory, so this only slows a
// bot that keeps hitting the same warm instance — the honeypot field does the heavy lifting.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: express.Request): string {
  const fwd = req.headers["x-forwarded-for"];
  return (Array.isArray(fwd) ? fwd[0] : fwd || "").split(",")[0].trim() || req.socket.remoteAddress || "unknown";
}

// Honeypot: the forms render a hidden "website" field that humans never fill in.
const isBot = (body: Record<string, unknown>) => typeof body.website === "string" && body.website.trim() !== "";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d(][\d\s\-().]{4,}$/;

const app = express();

// Security headers
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// CSRF: require and validate Origin header on all mutating requests
app.use((req, res, next) => {
  if (["POST", "PUT", "DELETE", "PATCH"].includes(req.method)) {
    const origin = req.headers.origin;
    const allowedOrigins = (
      process.env.ALLOWED_ORIGINS ||
      "https://webimot.com,https://www.webimot.com,https://webimotagency.com,https://www.webimotagency.com"
    )
      .split(",")
      .map((o) => o.trim());
    if (!origin || !allowedOrigins.includes(origin)) {
      return res.status(403).json({ message: "Forbidden" });
    }
  }
  next();
});

app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false }));

app.use("/api", (req, res, next) => {
  if (req.method === "POST" && rateLimited(clientIp(req))) {
    return res.status(429).json({ message: "Too many requests. Please try again in a few minutes." });
  }
  next();
});

// Booking form
app.post("/api/booking", async (req, res) => {
  try {
    if (isBot(req.body)) return res.status(200).json({ success: true });

    const { name, email, phone, service, message } = req.body;
    if (!name || !email || !phone || !service) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const sName = sanitizeInput(String(name));
    const sEmail = sanitizeInput(String(email));
    const sPhone = sanitizeInput(String(phone));
    const sService = sanitizeInput(String(service));
    const sMessage = message ? sanitizeInput(String(message)) : "";

    if (!EMAIL_RE.test(sEmail)) {
      return res.status(400).json({ message: "Invalid email address" });
    }
    if (!PHONE_RE.test(sPhone)) {
      return res.status(400).json({ message: "Invalid phone number" });
    }
    if (sName.length > 100 || sEmail.length > 255 || sPhone.length > 50 || sService.length > 100 || sMessage.length > 5000) {
      return res.status(400).json({ message: "Input too long" });
    }

    const stored = await storeLead("bookings", {
      name: sName, email: sEmail, phone: sPhone, service: sService, message: sMessage || null,
    });
    const notified = await sendLeadEmail(
      `New Booking Request from ${sName}`,
      `<h2>New Booking Request</h2>
       <p><strong>Name:</strong> ${esc(sName)}</p>
       <p><strong>Email:</strong> ${esc(sEmail)}</p>
       <p><strong>Phone:</strong> ${esc(sPhone)}</p>
       <p><strong>Service:</strong> ${esc(sService)}</p>
       <p><strong>Message:</strong></p>
       <p style="white-space:pre-wrap">${sMessage ? esc(sMessage) : "Not provided"}</p>
       ${storageNote(stored)}
       <p><strong>Received at:</strong> ${new Date().toISOString()}</p>`,
      sEmail,
    );

    if (!stored && !notified) {
      // Nothing reached us; tell the visitor so they can use WhatsApp instead.
      return res.status(500).json({ message: "We couldn't receive your request right now. Please message us on WhatsApp." });
    }

    // Awaited: Vercel may freeze the function as soon as the response is sent.
    await sendVisitorConfirmation(sEmail, sName, "booking").catch(() => {});
    res.status(200).json({ message: "Booking request received successfully", success: true });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Contact form
app.post("/api/contact", async (req, res) => {
  try {
    if (isBot(req.body)) return res.status(200).json({ success: true });

    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are required" });
    }
    const sName = sanitizeInput(String(name));
    const sEmail = sanitizeInput(String(email));
    const sPhone = phone ? sanitizeInput(String(phone)) : null;
    const sMessage = sanitizeInput(String(message));

    if (!EMAIL_RE.test(sEmail)) {
      return res.status(400).json({ message: "Invalid email address" });
    }
    if (sPhone && !PHONE_RE.test(sPhone)) {
      return res.status(400).json({ message: "Invalid phone number" });
    }
    if (sName.length > 100 || sEmail.length > 255 || (sPhone && sPhone.length > 50) || sMessage.length > 5000) {
      return res.status(400).json({ message: "Input too long" });
    }

    const stored = await storeLead("contacts", { name: sName, email: sEmail, phone: sPhone, message: sMessage });
    const notified = await sendLeadEmail(
      `New Contact Message from ${sName}`,
      `<h2>New Contact Message</h2>
       <p><strong>Name:</strong> ${esc(sName)}</p>
       <p><strong>Email:</strong> ${esc(sEmail)}</p>
       <p><strong>Phone:</strong> ${sPhone ? esc(sPhone) : "Not provided"}</p>
       <p><strong>Message:</strong></p>
       <p style="white-space:pre-wrap">${esc(sMessage)}</p>
       ${storageNote(stored)}
       <p><strong>Received at:</strong> ${new Date().toISOString()}</p>`,
      sEmail,
    );

    if (!stored && !notified) {
      return res.status(500).json({ message: "We couldn't receive your message right now. Please message us on WhatsApp." });
    }

    await sendVisitorConfirmation(sEmail, sName, "contact").catch(() => {});
    res.status(200).json({ message: "Message sent successfully", success: true });
  } catch (err) {
    console.error("Contact error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ── Blog analytics ────────────────────────────────────────────────────────────
// GET /api/blog-views  (public)  views per blog post, for the "N views" labels on the blog.
// GET /api/blog-stats  (admin)   views, Google impressions, clicks and position per post.
//
// Sources, each used only when its environment variables are set in Vercel:
//   Vercel Web Analytics  VERCEL_ANALYTICS_TOKEN (a read token), optional VERCEL_TEAM_ID.
//                          Last 30 days (the Hobby plan keeps 31 days).
//   Google Analytics 4    GOOGLE_SERVICE_ACCOUNT_JSON + GA4_PROPERTY_ID. Views since 2024.
//   Search Console        GOOGLE_SERVICE_ACCOUNT_JSON + GSC_SITE_URL ("sc-domain:webimot.com"
//                          or "https://webimot.com/"). Last 28 days.
// Nothing here writes anywhere; every call is read-only.


type PostStats = {
  vercelViews?: number;
  gaViews?: number;
  impressions?: number;
  clicks?: number;
  position?: number;
};
type StatsResult = {
  posts: Record<string, PostStats>;
  sources: { vercel: boolean; ga4: boolean; searchConsole: boolean };
  errors: string[];
  updatedAt: string;
};

const VERCEL_PROJECT_ID = process.env.VERCEL_ANALYTICS_PROJECT_ID || "prj_CxfkMlF5ADwuNkHYEl4edN7WTJmx";
const VERCEL_TEAM_SLUG = "siavashah7474s-projects";
const STATS_TTL_MS = 60 * 60 * 1000;
let statsCache: { at: number; value: StatsResult } | null = null;

// "/blog/foo", "/ar/blog/foo/", "https://webimot.com/blog/foo?x=1" -> "foo"
function blogSlug(pathOrUrl: string): string | null {
  let path = pathOrUrl;
  try {
    if (/^https?:\/\//.test(pathOrUrl)) path = new URL(pathOrUrl).pathname;
  } catch {
    return null;
  }
  const m = path.split(/[?#]/)[0].match(/^(?:\/[a-z]{2})?\/blog\/([a-z0-9-]+)\/?$/);
  return m ? m[1] : null;
}

function addTo(posts: Record<string, PostStats>, slug: string, key: keyof PostStats, n: number) {
  const p = (posts[slug] ||= {});
  p[key] = (p[key] || 0) + n;
}

function pickCount(row: Record<string, unknown>): number {
  for (const k of ["pageviews", "pageViews", "count", "visits", "total", "value", "events"]) {
    const v = Number(row[k]);
    if (Number.isFinite(v) && row[k] !== undefined && row[k] !== null && row[k] !== "") return v;
  }
  return 0;
}

async function vercelViews(posts: Record<string, PostStats>) {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  if (!token) return false;
  const now = Date.now();
  const params = new URLSearchParams({
    projectId: VERCEL_PROJECT_ID,
    since: new Date(now - 30 * 864e5).toISOString(),
    until: new Date(now).toISOString(),
    filter: "contains(requestPath, '/blog/')",
    limit: "100",
  });
  params.append("by", "requestPath");
  if (process.env.VERCEL_TEAM_ID) params.set("teamId", process.env.VERCEL_TEAM_ID);
  else params.set("slug", VERCEL_TEAM_SLUG);
  const r = await fetch(`https://api.vercel.com/v1/query/web-analytics/visits/aggregate?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!r.ok) throw new Error(`Vercel Analytics: HTTP ${r.status}`);
  const body = (await r.json()) as { data?: Record<string, unknown>[] };
  for (const row of body.data || []) {
    const slug = blogSlug(String(row.requestPath || ""));
    if (slug) addTo(posts, slug, "vercelViews", pickCount(row));
  }
  return true;
}

let googleToken: { value: string; exp: number } | null = null;
async function googleAccessToken(): Promise<string | null> {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  if (googleToken && googleToken.exp > Date.now() + 60_000) return googleToken.value;
  const sa = JSON.parse(raw) as { client_email: string; private_key: string };
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/analytics.readonly https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(sa.private_key.replace(/\\n/g, "\n"), "base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!r.ok) throw new Error(`Google sign-in: HTTP ${r.status}`);
  const t = (await r.json()) as { access_token: string; expires_in: number };
  googleToken = { value: t.access_token, exp: Date.now() + t.expires_in * 1000 };
  return t.access_token;
}

async function ga4Views(posts: Record<string, PostStats>) {
  const property = process.env.GA4_PROPERTY_ID;
  if (!property || !process.env.GOOGLE_SERVICE_ACCOUNT_JSON) return false;
  const token = await googleAccessToken();
  const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(property)}:runReport`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      dateRanges: [{ startDate: "2024-01-01", endDate: "today" }],
      dimensions: [{ name: "pagePath" }],
      metrics: [{ name: "screenPageViews" }],
      dimensionFilter: { filter: { fieldName: "pagePath", stringFilter: { matchType: "CONTAINS", value: "/blog/" } } },
      limit: 1000,
    }),
  });
  if (!r.ok) throw new Error(`Google Analytics: HTTP ${r.status}`);
  const body = (await r.json()) as { rows?: { dimensionValues: { value: string }[]; metricValues: { value: string }[] }[] };
  for (const row of body.rows || []) {
    const slug = blogSlug(row.dimensionValues[0]?.value || "");
    if (slug) addTo(posts, slug, "gaViews", Number(row.metricValues[0]?.value) || 0);
  }
  return true;
}

async function searchConsole(posts: Record<string, PostStats>) {
  const site = process.env.GSC_SITE_URL;
  if (!site || !process.env.GOOGLE_SERVICE_ACCOUNT_JSON) return false;
  const token = await googleAccessToken();
  const day = (d: number) => new Date(Date.now() - d * 864e5).toISOString().slice(0, 10);
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      startDate: day(28),
      endDate: day(0),
      dimensions: ["page"],
      dimensionFilterGroups: [{ filters: [{ dimension: "page", operator: "contains", expression: "/blog/" }] }],
      rowLimit: 1000,
    }),
  });
  if (!r.ok) throw new Error(`Search Console: HTTP ${r.status}`);
  const body = (await r.json()) as { rows?: { keys: string[]; clicks: number; impressions: number; position: number }[] };
  const weighted: Record<string, number> = {};
  for (const row of body.rows || []) {
    const slug = blogSlug(row.keys[0] || "");
    if (!slug) continue;
    addTo(posts, slug, "impressions", row.impressions);
    addTo(posts, slug, "clicks", row.clicks);
    weighted[slug] = (weighted[slug] || 0) + row.position * row.impressions;
  }
  for (const [slug, sum] of Object.entries(weighted)) {
    const imp = posts[slug].impressions || 0;
    if (imp > 0) posts[slug].position = Math.round((sum / imp) * 10) / 10;
  }
  return true;
}

async function blogStats(): Promise<StatsResult> {
  if (statsCache && Date.now() - statsCache.at < STATS_TTL_MS) return statsCache.value;
  const posts: Record<string, PostStats> = {};
  const errors: string[] = [];
  const run = (f: (p: Record<string, PostStats>) => Promise<boolean>) =>
    f(posts).catch((e: Error) => {
      errors.push(e.message);
      return false;
    });
  const [vercel, ga4, sc] = await Promise.all([run(vercelViews), run(ga4Views), run(searchConsole)]);
  const value: StatsResult = {
    posts,
    sources: { vercel, ga4, searchConsole: sc },
    errors,
    updatedAt: new Date().toISOString(),
  };
  if (errors.length === 0) statsCache = { at: Date.now(), value };
  return value;
}

// Public: only a view count per post. Google Analytics counts since 2024 win over Vercel's 30 days.
app.get("/api/blog-views", async (_req, res) => {
  try {
    const { posts, sources } = await blogStats();
    const views: Record<string, number> = {};
    for (const [slug, p] of Object.entries(posts)) {
      const n = sources.ga4 ? p.gaViews : p.vercelViews;
      if (n) views[slug] = n;
    }
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.json({ views, period: sources.ga4 ? "all" : sources.vercel ? "30d" : "none" });
  } catch (err) {
    console.error("blog-views error:", err);
    res.status(200).json({ views: {}, period: "none" });
  }
});

// ── Admin area ────────────────────────────────────────────────────────────────
// Only accounts listed in ADMIN_EMAILS get in. With no list set, nobody does: a stranger who
// managed to create a Supabase account would otherwise count as an admin.
const adminEmails = () =>
  (process.env.ADMIN_EMAILS || process.env.VITE_ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

async function requireAdmin(req: express.Request, res: express.Response): Promise<string | null> {
  res.setHeader("Cache-Control", "no-store");
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!supabase || !token) {
    res.status(401).json({ message: "Sign in to the admin area first." });
    return null;
  }
  const { data, error } = await supabase.auth.getUser(token);
  const email = data?.user?.email?.toLowerCase();
  if (error || !email) {
    res.status(401).json({ message: "Your sign-in has expired. Sign in again." });
    return null;
  }
  const allow = adminEmails();
  if (allow.length === 0) {
    res.status(403).json({ message: "No admin is set yet. Add ADMIN_EMAILS in Vercel." });
    return null;
  }
  if (!allow.includes(email)) {
    res.status(403).json({ message: "This account doesn't have access to the admin area." });
    return null;
  }
  return email;
}

// Public values the admin page needs to show its login (the anon key is meant to be public).
app.get("/api/admin-config", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  res.json(supabaseUrl && supabasePublicKey ? { url: supabaseUrl, anonKey: supabasePublicKey } : {});
});

// Database tables the site uses. Row-level security is on with no policies, so only the
// server (service key) can read or write them; the browser never can.
const DB_TABLES: Record<string, string> = {
  bookings: `create table if not exists public.bookings (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    name text not null, email text not null, phone text, service text, message text)`,
  contacts: `create table if not exists public.contacts (
    id bigint generated always as identity primary key,
    created_at timestamptz not null default now(),
    name text not null, email text not null, phone text, message text)`,
};
const dbUrl = process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL;

async function withDb<T>(fn: (sql: postgres.Sql) => Promise<T>): Promise<T> {
  const sql = postgres(dbUrl!, { prepare: false, max: 1, idle_timeout: 5, connect_timeout: 10 });
  try {
    return await fn(sql);
  } finally {
    await sql.end({ timeout: 5 });
  }
}

async function dbStatus(): Promise<"ready" | "missing" | "no-connection"> {
  if (!dbUrl) return "no-connection";
  try {
    const rows = await withDb((sql) =>
      sql`select count(*)::int as n from pg_tables where schemaname = 'public' and tablename in ${sql(Object.keys(DB_TABLES))}`,
    );
    return rows[0].n === Object.keys(DB_TABLES).length ? "ready" : "missing";
  } catch (err) {
    console.error("db status error:", err);
    return "no-connection";
  }
}

app.get("/api/admin/me", async (req, res) => {
  const email = await requireAdmin(req, res);
  if (!email) return;
  res.json({ email, db: await dbStatus() });
});

app.post("/api/admin/setup-db", async (req, res) => {
  const email = await requireAdmin(req, res);
  if (!email) return;
  if (!dbUrl) return res.status(400).json({ message: "No database connection. Connect Supabase to this project in Vercel." });
  try {
    await withDb(async (sql) => {
      for (const [table, ddl] of Object.entries(DB_TABLES)) {
        await sql.unsafe(ddl);
        await sql.unsafe(`alter table public.${table} enable row level security`);
      }
    });
    res.json({ db: await dbStatus() });
  } catch (err) {
    console.error("setup-db error:", err);
    res.status(500).json({ message: "Couldn't prepare the database. See the Vercel function log." });
  }
});

// Admin: blog numbers per post.
app.get("/api/blog-stats", async (req, res) => {
  if (!(await requireAdmin(req, res))) return;
  try {
    res.json(await blogStats());
  } catch (err) {
    console.error("blog-stats error:", err);
    res.status(500).json({ message: "Could not load blog analytics." });
  }
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  return app(req as any, res as any);
}
