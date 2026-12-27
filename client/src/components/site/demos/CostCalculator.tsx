import { useId, useState } from "react";
import { tri, useTexts } from "@/i18n/tri";
import { useSiteLang } from "@/i18n/useDigital";

// The visitor's own numbers, divided. No averages, no promises, nothing is sent anywhere.
interface Texts { spend: string; leads: string; sales: string; perLead: string; perSale: string; none: string; read: (cost: string, share: number) => string; note: string }
const T = tri<Texts>(
  { spend: "What you spend on ads a month", leads: "Enquiries they bring", sales: "Enquiries that become customers", perLead: "One enquiry costs you", perSale: "One new customer costs you", none: "Not known yet", read: (c, s) => `${s} of every 100 enquiries become a customer. If a customer is worth more than ${c} to you, your ads earn money. If you don't know these numbers, that is the first thing to fix.`, note: "Your own numbers, only calculated on this page. Nothing is sent or saved." },
  { spend: "Wat u per maand aan advertenties uitgeeft", leads: "Aanvragen die ze opleveren", sales: "Aanvragen die klant worden", perLead: "Eén aanvraag kost u", perSale: "Eén nieuwe klant kost u", none: "Nog niet bekend", read: (c, s) => `Van elke 100 aanvragen worden er ${s} klant. Is een klant u meer waard dan ${c}, dan verdienen uw advertenties geld. Weet u deze cijfers niet, dan is dat het eerste om op te lossen.`, note: "Uw eigen cijfers, alleen op deze pagina berekend. Er wordt niets verstuurd of bewaard." },
  { spend: "Reklama aylık harcamanız", leads: "Getirdikleri talepler", sales: "Müşteriye dönüşen talepler", perLead: "Bir talep size maliyeti", perSale: "Yeni bir müşterinin maliyeti", none: "Henüz bilinmiyor", read: (c, s) => `Her 100 talepten ${s} tanesi müşteri oluyor. Bir müşteri sizin için ${c} tutarından değerliyse reklamlarınız kazandırıyor. Bu rakamları bilmiyorsanız önce düzeltilecek şey budur.`, note: "Kendi rakamlarınız, yalnızca bu sayfada hesaplanır. Hiçbir şey gönderilmez ya da saklanmaz." },
);

function Slider({ label, value, max, step, onChange, show, testId }: { label: string; value: number; max: number; step: number; onChange: (n: number) => void; show: string; testId: string }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4"><label htmlFor={id} className="text-[#dbe7f7]">{label}</label><output htmlFor={id} className="text-xl font-semibold text-white">{show}</output></div>
      <input id={id} type="range" min={0} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} data-testid={testId} className="mt-3 h-6 w-full cursor-pointer accent-[#4fe3f7]" />
    </div>
  );
}

export default function CostCalculator() {
  const t = useTexts(T);
  const lang = useSiteLang();
  const [spend, setSpend] = useState(1000);
  const [leads, setLeads] = useState(40);
  const [sales, setSales] = useState(6);
  const euro = (n: number) => new Intl.NumberFormat({ en: "en-IE", nl: "nl-NL", tr: "tr-TR" }[lang], { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const won = Math.min(sales, leads);
  return (
    <div className="rounded-[1.75rem] bg-white/[0.07] p-6 ring-1 ring-white/15 sm:p-8" data-testid="demo-cost">
      <div className="space-y-6">
        <Slider label={t.spend} value={spend} max={10000} step={100} onChange={setSpend} show={euro(spend)} testId="slider-spend" />
        <Slider label={t.leads} value={leads} max={300} step={1} onChange={setLeads} show={String(leads)} testId="slider-leads" />
        <Slider label={t.sales} value={won} max={Math.max(leads, 1)} step={1} onChange={setSales} show={String(won)} testId="slider-sales" />
      </div>
      <dl className="mt-7 grid grid-cols-2 gap-3">
        {[[t.perLead, leads ? euro(spend / leads) : t.none], [t.perSale, won ? euro(spend / won) : t.none]].map(([k, v], i) => (
          <div key={k} className={`rounded-2xl p-4 ${i ? "bg-[#4fe3f7] text-[#06263a]" : "bg-white text-[#0b1b34]"}`}><dt className="text-sm leading-snug">{k}</dt><dd className="mt-1 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl" data-testid={i ? "text-cost-sale" : "text-cost-lead"}>{v}</dd></div>
        ))}
      </dl>
      {won > 0 && <p className="mt-5 leading-relaxed text-[#dbe7f7]" aria-live="polite">{t.read(euro(spend / won), Math.round((won / leads) * 100))}</p>}
      <p className="mt-4 text-sm text-[#a9c0df]">{t.note}</p>
    </div>
  );
}
