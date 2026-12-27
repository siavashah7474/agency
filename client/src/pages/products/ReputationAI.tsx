import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Inbox,
  LifeBuoy,
  Loader2,
  Mail,
  Megaphone,
  ShieldAlert,
  X,
} from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionEyebrow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { trackEvent } from "@/components/GoogleAnalytics";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useDir } from "@/i18n/useDir";

// Webimot Reputation AI on one page. The live demo is no longer linked from here: visitors
// request it with the form at the bottom (sent through /api/contact, which emails the lead to
// the Webimot inbox) and Sia sends them the link. No prices: pricing is quoted after the free
// digitalization check. English is inline as t() defaults; Turkish and Dutch live in
// locales/<lng>-pages/reputationAi.json.

const CANONICAL = "https://webimot.com/products/reputation-ai";

const BOOKING_SERVICE = "Reputation AI";

const JOBS = [
  { icon: Inbox, title: "One inbox for every review", text: "Google, Trustpilot, Facebook and industry directories in one queue, translated and sorted by urgency." },
  { icon: Bot, title: "Replies drafted in your voice", text: "The AI drafts, checks each reply against your rules, and waits for approval on anything sensitive." },
  { icon: Megaphone, title: "More genuine reviews", text: "Invite every eligible customer by WhatsApp, email or SMS. Same neutral message for everyone." },
  { icon: LifeBuoy, title: "Complaints handled, not just answered", text: "Turn a bad review into a case with an owner, a due date and a playbook." },
  { icon: ShieldAlert, title: "Evidence for suspicious reviews", text: "Spot warning signals, gather evidence and prepare a report for the platform's official channel." },
  { icon: BarChart3, title: "Know what to fix", text: "See which topics drive low ratings, by location, and get a plain-language weekly briefing." },
];

// Screens of the demo, shown as a preview of what the visitor will get.
const SCREENS = [
  { title: "Command Center", text: "Reputation score, today's briefing and the priority queue." },
  { title: "Review Inbox", text: "Every review in one place, with the AI reply studio and policy checks." },
  { title: "Customer Recovery", text: "Cases for unhappy customers, with owners and due dates." },
  { title: "Review Campaigns", text: "Review requests sent the same way to every eligible customer." },
  { title: "Reputation Defense", text: "Suspicious reviews, warning signals and evidence packs." },
  { title: "How much the AI does", text: "Choose what the AI may do on its own and see everything it did." },
  { title: "Reports", text: "Weekly and monthly reports in plain language." },
  { title: "Customer Experience", text: "What customers talk about in their reviews, topic by topic." },
];

const NEVER = [
  "Write or buy fake reviews",
  "Ask only happy customers for reviews",
  "Offer rewards in exchange for reviews",
  "Promise that a review will be removed",
  "Confirm that a reviewer is a patient or client",
];
const ALWAYS = [
  "Invite every eligible customer the same way",
  "Keep a person in charge of sensitive replies",
  "Show the evidence behind every recommendation",
  "Label estimates as estimates",
  "Honour opt-outs on every channel",
];

const PLANS = [
  { name: "Starter", tagline: "One location, Google reviews, AI replies.", includes: ["One business location", "Google review management", "Unified inbox", "AI reply drafts", "Basic review campaigns", "Basic analytics"] },
  { name: "Professional", tagline: "Every supported platform, defense and recovery.", includes: ["Multiple review platforms", "WhatsApp automation", "Advanced review campaigns", "Reputation defense", "Complaint management", "Expanded AI usage"] },
  { name: "Business", tagline: "The full AI reputation manager.", includes: ["Advanced AI reputation manager", "Competitor intelligence", "CRM integrations", "Workflow automation", "Advanced reporting", "Early warning system"] },
  { name: "Enterprise", tagline: "Multi-location control and custom integrations.", includes: ["Multiple locations", "Advanced permissions", "Custom integrations", "Enterprise reporting", "Dedicated support", "Custom usage limits"] },
];

// Every answer restates what the page itself says or what the demo's own guided tour shows.
const FAQS = [
  {
    q: "Is it allowed to answer reviews with AI?",
    a: "Yes. Platforms such as Google let a business reply to its own reviews. What their rules forbid is fake reviews, rewards for reviews and asking only happy customers. Reputation AI drafts the replies, and those shortcuts are blocked in the product and cannot be switched off.",
  },
  {
    q: "Does it publish replies without my approval?",
    a: "Only if you let it. You choose how much the AI does on its own, and you can see everything it did. Replies to negative reviews and anything sensitive always wait for a person.",
  },
  {
    q: "Which review platforms does it cover?",
    a: "Google, Trustpilot, Facebook and industry directories, in one inbox. The Starter plan covers Google reviews for one location; the other plans add more platforms and locations.",
  },
  {
    q: "Can it reply in my customers' languages?",
    a: "Yes. Reviews are translated in the inbox so your team can read them, and the AI drafts each reply in your tone and in the reviewer's language before it is checked against your rules.",
  },
  {
    q: "Can it remove bad or fake reviews?",
    a: "No one can promise that, so Reputation AI never does. For suspicious reviews it gathers the warning signals and evidence and prepares a report for the platform's official channel. The platform decides.",
  },
  {
    q: "Is it suitable for clinics and healthcare practices?",
    a: "Yes. Replies never confirm that a reviewer is a patient or client, a person stays in charge of sensitive replies, and review requests go the same way to every eligible patient. The demo is filled with sample data for a fictional clinic group.",
  },
  {
    q: "How do I see the demo and what does it cost?",
    a: "Leave your details in the form on this page and we will email you the link to the demo. It uses sample data, runs in your browser and needs no sign-up. Pricing is quoted after the free digitalization check. You see the full price before you decide.",
  },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ReputationAIPage() {
  const { t, i18n } = useTranslation();
  const dir = useDir();
  const { openModal } = useBookingModal();
  const book = () => openModal(BOOKING_SERVICE);
  const k = (key: string) => `reputationAiPage.${key}`;

  const [form, setForm] = useState({ name: "", email: "", business: "", phone: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const toForm = () => {
    const el = document.getElementById("request-demo");
    el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("demo-name")?.focus({ preventScroll: true }), 450);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const lines = [
      "Reputation AI: demo request",
      `Business: ${form.business}`,
      `Page language: ${i18n.language}`,
      `Page: ${window.location.pathname}`,
    ];
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, message: lines.join("\n"), website: form.website }),
      });
      if (!res.ok) {
        let msg = "";
        try { msg = (await res.json()).message ?? ""; } catch { /* non-JSON error body */ }
        throw new Error(msg);
      }
      trackEvent("form_submission", "reputation_ai", "demo_request");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "");
      setStatus("error");
    }
  };

  const faqs = FAQS.map((f, i) => ({ q: t(k(`faq.items.${i}.q`), f.q), a: t(k(`faq.items.${i}.a`), f.a) }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Webimot Reputation AI",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: CANONICAL,
        description:
          "AI reputation manager: one inbox for every review, replies drafted in your voice, complaint cases, review requests to every customer and a weekly briefing on what to fix.",
        provider: { "@type": "Organization", name: "Webimot", url: "https://webimot.com" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  const field = "h-11 rounded-lg border-slate-300 bg-white";

  return (
    <>
      <SEO
        title="Reputation AI: Review Management | Webimot"
        description="All your reviews in one inbox. Reputation AI drafts the reply, your team approves it, and complaints get an owner. Part of our online growth service."
        keywords="AI review management, reputation management software, AI review replies, Google review management, review requests, review management for companies with several locations"
        canonicalUrl={CANONICAL}
        schema={schema}
      />
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navigation />
        <main id="main-content" dir={dir} className="flex-1 overflow-x-clip">
          {/* Hero */}
          <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white py-16 md:py-24">
            <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl animate-float-orb pointer-events-none" />
            <div className="absolute inset-0 neural-grid-adaptive pointer-events-none" />
            <div className="container relative z-10 mx-auto px-6">
              <Breadcrumbs items={[{ label: t("reputationAiPage.breadcrumb.systems", "Services"), href: "/systems" }, { label: "Reputation AI" }]} />
              <div className="mx-auto max-w-3xl text-center">
                <SectionHeader
                  as="h1"
                  eyebrow={t(k("hero.eyebrow"), "Part of online growth")}
                  title={
                    <>
                      {t(k("hero.title"), "Every review seen,")}{" "}
                      <span className="text-gradient-ai">{t(k("hero.titleHighlight"), "with a reply ready for your approval")}</span>
                    </>
                  }
                  lead={t(
                    k("hero.lead"),
                    "Reviews come in on many sites, and nobody has time to follow them all. Reputation AI brings them into one inbox and drafts each reply. Your team approves what is sensitive, and a complaint becomes a case with an owner.",
                  )}
                />
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button size="lg" className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800" onClick={toForm} data-testid="button-reputation-request-demo">
                    <Mail className="me-2 h-4 w-4" aria-hidden="true" /> {t(k("cta.request"), "Request the demo")}
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white" onClick={book}>
                    {t(k("cta.audit"), "Get a free digitalization check")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Button>
                </div>
                <p className="mt-4 text-sm"><Link href="/systems#online-growth" data-testid="link-reputation-service" className="font-medium text-blue-700 underline-offset-2 hover:underline">{t(k("hero.service"), "See everything in online growth")}</Link></p>
                <p className="mt-4 text-sm text-slate-500">{t(k("hero.noteRequest"), "Leave your email and we send you the demo link. It uses sample data, runs in your browser and needs no sign-up.")}</p>
              </div>
              <div className="mx-auto mt-14 max-w-4xl">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-lg">
                  <video
                    className="aspect-video w-full"
                    src="/videos/webimot-reputation.mp4"
                    poster="/videos/webimot-reputation-poster-960.webp"
                    controls
                    playsInline
                    preload="none"
                    aria-label={t(k("video.label"), "Webimot Reputation AI product video")}
                  />
                </div>
                <p className="mt-3 text-center text-xs text-slate-500">{t(k("video.caption"), "48 seconds. Product screens show the demo with sample data.")}</p>
              </div>
            </div>
          </section>

          {/* Six jobs */}
          <section id="product" className="scroll-mt-24 bg-slate-50 py-16 md:py-24" aria-labelledby="jobs-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="jobs-title"
                eyebrow={t(k("jobs.eyebrow"), "What it does")}
                title={t(k("jobs.title"), "Six jobs a reputation manager does, done every day")}
                className="mb-12"
              />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {JOBS.map((j, i) => (
                  <div key={j.title} className="surface-card p-6">
                    <j.icon className="h-6 w-6 text-blue-700" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">{t(k(`jobs.items.${i}.title`), j.title)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(k(`jobs.items.${i}.text`), j.text)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Inside the demo: a preview, no links */}
          <section id="demo" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="screens-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="screens-title"
                eyebrow={t(k("screens.eyebrow"), "Inside the demo")}
                title={t(k("screens.titleInside"), "What you will see in the demo")}
                lead={t(k("screens.leadInside"), "Eight screens, filled with sample data for a fictional clinic group.")}
                className="mb-12"
              />
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SCREENS.map((s, i) => (
                  <li key={s.title} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5">
                    <span className="font-semibold text-slate-900">{t(k(`screens.items.${i}.title`), s.title)}</span>
                    <span className="mt-2 text-sm leading-relaxed text-slate-600">{t(k(`screens.items.${i}.text`), s.text)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex justify-center">
                <Button size="lg" className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800" onClick={toForm}>
                  <Mail className="me-2 h-4 w-4" aria-hidden="true" /> {t(k("cta.request"), "Request the demo")}
                </Button>
              </div>
            </div>
          </section>

          {/* Principles */}
          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="rules-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="rules-title"
                eyebrow={t(k("rules.eyebrow"), "Built-in limits")}
                title={t(k("rules.title"), "Built to keep you inside the platforms' rules")}
                lead={t(k("rules.lead"), "Shortcuts get review profiles suspended. These limits are built into the product and cannot be switched off.")}
                className="mb-12"
              />
              <div className="grid gap-5 md:grid-cols-2">
                <div className="surface-card p-6">
                  <h3 className="font-semibold text-slate-900">{t(k("rules.never"), "It will never")}</h3>
                  <ul className="mt-4 space-y-3">
                    {NEVER.map((x, i) => (
                      <li key={x} className="flex gap-2 text-sm text-slate-700">
                        <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-600" aria-hidden="true" /> {t(k(`rules.neverItems.${i}`), x)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="surface-card p-6">
                  <h3 className="font-semibold text-slate-900">{t(k("rules.always"), "It will always")}</h3>
                  <ul className="mt-4 space-y-3">
                    {ALWAYS.map((x, i) => (
                      <li key={x} className="flex gap-2 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" aria-hidden="true" /> {t(k(`rules.alwaysItems.${i}`), x)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Plans, no prices */}
          <section id="plans" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="plans-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="plans-title"
                eyebrow={t(k("plans.eyebrow"), "Plans")}
                title={t(k("plans.title"), "Start with one location, grow into many")}
                lead={t(k("plans.lead"), "Pricing is quoted after the free digitalization check. You see the full price before you decide.")}
                className="mb-12"
              />
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {PLANS.map((p, i) => (
                  <div key={p.name} className={`surface-card p-6 ${p.name === "Business" ? "ring-2 ring-blue-600" : ""}`}>
                    <h3 className="text-lg font-semibold text-slate-900">{p.name}</h3>
                    <p className="mt-1 min-h-[40px] text-sm text-slate-600">{t(k(`plans.items.${i}.tagline`), p.tagline)}</p>
                    <ul className="mt-4 space-y-2">
                      {p.includes.map((x, j) => (
                        <li key={x} className="flex gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" /> {t(k(`plans.items.${i}.includes.${j}`), x)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ: native details/summary, so every answer is in the HTML for search and AI crawlers */}
          <section id="faq" className="scroll-mt-24 bg-slate-50 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="container mx-auto max-w-3xl px-6">
              <SectionHeader id="faq-title" eyebrow={t(k("faq.eyebrow"), "Questions")} title={t(k("faq.title"), "Frequently asked questions")} className="mb-10" />
              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
                {faqs.map((f) => (
                  <details key={f.q} className="group px-5 py-1 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-md py-3 text-start text-base font-medium text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <h3 className="text-base font-medium">{f.q}</h3>
                      <ChevronDown className="h-5 w-5 flex-shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="pb-4 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Request the demo */}
          <section id="request-demo" className="relative scroll-mt-20 overflow-hidden bg-[#020817] py-16 md:py-24" aria-labelledby="rep-cta-title">
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <CtaWaveLayer />
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="container relative z-10 mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-[1fr_1.1fr] md:items-center">
              <div>
                <h2 id="rep-cta-title" className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                  {t(k("form.title"), "Get the demo in your inbox")}
                </h2>
                <p className="mb-6 text-lg text-white/70">
                  {t(k("form.text"), "Tell us where to send it. You get the link to the full demo with a guided tour, and you can ask for a free digitalization check when you want to see it set up for your own company.")}
                </p>
                <Button variant="outline" className="rounded-full border-white/20 bg-white/10 px-6 text-white hover:bg-white/15 hover:text-white focus-visible:ring-offset-[#020817]" onClick={book}>
                  {t(k("cta.audit"), "Get a free digitalization check")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Button>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-xl md:p-8">
                {status === "sent" ? (
                  <div role="status" className="py-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
                    <h3 className="mt-4 text-xl font-semibold text-slate-900">{t(k("form.sentTitle"), "Thank you, your request is in")}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {t(k("form.sentText"), "We will email you the demo link. If it has not arrived within a working day, check your spam folder or write to info@webimot.com.")}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-4">
                    <div>
                      <Label htmlFor="demo-name" className="text-slate-800">{t(k("form.name"), "Your name")}</Label>
                      <Input id="demo-name" required maxLength={100} autoComplete="name" className={`mt-1.5 ${field}`}
                        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div>
                      <Label htmlFor="demo-email" className="text-slate-800">{t(k("form.email"), "Email address")}</Label>
                      <Input id="demo-email" type="email" required maxLength={255} autoComplete="email" className={`mt-1.5 ${field}`}
                        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                    <div>
                      <Label htmlFor="demo-business" className="text-slate-800">{t(k("form.business"), "Company name")}</Label>
                      <Input id="demo-business" required maxLength={150} autoComplete="organization" className={`mt-1.5 ${field}`}
                        value={form.business} onChange={(e) => setForm({ ...form, business: e.target.value })} />
                    </div>
                    <div>
                      <Label htmlFor="demo-phone" className="text-slate-800">
                        {t(k("form.phone"), "Phone or WhatsApp")} <span className="font-normal text-slate-500">{t(k("form.optional"), "(optional)")}</span>
                      </Label>
                      <Input id="demo-phone" type="tel" maxLength={50} autoComplete="tel" className={`mt-1.5 ${field}`}
                        value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                    {/* Honeypot: hidden from people; the API drops any submission that fills it in */}
                    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                      <label htmlFor="demo-website">Website</label>
                      <input id="demo-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
                    </div>
                    {status === "error" && (
                      <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                        {error || t(k("form.error"), "The request did not go through. Please try again, or write to info@webimot.com.")}
                      </p>
                    )}
                    <Button type="submit" size="lg" disabled={status === "sending"} className="w-full rounded-full bg-slate-900 text-white hover:bg-slate-800">
                      {status === "sending" ? (
                        <><Loader2 className="me-2 h-4 w-4 animate-spin" aria-hidden="true" /> {t(k("form.sending"), "Sending…")}</>
                      ) : (
                        t(k("form.submit"), "Send me the demo")
                      )}
                    </Button>
                    <p className="text-xs leading-relaxed text-slate-500">
                      {t(k("form.privacy"), "We use your details only to send you the demo and follow up about it.")}{" "}
                      <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-slate-700">{t(k("form.privacyLink"), "Privacy policy")}</Link>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
