import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, FileSpreadsheet, FileText, Mail, MessageSquare, UserRound, type LucideIcon } from "lucide-react";
import { tri, useTexts } from "@/i18n/tri";
import { Choice } from "../kit";

// One order through a company, before and after. The numbers count the steps in this example only.
interface Step { icon: LucideIcon; name: string; text: string; flag?: string }
interface Texts { today: string; after: string; note: string; sum: [string, string]; before: Step[]; later: Step[] }

const T = tri<Texts>(
  {
    today: "How it goes today", after: "How it can go", note: "An example order in a made-up company. Your own map comes from talking to your team.",
    sum: ["Six steps. The same data is typed three times.", "Four steps. Typed zero times, checked once."],
    before: [
      { icon: Mail, name: "Order arrives by email", text: "It waits until someone opens the inbox." },
      { icon: FileSpreadsheet, name: "Typed into Excel", text: "By hand, line by line.", flag: "Typed once" },
      { icon: MessageSquare, name: "Asked in WhatsApp", text: "\"Do we still have this in stock?\"", flag: "Waiting" },
      { icon: FileText, name: "Typed into the invoice", text: "The same lines again.", flag: "Typed twice" },
      { icon: FileSpreadsheet, name: "Typed into the report", text: "At the end of the month.", flag: "Typed three times" },
      { icon: UserRound, name: "Customer calls", text: "Nobody knows the status without asking around.", flag: "Unclear" },
    ],
    later: [
      { icon: Mail, name: "Order arrives by email", text: "The system reads it right away." },
      { icon: Bot, name: "Order prepared", text: "Lines, prices and stock are filled in." },
      { icon: UserRound, name: "A person checks", text: "One look, one click." },
      { icon: FileText, name: "Invoice and report follow", text: "From the same data, and everyone sees the status." },
    ],
  },
  {
    today: "Zo gaat het nu", after: "Zo kan het gaan", note: "Een voorbeeldorder in een verzonnen bedrijf. Uw eigen kaart maken we door met uw team te praten.",
    sum: ["Zes stappen. Dezelfde gegevens worden drie keer getypt.", "Vier stappen. Nul keer getypt, één keer gecontroleerd."],
    before: [
      { icon: Mail, name: "Order komt binnen per e-mail", text: "Hij wacht tot iemand de inbox opent." },
      { icon: FileSpreadsheet, name: "Overgetypt in Excel", text: "Met de hand, regel voor regel.", flag: "Eén keer getypt" },
      { icon: MessageSquare, name: "Gevraagd in WhatsApp", text: "\"Hebben we dit nog op voorraad?\"", flag: "Wachten" },
      { icon: FileText, name: "Overgetypt in de factuur", text: "Weer dezelfde regels.", flag: "Twee keer getypt" },
      { icon: FileSpreadsheet, name: "Overgetypt in het rapport", text: "Aan het einde van de maand.", flag: "Drie keer getypt" },
      { icon: UserRound, name: "Klant belt", text: "Niemand weet de status zonder rond te vragen.", flag: "Onduidelijk" },
    ],
    later: [
      { icon: Mail, name: "Order komt binnen per e-mail", text: "Het systeem leest hem meteen." },
      { icon: Bot, name: "Order klaargezet", text: "Regels, prijzen en voorraad zijn ingevuld." },
      { icon: UserRound, name: "Een mens controleert", text: "Eén blik, één klik." },
      { icon: FileText, name: "Factuur en rapport volgen", text: "Uit dezelfde gegevens, en iedereen ziet de status." },
    ],
  },
  {
    today: "Bugün nasıl yürüyor", after: "Nasıl yürüyebilir", note: "Hayalî bir şirkette örnek bir sipariş. Kendi haritanızı ekibinizle konuşarak çıkarırız.",
    sum: ["Altı adım. Aynı bilgi üç kez yazılıyor.", "Dört adım. Hiç yazılmıyor, bir kez kontrol ediliyor."],
    before: [
      { icon: Mail, name: "Sipariş e-postayla gelir", text: "Biri gelen kutusunu açana kadar bekler." },
      { icon: FileSpreadsheet, name: "Excel'e yazılır", text: "Elle, satır satır.", flag: "Bir kez yazıldı" },
      { icon: MessageSquare, name: "WhatsApp'tan sorulur", text: "\"Bu hâlâ stokta var mı?\"", flag: "Bekliyor" },
      { icon: FileText, name: "Faturaya yazılır", text: "Yine aynı satırlar.", flag: "İki kez yazıldı" },
      { icon: FileSpreadsheet, name: "Rapora yazılır", text: "Ay sonunda.", flag: "Üç kez yazıldı" },
      { icon: UserRound, name: "Müşteri arar", text: "Kimse etrafa sormadan durumu bilmez.", flag: "Belirsiz" },
    ],
    later: [
      { icon: Mail, name: "Sipariş e-postayla gelir", text: "Sistem onu hemen okur." },
      { icon: Bot, name: "Sipariş hazırlanır", text: "Satırlar, fiyatlar ve stok doldurulur." },
      { icon: UserRound, name: "Bir insan kontrol eder", text: "Bir bakış, bir tık." },
      { icon: FileText, name: "Fatura ve rapor gelir", text: "Aynı bilgiden; herkes durumu görür." },
    ],
  },
);

export default function ProcessMap() {
  const t = useTexts(T);
  const [after, setAfter] = useState(false);
  const still = useReducedMotion();
  const steps = after ? t.later : t.before;
  return (
    <div data-testid="demo-process">
      <div className="flex flex-wrap gap-2" role="group">
        <Choice on={!after} onClick={() => setAfter(false)} dark testId="button-process-today">{t.today}</Choice>
        <Choice on={after} onClick={() => setAfter(true)} dark testId="button-process-after">{t.after}</Choice>
      </div>
      <ol className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-0">
        <AnimatePresence mode="popLayout" initial={false}>
          {steps.map((s, i) => (
            <motion.li key={(after ? "a" : "b") + i} layout={!still} initial={still ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, delay: still ? 0 : i * 0.05 }} className="relative min-w-0 lg:flex-1 lg:pe-4 lg:last:pe-0">
              {i < steps.length - 1 && <span className={`absolute end-0 top-9 hidden h-0.5 w-4 lg:block ${after ? "bg-[#4fe3f7]" : "bg-white/35"}`} aria-hidden="true" />}
              <div className={`flex h-full flex-col rounded-2xl p-5 ${after ? "bg-white text-[#0b1b34]" : "bg-white/[0.08] text-white ring-1 ring-white/15"}`}>
                <s.icon className={`h-6 w-6 ${after ? "text-[#1d5fe0]" : "text-[#9fc0f0]"}`} aria-hidden="true" />
                <p className="mt-4 font-semibold leading-snug">{s.name}</p>
                <p className={`mt-1.5 text-[15px] leading-snug ${after ? "text-slate-600" : "text-[#c3d3ea]"}`}>{s.text}</p>
                {s.flag && <p className="mt-auto w-fit pt-4"><span className="rounded-full bg-[#ffcf8a] px-2.5 py-1 text-[13px] font-semibold text-[#4d2c00]">{s.flag}</span></p>}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
      <p className="mt-7 text-xl font-semibold leading-snug" aria-live="polite">{t.sum[after ? 1 : 0]}</p>
      <p className="mt-2 text-sm text-[#a9c0df]">{t.note}</p>
    </div>
  );
}
