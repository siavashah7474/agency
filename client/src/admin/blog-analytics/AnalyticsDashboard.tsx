import type { ReactNode } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Site-wide charts above the blog table.
//   1. Live traffic from the site's own page counter (every public page, counted by our server).
//   2. Google search, from Search Console.
//   3. Other sources (Google Analytics, Vercel), folded away once the counter has numbers.
// Each panel says where its numbers come from and whether they are live or the hand-read
// snapshot (used until that source is connected).

export type Dashboard = {
  own?: {
    live: boolean;
    since: string | null;
    views: number;
    visits: number;
    today: number;
    daily: { day: string; views: number; visits: number }[];
    pages: { path: string; views: number }[];
    referrers: { name: string; visits: number }[];
    countries: { name: string; visits: number }[];
    devices: { name: string; visits: number }[];
  };
  vercel: {
    live: boolean;
    range: string;
    daily: { day: string; visitors: number; pageviews: number }[];
    countries: { name: string; visitors: number }[];
    devices: { name: string; visitors: number }[];
    pages?: { path: string; views: number; visitors: number }[];
    referrers?: { name: string; visitors: number }[];
  };
  ga: {
    live: boolean;
    range: string;
    views: number;
    users: number;
    pages: { path: string; views: number; users: number }[];
    channels: { name: string; sessions: number }[];
  };
  gsc: {
    live: boolean;
    range: string;
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
    daily: { day: string; clicks: number; impressions: number }[];
    queries: { query: string; clicks: number; impressions: number; position: number }[];
    recent?: {
      at: string;
      range: string;
      clicks: number;
      impressions: number;
      position: number;
      queries: { query: string; impressions: number; position: number }[];
      pages: { path: string; impressions: number; position: number }[];
    };
  };
  snapshotAt: string;
};

const BLUE = "#3b76f6";
const GRID = "#e2e8f0";
const AXIS = "#64748b";
const fmt = (n: number) => n.toLocaleString("en");
const shortDay = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const countryName = (() => {
  let names: Intl.DisplayNames | null = null;
  try {
    names = new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    /* older browsers: show the code */
  }
  return (code: string) => (code.length === 2 && names?.of(code.toUpperCase())) || code;
})();

function Badge({ live, at }: { live: boolean; at: string }) {
  const when = new Date(at).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return live ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden /> Live
    </span>
  ) : (
    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800" title="Read from the source's own dashboard; becomes live once the source is connected">
      Snapshot {when}
    </span>
  );
}

function Panel({ title, source, live, at, children, className = "" }: { title: string; source: string; live: boolean; at: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-4 ${className}`}>
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">{source}</p>
        </div>
        <Badge live={live} at={at} />
      </div>
      {children}
    </section>
  );
}

function Tile({ label, value, sub, live, at }: { label: string; value: string; sub: string; live: boolean; at: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">{value}</p>
      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>{sub}</span>
        <Badge live={live} at={at} />
      </div>
    </div>
  );
}

/** Horizontal bars as plain HTML: exact labels, no axis needed, readable on a phone. */
function BarList({ rows, unit }: { rows: { label: string; value: number; title?: string }[]; unit: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.length) return <p className="text-sm text-slate-500">No data yet.</p>;
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 text-sm" title={`${r.title ?? r.label}: ${fmt(r.value)} ${unit}`}>
          <span className="truncate text-slate-700">{r.label}</span>
          <span className="text-right tabular-nums text-slate-900">{fmt(r.value)}</span>
          <span className="col-span-2 h-2 rounded-full bg-slate-100">
            <span className="block h-2 rounded-full" style={{ width: `${Math.max(2, (r.value / max) * 100)}%`, background: BLUE }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function OwnTooltip({ active, payload, label }: { active?: boolean; payload?: { payload: { views: number; visits: number } }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <p className="font-medium text-slate-900">{label ? shortDay(label) : ""}</p>
      <p className="text-slate-600">{fmt(p.views)} page views</p>
      <p className="text-slate-600">{fmt(p.visits)} visits</p>
    </div>
  );
}

function VisitTooltip({ active, payload, label }: { active?: boolean; payload?: { payload: { visitors: number; pageviews: number } }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <p className="font-medium text-slate-900">{label ? shortDay(label) : ""}</p>
      <p className="text-slate-600">{fmt(p.visitors)} visitors</p>
      <p className="text-slate-600">{fmt(p.pageviews)} page views</p>
    </div>
  );
}

function SearchTooltip({ active, payload, label }: { active?: boolean; payload?: { payload: { impressions: number; clicks: number } }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <p className="font-medium text-slate-900">{label ? shortDay(label) : ""}</p>
      <p className="text-slate-600">{fmt(p.impressions)} impressions</p>
      <p className="text-slate-600">{fmt(p.clicks)} clicks</p>
    </div>
  );
}

export default function AnalyticsDashboard({ data }: { data: Dashboard }) {
  const { own, vercel, ga, gsc, snapshotAt: at } = data;
  const devices = vercel.devices.reduce((s, d) => s + d.visitors, 0);
  const vViews = vercel.daily.reduce((s, d) => s + d.pageviews, 0);
  // Visitors can't be added up across days (one person on two days counts twice), so take
  // the device split, which counts each visitor once for the whole period.
  const vVisitors = devices || vercel.daily.reduce((s, d) => s + d.visitors, 0);
  const firstDay = vercel.daily.find((d) => d.pageviews > 0)?.day;
  // Don't draw the empty days before Vercel Analytics was switched on.
  const vDaily = firstDay ? vercel.daily.filter((d) => d.day >= firstDay) : vercel.daily;

  const counted = !!own?.live && own.views > 0;
  const since = own?.since ? `since ${shortDay(own.since)}` : "last 30 days";
  const ownSource = `Webimot counter, ${own?.daily.length === 30 ? "last 30 days" : since}`;
  const ownDevices = own?.devices.reduce((s, d) => s + d.visits, 0) ?? 0;

  return (
    <div className="mb-6 space-y-8">
      {own?.live && (
        <section aria-labelledby="live-traffic" className="space-y-4">
          <div>
            <h2 id="live-traffic" className="text-base font-semibold text-slate-900">Live traffic</h2>
            <p className="text-xs text-slate-500">
              Counted by the site itself on every public page. Bots and your own visits while signed in to the admin area are left out.
            </p>
          </div>

          {counted ? (
            <>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <Tile label="Page views today" value={fmt(own.today)} sub="Webimot counter" live at={at} />
                <Tile label="Page views" value={fmt(own.views)} sub={ownSource} live at={at} />
                <Tile label="Visits" value={fmt(own.visits)} sub={ownSource} live at={at} />
                <Tile label="Pages per visit" value={own.visits ? (own.views / own.visits).toFixed(1) : "0"} sub={ownSource} live at={at} />
              </div>

              <Panel title="Page views per day" source={ownSource} live at={at}>
                <div className="h-56" role="img" aria-label={`Page views per day, ${since}. ${fmt(own.views)} page views and ${fmt(own.visits)} visits in total.`}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={own.daily} margin={{ top: 4, right: 4, bottom: 0, left: -16 }} barCategoryGap={2}>
                      <CartesianGrid vertical={false} stroke={GRID} />
                      <XAxis dataKey="day" tickFormatter={shortDay} tick={{ fontSize: 11, fill: AXIS }} tickLine={false} axisLine={{ stroke: GRID }} minTickGap={16} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: AXIS }} tickLine={false} axisLine={false} />
                      <Tooltip content={<OwnTooltip />} cursor={{ fill: "#f1f5f9" }} />
                      <Bar dataKey="views" fill={BLUE} radius={[4, 4, 0, 0]} maxBarSize={28} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Panel>

              <div className="grid gap-4 lg:grid-cols-3">
                <Panel title="Most viewed pages" source={`${ownSource}, page views`} live at={at}>
                  <BarList unit="views" rows={own.pages.map((p) => ({ label: p.path, value: p.views }))} />
                </Panel>
                <Panel title="How visitors arrive" source={`${ownSource}, visits by referring site`} live at={at}>
                  <BarList unit="visits" rows={own.referrers.map((r) => ({ label: r.name, value: r.visits }))} />
                </Panel>
                <Panel title="Visitor countries" source={`${ownSource}, visits`} live at={at}>
                  <BarList unit="visits" rows={own.countries.map((c) => ({ label: countryName(c.name), value: c.visits }))} />
                  {ownDevices > 0 && (
                    <p className="mt-3 text-xs text-slate-500">
                      Devices: {own.devices.map((d) => `${d.name} ${Math.round((d.visits / ownDevices) * 100)}%`).join(", ")}
                    </p>
                  )}
                </Panel>
              </div>
            </>
          ) : (
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
              The counter is on. Numbers appear here as soon as a visitor opens a page; use the refresh button to check.
            </p>
          )}
        </section>
      )}

      <section aria-labelledby="google-search" className="space-y-4">
        <div>
          <h2 id="google-search" className="text-base font-semibold text-slate-900">Google search</h2>
          <p className="text-xs text-slate-500">
            How often webimot.com shows up in Google.{" "}
            {!gsc.live && `Read by hand on ${new Date(at).toLocaleDateString("en-GB", { dateStyle: "long" })}; turns live once Google accepts the read-only account.`}
          </p>
        </div>

        {gsc.recent && (
          <Panel
            title="Latest: the last 24 hours"
            source={`Search Console, ${gsc.recent.range}. Fresh numbers that Google may still adjust.`}
            live={gsc.live}
            at={gsc.recent.at}
          >
            <p className="mb-4 text-sm text-slate-700">
              <span className="font-semibold tabular-nums text-slate-900">{fmt(gsc.recent.impressions)}</span> impressions,{" "}
              <span className="font-semibold tabular-nums text-slate-900">{fmt(gsc.recent.clicks)}</span> clicks, average position{" "}
              <span className="font-semibold tabular-nums text-slate-900">{gsc.recent.position.toFixed(1)}</span>
            </p>
            <div className="grid gap-x-8 gap-y-5 lg:grid-cols-2">
              <div>
                <h4 className="mb-2 text-xs font-medium text-slate-500">Searches that showed the site</h4>
                <BarList unit="impressions" rows={gsc.recent.queries.map((q) => ({ label: q.query, value: q.impressions, title: `${q.query} (position ${q.position.toFixed(1)})` }))} />
              </div>
              <div>
                <h4 className="mb-2 text-xs font-medium text-slate-500">Pages Google showed</h4>
                <BarList unit="impressions" rows={gsc.recent.pages.map((p) => ({ label: p.path, value: p.impressions, title: `${p.path} (position ${p.position.toFixed(1)})` }))} />
              </div>
            </div>
          </Panel>
        )}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Tile label="Impressions" value={fmt(gsc.impressions)} sub={gsc.range} live={gsc.live} at={at} />
          <Tile label="Clicks" value={fmt(gsc.clicks)} sub={gsc.range} live={gsc.live} at={at} />
          <Tile label="Click rate" value={`${(gsc.ctr * 100).toFixed(1)}%`} sub="Clicks per impression" live={gsc.live} at={at} />
          <Tile label="Average position" value={gsc.position.toFixed(1)} sub="Lower is better" live={gsc.live} at={at} />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Panel title="Impressions per day" source={`Search Console, ${gsc.range}`} live={gsc.live} at={at}>
            {gsc.daily.length ? (
              <div className="h-56" role="img" aria-label={`Daily Google search impressions, ${gsc.range}. Peak ${fmt(Math.max(...gsc.daily.map((d) => d.impressions)))} impressions.`}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gsc.daily} margin={{ top: 4, right: 4, bottom: 0, left: -16 }} barCategoryGap={2}>
                    <CartesianGrid vertical={false} stroke={GRID} />
                    <XAxis dataKey="day" tickFormatter={shortDay} tick={{ fontSize: 11, fill: AXIS }} tickLine={false} axisLine={{ stroke: GRID }} minTickGap={16} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: AXIS }} tickLine={false} axisLine={false} />
                    <Tooltip content={<SearchTooltip />} cursor={{ fill: "#f1f5f9" }} />
                    <Bar dataKey="impressions" fill={BLUE} radius={[4, 4, 0, 0]} maxBarSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No search data yet.</p>
            )}
          </Panel>

          <Panel title="Top searches" source={`Search Console, ${gsc.range}`} live={gsc.live} at={at}>
            {gsc.queries.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <caption className="sr-only">Searches that showed webimot.com in Google</caption>
                  <thead className="text-xs text-slate-500">
                    <tr>
                      <th scope="col" className="pb-2 text-left font-medium">Search</th>
                      <th scope="col" className="pb-2 text-right font-medium">Impressions</th>
                      <th scope="col" className="pb-2 text-right font-medium">Clicks</th>
                      <th scope="col" className="pb-2 text-right font-medium" title="Average position in Google (lower is better)">Position</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {gsc.queries.map((q) => (
                      <tr key={q.query}>
                        <td className="max-w-[16rem] truncate py-1.5 pr-3 text-slate-700">{q.query}</td>
                        <td className="py-1.5 text-right tabular-nums">{fmt(q.impressions)}</td>
                        <td className="py-1.5 text-right tabular-nums">{fmt(q.clicks)}</td>
                        <td className="py-1.5 text-right tabular-nums">{q.position.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-slate-500">No searches yet.</p>
            )}
          </Panel>
        </div>
      </section>

      {/* Open until the counter has numbers of its own; afterwards it's background. */}
      <details open={!counted} className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
        <summary className="cursor-pointer text-sm font-semibold text-slate-900 marker:text-slate-400">
          Earlier numbers from Google Analytics and Vercel
          <span className="ml-2 font-normal text-slate-500">from before the counter started</span>
        </summary>
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Tile label="Page views" value={fmt(ga.views)} sub={`Google Analytics, ${ga.range}`} live={ga.live} at={at} />
            <Tile label="Visitors" value={fmt(ga.users)} sub={`Google Analytics, ${ga.range}`} live={ga.live} at={at} />
            <Tile label="Page views" value={fmt(vViews)} sub={`Vercel, ${vercel.range}`} live={vercel.live} at={at} />
            <Tile label="Visitors" value={fmt(vVisitors)} sub={`Vercel, ${vercel.range}`} live={vercel.live} at={at} />
          </div>

          {vercel.live && vDaily.length > 0 && (
            <Panel title="Visitors per day" source={`Vercel Web Analytics, ${vercel.range}${firstDay ? `, counting since ${shortDay(firstDay)}` : ""}`} live at={at}>
              <div className="h-56" role="img" aria-label={`Visitors per day, ${vercel.range}. ${fmt(vVisitors)} visitors and ${fmt(vViews)} page views in total.`}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={vDaily} margin={{ top: 4, right: 4, bottom: 0, left: -16 }} barCategoryGap={2}>
                    <CartesianGrid vertical={false} stroke={GRID} />
                    <XAxis dataKey="day" tickFormatter={shortDay} tick={{ fontSize: 11, fill: AXIS }} tickLine={false} axisLine={{ stroke: GRID }} minTickGap={16} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: AXIS }} tickLine={false} axisLine={false} />
                    <Tooltip content={<VisitTooltip />} cursor={{ fill: "#f1f5f9" }} />
                    <Bar dataKey="visitors" fill={BLUE} radius={[4, 4, 0, 0]} maxBarSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          )}

          <div className="grid gap-4 lg:grid-cols-3">
            <Panel title="Most viewed pages" source={`Google Analytics, ${ga.range}, page views`} live={ga.live} at={at}>
              <BarList unit="views" rows={ga.pages.map((p) => ({ label: p.path, value: p.views, title: `${p.path} (${fmt(p.users)} visitors)` }))} />
            </Panel>
            <Panel title="How visitors arrived" source={`Google Analytics, ${ga.range}, sessions by channel`} live={ga.live} at={at}>
              <BarList unit="sessions" rows={ga.channels.map((c) => ({ label: c.name, value: c.sessions }))} />
            </Panel>
            <Panel title="Visitor countries" source={`Vercel Web Analytics, ${vercel.range}, visitors`} live={vercel.live} at={at}>
              <BarList unit="visitors" rows={vercel.countries.map((c) => ({ label: countryName(c.name), value: c.visitors }))} />
              {devices > 0 && (
                <p className="mt-3 text-xs text-slate-500">
                  Devices: {vercel.devices.map((d) => `${d.name} ${Math.round((d.visitors / devices) * 100)}%`).join(", ")}
                </p>
              )}
            </Panel>
          </div>
        </div>
      </details>
    </div>
  );
}
