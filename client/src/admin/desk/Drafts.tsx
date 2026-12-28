import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { DraftItem } from "@shared/desk";
import { btn, dayLabel, field, nameOf, Problem, shortDate } from "./parts";
import { type Desk, useAction } from "./useDesk";

// One agent's finished drafts: the picture and the exact text, with Approve, Ask for a change and
// Don't use. The OK is tied to the version shown here; the server refuses it if the draft changed.

export const KIND: Record<DraftItem["kind"], [string, string]> = {
  story: ["story", "stories"], post: ["post", "posts"], carousel: ["carousel", "carousels"], reel: ["Reel", "Reels"],
  reply: ["reply", "replies"], blog: ["blog post", "blog posts"], design: ["design", "designs"],
  release: ["website change", "website changes"], email: ["email", "emails"],
};
/** "14 stories", or "6 drafts" when they are different things. */
export const countOf = (items: DraftItem[]) => {
  const [one, many] = new Set(items.map((i) => i.kind)).size === 1 ? KIND[items[0].kind] : ["draft", "drafts"];
  return `${items.length} ${items.length === 1 ? one : many}`;
};
const weekday = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
const pictureOf = (id: string) => `/api/files/${id}`;

export default function Drafts({ items, agentId, desk, onBack }: { items: DraftItem[]; agentId: string; desk: Desk; onBack: () => void }) {
  const name = nameOf(agentId);
  const waiting = items.filter((i) => i.status === "waiting");
  const decided = items.filter((i) => i.status !== "waiting");
  const ready = waiting.filter((i) => !i.more && i.kind !== "email"); // a long text has to be opened first, an email goes out at once
  const { busy, error, run } = useAction();
  const approveAll = () => run("all", () => desk.act("/api/admin/desk/items", { decision: "approve", items: ready.map(({ id, version }) => ({ id, version })) }));

  return (
    <div className={`mx-auto max-w-2xl px-4 pt-3 sm:px-6 lg:pt-9 ${ready.length > 1 ? "pb-32" : "pb-10"}`}>
      <button type="button" onClick={onBack} className="-ml-2 inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-[#2459d6]">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Today
      </button>
      <h1 className="mt-1 break-words font-['Poppins'] text-2xl font-semibold leading-tight">
        {waiting.length ? `${countOf(waiting)} from ${name}` : `Nothing from ${name} is waiting`}
      </h1>
      {waiting.length > 0 && <p className="mt-1.5 text-[15px] leading-relaxed text-[#56627a]">Only what you approve goes out, exactly as you see it here.</p>}
      <ul className="mt-5 space-y-4">
        {waiting.map((i) => <Draft key={i.id} item={i} desk={desk} />)}
      </ul>
      {decided.length > 0 && (
        <section aria-labelledby="decided" className="mt-9">
          <h2 id="decided" className="font-['Poppins'] text-lg font-semibold">Decided</h2>
          <ul className="mt-3 space-y-2">
            {decided.map((i) => <Decided key={i.id} item={i} desk={desk} />)}
          </ul>
        </section>
      )}
      {ready.length > 1 && (
        <div className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-20 border-t border-[#dde4f0] bg-white px-4 py-3 lg:bottom-0 lg:left-52">
          <div className="mx-auto max-w-2xl">
            <Problem>{error}</Problem>
            <button type="button" disabled={!!busy} onClick={approveAll} className={`${btn.main} w-full ${error ? "mt-3" : ""}`}>{busy ? "Saving…" : `Approve all ${ready.length}`}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/** A video that loads nothing until it comes into view. A Reel shows its cover and loads when Sia presses play. */
function Video({ id, cover, label }: { id: string; cover?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (cover || !ref.current) return;
    const watch = new IntersectionObserver((seen) => seen.some((e) => e.isIntersecting) && (setNear(true), watch.disconnect()), { rootMargin: "200px" });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [cover]);
  return <video ref={ref} src={pictureOf(id)} poster={cover && pictureOf(cover)} controls playsInline preload={near ? "metadata" : "none"} aria-label={label} className="max-h-[70dvh] max-w-full shrink-0 snap-center rounded-xl" />;
}

export function Draft({ item: i, desk }: { item: DraftItem; desk: Desk }) {
  const { busy, error, run } = useAction();
  const [asking, setAsking] = useState(false);
  const [note, setNote] = useState("");
  const [full, setFull] = useState<{ body: string; version: string }>();
  const text = full?.version === i.version ? full.body : i.body;
  const cut = i.more && text === i.body;
  const decide = (decision: "approve" | "change" | "drop") =>
    run(decision, () => desk.act("/api/admin/desk/items", { decision, note: decision === "change" ? note.trim() : undefined, items: [{ id: i.id, version: i.version }] }));
  // A new version is a new draft to look at: an old remark must not stick to it.
  useEffect(() => { setAsking(false); setNote(""); }, [i.version]);

  return (
    <li className="overflow-hidden rounded-2xl bg-white">
      {i.files.length > 0 && (
        <div className={`flex snap-x snap-mandatory gap-2 overflow-x-auto bg-[#e3e9f3] p-2 ${i.files.length === 1 ? "justify-center" : ""}`} tabIndex={i.files.length > 1 ? 0 : undefined} aria-label={i.files.length > 1 ? `${i.files.length} pictures, scroll sideways` : undefined}>
          {i.files.map((f) =>
            f.type.startsWith("video/") ? (
              <Video key={f.id} id={f.id} cover={i.kind === "reel" ? i.files.find((c) => c.type.startsWith("image/"))?.id : undefined} label={f.alt || i.title} />
            ) : (
              <figure key={f.id} className="max-w-full shrink-0 snap-center">
                {i.kind === "release" && <figcaption className="px-1 pb-1.5 text-sm font-semibold">{f.alt}</figcaption>}
                <img src={pictureOf(f.id)} alt={f.alt || i.title} loading="lazy" className="max-h-[70dvh] max-w-full rounded-xl object-contain" />
              </figure>
            ),
          )}
        </div>
      )}
      <div className="p-4">
        <p className="text-[13px] text-[#56627a]">{KIND[i.kind][0].replace(/^./, (c) => c.toUpperCase())}{i.due ? `, ${weekday(i.due)}` : ""}</p>
        <h2 className="break-words text-base font-semibold leading-snug">{i.title}</h2>
        {i.mail && <p className="mt-1 break-words text-sm text-[#56627a]">To {i.mail.name ? `${i.mail.name}, ` : ""}<span className="break-all">{i.mail.to}</span>{i.mail.from && <><br />From <span className="break-all">{i.mail.from}</span></>}</p>}
        {i.siaNote && <p className="mt-2 rounded-lg bg-[#e8effe] px-3 py-2 text-sm leading-relaxed">You asked: {i.siaNote}</p>}
        {text && <p className="mt-2 whitespace-pre-wrap break-words text-[15px] leading-relaxed">{text}{cut ? "…" : ""}</p>}
        {cut && (
          <button type="button" disabled={!!busy} className={`${btn.small} -ml-2`} onClick={() => run("full", async () => setFull(await desk.get(`/api/admin/desk/item?id=${encodeURIComponent(i.id)}`)))}>{busy === "full" ? "Opening…" : "Read all of it"}</button>
        )}
        {i.mail && i.mail.original.text && (
          <details className="mt-3 rounded-xl bg-[#f1f4fa] px-3">
            <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-[#2459d6]">Their message, {dayLabel(i.mail.original.at).replace(/^[TY]/, (c) => c.toLowerCase())}</summary>
            <p className="whitespace-pre-wrap break-words pb-3 text-sm leading-relaxed text-[#3b4761]">{i.mail.original.text}</p>
          </details>
        )}
        {i.link && i.kind !== "release" && <a href={i.link} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#2459d6] underline-offset-4 hover:underline">Open the link</a>}
        {i.detail && <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#56627a]">{i.detail}</p>}
        <Problem>{error}</Problem>
        {asking ? (
          <div className="mt-3">
            <label htmlFor={`note-${i.id}`} className="text-sm font-medium">What should change?</label>
            <textarea id={`note-${i.id}`} autoFocus rows={3} maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} className={`${field} mt-1.5 py-2.5`} />
            <div className="mt-2 flex gap-2">
              <button type="button" disabled={!!busy || !note.trim()} onClick={() => decide("change")} className={`${btn.main} flex-1`}>{busy === "change" ? "Saving…" : "Send to " + nameOf(i.agentId)}</button>
              <button type="button" onClick={() => setAsking(false)} className={`${btn.quiet} flex-1`}>Cancel</button>
            </div>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            <button type="button" disabled={!!busy || cut} onClick={() => decide("approve")} className={`${btn.main} col-span-2 sm:col-span-1`}>{busy === "approve" ? (i.kind === "email" ? "Sending…" : "Saving…") : cut ? "Read it first" : i.kind === "email" ? "Approve and send" : "Approve"}</button>
            <button type="button" disabled={!!busy} onClick={() => setAsking(true)} className={btn.quiet}>Change</button>
            <button type="button" disabled={!!busy} onClick={() => decide("drop")} className={btn.quiet}>{busy === "drop" ? "Saving…" : "Don't use"}</button>
          </div>
        )}
      </div>
    </li>
  );
}

function stateOf(i: DraftItem) {
  const email = i.kind === "email";
  if (i.status === "done") return email ? `Sent to ${i.mail?.to}.` : i.kind === "release" ? "Live on webimot.com." : "Published.";
  if (i.status === "failed") return `${email ? "Not sent" : "Not published"}. ${i.result ?? ""}`.trim();
  if (i.status === "dropped") return i.decidedAt ? "You turned it down." : i.result ?? "Not used.";
  if (i.status === "changes") return `You asked: ${i.siaNote}`;
  if (email) return `Being sent. If this stays here, look in the Sent folder of ${i.mail?.from ?? "webimot.info"}.`;
  return i.pickedUp ? "Being published now." : i.due ? `Approved for ${shortDate(i.due)}.` : "Approved. It goes out at the next run.";
}

export function Decided({ item: i, desk }: { item: DraftItem; desk: Desk }) {
  const { busy, error, run } = useAction();
  const undo = !i.pickedUp && !!i.decidedAt && ["approved", "changes", "dropped"].includes(i.status);
  const picture = i.files.find((f) => f.type.startsWith("image/"));
  return (
    <li className="rounded-2xl bg-white p-3">
      <div className="flex items-center gap-3">
        {picture && <img src={pictureOf(picture.id)} alt="" loading="lazy" className="h-14 w-10 shrink-0 rounded-md object-cover" />}
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-[15px] font-semibold leading-snug">{i.title}</h3>
          <p className={`break-words text-sm leading-relaxed ${i.status === "failed" ? "text-[#a12020]" : "text-[#56627a]"}`}>{stateOf(i)}</p>
          {i.result && /^https:\/\//.test(i.result) && <a href={i.result} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#2459d6] underline-offset-4 hover:underline">See it live</a>}
        </div>
        {undo && <button type="button" disabled={!!busy} className={btn.small} onClick={() => run("undo", () => desk.act("/api/admin/desk/item-undo", { id: i.id }))}>Undo</button>}
      </div>
      <Problem>{error}</Problem>
    </li>
  );
}
