import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { tri, useTexts } from "@/i18n/tri";
import { isPrerendering } from "@/lib/prerender";

// What an ad looks like at the moment it matters: a search on Google, or a feed on a phone.
interface Texts { query: string; sponsored: string; gTitle: string; gText: string; gLinks: string[]; mName: string; mText: string; mBig: string; mCta: string; source: string; crm: string; note: string }
const T = tri<Texts>(
  { query: "physiotherapist evening appointment", sponsored: "Sponsored", gTitle: "Physio in the evening | Example Practice", gText: "Appointments until 21:00. Book a first visit online or by WhatsApp.", gLinks: ["Opening hours", "Book a visit"], mName: "Example Practice", mText: "Back pain after a day behind your desk?", mBig: "Come by after work. We are open until 21:00.", mCta: "Send a message", source: "Where this enquiry came from", crm: "New enquiry, linked to this ad", note: "A made-up practice." },
  { query: "fysiotherapeut afspraak in de avond", sponsored: "Gesponsord", gTitle: "Fysio in de avond | Voorbeeldpraktijk", gText: "Afspraken tot 21:00. Plan een eerste bezoek online of via WhatsApp.", gLinks: ["Openingstijden", "Afspraak maken"], mName: "Voorbeeldpraktijk", mText: "Rugpijn na een dag achter uw bureau?", mBig: "Kom na uw werk langs. Wij zijn open tot 21:00.", mCta: "Stuur een bericht", source: "Waar deze aanvraag vandaan komt", crm: "Nieuwe aanvraag, gekoppeld aan deze advertentie", note: "Een verzonnen praktijk." },
  { query: "akşam randevu veren fizyoterapist", sponsored: "Sponsorlu", gTitle: "Akşam fizyoterapi | Örnek Muayenehane", gText: "21:00'e kadar randevu. İlk ziyareti internetten ya da WhatsApp'tan planlayın.", gLinks: ["Çalışma saatleri", "Randevu alın"], mName: "Örnek Muayenehane", mText: "Masa başında geçen günün ardından bel ağrısı mı?", mBig: "İş çıkışı uğrayın. 21:00'e kadar açığız.", mCta: "Mesaj gönderin", source: "Bu talep nereden geldi", crm: "Yeni talep, bu reklama bağlı", note: "Hayalî bir muayenehane." },
);

export default function AdPreview({ kind }: { kind: "google-ads" | "meta-ads" }) {
  const t = useTexts(T);
  const still = useReducedMotion();
  const [typed, setTyped] = useState(t.query.length);
  useEffect(() => {
    // The saved page keeps the finished ad, so the first render of a visitor is the same.
    if (isPrerendering) return;
    if (still || kind !== "google-ads") return setTyped(t.query.length);
    setTyped(0);
    const id = window.setInterval(() => setTyped((n) => (n >= t.query.length ? (window.clearInterval(id), n) : n + 1)), 55);
    return () => window.clearInterval(id);
  }, [t.query, still, kind]);
  const shown = typed >= t.query.length;
  const linked = (
    <div className={`relative ms-auto mt-[-14px] w-[82%] rounded-2xl bg-[#4fe3f7] px-5 py-4 text-[#06263a] shadow-[0_24px_40px_-20px_rgba(0,8,30,0.8)] transition-all duration-500 ${shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
      <p className="text-sm">{t.source}</p><p className="font-semibold leading-snug">{t.crm}</p>
    </div>
  );
  return (
    <figure data-testid={`demo-${kind}`}>
      {kind === "google-ads" ? (
        <div>
          <div className="rounded-2xl bg-white p-5 text-slate-800 shadow-[0_40px_60px_-30px_rgba(0,8,30,0.85)] sm:p-7">
            <p className="flex min-h-12 items-center gap-3 rounded-full border border-slate-300 px-4 text-base sm:text-lg"><Search className="h-5 w-5 shrink-0 text-[#1d5fe0]" aria-hidden="true" /><span className="min-w-0 truncate" aria-label={t.query}>{t.query.slice(0, typed)}<span className="ms-0.5 inline-block h-5 w-px animate-pulse bg-slate-800 align-middle" aria-hidden="true" /></span></p>
            <div className={`mt-6 transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`}>
              <p className="text-sm font-semibold">{t.sponsored}</p>
              <p className="mt-1.5 text-xl leading-snug text-[#1a4fd0]">{t.gTitle}</p>
              <p className="mt-1 leading-relaxed text-slate-600">{t.gText}</p>
              <p className="mt-3 flex flex-wrap gap-2">{t.gLinks.map((l) => <span key={l} className="rounded-full bg-[#e9f0f9] px-3 py-1.5 text-sm font-medium text-[#0c2d5a]">{l}</span>)}</p>
            </div>
            <div className="mt-7 space-y-2.5 pb-3" aria-hidden="true">{[70, 92, 84, 60].map((w) => <span key={w} className="block h-2.5 rounded bg-slate-100" style={{ width: `${w}%` }} />)}</div>
          </div>
          {linked}
        </div>
      ) : (
        <div className="mx-auto max-w-[330px] [perspective:1400px]">
          <div className="rounded-[2.4rem] bg-[#04102a] p-2.5 shadow-[-30px_44px_60px_-30px_rgba(0,8,30,0.9),inset_0_0_0_1.5px_rgba(255,255,255,0.16)] lg:[transform:rotateY(-10deg)_rotateX(3deg)]">
            <div className="overflow-hidden rounded-[1.9rem] bg-white text-slate-800">
              <div className="flex items-center gap-3 px-4 pb-3 pt-5"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#1d5fe0] font-semibold text-white" aria-hidden="true">{t.mName[0]}</span><p className="text-sm leading-tight"><span className="block font-semibold">{t.mName}</span><span className="text-slate-500">{t.sponsored}</span></p></div>
              <p className="px-4 pb-3 text-[15px]">{t.mText}</p>
              <div className="grid aspect-[4/5] content-end bg-[linear-gradient(160deg,#ffb45e_0%,#e0608a_45%,#1d3f9e_100%)] p-5"><p className="text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] text-white">{t.mBig}</p></div>
              <p className="flex items-center justify-between bg-[#eef3fa] px-4 py-3.5 font-semibold text-[#0c2d5a]">{t.mCta}<span aria-hidden="true">›</span></p>
              <div className="h-7" />
            </div>
          </div>
          <div className="relative z-10 -mt-20">{linked}</div>
        </div>
      )}
      <figcaption className="mt-4 text-sm text-[#a9c0df]">{t.note}</figcaption>
    </figure>
  );
}
