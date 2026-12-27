import { useId, type ReactNode } from "react";
import { Link } from "wouter";
import { Check, ChevronDown, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { darkFocus, lightFocus, onDark, onLight, textLink } from "@/components/home2027/style";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useDigital } from "@/i18n/useDigital";

// The design system of the 2027 site. Pages are put together from these parts, each in its own order
// and with its own demonstration, so they look related without being copies of the homepage.
//
//   Page        menu, footer and search data around a page
//   PageHero    the first screen: "split" (text next to a visual), "stack" (visual below) or "plain"
//   Section     a band of the page: white, mist, dark or blue
//   Facts, Checks, DoDont, Steps, LinkList, Faq, CaseTeaser, CtaBand    the building blocks
//
// Colours: ink #071a38, navy #0c2d5a, blue #1d5fe0, turquoise #35c9e2, mist #e9f0f9. Font: Poppins.

type Tone = "white" | "mist" | "dark" | "blue";
const BAND: Record<Tone, string> = { white: "bg-white", mist: "bg-[#e9f0f9]", dark: "bg-[#071a38] text-white", blue: "bg-[#0c2d5a] text-white" };
const isDark = (tone: Tone) => tone === "dark" || tone === "blue";

export interface PageSeo {
  title: string;
  description: string;
  keywords?: string;
  /** Path without language prefix, e.g. "/services/crm-integrations". */
  path: string;
  schema?: object;
}

export function Page({ seo, children }: { seo: PageSeo; children: ReactNode }) {
  return (
    <>
      <SEO title={seo.title} description={seo.description} keywords={seo.keywords} canonicalUrl={`https://webimot.com${seo.path}`} schema={seo.schema} />
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navigation />
        <main id="main-content" className="min-w-0 flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </div>
    </>
  );
}

export interface Action {
  label: string;
  /** Opens the enquiry form with this subject filled in. */
  ask?: string;
  href?: string;
  onClick?: () => void;
  testId?: string;
}

/** One main button and, if needed, one quieter second step. */
export function Actions({ main, second, dark = false, className = "" }: { main: Action; second?: Action; dark?: boolean; className?: string }) {
  const { openModal } = useBookingModal();
  const run = (a: Action) => a.onClick ?? (() => openModal(a.ask));
  const mainLook = dark ? onDark : onLight;
  const secondLook = `inline-flex min-h-12 items-center justify-center rounded-full border px-5 py-2 text-center font-medium transition-colors ${dark ? `border-white/40 hover:bg-white/10 ${darkFocus}` : `border-[#0c2d5a]/35 text-[#0c2d5a] hover:bg-[#0c2d5a]/5 ${lightFocus}`}`;
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`} data-primary-cta>
      {main.href ? <Link href={main.href} className={`inline-flex items-center justify-center ${mainLook}`} data-testid={main.testId}>{main.label}</Link> : <Button size="lg" onClick={run(main)} className={mainLook} data-testid={main.testId}>{main.label}</Button>}
      {second && (second.href?.startsWith("#") ? <a href={second.href} className={secondLook}>{second.label}</a> : second.href ? <Link href={second.href} className={secondLook}>{second.label}</Link> : <button type="button" onClick={run(second)} className={secondLook}>{second.label}</button>)}
    </div>
  );
}

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHero({ title, lead, crumbs, tone = "dark", layout = "split", actions, note, children }: {
  title: ReactNode;
  lead: ReactNode;
  crumbs?: Crumb[];
  tone?: Tone;
  layout?: "split" | "stack" | "plain";
  actions?: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
}) {
  const dark = isDark(tone);
  const text = (
    <div className="min-w-0">
      <h1 className={`font-semibold tracking-[-0.035em] [overflow-wrap:break-word] ${dark ? "text-white" : "text-[#0b1b34]"} ${layout === "split" ? "text-[2.3rem] leading-[1.06] sm:text-5xl sm:leading-[1.05] " + (typeof title === "string" && title.length > 55 ? "lg:text-[3.25rem]" : "lg:text-[3.6rem]") : "max-w-5xl text-[2.4rem] leading-[1.05] sm:text-6xl sm:leading-[1.03] lg:text-[4.4rem]"}`}>{title}</h1>
      <div className={`mt-5 text-lg leading-relaxed md:mt-6 md:text-xl md:leading-relaxed ${dark ? "text-[#c3d3ea]" : "text-slate-600"} ${layout === "split" ? "max-w-xl" : "max-w-3xl"}`}>{lead}</div>
      {actions && <div className="mt-7 md:mt-8">{actions}</div>}
      {note && <p className={`mt-5 max-w-xl text-sm leading-relaxed ${dark ? "text-[#a9c0df]" : "text-slate-500"}`}>{note}</p>}
    </div>
  );
  return (
    <section className={`relative overflow-hidden ${BAND[tone]}`}>
      {dark && <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_85%_at_88%_100%,#1a56b5_0%,rgba(15,55,120,0.5)_40%,rgba(7,26,56,0)_78%)]" />}
      <div className={`container relative mx-auto px-6 pb-16 md:pb-24 ${crumbs ? "pt-6 md:pt-8" : "pt-14 md:pt-24"}`}>
        {crumbs && <Breadcrumbs items={crumbs} variant={dark ? "dark" : "light"} className="md:mb-10" />}
        {layout === "split" ? (
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">{text}<div className="min-w-0">{children}</div></div>
        ) : (
          <>{text}{children && <div className="mt-12 md:mt-16">{children}</div>}</>
        )}
      </div>
    </section>
  );
}

const headingLook = "font-semibold tracking-[-0.03em] [overflow-wrap:break-word] text-[1.9rem] leading-[1.12] md:text-[2.9rem] md:leading-[1.1]";

/** A band. `beside` puts the heading in a column next to the content instead of above it. */
export function Section({ title, lead, tone = "white", id, beside = false, className = "", children }: {
  title?: ReactNode;
  lead?: ReactNode;
  tone?: Tone;
  id?: string;
  beside?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const auto = useId();
  const dark = isDark(tone);
  const head = title && (
    <div className={beside ? "" : "max-w-3xl"}>
      <h2 id={auto} className={`${headingLook} ${dark ? "text-white" : "text-[#0b1b34]"}`}>{title}</h2>
      {lead && <div className={`mt-4 max-w-2xl text-lg leading-relaxed ${dark ? "text-[#c3d3ea]" : "text-slate-600"}`}>{lead}</div>}
    </div>
  );
  return (
    <section id={id} aria-labelledby={title ? auto : undefined} className={`relative overflow-hidden py-20 md:py-28 ${BAND[tone]} ${className}`}>
      <div className="container relative mx-auto px-6">
        {beside ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">{head}<div className="min-w-0">{children}</div></div>
        ) : (
          <>{head}{children && <div className={title ? "mt-10 md:mt-14" : ""}>{children}</div>}</>
        )}
      </div>
    </section>
  );
}

export interface Fact {
  head: string;
  text: string;
}

/** Short statements: a bold line and one sentence. No cards. */
export function Facts({ items, dark = false, columns = 2 }: { items: Fact[]; dark?: boolean; columns?: 2 | 3 | 4 }) {
  return (
    <dl className={`grid gap-x-12 gap-y-9 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : columns === 4 ? "lg:grid-cols-4" : ""}`}>
      {items.map((f) => (
        <div key={f.head}>
          <dt className={`text-xl font-semibold leading-snug tracking-[-0.01em] ${dark ? "text-white" : "text-[#0c2d5a]"}`}>{f.head}</dt>
          <dd className={`mt-2 leading-relaxed ${dark ? "text-[#c3d3ea]" : "text-slate-600"}`}>{f.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Checks({ items, dark = false, className = "" }: { items: string[]; dark?: boolean; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className={`flex gap-3 leading-relaxed ${dark ? "text-[#dbe7f7]" : "text-slate-700"}`}>
          <Check className={`mt-1 h-4 w-4 shrink-0 ${dark ? "text-[#4fe3f7]" : "text-[#1d5fe0]"}`} aria-hidden="true" />{t}
        </li>
      ))}
    </ul>
  );
}

/** What something does, next to what it never does. `neutral`: the second list is not a "never", only the other side. */
export function DoDont({ doTitle, does, neverTitle, never, neutral = false }: { doTitle: string; does: string[]; neverTitle: string; never: string[]; neutral?: boolean }) {
  const Mark = neutral ? Check : X;
  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      <div className="rounded-[1.75rem] bg-[#0c2d5a] px-6 py-9 text-white sm:px-10">
        <h3 className="text-2xl font-semibold tracking-[-0.02em]">{doTitle}</h3>
        <ul className="mt-6 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {does.map((t) => <li key={t} className="flex gap-3 leading-relaxed text-[#dbe7f7]"><Check className="mt-1 h-4 w-4 shrink-0 text-[#4fe3f7]" aria-hidden="true" />{t}</li>)}
        </ul>
      </div>
      <div className="rounded-[1.75rem] bg-[#ffe9cc] px-6 py-9 sm:px-10">
        <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#4d2c00]">{neverTitle}</h3>
        <ul className="mt-6 space-y-3.5">
          {never.map((t) => <li key={t} className="flex gap-3 leading-relaxed text-[#5c3a0a]"><Mark className="mt-1 h-4 w-4 shrink-0 text-[#b45309]" aria-hidden="true" />{t}</li>)}
        </ul>
      </div>
    </div>
  );
}

/** A real order of steps. */
export function Steps({ items, dark = false }: { items: { name: string; text: string }[]; dark?: boolean }) {
  return (
    <ol className={`grid gap-8 sm:grid-cols-2 lg:gap-10 ${items.length === 2 ? "" : items.length === 3 ? "lg:grid-cols-3" : items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
      {items.map((s, i) => (
        <li key={s.name} className="grid grid-cols-[2.75rem_1fr] gap-x-5 sm:block">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1d5fe0] text-lg font-semibold text-white" aria-hidden="true">{i + 1}</span>
          <div>
            <h3 className={`pt-1.5 text-xl font-semibold sm:mt-4 sm:pt-0 ${dark ? "text-white" : "text-[#0b1b34]"}`}>{s.name}</h3>
            <p className={`mt-1.5 leading-relaxed ${dark ? "text-[#c3d3ea]" : "text-slate-600"}`}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function LinkList({ items, columns = 3 }: { items: { name: string; text: string; href: string }[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid gap-10 md:gap-12 ${columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {items.map((m) => (
        <li key={m.name}>
          <Link href={m.href} className={`${textLink} text-xl`}>{m.name}</Link>
          <p className="mt-2 leading-relaxed text-slate-600">{m.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ title, items, tone = "mist" }: { title: string; items: { question: string; answer: string }[]; tone?: Tone }) {
  return (
    <Section tone={tone} title={title} beside>
      {/* Native details, so every answer is in the HTML for search engines and AI assistants. */}
      <div className="border-t border-[#bccfe6]">
        {items.map((f) => (
          <details key={f.question} className="group border-b border-[#bccfe6] [&_summary::-webkit-details-marker]:hidden">
            <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 rounded py-5 ${lightFocus}`}>
              <h3 className="text-lg font-semibold leading-snug text-[#0b1b34]">{f.question}</h3>
              <ChevronDown className="h-5 w-5 shrink-0 text-[#1d5fe0] transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="max-w-2xl pb-6 leading-relaxed text-slate-600">{f.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export const faqSchema = (items: { question: string; answer: string }[]) => ({ "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) });

export const serviceSchema = (s: { name: string; description: string; path: string; type: string; audience?: string; faqs?: { question: string; answer: string }[] }) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Service", name: s.name, description: s.description, url: `https://webimot.com${s.path}`, serviceType: s.type, audience: { "@type": "Audience", audienceType: s.audience ?? "Small and mid-size companies" }, provider: { "@id": "https://webimot.com/#organization" } },
    ...(s.faqs ? [faqSchema(s.faqs)] : []),
  ],
});

/** A real project next to the promise of the page. */
export function CaseTeaser({ slug, title, text, link, tone = "dark", screen }: { slug: string; title: string; text: string; link: string; tone?: Tone; /** Shows this part of the project (its place in `changes`) instead of the main picture. */ screen?: number }) {
  const { MAIN_CASES } = useDigital();
  const study = MAIN_CASES.find((c) => c.slug === slug)!;
  const image = (screen !== undefined && study.changes[screen]?.image) || study.image;
  const dark = isDark(tone);
  return (
    <Section tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
        <div>
          <h2 className="text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.03em] md:text-[2.6rem] md:leading-[1.1]">{title}</h2>
          <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-[#c3d3ea]" : "text-slate-600"}`}>{text}</p>
          <Link href={`/case-studies/${slug}`} className={dark ? `mt-7 inline-flex min-h-11 items-center rounded font-semibold underline decoration-[#4fe3f7] decoration-2 underline-offset-[6px] hover:decoration-white ${darkFocus}` : `mt-7 ${textLink}`}>{link}</Link>
        </div>
        <div className="[perspective:1600px]">
          <img src={image.src} alt={image.alt} width={1440} height={810} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl object-cover object-top shadow-[0_50px_70px_-40px_rgba(4,16,40,0.8)] lg:[transform:rotateY(-11deg)_rotateX(3deg)]" />
        </div>
      </div>
    </Section>
  );
}

/** The last band of a page: one question, one button. */
export function CtaBand({ title, text, action, second }: { title: string; text: string; action: Action; second?: Action }) {
  return (
    <section className="relative overflow-hidden bg-[#071a38] py-24 text-white md:py-32" aria-label={title}>
      <CtaWaveLayer />
      <div className="container relative mx-auto px-6">
        <h2 className="max-w-4xl text-[2.3rem] font-semibold leading-[1.06] tracking-[-0.035em] [overflow-wrap:break-word] sm:text-[3.5rem]">{title}</h2>
        <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <p className="max-w-xl text-lg leading-relaxed text-[#c3d3ea] md:text-xl">{text}</p>
          <Actions dark main={action} second={second} className="shrink-0" />
        </div>
      </div>
    </section>
  );
}

/** Small round choice buttons used by every demonstration. */
export function Choice({ on, onClick, children, dark = false, testId }: { on: boolean; onClick: () => void; children: ReactNode; dark?: boolean; testId?: string }) {
  const look = dark
    ? on ? "bg-white text-[#0c2d5a]" : "border border-white/30 text-[#dbe7f7] hover:bg-white/10"
    : on ? "bg-[#0c2d5a] text-white" : "border border-[#0c2d5a]/25 bg-white text-[#0c2d5a] hover:bg-[#e9f0f9]";
  return <button type="button" aria-pressed={on} onClick={onClick} data-testid={testId} className={`min-h-11 rounded-full px-4 text-start text-[15px] font-medium leading-tight transition-colors ${dark ? darkFocus : lightFocus} ${look}`}>{children}</button>;
}
