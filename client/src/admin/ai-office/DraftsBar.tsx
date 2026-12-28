import type { OfficeState } from "@shared/ai-office";

// Finished drafts (stories, posts, blogs, designs, website changes) are approved on the desk, never in the
// office. This bar says how many wait and leads straight to them. In the demo it says that nothing counts.

export const draftsOf = (state: OfficeState, agentId: string) => (state.demo ? undefined : state.drafts?.find((d) => d.agentId === agentId));
/** How many drafts wait for Sia's OK: of one agent, or of the whole team. */
export const waitingDrafts = (state: OfficeState, agentId?: string) => (state.demo ? [] : state.drafts ?? []).reduce((n, d) => n + (!agentId || d.agentId === agentId ? d.waiting : 0), 0);
export const draftsHref = (agentId: string) => `/admin/drafts/${encodeURIComponent(agentId)}`;

export default function DraftsBar({ state, onLive, onAll }: { state: OfficeState; onLive?: () => void; onAll: () => void }) {
  if (state.demo) {
    return onLive ? (
      <div role="status" className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
        <p><strong className="font-semibold">This is the demo.</strong> The work here is made up, and nothing is approved or saved.</p>
        <button type="button" onClick={onLive} className="min-h-11 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">Back to live data</button>
      </div>
    ) : null;
  }
  const drafts = state.drafts ?? [];
  if (!drafts.length) return null;
  const name = (id: string) => state.agents[id]?.name ?? id;
  const total = waitingDrafts(state);
  const today = drafts.reduce((n, d) => n + d.today, 0);
  return (
    <nav aria-label="Drafts waiting for your OK" className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-orange-200 bg-orange-50 px-4 py-2 text-sm text-orange-900 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-200">
      <p>
        <strong className="font-semibold">{total === 1 ? "1 draft is waiting for your OK." : `${total} drafts are waiting for your OK.`}</strong>{" "}
        {today > 0 && (today === 1 ? "1 is for today." : `${today} are for today.`)}
      </p>
      <ul className="flex flex-wrap gap-2">
        {drafts.map((d, i) => (
          <li key={d.agentId}>
            <a href={draftsHref(d.agentId)} className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${i === 0 ? "bg-slate-900 text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200" : "border border-orange-300 bg-white hover:bg-orange-50 dark:border-orange-500/40 dark:bg-transparent dark:hover:bg-orange-500/10"}`}>
              {i === 0 ? `Look at ${name(d.agentId)}'s drafts (${d.waiting})` : `${name(d.agentId)} (${d.waiting})`}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={onAll} className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold underline underline-offset-4">All requests</button>
        </li>
      </ul>
    </nav>
  );
}
