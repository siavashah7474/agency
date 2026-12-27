import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, FileText } from "lucide-react";
import { tri, useTexts } from "@/i18n/tri";
import { darkFocus, lightFocus } from "@/components/home2027/style";
import { Choice } from "../kit";

// One small demonstration per industry page. Everything in them is made up.

const panel = "rounded-2xl bg-white p-5 text-[#0b1b34] shadow-[0_34px_50px_-24px_rgba(0,8,30,0.7)] sm:p-6";

// ── aesthetic and medical travel: the same clinic answers in the patient's language ──
const TALKS = [
  { id: "de", label: "Deutsch", dir: "ltr", ask: "Guten Abend, machen Sie Haartransplantationen? Ich könnte im März kommen.", answer: "Guten Abend! Ja. Damit unser Team Ihnen gut antworten kann: Haben Sie schon einmal eine Transplantation gehabt, und welche Woche im März passt Ihnen?" },
  { id: "en", label: "English", dir: "ltr", ask: "Hi, do you do hair transplants? I could travel in March.", answer: "Good evening! Yes, we do. So our team can answer you well: have you had a transplant before, and which week in March suits you?" },
  { id: "ar", label: "العربية", dir: "rtl", ask: "مساء الخير، هل تجرون زراعة الشعر؟ يمكنني السفر في مارس.", answer: "مساء الخير! نعم. حتى يجيبك فريقنا بشكل جيد: هل أجريت زراعة من قبل، وأي أسبوع في مارس يناسبك؟" },
] as const;
const TRAVEL = tri(
  { choose: "The patient writes in", card: "What your coordinator sees", rows: [["Asks about", "Hair transplant"], ["Wants to travel", "March"], ["Still to ask", "Earlier transplant, which week"], ["Next step", "Coordinator calls after 09:00"]], note: "Made-up messages. Medical questions always go to your team." },
  { choose: "De patiënt schrijft in het", card: "Wat uw coördinator ziet", rows: [["Vraagt naar", "Haartransplantatie"], ["Wil reizen", "Maart"], ["Nog te vragen", "Eerdere transplantatie, welke week"], ["Volgende stap", "Coördinator belt na 09:00"]], note: "Verzonnen berichten. Medische vragen gaan altijd naar uw team." },
  { choose: "Hastanın yazdığı dil", card: "Koordinatörünüzün gördüğü", rows: [["Sorduğu konu", "Saç ekimi"], ["Seyahat zamanı", "Mart"], ["Sorulacaklar", "Önceki ekim, hangi hafta"], ["Sonraki adım", "Koordinatör 09:00'dan sonra arar"]], note: "Hayalî mesajlar. Tıbbi sorular her zaman ekibinize gider." },
);
export function TravelScene() {
  const t = useTexts(TRAVEL);
  const still = useReducedMotion();
  const [i, setI] = useState(0);
  const talk = TALKS[i];
  return (
    <div data-testid="demo-travel">
      <p className="mb-3 text-[#dbe7f7]">{t.choose}</p>
      <div className="flex flex-wrap gap-2">{TALKS.map((x, k) => <Choice key={x.id} dark on={k === i} onClick={() => setI(k)} testId={`button-lang-${x.id}-demo`}>{x.label}</Choice>)}</div>
      <motion.div key={talk.id} initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-3 text-[17px] leading-snug" lang={talk.id} dir={talk.dir}>
        <p className="w-fit max-w-[88%] rounded-2xl rounded-es-sm bg-white px-4 py-3 text-slate-900">{talk.ask}</p>
        <p className="ms-auto w-fit max-w-[88%] rounded-2xl rounded-ee-sm bg-[#1d5fe0] px-4 py-3 text-white">{talk.answer}</p>
      </motion.div>
      <div className={`mt-6 ${panel}`}><p className="text-sm font-medium text-[#1d5fe0]">{t.card}</p><dl className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">{t.rows.map(([k, v]) => <div key={k}><dt className="text-sm text-slate-500">{k}</dt><dd className="font-semibold leading-snug">{v}</dd></div>)}</dl></div>
      <p className="mt-4 text-sm text-[#a9c0df]">{t.note}</p>
    </div>
  );
}

// ── real estate: requests drop into free viewing times ──
const VIEW = tri(
  { inbox: "Viewing requests", plan: "Saturday, Lindenstraat 12", free: "Free", all: "All five have a time and a confirmation is ready.", hint: "Tap a request to plan it.", again: "Start again", note: "Made-up buyers and a made-up house.", people: ["Fam. Smit, portal", "J. Yilmaz, WhatsApp", "A. Jansen, website", "R. de Wit, phone", "L. Chen, portal"] },
  { inbox: "Aanvragen voor bezichtiging", plan: "Zaterdag, Lindenstraat 12", free: "Vrij", all: "Alle vijf hebben een tijd en de bevestiging staat klaar.", hint: "Tik op een aanvraag om die in te plannen.", again: "Opnieuw", note: "Verzonnen kopers en een verzonnen huis.", people: ["Fam. Smit, portaal", "J. Yilmaz, WhatsApp", "A. Jansen, website", "R. de Wit, telefoon", "L. Chen, portaal"] },
  { inbox: "Yer gösterme talepleri", plan: "Cumartesi, Lindenstraat 12", free: "Boş", all: "Beşinin de saati var ve onay mesajı hazır.", hint: "Planlamak için bir talebe dokunun.", again: "Yeniden başla", note: "Hayalî alıcılar ve hayalî bir ev.", people: ["Smit ailesi, portal", "J. Yılmaz, WhatsApp", "A. Jansen, web sitesi", "R. de Wit, telefon", "L. Chen, portal"] },
);
const TIMES = ["10:00", "10:20", "10:40", "11:00", "11:20"];
export function ViewingScene() {
  const t = useTexts(VIEW);
  const [order, setOrder] = useState<number[]>([1]);
  const done = order.length === 5;
  return (
    <div data-testid="demo-viewings" className="grid gap-5 sm:grid-cols-2">
      <div><p className="mb-3 font-medium text-[#dbe7f7]">{t.inbox}</p>
        <ul className="space-y-2">{t.people.map((p, i) => { const used = order.includes(i); return <li key={p}><button type="button" disabled={used} onClick={() => setOrder((o) => [...o, i])} data-testid={`button-viewing-${i}`} className={`flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-start font-medium transition-colors ${darkFocus} ${used ? "bg-white/5 text-[#8fa9cc] line-through" : "bg-white text-[#0c2d5a] hover:bg-[#dcebff]"}`}>{p}{used && <Check className="h-4 w-4 shrink-0 no-underline" aria-hidden="true" />}</button></li>; })}</ul>
      </div>
      <div className={panel}><p className="text-sm font-medium text-[#1d5fe0]">{t.plan}</p>
        <ol className="mt-3 space-y-2">{TIMES.map((time, k) => { const who = order[k]; return <li key={time} className={`flex min-h-11 items-center gap-4 rounded-lg px-3 ${who === undefined ? "border border-dashed border-slate-300 text-slate-400" : "bg-[#d5f3f8] font-semibold text-[#0b4654]"}`}><span className="tabular-nums">{time}</span><span className="min-w-0 truncate">{who === undefined ? t.free : t.people[who].split(",")[0]}</span></li>; })}</ol>
        <p className="mt-4 text-[15px] leading-snug text-slate-600" aria-live="polite">{done ? t.all : t.hint} {done && <button type="button" onClick={() => setOrder([])} className={`rounded font-semibold text-[#0c2d5a] underline underline-offset-4 ${lightFocus}`}>{t.again}</button>}</p>
      </div>
      <p className="text-sm text-[#a9c0df] sm:col-span-2">{t.note}</p>
    </div>
  );
}

// ── professional services: a file that asks for its own missing papers ──
const FILE = tri(
  { title: "New client: J. Bakker", docs: ["Identity document", "Signed engagement letter", "Annual figures 2026", "Bank details"], in: "Received", out: "Missing", ask: (n: number) => (n === 1 ? "One reminder is ready to send. It asks only for what is missing." : `${n} papers are missing. One friendly reminder is ready, not ${n}.`), ready: "The file is complete. The work can start, and nobody had to chase.", hint: "Tap a paper to change it.", note: "A made-up client." },
  { title: "Nieuwe klant: J. Bakker", docs: ["Identiteitsbewijs", "Getekende opdrachtbevestiging", "Jaarcijfers 2026", "Bankgegevens"], in: "Ontvangen", out: "Ontbreekt", ask: (n: number) => (n === 1 ? "Er staat één herinnering klaar. Die vraagt alleen om wat ontbreekt." : `Er ontbreken ${n} stukken. Er staat één vriendelijke herinnering klaar, geen ${n}.`), ready: "Het dossier is compleet. Het werk kan beginnen, en niemand hoefde na te jagen.", hint: "Tik op een stuk om het te wijzigen.", note: "Een verzonnen klant." },
  { title: "Yeni müşteri: J. Bakker", docs: ["Kimlik belgesi", "İmzalı iş sözleşmesi", "2026 yıllık hesapları", "Banka bilgileri"], in: "Geldi", out: "Eksik", ask: (n: number) => (n === 1 ? "Tek bir hatırlatma gönderilmeye hazır. Yalnızca eksik olanı istiyor." : `${n} belge eksik. ${n} ayrı değil, tek bir nazik hatırlatma hazır.`), ready: "Dosya tamam. İş başlayabilir ve kimse peşinden koşmadı.", hint: "Değiştirmek için bir belgeye dokunun.", note: "Hayalî bir müşteri." },
);
export function FileScene() {
  const t = useTexts(FILE);
  const [got, setGot] = useState([true, false, true, false]);
  const missing = got.filter((g) => !g).length;
  return (
    <div data-testid="demo-file" className="[perspective:1400px]">
      <div className="relative mx-auto max-w-md pt-7 lg:[transform:rotateY(-9deg)_rotateX(4deg)]">
        <div className="absolute start-6 top-0 h-10 w-40 rounded-t-xl bg-[#ffcf8a]" aria-hidden="true" />
        <div className="relative rounded-2xl bg-[#ffdca8] p-3 shadow-[-24px_44px_60px_-30px_rgba(0,8,30,0.8)]">
          <div className="rounded-xl bg-white p-5 text-[#0b1b34]">
            <p className="text-xl font-semibold tracking-[-0.01em]">{t.title}</p>
            <ul className="mt-4 space-y-2">{t.docs.map((d, i) => <li key={d}><button type="button" aria-pressed={got[i]} data-testid={`button-file-${i}`} onClick={() => setGot((g) => g.map((v, k) => (k === i ? !v : v)))} className={`flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-start transition-colors ${lightFocus} ${got[i] ? "bg-[#d5f3f8]" : "bg-[#fff3e0]"}`}><FileText className={`h-5 w-5 shrink-0 ${got[i] ? "text-[#0b6b7d]" : "text-[#b45309]"}`} aria-hidden="true" /><span className="flex-1 font-medium leading-snug">{d}</span><span className={`text-sm font-semibold ${got[i] ? "text-[#0b6b7d]" : "text-[#b45309]"}`}>{got[i] ? t.in : t.out}</span></button></li>)}</ul>
            <p className="mt-4 min-h-[3rem] leading-snug text-slate-700" aria-live="polite">{missing ? t.ask(missing) : t.ready}</p>
          </div>
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-[#a9c0df]">{t.hint} {t.note}</p>
    </div>
  );
}

// ── growing companies: three files with three prices become one list ──
const SHEET = tri(
  { files: ["prices_2026.xlsx", "prices NEW.xlsx", "prices_Peter_v3.xlsx"], items: ["Box, type A", "Box, type B", "Box, type C"], one: "Make it one list", back: "Back to three files", before: "Three files, and seven prices for three products. Which one did the customer get?", after: "One list. Everyone sees the same price, with the date it changed.", name: "Price list", date: "Changed 4 January", note: "Made-up prices." },
  { files: ["prijzen_2026.xlsx", "prijzen NIEUW.xlsx", "prijzen_Peter_v3.xlsx"], items: ["Doos, type A", "Doos, type B", "Doos, type C"], one: "Maak er één lijst van", back: "Terug naar drie bestanden", before: "Drie bestanden, en zeven prijzen voor drie producten. Welke kreeg de klant?", after: "Eén lijst. Iedereen ziet dezelfde prijs, met de datum van de wijziging.", name: "Prijslijst", date: "Gewijzigd op 4 januari", note: "Verzonnen prijzen." },
  { files: ["fiyatlar_2026.xlsx", "fiyatlar YENİ.xlsx", "fiyatlar_Peter_v3.xlsx"], items: ["Kutu, A tipi", "Kutu, B tipi", "Kutu, C tipi"], one: "Tek liste yapın", back: "Üç dosyaya dön", before: "Üç dosya ve üç ürün için yedi fiyat. Müşteri hangisini aldı?", after: "Tek liste. Herkes aynı fiyatı ve değiştiği tarihi görür.", name: "Fiyat listesi", date: "4 Ocak'ta değişti", note: "Hayalî fiyatlar." },
);
const PRICES = [["€1.20", "€1.60", "€2.10"], ["€1.35", "€1.60", "€2.25"], ["€1.28", "€1.75", "€2.10"]];
export function SheetScene() {
  const t = useTexts(SHEET);
  const still = useReducedMotion();
  const [one, setOne] = useState(false);
  return (
    <div data-testid="demo-sheets">
      <div className="relative h-[330px] [perspective:1300px] sm:h-[340px]">
        {t.files.map((f, i) => (
          <motion.div key={f} aria-hidden={one && i !== 1 ? true : undefined} initial={false} animate={one ? { x: "0%", y: 24, rotate: 0, opacity: i === 1 ? 1 : 0, scale: 1.04 } : { x: `${(i - 1) * 20}%`, y: i * 46, rotate: [-7, 3, 8][i], opacity: 1, scale: 1 }} transition={{ duration: still ? 0 : 0.6, ease: "easeInOut" }} className="absolute inset-x-0 mx-auto w-[225px] overflow-hidden rounded-xl bg-white text-[#0b1b34] shadow-[0_30px_44px_-22px_rgba(0,8,30,0.75)] sm:w-[320px]" style={{ zIndex: i }}>
            <p className={`px-4 py-2.5 text-sm font-semibold ${one ? "bg-[#1d5fe0] text-white" : "bg-[#dff0e4] text-[#14532d]"}`}>{one ? t.name : f}</p>
            <table className="w-full text-[15px]"><tbody>{t.items.map((it, k) => <tr key={it} className="border-t border-slate-200"><td className="px-4 py-2.5">{it}</td><td className="px-4 py-2.5 text-end font-semibold tabular-nums">{PRICES[one ? 1 : i][k]}</td></tr>)}</tbody></table>
            {one && <p className="border-t border-slate-200 px-4 py-2.5 text-sm text-slate-500">{t.date}</p>}
          </motion.div>
        ))}
      </div>
      <p className="min-h-[3.5rem] text-lg font-medium leading-snug" aria-live="polite">{one ? t.after : t.before}</p>
      <button type="button" onClick={() => setOne((v) => !v)} data-testid="button-sheets" className={`mt-3 min-h-12 rounded-full bg-[#4fe3f7] px-6 font-semibold text-[#06263a] hover:bg-[#8feefb] ${darkFocus}`}>{one ? t.back : t.one}</button>
      <p className="mt-4 text-sm text-[#a9c0df]">{t.note}</p>
    </div>
  );
}
