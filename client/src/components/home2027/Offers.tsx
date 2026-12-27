import { Link } from "wouter";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { OFFERS } from "@/data/homeData";
import { darkFocus } from "./WorkflowHero";

const lightFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** The hours a practice is closed, with what the assistant did in them. */
function NightLine() {
  const { night } = OFFERS.receptionist;
  return (
    <figure className="mt-12 md:mt-16">
      <div className="hidden md:block">
        <div className="relative h-[170px]">
          <div className="absolute inset-x-0 top-[84px] h-1.5 rounded-full bg-gradient-to-r from-[#f7b955] via-[#2a62b8] via-[22%] to-[#4fe3f7]" />
          {night.events.map((e, i) => (
            <div key={e.time} className="absolute top-0 h-full" style={{ left: `${e.at}%` }}>
              <span className="absolute left-0 top-[80px] h-3.5 w-3.5 -translate-x-1/2 rounded-full border-[3px] border-[#0c2d5a] bg-white ring-2 ring-white" />
              <p className={`absolute w-40 text-sm leading-snug text-[#dbe7f7] ${i % 2 ? "top-[108px]" : "bottom-[106px]"} ${i === night.events.length - 1 ? "right-0 text-right" : i === 0 ? "-left-2" : "left-0 -translate-x-1/2 text-center"}`}>
                <span className="block font-semibold text-white">{e.time}</span>{e.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <ol className="space-y-3 border-s-2 border-[#4fe3f7]/60 ps-5 md:hidden">
        {night.events.map((e) => (
          <li key={e.time} className="relative text-[15px] text-[#dbe7f7]">
            <span className="absolute -start-[1.68rem] top-1.5 h-3 w-3 rounded-full bg-white" aria-hidden="true" />
            <span className="me-3 font-semibold text-white">{e.time}</span>{e.text}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-[#a9c0df]">{night.caption}</figcaption>
    </figure>
  );
}

function Points({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((p) => (
        <li key={p} className={`flex gap-3 leading-relaxed ${dark ? "text-[#dbe7f7]" : "text-slate-700"}`}>
          <Check className={`mt-1 h-4 w-4 shrink-0 ${dark ? "text-[#4fe3f7]" : "text-[#1d5fe0]"}`} aria-hidden="true" />{p}
        </li>
      ))}
    </ul>
  );
}

export default function Offers() {
  const { openModal } = useBookingModal();
  const { receptionist: r, automation: a, reputation: q } = OFFERS;
  const ask = () => openModal("AI and automation");
  return (
    <section id="offers" className="bg-white py-20 md:py-28" aria-labelledby="offers-heading">
      <div className="container mx-auto px-6">
        <h2 id="offers-heading" className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0b1b34] md:text-[3rem] md:leading-[1.1]">{OFFERS.title}</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">{OFFERS.text}</p>

        <article className="relative mt-10 overflow-hidden rounded-[1.75rem] bg-[#0c2d5a] px-6 py-10 text-white sm:px-10 md:mt-14 lg:px-16 lg:py-16" data-testid="offer-receptionist">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_100%_0%,#1f5fc4_0%,rgba(31,95,196,0)_70%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <h3 className="text-3xl font-semibold tracking-[-0.025em] md:text-[2.75rem] md:leading-[1.05]">{r.name}</h3>
              <p className="mt-4 max-w-md text-xl leading-snug text-[#dbe7f7] md:text-2xl">{r.line}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button size="lg" onClick={ask} data-testid="button-offer-receptionist" className={`h-auto min-h-12 rounded-full bg-white px-6 text-base font-semibold text-[#0c2d5a] hover:bg-[#dcebff] ${darkFocus}`}>{r.cta}</Button>
                <Link href={r.href} className={`rounded font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white ${darkFocus}`}>How it works</Link>
              </div>
            </div>
            <div className="lg:pt-2">
              <Points items={r.points} dark />
              <p className="mt-5 text-sm text-[#a9c0df]">{r.status}</p>
            </div>
          </div>
          <div className="relative"><NightLine /></div>
        </article>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          <article className="grid gap-8 rounded-[1.75rem] bg-[#e9f0f9] px-6 py-9 sm:px-10 md:grid-cols-[1.2fr_1fr] md:items-end" data-testid="offer-automation">
            <div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34] md:text-3xl">{a.name}</h3>
              <p className="mb-6 mt-3 text-lg leading-snug text-slate-700">{a.line}</p>
              <Points items={a.points} />
              <Button size="lg" onClick={ask} data-testid="button-offer-automation" className={`mt-7 h-auto min-h-12 rounded-full bg-[#0c2d5a] px-6 text-base font-semibold text-white hover:bg-[#123f7e] ${lightFocus}`}>{a.cta}</Button>
            </div>
            {/* An invoice becomes a line in the books. */}
            <div className="relative mx-auto h-[250px] w-full max-w-[250px] [perspective:900px]" aria-hidden="true">
              <div className="absolute left-2 top-0 h-[200px] w-[152px] rounded-[3px] bg-white p-4 shadow-[0_24px_34px_-18px_rgba(12,45,90,0.5)] [transform:rotateY(18deg)_rotateZ(-5deg)]">
                <p className="text-sm font-semibold text-slate-900">Invoice 2044</p>
                {[80, 62, 90, 48].map((w, i) => <span key={i} className="mt-3 block h-1.5 rounded bg-slate-200" style={{ width: `${w}%` }} />)}
                <p className="mt-5 inline-block rounded bg-[#bdf3fb] px-1.5 text-sm font-semibold text-[#0b4654]">€1,280</p>
              </div>
              <div className="absolute bottom-0 right-0 w-[196px] rounded-xl bg-[#0c2d5a] p-3 text-sm text-white shadow-[0_24px_34px_-16px_rgba(12,45,90,0.7)] [transform:rotateY(-14deg)]">
                {[["2042", "€640"], ["2043", "€2,990"], ["2044", "€1,280"]].map(([n, v], i) => (
                  <p key={n} className={`flex justify-between rounded-md px-2.5 py-1.5 ${i === 2 ? "bg-[#4fe3f7] font-semibold text-[#06263a]" : "text-[#c3d3ea]"}`}><span>{n}</span><span>{v}</span></p>
                ))}
              </div>
            </div>
          </article>

          <article className="flex flex-col rounded-[1.75rem] bg-[#d5f3f8] px-6 py-9 sm:px-10" data-testid="offer-reputation">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34] md:text-3xl">{q.name}</h3>
            <p className="mb-6 mt-3 text-lg leading-snug text-slate-700">{q.line}</p>
            <Points items={q.points} />
            <p className="mt-5 text-sm text-[#285a66]">{q.status}</p>
            <div className="mt-auto pt-7">
              <Link href={q.href} data-testid="link-offer-reputation" className={`inline-flex min-h-12 items-center rounded-full bg-[#0c2d5a] px-6 font-semibold text-white hover:bg-[#123f7e] ${lightFocus}`}>{q.cta}</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
