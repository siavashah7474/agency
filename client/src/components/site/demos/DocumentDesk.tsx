import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLiveRender } from "@/lib/prerender";
import { tri, useTexts } from "@/i18n/tri";
import { Choice } from "../kit";
import { lightFocus } from "@/components/home2027/style";

// Pick a document, watch it being read, approve it. Written in advance: no file is read here.
interface Doc { tab: string; lines: string[]; marks: number[]; fields: [string, string][]; ask: string; done: string }
interface Texts { reading: string; found: string; approve: string; again: string; note: string; docs: Doc[] }

const T = tri<Texts>(
  {
    reading: "Reading…", found: "Found in the document", approve: "Correct, save it", again: "Look again", note: "Example documents with made-up data.",
    docs: [
      { tab: "Supplier invoice", lines: ["Van Dam Packaging", "Invoice 2044", "Date 14 January", "200 boxes, type C", "Total €1,280.00", "Pay before 14 February"], marks: [0, 1, 4, 5], fields: [["Supplier", "Van Dam Packaging"], ["Invoice", "2044"], ["Amount", "€1,280.00"], ["Pay before", "14 February"]], ask: "Matches order 881.", done: "Saved in your books. The payment reminder is set for 10 February." },
      { tab: "Order by email", lines: ["Hi, can we get", "12 cases of peaches", "and 6 cases of pineapple", "for Thursday morning?", "Same address as last time.", "Thanks, Lisa"], marks: [1, 2, 3, 4], fields: [["Peaches", "12 cases"], ["Pineapple", "6 cases"], ["Delivery", "Thursday morning"], ["Address", "From the last order"]], ask: "Pineapple: 9 in stock, enough.", done: "Order created and the confirmation to Lisa is ready to send." },
      { tab: "Intake form", lines: ["New client form", "Name: J. Bakker", "Question: tax return", "Received: ID, payslip", "Missing: signature", "Prefers: email"], marks: [1, 2, 3, 4], fields: [["Client", "J. Bakker"], ["Subject", "Tax return"], ["Received", "ID, payslip"], ["Missing", "Signature"]], ask: "One thing is missing.", done: "File opened. A friendly request for the signature is ready to send." },
    ],
  },
  {
    reading: "Aan het lezen…", found: "Gevonden in het document", approve: "Klopt, opslaan", again: "Nog eens kijken", note: "Voorbeelddocumenten met verzonnen gegevens.",
    docs: [
      { tab: "Inkoopfactuur", lines: ["Van Dam Verpakkingen", "Factuur 2044", "Datum 14 januari", "200 dozen, type C", "Totaal € 1.280,00", "Betalen voor 14 februari"], marks: [0, 1, 4, 5], fields: [["Leverancier", "Van Dam Verpakkingen"], ["Factuur", "2044"], ["Bedrag", "€ 1.280,00"], ["Betalen voor", "14 februari"]], ask: "Klopt met order 881.", done: "Opgeslagen in uw administratie. De betaalherinnering staat op 10 februari." },
      { tab: "Order per e-mail", lines: ["Hoi, kunnen wij", "12 dozen perziken", "en 6 dozen ananas krijgen", "voor donderdagochtend?", "Zelfde adres als vorige keer.", "Bedankt, Lisa"], marks: [1, 2, 3, 4], fields: [["Perziken", "12 dozen"], ["Ananas", "6 dozen"], ["Levering", "Donderdagochtend"], ["Adres", "Uit de vorige order"]], ask: "Ananas: 9 op voorraad, genoeg.", done: "Order aangemaakt en de bevestiging aan Lisa staat klaar om te versturen." },
      { tab: "Intakeformulier", lines: ["Formulier nieuwe klant", "Naam: J. Bakker", "Vraag: belastingaangifte", "Ontvangen: ID, loonstrook", "Ontbreekt: handtekening", "Voorkeur: e-mail"], marks: [1, 2, 3, 4], fields: [["Klant", "J. Bakker"], ["Onderwerp", "Belastingaangifte"], ["Ontvangen", "ID, loonstrook"], ["Ontbreekt", "Handtekening"]], ask: "Er ontbreekt één ding.", done: "Dossier geopend. Een vriendelijk verzoek om de handtekening staat klaar." },
    ],
  },
  {
    reading: "Okunuyor…", found: "Belgede bulunanlar", approve: "Doğru, kaydet", again: "Tekrar bak", note: "Hayalî verilerle hazırlanmış örnek belgeler.",
    docs: [
      { tab: "Tedarikçi faturası", lines: ["Van Dam Ambalaj", "Fatura 2044", "Tarih 14 Ocak", "200 kutu, C tipi", "Toplam 1.280,00 €", "Son ödeme 14 Şubat"], marks: [0, 1, 4, 5], fields: [["Tedarikçi", "Van Dam Ambalaj"], ["Fatura", "2044"], ["Tutar", "1.280,00 €"], ["Son ödeme", "14 Şubat"]], ask: "881 numaralı siparişle uyuyor.", done: "Kayıtlarınıza işlendi. Ödeme hatırlatması 10 Şubat'a kuruldu." },
      { tab: "E-postayla sipariş", lines: ["Merhaba, perşembe sabahı için", "12 koli şeftali", "ve 6 koli ananas", "alabilir miyiz?", "Adres geçen seferkiyle aynı.", "Teşekkürler, Lisa"], marks: [0, 1, 2, 4], fields: [["Şeftali", "12 koli"], ["Ananas", "6 koli"], ["Teslimat", "Perşembe sabahı"], ["Adres", "Son siparişten"]], ask: "Ananas: stokta 9 var, yeterli.", done: "Sipariş oluşturuldu, Lisa'ya onay gönderilmeye hazır." },
      { tab: "Başvuru formu", lines: ["Yeni müşteri formu", "Ad: J. Bakker", "Konu: vergi beyannamesi", "Gelen: kimlik, maaş bordrosu", "Eksik: imza", "Tercih: e-posta"], marks: [1, 2, 3, 4], fields: [["Müşteri", "J. Bakker"], ["Konu", "Vergi beyannamesi"], ["Gelen", "Kimlik, maaş bordrosu"], ["Eksik", "İmza"]], ask: "Bir şey eksik.", done: "Dosya açıldı. İmza için nazik bir istek gönderilmeye hazır." },
    ],
  },
);

export default function DocumentDesk() {
  const t = useTexts(T);
  const still = useReducedMotion();
  const [which, setWhich] = useState(0);
  const live = useLiveRender();
  const [count, setRead] = useState(0);
  const [saved, setSaved] = useState(false);
  const doc = t.docs[which];
  const all = doc.fields.length;
  // The saved page and the first render show the finished card; the reading starts after that.
  const read = live ? count : all;

  useEffect(() => {
    setSaved(false);
    if (still) return setRead(all);
    setRead(0);
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setRead(n);
      if (n >= all) window.clearInterval(id);
    }, 650);
    return () => window.clearInterval(id);
  }, [which, all, still]);

  return (
    <div data-testid="demo-documents">
      <div className="flex flex-wrap gap-2" role="group">
        {t.docs.map((d, i) => <Choice key={d.tab} dark on={i === which} onClick={() => setWhich(i)} testId={`button-doc-${i}`}>{d.tab}</Choice>)}
      </div>
      <div className="mt-7 grid items-center gap-6 sm:grid-cols-[1fr_1.15fr]">
        <div className="[perspective:1100px]">
          <motion.div key={which} initial={still || !live ? false : { rotateY: 40, opacity: 0 }} animate={{ rotateY: 14, opacity: 1 }} transition={{ duration: 0.5 }} className="relative mx-auto max-w-[270px] rounded-[4px] bg-white px-5 py-6 text-[15px] leading-snug text-slate-700 shadow-[-24px_34px_50px_-24px_rgba(0,8,30,0.8)]">
            {doc.lines.map((l, i) => {
              const at = doc.marks.indexOf(i);
              const hit = at >= 0 && at < read;
              return <p key={l} className={`py-1.5 ${i === 0 ? "font-semibold text-[#0b1b34]" : ""}`}><span className={`rounded px-1 transition-colors duration-300 ${hit ? "bg-[#a9effa] text-[#06343f]" : ""}`}>{l}</span></p>;
            })}
          </motion.div>
        </div>
        <div className="rounded-2xl bg-white p-5 text-[#0b1b34] shadow-[0_34px_50px_-24px_rgba(0,8,30,0.7)]" aria-live="polite">
          <p className="text-sm font-medium text-[#1d5fe0]">{read < all ? t.reading : t.found}</p>
          <dl className="mt-3 space-y-2">
            {doc.fields.map(([k, v], i) => (
              <div key={k} className={`flex items-baseline justify-between gap-4 rounded-lg bg-[#eff4fb] px-3 py-2 transition-opacity duration-300 ${i < read ? "opacity-100" : "opacity-25"}`}>
                <dt className="text-sm text-slate-600">{k}</dt><dd className="text-end font-semibold">{i < read ? v : "…"}</dd>
              </div>
            ))}
          </dl>
          {!saved && (
            <div className={`mt-4 ${read < all ? "invisible" : ""}`}>
              <p className="text-[15px] text-slate-700">{doc.ask}</p>
              <button type="button" onClick={() => setSaved(true)} data-testid="button-doc-approve" className={`mt-3 min-h-11 w-full rounded-full bg-[#1d5fe0] px-5 font-semibold text-white hover:bg-[#174fc0] ${lightFocus}`}>{t.approve}</button>
            </div>
          )}
          {saved && (
            <div className="mt-4 rounded-lg bg-[#d5f3f8] px-3.5 py-3 text-[15px] leading-snug text-[#0b4654]">
              {doc.done} <button type="button" onClick={() => setSaved(false)} className={`rounded font-semibold underline underline-offset-4 ${lightFocus}`}>{t.again}</button>
            </div>
          )}
        </div>
      </div>
      <p className="mt-5 text-sm text-[#a9c0df]">{t.note}</p>
    </div>
  );
}
