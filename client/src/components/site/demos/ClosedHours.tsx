import { useState } from "react";
import { tri, useTexts } from "@/i18n/tri";

// A week has 168 hours. Set your opening hours and see how many of them nobody answers.
interface Texts { open: string; close: string; days: string; week: string[]; big: (n: number) => string; small: (n: number, p: number) => string; grid: string; openWord: string; closedWord: string }
const T = tri<Texts>(
  { open: "You open at", close: "You close at", days: "Days you are open", week: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], big: (n) => `${n} hours a week`, small: (n, p) => `is how long nobody answers your messages. That is ${p}% of the week, against ${n} hours that you are open.`, grid: "Your week, hour by hour", openWord: "Open", closedWord: "Closed" },
  { open: "U opent om", close: "U sluit om", days: "Dagen dat u open bent", week: ["Ma", "Di", "Wo", "Do", "Vr", "Za", "Zo"], big: (n) => `${n} uur per week`, small: (n, p) => `beantwoordt niemand uw berichten. Dat is ${p}% van de week, tegenover ${n} uur dat u open bent.`, grid: "Uw week, uur voor uur", openWord: "Open", closedWord: "Gesloten" },
  { open: "Açılış saatiniz", close: "Kapanış saatiniz", days: "Açık olduğunuz günler", week: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"], big: (n) => `Haftada ${n} saat`, small: (n, p) => `boyunca mesajlarınıza kimse yanıt vermiyor. Bu, haftanın %${p}'i; açık olduğunuz süre ise ${n} saat.`, grid: "Haftanız, saat saat", openWord: "Açık", closedWord: "Kapalı" },
);
const hour = (h: number) => `${String(h).padStart(2, "0")}:00`;

export default function ClosedHours() {
  const t = useTexts(T);
  const [from, setFrom] = useState(9);
  const [to, setTo] = useState(17);
  const [days, setDays] = useState([true, true, true, true, true, false, false]);
  const count = days.filter(Boolean).length;
  const openHours = Math.max(0, to - from) * count;
  const closed = 168 - openHours;
  const select = "h-12 w-full rounded-xl border-0 bg-[#163a6e] px-3 text-lg font-semibold text-white ring-1 ring-white/25 [color-scheme:dark] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300";
  return (
    <div data-testid="demo-hours" className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
      <div>
        <p className="text-[2.6rem] font-semibold leading-none tracking-[-0.035em] text-[#4fe3f7] sm:text-6xl" data-testid="text-closed-hours">{t.big(closed)}</p>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-[#dbe7f7]" aria-live="polite">{t.small(openHours, Math.round((closed / 168) * 100))}</p>
        <div className="mt-7 grid max-w-md grid-cols-2 gap-4">
          <label className="text-sm text-[#c3d3ea]">{t.open}<select value={from} onChange={(e) => { const v = +e.target.value; setFrom(v); if (to <= v) setTo(Math.min(24, v + 1)); }} className={`mt-1.5 ${select}`} data-testid="select-open">{Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{hour(h)}</option>)}</select></label>
          <label className="text-sm text-[#c3d3ea]">{t.close}<select value={to} onChange={(e) => setTo(+e.target.value)} className={`mt-1.5 ${select}`} data-testid="select-close">{Array.from({ length: 24 - from }, (_, i) => from + 1 + i).map((h) => <option key={h} value={h}>{hour(h)}</option>)}</select></label>
        </div>
        <fieldset className="mt-5"><legend className="text-sm text-[#c3d3ea]">{t.days}</legend>
          <div className="mt-2 flex flex-wrap gap-1.5">{t.week.map((d, i) => <button key={d} type="button" aria-pressed={days[i]} onClick={() => setDays((l) => l.map((v, k) => (k === i ? !v : v)))} className={`h-11 min-w-11 rounded-full px-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${days[i] ? "bg-white text-[#0c2d5a]" : "text-[#c3d3ea] ring-1 ring-white/25 hover:bg-white/10"}`}>{d}</button>)}</div>
        </fieldset>
      </div>
      <figure className="[perspective:1500px]">
        <div className="lg:[transform:rotateX(22deg)_rotateZ(-3deg)]" role="img" aria-label={t.grid}>
          <div className="grid grid-cols-[2.2rem_repeat(24,minmax(0,1fr))] gap-[3px]">
            {t.week.flatMap((d, i) => [
              <span key={d} className="self-center text-[13px] font-medium text-[#c3d3ea]">{d}</span>,
              ...Array.from({ length: 24 }, (_, h) => {
                const isOpen = days[i] && h >= from && h < to;
                return <span key={d + h} className={`h-8 rounded-[4px] transition-all duration-300 sm:h-10 ${isOpen ? "translate-y-[-3px] bg-white shadow-[0_6px_0_#9fb9de]" : "bg-[#1d5fe0]/45"}`} />;
              }),
            ])}
          </div>
        </div>
        <figcaption className="mt-6 flex gap-6 text-sm text-[#c3d3ea]"><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-white" />{t.openWord}</span><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-[#1d5fe0]" />{t.closedWord}</span></figcaption>
      </figure>
    </div>
  );
}
