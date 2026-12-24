import { Building2, Contact, LogOut, Sun, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import Clients from "./Clients";
import Drafts from "./Drafts";
import type { GroupId } from "./parts";
import Review from "./Review";
import Team from "./Team";
import Today from "./Today";
import { useDesk } from "./useDesk";

// The desk: /admin/today, /admin/clients (and /admin/clients/<id>), /admin/team,
// /admin/review/<question> and /admin/drafts/<agent>. Built for a phone first; the 3D office stays at /admin/ai-office.

const TABS = [
  { id: "today", label: "Today", icon: Sun },
  { id: "clients", label: "Clients", icon: Contact },
  { id: "team", label: "Team", icon: Users },
] as const;
type Page = "today" | "clients" | "team" | "review" | "drafts";
interface Place {
  page: Page;
  id?: string;
}
const fromPath = (): Place => {
  const [, , page, id] = window.location.pathname.split("/");
  return page === "clients" || page === "team" || ((page === "review" || page === "drafts") && id) ? { page, id: id ? decodeURIComponent(id) : undefined } : { page: "today" };
};

export default function DeskPage({ account }: { account: { email: string; token: string; onSignOut: () => void } }) {
  const [place, setPlace] = useState<Place>(fromPath);
  const [group, setGroup] = useState<GroupId>("all");
  const desk = useDesk(account.token);
  const { data, error } = desk;

  useEffect(() => {
    document.title = "Webimot";
    const back = () => setPlace(fromPath());
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  const go = useCallback((page: Page, id?: string, keepScroll = false) => {
    const path = `/admin/${page}${id ? `/${encodeURIComponent(id)}` : ""}`;
    if (path !== window.location.pathname) window.history.pushState(null, "", path);
    setPlace({ page, id });
    if (!keepScroll) window.scrollTo(0, 0);
  }, []);

  const waiting = data ? data.enquiries.filter((e) => !e.done).length + data.asks.filter((a) => !a.answer).length + data.tasks.filter((t) => t.status === "awaiting_approval").length + new Set(data.items.filter((i) => i.status === "waiting").map((i) => i.agentId)).size : 0;
  const item = "flex min-h-14 w-full flex-col items-center justify-center gap-0.5 text-xs font-medium lg:min-h-11 lg:flex-row lg:justify-start lg:gap-3 lg:rounded-xl lg:px-3 lg:text-sm";
  const badge = "grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#c2410c] px-1 text-[11px] font-semibold tabular-nums text-white";
  const icon = "h-[22px] w-[22px] lg:h-[18px] lg:w-[18px]";

  return (
    <div className="ao-root min-h-dvh bg-[#f1f4fa] font-sans text-[#14213d] lg:pl-52">
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t border-[#dde4f0] bg-white pb-[env(safe-area-inset-bottom)] lg:inset-y-0 lg:right-auto lg:flex lg:w-52 lg:flex-col lg:border-r lg:border-t-0 lg:pb-5">
        <p className="hidden px-6 pb-6 pt-10 font-['Poppins'] text-xl font-semibold lg:block">Webimot</p>
        <ul className="flex lg:block lg:flex-1 lg:space-y-1 lg:px-3">
          {TABS.map(({ id, label, icon: Icon }) => {
            const on = place.page === id || (id === "today" && (place.page === "review" || place.page === "drafts"));
            return (
              <li key={id} className="flex-1">
                <button type="button" aria-current={on ? "page" : undefined} onClick={() => go(id)} className={`${item} ${on ? "text-[#2459d6] lg:bg-[#e8effe]" : "text-[#56627a] hover:text-[#14213d]"}`}>
                  <span className="relative">
                    <Icon className={icon} aria-hidden />
                    {id === "today" && waiting > 0 && <span className={`${badge} absolute -right-2.5 -top-1.5 lg:hidden`}>{waiting}<span className="sr-only"> waiting for you</span></span>}
                  </span>
                  {label}
                  {id === "today" && waiting > 0 && <span className={`${badge} ml-auto hidden lg:grid`}>{waiting}<span className="sr-only"> waiting for you</span></span>}
                </button>
              </li>
            );
          })}
          <li className="flex-1">
            <a href="/admin/ai-office" className={`${item} text-[#56627a] hover:text-[#14213d]`}><Building2 className={icon} aria-hidden /> Office</a>
          </li>
        </ul>
        <button type="button" onClick={account.onSignOut} title={account.email} className="mx-3 hidden min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-[#56627a] hover:text-[#14213d] lg:flex">
          <LogOut className="h-[18px] w-[18px]" aria-hidden /> Sign out
        </button>
      </nav>

      <main className="pb-[calc(3.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        {error && data && <p role="alert" className="bg-[#fde8e8] px-4 py-2.5 text-center text-sm text-[#a12020]">Showing the last loaded data. {error}</p>}
        {!data ? (
          <p className="grid min-h-[70dvh] place-items-center px-6 text-center text-sm leading-relaxed text-[#3b4761]" role="status">{error ?? "Opening…"}</p>
        ) : place.page === "clients" ? (
          <Clients data={data} desk={desk} group={group} onGroup={setGroup} openId={place.id} onOpen={(id) => go("clients", id, true)} />
        ) : place.page === "team" ? (
          <Team data={data} desk={desk} />
        ) : place.page === "review" ? (
          <Review key={place.id} askId={place.id!} ask={data.asks.find((a) => a.id === place.id)} desk={desk} onBack={() => go("today")} />
        ) : place.page === "drafts" ? (
          <Drafts agentId={place.id!} items={data.items.filter((i) => i.agentId === place.id)} desk={desk} onBack={() => go("today")} />
        ) : (
          <Today data={data} desk={desk} onReview={(id) => go("review", id)} onDrafts={(id) => go("drafts", id)} onClients={(g) => { setGroup(g); go("clients"); }} />
        )}
        {data && place.page === "team" && (
          <p className="px-4 pb-8 text-center lg:hidden"><button type="button" onClick={account.onSignOut} className="min-h-11 px-3 text-sm font-semibold text-[#2459d6]">Sign out</button></p>
        )}
      </main>
    </div>
  );
}
