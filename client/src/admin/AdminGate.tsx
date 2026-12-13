import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";
import { Loader2, Lock } from "lucide-react";
import { Suspense, lazy, useEffect, useState, type FormEvent } from "react";

// The admin area's front door. Nothing behind it loads until someone has signed in with a
// Supabase account: the office's code is fetched only after login.
//
// Setup (once):
//   1. In Supabase → Authentication → Users, add the admin user (email + password).
//   2. In Supabase → Authentication → Sign In / Providers, turn off "Allow new users to sign up",
//      so nobody can create an account from outside.
//   3. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (and optionally VITE_ADMIN_EMAILS,
//      a comma-separated allow-list) in client/.env.local for development and in Vercel.
//
// The office is a demo on simulated data, so there is no private data behind this gate yet.
// When real data arrives, it must also be protected in Supabase itself (row-level security),
// because a gate in the browser only decides what the page shows.

const AiOfficePage = lazy(() => import("./ai-office/AiOfficePage"));
const BlogAnalyticsPage = lazy(() => import("./blog-analytics/BlogAnalyticsPage"));
const onBlogAnalytics = () => window.location.pathname.startsWith("/admin/blog-analytics");

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const allowList = ((import.meta.env.VITE_ADMIN_EMAILS as string | undefined) ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

const supabase: SupabaseClient | null = url && anonKey ? createClient(url, anonKey) : null;

const allowed = (email?: string) => !!email && (allowList.length === 0 || allowList.includes(email.toLowerCase()));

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
            <p className="text-xs text-slate-500">AI Office</p>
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
        This page needs <code className="rounded bg-slate-100 px-1 text-[12px]">VITE_SUPABASE_URL</code> and{" "}
        <code className="rounded bg-slate-100 px-1 text-[12px]">VITE_SUPABASE_ANON_KEY</code>. Until they are set, the office stays locked.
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

export default function AdminGate() {
  const [session, setSession] = useState<Session | null | undefined>(supabase ? undefined : null);
  const [notice, setNotice] = useState<string>();
  const [devDemo, setDevDemo] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  // A signed-in account that isn't on the allow-list is signed straight back out.
  useEffect(() => {
    if (supabase && session && !allowed(session.user.email)) {
      setNotice("This account doesn't have access to the admin area.");
      void supabase.auth.signOut();
    }
  }, [session]);

  if (!supabase) {
    if (devDemo) return <Suspense fallback={<Loading label="Opening…" />}>{onBlogAnalytics() ? <BlogAnalyticsPage /> : <AiOfficePage />}</Suspense>;
    return <NotConfigured onDemo={import.meta.env.DEV ? () => setDevDemo(true) : undefined} />;
  }
  if (session === undefined) return <Loading label="Checking your sign-in…" />;
  if (!session || !allowed(session.user.email)) return <SignIn client={supabase} notice={notice} />;

  const onSignOut = () => {
    setNotice(undefined);
    void supabase.auth.signOut();
  };
  if (onBlogAnalytics()) {
    return (
      <Suspense fallback={<Loading label="Opening blog analytics…" />}>
        <BlogAnalyticsPage account={{ email: session.user.email ?? "", token: session.access_token, onSignOut }} />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<Loading label="Opening the office…" />}>
      <AiOfficePage
        account={{
          email: session.user.email ?? "",
          onSignOut: () => {
            setNotice(undefined);
            void supabase.auth.signOut();
          },
        }}
      />
    </Suspense>
  );
}
