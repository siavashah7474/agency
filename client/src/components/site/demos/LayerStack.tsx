import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { SERVICES, SERVICE_PAGES } from "@/data/digitalData";
import { useDigital, useL } from "@/i18n/useDigital";
import { Checks } from "../kit";
import { textLink } from "@/components/home2027/style";

// The services page: four layers of a business in 3D. The layer of the service you are reading rises.
// From the ground up: the plan, the systems, the automation, the growth.
const ORDER = ["digitalization-plan", "digital-systems", "ai-automation", "online-growth"] as const;
// "Digital systems" becomes "digital systems" in a sentence, "AI and automation" keeps its capitals.
const lower = (name: string) => (name.startsWith("AI") ? name : name.charAt(0).toLowerCase() + name.slice(1));
const COLOR = ["#0c2d5a", "#174689", "#1d5fe0", "#35c9e2"];

function Slab({ i, on, label }: { i: number; on: boolean; label: string }) {
  return (
    <div className="absolute inset-0 transition-transform duration-700 ease-out [transform-style:preserve-3d]" style={{ transform: `translateZ(${i * 74 + (on ? 34 : 0)}px)` }}>
      <div className="absolute inset-0 rounded-[18%] transition-[background-color,opacity] duration-500" style={{ background: COLOR[i], opacity: on ? 1 : 0.62, boxShadow: on ? "0 0 0 3px rgba(255,255,255,.85)" : "none" }} />
      {/* thickness */}
      {[1, 2, 3, 4, 5, 6].map((k) => <div key={k} className="absolute inset-0 rounded-[18%]" style={{ background: COLOR[i], filter: "brightness(.72)", transform: `translateZ(${-k * 2.6}px)`, opacity: on ? 1 : 0.5 }} />)}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export default function LayerStack() {
  const { SERVICES: services } = useDigital();
  const L = useL();
  const [active, setActive] = useState<string>("digitalization-plan");
  const box = useRef<HTMLDivElement>(null);
  const byId = (id: string) => services[SERVICES.findIndex((s) => s.id === id)];

  // The layer follows the text that is in the middle of the screen.
  useEffect(() => {
    const parts = box.current?.querySelectorAll("[data-layer]") ?? [];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.layer!)), { rootMargin: "-45% 0px -45% 0px" });
    parts.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
      <div className="hidden lg:block">
        <div className="sticky top-24 flex h-[calc(100svh-8rem)] max-h-[640px] items-center justify-center" aria-hidden="true">
          <div className="relative mt-40 h-[250px] w-[250px] [transform-style:preserve-3d]" style={{ transform: "perspective(1600px) rotateX(58deg) rotateZ(-42deg)" }}>
            <div className="absolute -inset-6 rounded-[20%] bg-[#0c2d5a]/20 blur-2xl" />
            {ORDER.map((id, i) => <Slab key={id} i={i} on={active === id} label={byId(id).name} />)}
          </div>
        </div>
      </div>
      <div className="lg:py-[12vh]">
        {ORDER.map((id, i) => {
          const s = byId(id);
          return (
            <section key={id} id={id} data-layer={id} className="scroll-mt-24 border-t border-[#c9d8ec] py-12 first:border-t-0 first:pt-0 lg:min-h-[72vh] lg:py-16" aria-labelledby={`${id}-title`}>
              <span className="mb-5 block h-2 w-16 rounded-full lg:hidden" style={{ background: COLOR[i] }} aria-hidden="true" />
              <h2 id={`${id}-title`} className="text-[1.8rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0b1b34] md:text-[2.6rem]">{s.name}</h2>
              <p className="mt-3 text-xl font-medium leading-snug text-[#1d5fe0]">{s.headline}</p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{s.description}</p>
              <Checks items={s.outcomes} className="mt-6" />
              <ul className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {s.parts.map((p) => (
                  <li key={p.name}>
                    {p.href ? <Link href={p.href} className={`${textLink} min-h-0`}>{p.name}</Link> : <span className="font-semibold text-[#0b1b34]">{p.name}</span>}
                    <span className="mt-0.5 block text-[15px] leading-snug text-slate-600">{p.text}</span>
                  </li>
                ))}
              </ul>
              <Link href={SERVICE_PAGES[id]} className={`mt-8 ${textLink} text-lg`} data-testid={`link-service-${id}`}>{L(`More about ${lower(s.name)}`, `Meer over ${lower(s.name)}`, `${s.name} hakkında daha fazla`)}</Link>
            </section>
          );
        })}
      </div>
    </div>
  );
}
