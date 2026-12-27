import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { tri, useTexts } from "@/i18n/tri";
import { lightFocus } from "@/components/home2027/style";

// Be the founder for a minute: three made-up drafts wait for a yes. It shows the one rule of the
// office: nothing goes out without a person.
interface Draft { who: string; what: string; title: string; text: string; yes: string; no: string }
interface Texts { waiting: (n: number) => string; yes: string; no: string; empty: string; again: string; log: string; drafts: Draft[] }
const T = tri<Texts>(
  { waiting: (n) => (n === 1 ? "1 thing waits for you" : `${n} things wait for you`), yes: "Yes, go ahead", no: "Not like this", empty: "Your list is empty. The office works on.", again: "Start again", log: "What happened next",
    drafts: [
      { who: "Quill, writing", what: "Article", title: "How to answer a review that isn't fair", text: "Six paragraphs, two sources, checked by Byte.", yes: "Kai puts the article online at 12:00. Byte checks the page.", no: "Quill gets your remark and writes a new version tonight." },
      { who: "Atlas, sales", what: "Reply to an enquiry", title: "Answer to a bakery that asked about orders", text: "\"Thank you for your message. Shall we look at it together on Thursday?\"", yes: "The reply goes out from the company mailbox. A follow-up is set for Monday.", no: "Nothing is sent. Atlas asks what you want to change." },
      { who: "Kai, web", what: "Change to the website", title: "Make the buttons on phones larger", text: "Before and after pictures are attached.", yes: "The change goes live in the next release. The old version is kept.", no: "The website stays as it is." },
    ] },
  { waiting: (n) => (n === 1 ? "1 ding wacht op u" : `${n} dingen wachten op u`), yes: "Ja, doe maar", no: "Zo niet", empty: "Uw lijst is leeg. Het kantoor werkt door.", again: "Opnieuw beginnen", log: "Wat er daarna gebeurde",
    drafts: [
      { who: "Quill, teksten", what: "Artikel", title: "Zo beantwoordt u een review die niet eerlijk is", text: "Zes alinea's, twee bronnen, gecontroleerd door Byte.", yes: "Kai zet het artikel om 12:00 online. Byte controleert de pagina.", no: "Quill krijgt uw opmerking en schrijft vanavond een nieuwe versie." },
      { who: "Atlas, verkoop", what: "Antwoord op een aanvraag", title: "Antwoord aan een bakkerij die vroeg naar orders", text: "\"Dank voor uw bericht. Zullen we er donderdag samen naar kijken?\"", yes: "Het antwoord gaat uit vanaf de bedrijfsmailbox. Maandag volgt een herinnering.", no: "Er wordt niets verstuurd. Atlas vraagt wat u wilt veranderen." },
      { who: "Kai, web", what: "Wijziging op de website", title: "Knoppen op telefoons groter maken", text: "Beelden van eerst en daarna zitten erbij.", yes: "De wijziging gaat mee in de volgende release. De oude versie blijft bewaard.", no: "De website blijft zoals hij is." },
    ] },
  { waiting: (n) => `${n} şey sizi bekliyor`, yes: "Evet, yapın", no: "Böyle olmasın", empty: "Listeniz boş. Ofis çalışmaya devam ediyor.", again: "Yeniden başla", log: "Sonra ne oldu",
    drafts: [
      { who: "Quill, yazı", what: "Makale", title: "Haksız bir yoruma nasıl yanıt verilir", text: "Altı paragraf, iki kaynak, Byte kontrol etti.", yes: "Kai makaleyi 12:00'de yayınlar. Byte sayfayı kontrol eder.", no: "Quill notunuzu alır ve bu akşam yeni bir sürüm yazar." },
      { who: "Atlas, satış", what: "Bir talebe yanıt", title: "Siparişleri soran bir fırına yanıt", text: "\"Mesajınız için teşekkürler. Perşembe günü birlikte bakalım mı?\"", yes: "Yanıt şirket posta kutusundan gider. Pazartesiye bir hatırlatma kurulur.", no: "Hiçbir şey gönderilmez. Atlas neyi değiştirmek istediğinizi sorar." },
      { who: "Kai, web", what: "Sitede değişiklik", title: "Telefondaki düğmeleri büyütmek", text: "Önceki ve sonraki görüntüler ekte.", yes: "Değişiklik bir sonraki sürümde yayına girer. Eski sürüm saklanır.", no: "Web sitesi olduğu gibi kalır." },
    ] },
);

export default function ApprovalDesk() {
  const t = useTexts(T);
  const still = useReducedMotion();
  const [answers, setAnswers] = useState<boolean[]>([]);
  const at = answers.length;
  const d = t.drafts[at];
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14" data-testid="demo-approval">
      <div className="relative min-h-[330px]">
        {d ? (
          <>
            {t.drafts.length - at > 1 && <div className="absolute inset-x-5 -bottom-3 top-6 rounded-3xl bg-white/60" aria-hidden="true" />}
            <motion.div key={at} initial={still ? false : { opacity: 0, y: 26, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.35 }} className="relative flex min-h-[330px] flex-col rounded-3xl bg-white p-6 text-[#0b1b34] shadow-[0_34px_50px_-28px_rgba(12,45,90,0.6)] sm:p-8">
              <p className="text-sm font-medium text-[#1d5fe0]" aria-live="polite">{t.waiting(t.drafts.length - at)}</p>
              <p className="mt-4 text-slate-500">{d.who}. {d.what}.</p>
              <h3 className="mt-1 text-2xl font-semibold leading-snug tracking-[-0.02em]">{d.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">{d.text}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <button type="button" data-testid="button-office-yes" onClick={() => setAnswers((a) => [...a, true])} className={`min-h-12 rounded-full bg-[#1d5fe0] px-6 font-semibold text-white hover:bg-[#174fc0] ${lightFocus}`}>{t.yes}</button>
                <button type="button" data-testid="button-office-no" onClick={() => setAnswers((a) => [...a, false])} className={`min-h-12 rounded-full border border-[#0c2d5a]/35 px-6 font-medium text-[#0c2d5a] hover:bg-[#e9f0f9] ${lightFocus}`}>{t.no}</button>
              </div>
            </motion.div>
          </>
        ) : (
          <div className="grid min-h-[330px] place-content-center rounded-3xl border-2 border-dashed border-[#0c2d5a]/25 p-8 text-center"><p className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]" role="status">{t.empty}</p><button type="button" onClick={() => setAnswers([])} className={`mx-auto mt-4 min-h-11 rounded px-2 font-semibold text-[#0c2d5a] underline underline-offset-4 ${lightFocus}`}>{t.again}</button></div>
        )}
      </div>
      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{t.log}</h3>
        <ul className="mt-5 space-y-3" aria-live="polite">
          {answers.map((yes, i) => <motion.li key={i} initial={still ? false : { opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className={`rounded-xl px-4 py-3 leading-snug ${yes ? "bg-[#c9f1f7] text-[#0b4654]" : "bg-[#ffe6c2] text-[#6b3d00]"}`}><span className="block font-semibold">{t.drafts[i].title}</span>{yes ? t.drafts[i].yes : t.drafts[i].no}</motion.li>)}
          {t.drafts.slice(at).map((x) => <li key={x.title} className="h-16 rounded-xl border border-dashed border-[#0c2d5a]/20" aria-hidden="true" />)}
        </ul>
      </div>
    </div>
  );
}
