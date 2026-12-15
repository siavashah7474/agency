import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Building2, ExternalLink, Loader2, LogOut, RefreshCw } from "lucide-react";
import { blogPosts } from "@/data/blog";
import AnalyticsDashboard, { type Dashboard } from "./AnalyticsDashboard";

// Admin → Blog analytics. One row per post: views, Google search impressions, clicks, CTR and
// average position. Numbers come from /api/blog-stats (server side, admins only), which reads
// our own counter (blog_views), Vercel Web Analytics, Google Analytics 4 and Search Console,
// each once it is connected.

type PostStats = { ownViews?: number; vercelViews?: number; gaViews?: number; impressions?: number; clicks?: number; position?: number };
type Stats = {
  posts: Record<string, PostStats>;
  sources: { vercel: boolean; ga4: boolean; searchConsole: boolean; own?: boolean };
  snapshot?: { vercel: boolean; ga4: boolean; searchConsole: boolean; at: string };
  dashboard?: Dashboard;
  ownSince?: string;
  errors: string[];
  updatedAt: string;
};
type Account = { email: string; token: string; onSignOut: () => void };
type SortKey = "date" | "ownViews" | "vercelViews" | "gaViews" | "impressions" | "clicks" | "ctr" | "position";

const fmt = (n?: number) => (n === undefined ? "—" : n.toLocaleString("en"));
const pct = (n?: number) => (n === undefined ? "—" : `${(n * 100).toFixed(1)}%`);

export default function BlogAnalyticsPage({ account }: { account?: Account }) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [message, setMessage] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({ key: "date", desc: true });

  const load = async (fresh = false) => {
    setState("loading");
    try {
      const r = await fetch(`/api/blog-stats${fresh ? "?fresh=1" : ""}`, { headers: account ? { Authorization: `Bearer ${account.token}` } : {} });
      const body = await r.json().catch(() => null);
      if (!r.ok || !body?.posts) throw new Error(body?.message || "The stats service isn't reachable here. It runs on webimot.com.");
      setStats(body as Stats);
      setState("ready");
    } catch (e) {
      setMessage((e as Error).message);
      setState("error");
    }
  };
  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows = useMemo(() => {
    const list = blogPosts.map((p) => {
      const s = stats?.posts[p.slug] ?? {};
      const ctr = s.impressions ? (s.clicks ?? 0) / s.impressions : undefined;
      // With our counter on, a post nobody opened yet has 0 views, not "no data".
      const ownViews = stats?.sources.own ? s.ownViews ?? 0 : undefined;
      // Sort by the publish date itself: the post list isn't kept in date order.
      // Posts from the same day keep their list order (the sort is stable).
      const published = Date.parse(`${p.date} 12:00`) || 0;
      return { post: p, published, ...s, ownViews, ctr };
    });
    const val = (r: (typeof list)[number]) => (sort.key === "date" ? r.published : r[sort.key]);
    return list.sort((a, b) => {
      const x = val(a), y = val(b);
      if (x === undefined && y === undefined) return 0;
      if (x === undefined) return 1;
      if (y === undefined) return -1;
      // A lower position is better, so "best first" for position means ascending.
      const dir = sort.key === "position" ? !sort.desc : sort.desc;
      return dir ? y - x : x - y;
    });
  }, [stats, sort]);

  const totals = useMemo(() => {
    const sum = (k: keyof PostStats) => {
      const v = rows.map((r) => r[k]).filter((n): n is number => n !== undefined);
      return v.length ? v.reduce((a, b) => a + b, 0) : undefined;
    };
    const impressions = sum("impressions");
    const clicks = sum("clicks");
    return { ownViews: sum("ownViews"), vercelViews: sum("vercelViews"), gaViews: sum("gaViews"), impressions, clicks, ctr: impressions ? (clicks ?? 0) / impressions : undefined };
  }, [rows]);

  const sources = stats?.sources;
  const snap = stats?.snapshot;
  const snapDay = snap ? new Date(snap.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "";
  // Before the first answer nothing is known yet, so the chips must not claim "not connected".
  const pending = !stats && state === "loading";
  const offLabel = stats ? "not connected" : pending ? "checking…" : "no answer";
  const Th = ({ k, label, hint }: { k: SortKey; label: string; hint: string }) => (
    <th scope="col" aria-sort={sort.key === k ? (sort.desc ? "descending" : "ascending") : "none"} className="whitespace-nowrap px-3 py-2.5 text-right font-medium">
      <button type="button" title={hint} onClick={() => setSort((s) => ({ key: k, desc: s.key === k ? !s.desc : true }))} className="inline-flex items-center gap-1 rounded hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b76f6]">
        {label}
        {sort.key === k && (sort.desc ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />)}
      </button>
    </th>
  );

  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 font-sans text-slate-900">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3b76f6] font-['Poppins'] text-lg font-bold text-white" aria-hidden>W</span>
          <div>
            <h1 className="text-base font-semibold leading-tight">Website & blog analytics</h1>
            <p className="text-xs text-slate-500">Webimot admin</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <a href="/admin/ai-office" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-300 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-100">
            <Building2 className="h-4 w-4" /> AI Office
          </a>
          <button type="button" onClick={() => void load(true)} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100" aria-label="Refresh">
            <RefreshCw className={`h-4 w-4 ${state === "loading" ? "animate-spin" : ""}`} />
          </button>
          {account && (
            <button type="button" onClick={account.onSignOut} title={`Signed in as ${account.email}`} className="grid h-9 w-9 place-items-center rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100" aria-label={`Sign out (${account.email})`}>
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <ul className="mb-4 flex flex-wrap gap-2 text-xs" aria-label="Data sources">
          {[
            { on: sources?.own, name: "Blog post counter", detail: `counting since ${stats?.ownSince ? new Date(`${stats.ownSince}T12:00:00`).toLocaleDateString("en-GB", { dateStyle: "medium" }) : "today"}` },
            { on: sources?.vercel, snap: snap?.vercel, name: "Vercel views", detail: "last 30 days" },
            { on: sources?.ga4, snap: snap?.ga4, name: "Google Analytics views", detail: "since 2024" },
            { on: sources?.searchConsole, snap: snap?.searchConsole, name: "Search Console", detail: "last 28 days" },
          ].map((s) => (
            <li key={s.name} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium ${s.on ? "bg-emerald-50 text-emerald-800" : s.snap ? "bg-amber-50 text-amber-800" : "bg-slate-200/70 text-slate-600"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${s.on ? "bg-emerald-500" : s.snap ? "bg-amber-500" : "bg-slate-400"}`} aria-hidden />
              {s.name}: {s.on ? s.detail : s.snap ? `snapshot ${snapDay}` : offLabel}
            </li>
          ))}
          {pending && (
            <li className="ml-auto inline-flex items-center gap-1.5 self-center text-slate-500" role="status">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading numbers…
            </li>
          )}
          {stats && <li className="ml-auto self-center text-slate-500">Updated {new Date(stats.updatedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</li>}
        </ul>

        {state === "error" && (
          <p role="alert" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            No live numbers yet: {message} The posts are listed below; their numbers appear once a source is connected (see docs/agents/blog-analytics-setup.md).
          </p>
        )}
        {stats?.errors.length ? (
          <p role="status" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            A source didn't answer: {stats.errors.join("; ")}. Its numbers below come from the snapshot.
          </p>
        ) : null}

        {stats?.dashboard && <AnalyticsDashboard data={stats.dashboard} />}

        <h2 className="mb-2 text-sm font-semibold text-slate-900">Blog posts</h2>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <caption className="sr-only">Views and Google search performance per blog post</caption>
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
              <tr>
                <th scope="col" className="px-3 py-2.5 text-left font-medium">
                  <button type="button" onClick={() => setSort((s) => ({ key: "date", desc: s.key === "date" ? !s.desc : true }))} className="inline-flex items-center gap-1 rounded hover:text-slate-900">
                    Post {sort.key === "date" && (sort.desc ? <ArrowDown className="h-3 w-3" /> : <ArrowUp className="h-3 w-3" />)}
                  </button>
                </th>
                <Th k="ownViews" label="Views (ours, 30 d)" hint="Post opens in the last 30 days, counted by webimot.com itself (once per visit, bots left out)" />
                <Th k="vercelViews" label="Views (Vercel, 30 d)" hint="Page views in the last 30 days, Vercel Web Analytics" />
                <Th k="gaViews" label="Views (GA)" hint="Page views since 2024, Google Analytics" />
                <Th k="impressions" label="Impressions" hint="Times the post appeared in Google search, last 28 days" />
                <Th k="clicks" label="Clicks" hint="Clicks from Google search, last 28 days" />
                <Th k="ctr" label="CTR" hint="Clicks divided by impressions" />
                <Th k="position" label="Position" hint="Average position in Google search (lower is better)" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.post.slug} className="hover:bg-slate-50" data-testid={`row-${r.post.slug}`}>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-3">
                      {r.post.image ? (
                        <img src={r.post.image.src.replace(/\.webp$/, "-800.webp")} alt="" className="h-10 w-16 shrink-0 rounded-md object-cover" loading="lazy" />
                      ) : (
                        <span className="h-10 w-16 shrink-0 rounded-md bg-slate-100" aria-hidden />
                      )}
                      <div className="min-w-0">
                        <a href={`/blog/${r.post.slug}`} target="_blank" rel="noreferrer" className="line-clamp-1 font-medium text-slate-900 hover:text-[#3b76f6]">
                          {r.post.title} <ExternalLink className="inline h-3 w-3 text-slate-400" aria-hidden />
                        </a>
                        <p className="text-xs text-slate-500">{r.post.date} · {r.post.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmt(r.ownViews)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmt(r.vercelViews)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmt(r.gaViews)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmt(r.impressions)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{fmt(r.clicks)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{pct(r.ctr)}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{r.position === undefined ? "—" : r.position.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-slate-200 bg-slate-50 text-xs font-semibold">
              <tr>
                <th scope="row" className="px-3 py-2.5 text-left">All {rows.length} posts</th>
                <td className="px-3 py-2.5 text-right tabular-nums">{fmt(totals.ownViews)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{fmt(totals.vercelViews)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{fmt(totals.gaViews)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{fmt(totals.impressions)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{fmt(totals.clicks)}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{pct(totals.ctr)}</td>
                <td className="px-3 py-2.5" />
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          On the public blog, a post shows its view count once it passes 10 views. Impressions, clicks and position stay here only.
        </p>
      </main>
    </div>
  );
}
