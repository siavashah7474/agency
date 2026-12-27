import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { tri, useTexts } from "@/i18n/tri";
import { darkFocus, lightFocus } from "@/components/home2027/style";

// Three made-up reviews: open one, read the prepared reply, change it, approve it.
interface Review { stars: number; who: string; where: string; text: string; reply: string; owner: string }
interface Texts { inbox: string; draft: string; approve: string; approved: string; undo: string; owner: string; edit: string; note: string; reviews: Review[] }
const T = tri<Texts>(
  { inbox: "New reviews", draft: "Prepared reply", approve: "Approve", approved: "Approved by you. In this example nothing is posted.", undo: "Undo", owner: "Who follows up", edit: "You can change the text first.", note: "Made-up reviews of a made-up practice.",
    reviews: [
      { stars: 2, who: "M.", where: "Google", text: "Friendly people, but I waited 40 minutes and nobody told me why.", reply: "Thank you for telling us. Forty minutes without an explanation is too long, and we are sorry. We are looking at how we inform people when things run late. Would you call us? We would like to hear more.", owner: "Planning, before Friday" },
      { stars: 5, who: "Yara", where: "Google", text: "Clear explanation, and I could come after work. Very happy!", reply: "Thank you, Yara! Good to hear that the evening hours helped. We'll pass this on to the team.", owner: "Nobody needed" },
      { stars: 1, who: "Unknown", where: "Trustpilot", text: "Terrible company, avoid. Buy at my shop instead: cheap-deals.example", reply: "We can't find a visit that matches this message. If you have been with us, please contact us so we can help.", owner: "Report to the platform with the evidence" },
    ] },
  { inbox: "Nieuwe reviews", draft: "Antwoord klaar", approve: "Goedkeuren", approved: "Door u goedgekeurd. In dit voorbeeld wordt niets geplaatst.", undo: "Ongedaan maken", owner: "Wie volgt op", edit: "U kunt de tekst eerst aanpassen.", note: "Verzonnen reviews van een verzonnen praktijk.",
    reviews: [
      { stars: 2, who: "M.", where: "Google", text: "Vriendelijke mensen, maar ik wachtte 40 minuten en niemand zei waarom.", reply: "Dank u voor uw eerlijke reactie. Veertig minuten zonder uitleg is te lang, en dat spijt ons. We kijken hoe we mensen beter informeren als het uitloopt. Wilt u ons bellen? We horen graag meer.", owner: "Planning, voor vrijdag" },
      { stars: 5, who: "Yara", where: "Google", text: "Duidelijke uitleg, en ik kon na mijn werk komen. Heel blij!", reply: "Dank je wel, Yara! Fijn dat de avonduren hielpen. We geven het door aan het team.", owner: "Niemand nodig" },
      { stars: 1, who: "Onbekend", where: "Trustpilot", text: "Slecht bedrijf, vermijden. Koop liever bij mij: goedkope-deals.example", reply: "Wij kunnen geen bezoek vinden dat bij dit bericht past. Bent u bij ons geweest, neem dan contact met ons op zodat we kunnen helpen.", owner: "Melden bij het platform, met het bewijs" },
    ] },
  { inbox: "Yeni yorumlar", draft: "Hazır yanıt", approve: "Onayla", approved: "Siz onayladınız. Bu örnekte hiçbir şey yayınlanmaz.", undo: "Geri al", owner: "Kim takip ediyor", edit: "Önce metni değiştirebilirsiniz.", note: "Hayalî bir muayenehanenin hayalî yorumları.",
    reviews: [
      { stars: 2, who: "M.", where: "Google", text: "İlgililer ama 40 dakika bekledim ve kimse nedenini söylemedi.", reply: "Yazdığınız için teşekkür ederiz. Açıklama yapılmadan kırk dakika beklemek çok uzun, bunun için üzgünüz. Gecikme olduğunda insanları nasıl bilgilendirdiğimize bakıyoruz. Bizi arar mısınız? Sizi dinlemek isteriz.", owner: "Planlama, cumadan önce" },
      { stars: 5, who: "Yara", where: "Google", text: "Net bir açıklama, üstelik iş çıkışı gidebildim. Çok memnunum!", reply: "Teşekkürler Yara! Akşam saatlerinin işinize yaramasına sevindik. Ekibe iletiyoruz.", owner: "Gerek yok" },
      { stars: 1, who: "Bilinmiyor", where: "Trustpilot", text: "Berbat şirket, uzak durun. Benim dükkânımdan alın: ucuz-firsat.example", reply: "Bu mesajla eşleşen bir ziyaret bulamadık. Bize geldiyseniz lütfen iletişime geçin, yardımcı olalım.", owner: "Kanıtlarla platforma bildirilecek" },
    ] },
);
const Stars = ({ n }: { n: number }) => <span className="tracking-wide text-amber-600" role="img" aria-label={`${n} / 5`}>{"★".repeat(n)}<span className="text-slate-400">{"★".repeat(5 - n)}</span></span>;

export default function ReviewDesk() {
  const t = useTexts(T);
  const still = useReducedMotion();
  const [open, setOpen] = useState(0);
  const [edited, setEdited] = useState<Record<number, string>>({});
  const [ok, setOk] = useState<number[]>([]);
  const r = t.reviews[open];
  const done = ok.includes(open);
  return (
    <div data-testid="demo-reviews">
      <div className="grid gap-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-5">
        <div>
          <p className="mb-3 font-medium text-[#dbe7f7]">{t.inbox}</p>
          <ul className="space-y-2.5">
            {t.reviews.map((x, i) => (
              <li key={x.who}><button type="button" onClick={() => setOpen(i)} aria-pressed={i === open} data-testid={`button-review-${i}`} className={`w-full rounded-2xl p-4 text-start transition-colors ${darkFocus} ${i === open ? "bg-white text-[#0b1b34]" : "bg-white/10 text-[#dbe7f7] hover:bg-white/15"}`}>
                <span className="flex items-center justify-between gap-3 text-sm"><Stars n={x.stars} /><span className={i === open ? "text-slate-500" : "text-[#a9c0df]"}>{ok.includes(i) ? "✓ " : ""}{x.where}</span></span>
                <span className="mt-1.5 block text-[15px] leading-snug">{x.text}</span>
              </button></li>
            ))}
          </ul>
        </div>
        <motion.div key={open} initial={still ? false : { opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className="flex flex-col rounded-2xl bg-white p-5 text-[#0b1b34] shadow-[0_34px_50px_-24px_rgba(0,8,30,0.7)] sm:p-6">
          <label htmlFor="review-reply" className="text-sm font-medium text-[#1d5fe0]">{t.draft}</label>
          <textarea id="review-reply" value={edited[open] ?? r.reply} disabled={done} onChange={(e) => setEdited((m) => ({ ...m, [open]: e.target.value }))} rows={7} className={`mt-2 w-full flex-1 resize-none rounded-xl border border-[#c9d8ec] bg-[#f6f9fd] p-3 text-[15px] leading-relaxed disabled:opacity-80 ${lightFocus}`} />
          <p className="mt-3 text-[15px]"><span className="text-slate-500">{t.owner}:</span> <span className="font-semibold">{r.owner}</span></p>
          {done ? (
            <p className="mt-4 rounded-lg bg-[#d5f3f8] px-3.5 py-3 text-[15px] text-[#0b4654]" role="status">{t.approved} <button type="button" onClick={() => setOk((l) => l.filter((x) => x !== open))} className={`rounded font-semibold underline underline-offset-4 ${lightFocus}`}>{t.undo}</button></p>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2"><button type="button" onClick={() => setOk((l) => [...l, open])} data-testid="button-review-approve" className={`min-h-11 rounded-full bg-[#1d5fe0] px-6 font-semibold text-white hover:bg-[#174fc0] ${lightFocus}`}>{t.approve}</button><span className="text-sm text-slate-500">{t.edit}</span></div>
          )}
        </motion.div>
      </div>
      <p className="mt-4 text-sm text-[#a9c0df]">{t.note}</p>
    </div>
  );
}
