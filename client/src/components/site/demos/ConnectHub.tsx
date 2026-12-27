import { useState } from "react";
import { BadgeEuro, CalendarDays, FileSpreadsheet, Globe, Mail, MessageSquare, type LucideIcon } from "lucide-react";
import { tri, useTexts } from "@/i18n/tri";
import { darkFocus } from "@/components/home2027/style";

// Switch the tools you use on and off: the one customer card fills itself with what each tool knows.
type Id = "mail" | "whatsapp" | "sheet" | "site" | "calendar" | "books";
const ICON: Record<Id, LucideIcon> = { mail: Mail, whatsapp: MessageSquare, sheet: FileSpreadsheet, site: Globe, calendar: CalendarDays, books: BadgeEuro };
const IDS: Id[] = ["mail", "whatsapp", "sheet", "site", "calendar", "books"];
interface Texts { ask: string; card: string; role: string; empty: string; note: string; count: (n: number) => string; tools: Record<Id, [string, string]> }

const T = tri<Texts>(
  { ask: "Which tools do you use?", card: "De Vries Trading", role: "One customer, one card", empty: "Not connected yet", note: "A made-up customer. Which tools can be connected depends on your version of them; we check that first.", count: (n) => (n === 0 ? "Choose a tool to begin." : n === 1 ? "One source connected." : `${n} sources in one place.`),
    tools: { mail: ["Email", "Asked for a quote on Tuesday"], whatsapp: ["WhatsApp", "Prefers short messages, contact: Lisa"], sheet: ["Excel", "Pays the 2027 price list, 4% discount"], site: ["Website form", "Came in through the Google ad for packaging"], calendar: ["Calendar", "Call planned for Thursday 11:00"], books: ["Accounting", "One open invoice, due in 6 days"] } },
  { ask: "Welke tools gebruikt u?", card: "De Vries Handel", role: "Eén klant, één kaart", empty: "Nog niet gekoppeld", note: "Een verzonnen klant. Welke tools te koppelen zijn, hangt af van uw versie; dat controleren we eerst.", count: (n) => (n === 0 ? "Kies een tool om te beginnen." : n === 1 ? "Eén bron gekoppeld." : `${n} bronnen op één plek.`),
    tools: { mail: ["E-mail", "Vroeg dinsdag om een offerte"], whatsapp: ["WhatsApp", "Wil korte berichten, contact: Lisa"], sheet: ["Excel", "Prijslijst 2027, 4% korting"], site: ["Websiteformulier", "Kwam via de Google-advertentie voor verpakkingen"], calendar: ["Agenda", "Gesprek gepland, donderdag 11:00"], books: ["Boekhouding", "Eén open factuur, vervalt over 6 dagen"] } },
  { ask: "Hangi araçları kullanıyorsunuz?", card: "De Vries Ticaret", role: "Bir müşteri, bir kart", empty: "Henüz bağlı değil", note: "Hayalî bir müşteri. Hangi araçların bağlanabileceği kullandığınız sürüme bağlıdır; önce bunu kontrol ederiz.", count: (n) => (n === 0 ? "Başlamak için bir araç seçin." : n === 1 ? "Bir kaynak bağlı." : `${n} kaynak tek yerde.`),
    tools: { mail: ["E-posta", "Salı günü teklif istedi"], whatsapp: ["WhatsApp", "Kısa mesaj tercih ediyor, ilgili kişi: Lisa"], sheet: ["Excel", "2027 fiyat listesi, %4 indirim"], site: ["Web sitesi formu", "Ambalaj için Google reklamından geldi"], calendar: ["Takvim", "Görüşme perşembe 11:00'de"], books: ["Muhasebe", "Bir açık fatura, 6 gün sonra vadesi doluyor"] } },
);

export default function ConnectHub() {
  const t = useTexts(T);
  const [on, setOn] = useState<Id[]>(["mail", "sheet"]);
  const flip = (id: Id) => setOn((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  return (
    <div data-testid="demo-connect">
      <p className="font-medium text-[#dbe7f7]">{t.ask}</p>
      <div className="mt-4 grid items-center gap-6 sm:grid-cols-[auto_56px_minmax(0,1fr)] sm:gap-0">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-1" role="group" aria-label={t.ask}>
          {IDS.map((id) => {
            const Icon = ICON[id];
            const active = on.includes(id);
            return (
              <button key={id} type="button" aria-pressed={active} onClick={() => flip(id)} data-testid={`button-tool-${id}`}
                className={`flex h-12 items-center gap-2.5 rounded-xl px-3.5 text-[15px] font-medium transition-colors ${darkFocus} ${active ? "bg-white text-[#0c2d5a]" : "bg-white/10 text-[#c3d3ea] ring-1 ring-white/20 hover:bg-white/15"}`}>
                <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? "text-[#1d5fe0]" : ""}`} aria-hidden="true" />{t.tools[id][0]}
              </button>
            );
          })}
        </div>
        <svg viewBox="0 0 56 334" className="hidden h-[334px] w-14 sm:block" aria-hidden="true">
          {IDS.map((id, i) => {
            const y = 24 + i * 58;
            return <path key={id} d={`M0 ${y} C 34 ${y}, 24 167, 56 167`} fill="none" stroke={on.includes(id) ? "#4fe3f7" : "rgba(255,255,255,.16)"} strokeWidth={on.includes(id) ? 2.5 : 1.5} className="transition-[stroke] duration-300" />;
          })}
        </svg>
        <div className="rounded-2xl bg-white p-5 text-[#0b1b34] shadow-[0_34px_50px_-24px_rgba(0,8,30,0.7)]" aria-live="polite">
          <p className="text-sm font-medium text-[#1d5fe0]">{t.role}</p>
          <p className="mt-0.5 text-xl font-semibold">{t.card}</p>
          <ul className="mt-4 space-y-1.5">
            {IDS.map((id) => {
              const Icon = ICON[id];
              const active = on.includes(id);
              return <li key={id} className={`flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-[15px] leading-snug transition-colors duration-300 ${active ? "bg-[#eff4fb]" : "bg-slate-50 text-slate-500"}`}><Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#1d5fe0]" : "text-slate-300"}`} aria-hidden="true" />{active ? t.tools[id][1] : t.empty}</li>;
            })}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-lg font-semibold">{t.count(on.length)}</p>
      <p className="mt-1.5 text-sm text-[#a9c0df]">{t.note}</p>
    </div>
  );
}
