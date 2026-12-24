import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";
import { Loader2, Lock } from "lucide-react";
import { Suspense, lazy, useEffect, useState, type FormEvent } from "react";

// The admin area's front door. Nothing behind it loads until someone has signed in with a
// Supabase account: the office's code is fetched only after login.
//
// Setup (once), see docs/agents/admin-office-setup.md:
//   1. In Vercel, connect Supabase to the project (Marketplace → Supabase). That sets the keys.
//   2. In Supabase → Authentication → Users, add the admin user; turn off new sign-ups.
//   3. In Vercel, set ADMIN_EMAILS (comma-separated). The server lets only those accounts in.
// For local development, client/.env.local with VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
// (and optionally VITE_ADMIN_EMAILS) works too.
//
// The office is a demo on simulated data, so there is no private data behind this gate yet.
// When real data arrives, it must also be protected in Supabase itself (row-level security),
// because a gate in the browser only decides what the page shows.

const AiOfficePage = lazy(() => import("./ai-office/AiOfficePage"));
const BlogAnalyticsPage = lazy(() => import("./blog-analytics/BlogAnalyticsPage"));
const DeskPage = lazy(() => import("./desk/DeskPage"));
// /admin itself opens the desk.
const onDesk = () => /^\/admin(\/(today|clients|team|review|drafts)(\/.*)?)?\/?$/.test(window.location.pathname);
const onBlogAnalytics = () => window.location.pathname.startsWith("/admin/blog-analytics");

// Login settings come from the build (client/.env.local, for development) or, on webimot.com,
// from /api/admin-config, which reads what the Vercel ↔ Supabase integration set up.
const buildUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const buildKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const allowList = ((import.meta.env.VITE_ADMIN_EMAILS as string | undefined) ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

async function loadClient(): Promise<SupabaseClient | null> {
  if (buildUrl && buildKey) return createClient(buildUrl, buildKey);
  try {
    const r = await fetch("/api/admin-config", { cache: "no-store" });
    const c = (await r.json()) as { url?: string; anonKey?: string };
    return c.url && c.anonKey ? createClient(c.url, c.anonKey) : null;
  } catch {
    return null;
  }
}

// The server has the final say (ADMIN_EMAILS, checked in /api/admin/me); this only spares a
// wrong account the trip.
const allowed = (email?: string) => !!email && (allowList.length === 0 || allowList.includes(email.toLowerCase()));

type DbState = "ready" | "missing" | "no-connection";

function Loading({ label }: { label: string }) {
  return (
    <div className="grid h-dvh place-items-center bg-slate-50 font-sans text-sm text-slate-500" role="status">
      <span className="inline-flex items-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {label}
      </span>
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-slate-50 px-4 py-10 font-sans text-slate-900">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#3b76f6] font-['Poppins'] text-lg font-bold text-white" aria-hidden>
            W
          </span>
          <div>
            <p className="text-base font-semibold leading-tight">Webimot admin</p>
            <p className="text-xs text-slate-500">Your team and clients</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">{children}</div>
      </div>
    </main>
  );
}

function NotConfigured({ onDemo }: { onDemo?: () => void }) {
  return (
    <Shell>
      <h1 className="text-lg font-semibold">Login isn't set up yet</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        The admin area stays locked until its login is connected.
      </p>
      {onDemo && (
        <button type="button" onClick={onDemo} className="mt-5 h-10 w-full rounded-full border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-100">
          Open without login (dev only)
        </button>
      )}
    </Shell>
  );
}

function SignIn({ client, notice }: { client: SupabaseClient; notice?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | undefined>(notice);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(undefined);
    const { error: err } = await client.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (err) {
      setError(
        err.message === "Invalid login credentials"
          ? "That email and password don't match an admin account."
          : `Couldn't sign in: ${err.message}`,
      );
    }
  };

  return (
    <Shell>
      <h1 className="flex items-center gap-2 text-lg font-semibold">
        <Lock className="h-4 w-4 text-slate-400" aria-hidden /> Sign in
      </h1>
      <p className="mt-1 text-sm text-slate-600">For the Webimot team only.</p>
      <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
        <div>
          <label htmlFor="admin-email" className="text-sm font-medium text-slate-700">Email</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#3b76f6] focus:ring-2 focus:ring-[#3b76f6]/25"
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="text-sm font-medium text-slate-700">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-[#3b76f6] focus:ring-2 focus:ring-[#3b76f6]/25"
          />
        </div>
        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !email.trim() || !password}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-slate-900 text-sm font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="mt-4 text-xs leading-relaxed text-slate-500">Forgot the password? Reset it in the Supabase dashboard under Authentication → Users.</p>
    </Shell>
  );
}

function DbBanner({ state, token, onDone }: { state: DbState; token: string; onDone: (s: DbState) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  if (state === "ready") return null;
  const prepare = async () => {
    setBusy(true);
    setError(undefined);
    try {
      const r = await fetch("/api/admin/setup-db", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
      const body = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(body.message || `HTTP ${r.status}`);
      onDone(body.db);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div role="status" className="fixed bottom-4 left-4 z-50 max-w-sm rounded-2xl border border-amber-200 bg-amber-50 p-4 font-sans text-sm text-amber-950 shadow-lg">
      {state === "missing" ? (
        <>
          <p className="font-semibold">The database isn't prepared yet</p>
          <p className="mt-1 text-amber-900">This creates the tables that keep booking and contact form leads. It's safe to run more than once.</p>
          <button type="button" onClick={prepare} disabled={busy} className="mt-3 inline-flex h-9 items-center gap-2 rounded-full bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-50">
            {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />} Prepare the database
          </button>
        </>
      ) : (
        <p>The server can't reach the database. Check that Supabase is connected to this project in Vercel, then redeploy.</p>
      )}
      {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
    </div>
  );
}

export default function AdminGate() {
  const [client, setClient] = useState<SupabaseClient | null | undefined>(undefined);
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [notice, setNotice] = useState<string>();
  const [devDemo, setDevDemo] = useState(false);
  const [verified, setVerified] = useState<{ token: string; db: DbState } | null>(null);

  useEffect(() => {
    let live = true;
    void loadClient().then((c) => live && setClient(c));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (!client) return;
    client.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = client.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [client]);

  // A signed-in account is checked by the server; one that isn't an admin is signed straight out.
  useEffect(() => {
    if (!client || !session) {
      setVerified(null);
      return;
    }
    if (!allowed(session.user.email)) {
      setNotice("This account doesn't have access to the admin area.");
      void client.auth.signOut();
      return;
    }
    let live = true;
    fetch("/api/admin/me", { headers: { Authorization: `Bearer ${session.access_token}` } })
      .then(async (r) => {
        const body = await r.json().catch(() => ({}));
        if (!live) return;
        if (r.ok) setVerified({ token: session.access_token, db: body.db });
        else {
          setNotice(body.message || "This account doesn't have access to the admin area.");
          void client.auth.signOut();
        }
      })
      .catch(() => live && setNotice("Couldn't reach the server. Try again in a moment."));
    return () => {
      live = false;
    };
  }, [client, session]);

  const onBlog = onBlogAnalytics();
  if (client === undefined) return <Loading label="Opening…" />;
  if (!client) {
    if (devDemo) return <Suspense fallback={<Loading label="Opening…" />}>{onBlog ? <BlogAnalyticsPage /> : <AiOfficePage />}</Suspense>;
    return <NotConfigured onDemo={import.meta.env.DEV ? () => setDevDemo(true) : undefined} />;
  }
  if (session === undefined) return <Loading label="Checking your sign-in…" />;
  if (!session) return <SignIn client={client} notice={notice} />;
  if (!verified) return notice ? <SignIn client={client} notice={notice} /> : <Loading label="Checking your access…" />;

  const onSignOut = () => {
    setNotice(undefined);
    void client.auth.signOut();
  };
  const account = { email: session.user.email ?? "", token: session.access_token, onSignOut };
  return (
    <>
      <Suspense fallback={<Loading label={onDesk() ? "Opening…" : onBlog ? "Opening blog analytics…" : "Opening the office…"} />}>
        {onDesk() ? <DeskPage account={account} /> : onBlog ? <BlogAnalyticsPage account={account} /> : <AiOfficePage account={account} />}
      </Suspense>
      <DbBanner state={verified.db} token={verified.token} onDone={(db) => setVerified((v) => (v ? { ...v, db } : v))} />
    </>
  );
}
