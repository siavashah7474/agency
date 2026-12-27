import { useState } from "react";
import { tri, useTexts } from "@/i18n/tri";

// Drag the line: the same made-up company with an unclear page and with a clear one.
interface Texts { before: string; after: string; slide: string; note: string; url: string; oldMenu: string[]; oldTitle: string; oldText: string; oldLink: string; newTitle: string; newText: string; newCta: string; newPoints: string[] }
const T = tri<Texts>(
  { before: "Before", after: "After", slide: "Drag to compare the unclear and the clear page", note: "A drawing of a made-up company, to show the difference. Not a client.", url: "devriespackaging.example", oldMenu: ["Home", "News", "Info", "Links", "Info 2", "Misc"], oldTitle: "Welcome to our website!!", oldText: "De Vries was founded many years ago and has since then been active in various areas of products and services. On this page you can find information. Click on Info or Info 2 for more information about information.", oldLink: "Download order form (PDF, 14 MB)", newTitle: "Boxes in your brand, from 100 pieces.", newText: "Choose a size, upload your logo, get a quote today.", newCta: "Ask for a quote", newPoints: ["Delivered in the Netherlands and Belgium", "A sample before you order", "One contact person"] },
  { before: "Eerst", after: "Daarna", slide: "Schuif om de onduidelijke en de duidelijke pagina te vergelijken", note: "Een tekening van een verzonnen bedrijf, om het verschil te laten zien. Geen klant.", url: "devriesverpakking.example", oldMenu: ["Home", "Nieuws", "Info", "Links", "Info 2", "Divers"], oldTitle: "Welkom op onze website!!", oldText: "De Vries is vele jaren geleden opgericht en is sindsdien actief op diverse gebieden van producten en diensten. Op deze pagina vindt u informatie. Klik op Info of Info 2 voor meer informatie over informatie.", oldLink: "Bestelformulier downloaden (pdf, 14 MB)", newTitle: "Dozen in uw huisstijl, vanaf 100 stuks.", newText: "Kies een maat, upload uw logo, ontvang vandaag een offerte.", newCta: "Vraag een offerte aan", newPoints: ["Levering in Nederland en België", "Eerst een proefexemplaar", "Eén vaste contactpersoon"] },
  { before: "Önce", after: "Sonra", slide: "Karışık ve anlaşılır sayfayı karşılaştırmak için sürükleyin", note: "Farkı göstermek için hayalî bir şirketin çizimi. Müşterimiz değildir.", url: "devriesambalaj.example", oldMenu: ["Ana sayfa", "Haberler", "Bilgi", "Linkler", "Bilgi 2", "Diğer"], oldTitle: "Web sitemize hoş geldiniz!!", oldText: "De Vries uzun yıllar önce kurulmuş olup o günden bu yana çeşitli ürün ve hizmet alanlarında faaliyet göstermektedir. Bu sayfada bilgi bulabilirsiniz. Bilgi hakkında daha fazla bilgi için Bilgi ya da Bilgi 2'ye tıklayın.", oldLink: "Sipariş formunu indir (PDF, 14 MB)", newTitle: "Markanıza özel kutular, 100 adetten başlayarak.", newText: "Ölçü seçin, logonuzu yükleyin, bugün teklif alın.", newCta: "Teklif isteyin", newPoints: ["Hollanda ve Belçika'ya teslimat", "Siparişten önce numune", "Tek muhatap"] },
);

export default function BrowserCompare() {
  const t = useTexts(T);
  const [x, setX] = useState(30);
  return (
    <figure data-testid="demo-website">
      <div className="overflow-hidden rounded-2xl bg-white text-slate-800 shadow-[0_44px_70px_-34px_rgba(0,8,30,0.85)]">
        <div className="flex h-10 items-center gap-1.5 bg-[#dbe5f2] px-4" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-white" />)}
          <span className="ms-3 truncate rounded-full bg-white px-3 py-0.5 text-[13px] text-slate-500">{t.url}</span>
        </div>
        <div className="relative h-[390px] select-none sm:h-[410px]">
          <div className="absolute inset-y-0 start-0 grid w-[31%] place-items-center bg-[#d5f3f8] [perspective:700px]" aria-hidden="true">
            <div className="relative h-20 w-20 [transform-style:preserve-3d] [transform:rotateX(-24deg)_rotateY(34deg)] sm:h-28 sm:w-28">
              <span className="absolute inset-0 bg-[#1d5fe0] [transform:translateZ(2.5rem)] sm:[transform:translateZ(3.5rem)]" /><span className="absolute inset-0 bg-[#123f7e] [transform:rotateY(-90deg)_translateZ(2.5rem)] sm:[transform:rotateY(-90deg)_translateZ(3.5rem)]" /><span className="absolute inset-0 bg-[#35c9e2] [transform:rotateX(90deg)_translateZ(2.5rem)] sm:[transform:rotateX(90deg)_translateZ(3.5rem)]" />
            </div>
          </div>
          <div className="absolute inset-y-0 end-0 w-[69%] bg-white p-5 sm:p-8">
            <p className="text-sm font-semibold text-[#0c2d5a]">De Vries</p>
            <p className="mt-7 max-w-sm text-[1.45rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0b1b34] sm:text-[2rem]">{t.newTitle}</p>
            <p className="mt-3 max-w-xs text-slate-600">{t.newText}</p>
            <span className="mt-5 inline-block rounded-full bg-[#1d5fe0] px-5 py-2.5 font-semibold text-white">{t.newCta}</span>
            <ul className="mt-6 space-y-1 text-[15px] text-slate-600">{t.newPoints.map((p) => <li key={p} className="border-s-[3px] border-[#35c9e2] ps-3">{p}</li>)}</ul>
          </div>
          <div className="absolute inset-0 bg-[#f4efd9] p-4 font-serif sm:p-6" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
            <div className="flex flex-wrap gap-1 border-b-2 border-[#8a5a00] pb-1.5 text-[13px] text-[#1a0dab] underline">{t.oldMenu.map((m) => <span key={m} className="me-1.5">{m}</span>)}</div>
            <p className="mt-3 text-center text-lg font-bold text-[#a01515] sm:text-xl">{t.oldTitle}</p>
            <p className="mt-2 text-[13px] leading-[1.35] text-[#333]">{t.oldText}</p>
            <p className="mt-2 text-[13px] leading-[1.35] text-[#333]">{t.oldText}</p>
            <p className="mt-3 text-[13px] text-[#1a0dab] underline">{t.oldLink}</p>
          </div>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#1d5fe0]" style={{ left: `${x}%` }}>
            <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#1d5fe0] text-lg text-white shadow-lg" aria-hidden="true">‹›</span>
          </div>
          <input type="range" min={4} max={96} value={x} onChange={(e) => setX(+e.target.value)} aria-label={t.slide} data-testid="slider-compare" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        </div>
      </div>
      <figcaption className="mt-4 flex justify-between gap-6 text-sm text-[#a9c0df]"><span className="font-semibold text-white">{t.before}</span><span className="text-center">{t.note}</span><span className="font-semibold text-white">{t.after}</span></figcaption>
    </figure>
  );
}
