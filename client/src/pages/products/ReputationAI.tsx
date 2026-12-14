import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  CheckCircle2,
  ExternalLink,
  Inbox,
  LifeBuoy,
  Megaphone,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionEyebrow";
import { Button } from "@/components/ui/button";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useDir } from "@/i18n/useDir";

// Webimot Reputation AI on one page: everything the separate demo site
// (webimot-reputation-ai.vercel.app) shows, gathered here, with links into the live demo.
// No prices: pricing is quoted after the free AI audit. English is inline as t() defaults;
// Turkish and Dutch live in locales/<lng>-pages/reputationAi.json.

const CANONICAL = "https://webimot.com/products/reputation-ai";
const DEMO = "https://webimot-reputation-ai.vercel.app";

const JOBS = [
  { icon: Inbox, title: "One inbox for every review", text: "Google, Trustpilot, Facebook and industry directories in one queue, translated and sorted by urgency." },
  { icon: Bot, title: "Replies drafted in your voice", text: "The AI drafts, checks each reply against your rules, and waits for approval on anything sensitive." },
  { icon: Megaphone, title: "More genuine reviews", text: "Invite every eligible customer by WhatsApp, email or SMS. Same neutral message for everyone." },
  { icon: LifeBuoy, title: "Complaints handled, not just answered", text: "Turn a bad review into a case with an owner, a due date and a playbook." },
  { icon: ShieldAlert, title: "Evidence for suspicious reviews", text: "Spot warning signals, gather evidence and prepare a report for the platform's official channel." },
  { icon: BarChart3, title: "Know what to fix", text: "See which topics drive low ratings, by location, and get a plain-language weekly briefing." },
];

// Screens of the live demo, each opened directly.
const SCREENS = [
  { path: "/app", title: "Command Center", text: "Reputation score, today's briefing and the priority queue." },
  { path: "/app/inbox", title: "Review Inbox", text: "Every review in one place, with the AI reply studio and policy checks." },
  { path: "/app/recovery", title: "Customer Recovery", text: "Cases for unhappy customers, with owners and due dates." },
  { path: "/app/campaigns", title: "Review Campaigns", text: "Review requests sent the same way to every eligible customer." },
  { path: "/app/defense", title: "Reputation Defense", text: "Suspicious reviews, warning signals and evidence packs." },
  { path: "/app/autopilot", title: "AI Autopilot", text: "Choose how much the AI does on its own and see everything it did." },
  { path: "/app/reports", title: "Reports", text: "Weekly and monthly reports in plain language." },
  { path: "/app/experience", title: "Customer Experience", text: "What customers talk about in their reviews, topic by topic." },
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

export default function ReputationAIPage() {
  const { t, i18n } = useTranslation();
  // The demo has English and Turkish; open it in Turkish from the Turkish page.
  const demo = (path: string) => `${DEMO}${path}?lang=${i18n.language === "tr" ? "tr" : "en"}`;
  const dir = useDir();
  const { openModal } = useBookingModal();
  const book = () => openModal();
  const k = (key: string) => `reputationAiPage.${key}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Webimot Reputation AI",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: CANONICAL,
    description:
      "AI reputation manager: one inbox for every review, replies drafted in your voice, complaint cases, review requests to every customer and a weekly briefing on what to fix.",
    provider: { "@type": "Organization", name: "Webimot", url: "https://webimot.com" },
  };

  return (
    <>
      <SEO
        title="Reputation AI: AI Review Management for Local Businesses | Webimot"
        description="Webimot Reputation AI reads every review, drafts the reply, opens a case when something went wrong and invites your real customers to speak up. Try the live demo."
        keywords="AI review management, reputation management software, AI review replies, Google review management, review requests, reputation AI for small business, review management for clinics"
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
              <Breadcrumbs items={[{ label: t("reputationAiPage.breadcrumb.systems", "Systems"), href: "/systems" }, { label: "Reputation AI" }]} />
              <div className="mx-auto max-w-3xl text-center">
                <SectionHeader
                  as="h1"
                  eyebrow={t(k("hero.eyebrow"), "Reputation AI · Review management")}
                  title={
                    <>
                      {t(k("hero.title"), "An AI reputation manager that")}{" "}
                      <span className="text-gradient-ai">{t(k("hero.titleHighlight"), "answers, follows up and tells you what to fix")}</span>
                    </>
                  }
                  lead={t(
                    k("hero.lead"),
                    "Webimot Reputation AI reads every review, drafts the reply, opens a case when something went wrong and invites your real customers to speak up. You stay in charge of anything sensitive.",
                  )}
                />
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button asChild size="lg" className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800">
                    <a href={demo("/app")} target="_blank" rel="noopener noreferrer" data-testid="button-reputation-demo">
                      {t(k("cta.demo"), "Open the live demo")} <ExternalLink className="ms-2 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white" onClick={book}>
                    {t(k("cta.audit"), "Get your free AI audit")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Button>
                </div>
                <p className="mt-4 text-sm text-slate-500">{t(k("hero.note"), "The demo uses sample data, runs in your browser and needs no sign-up.")}</p>
              </div>
              <div className="mx-auto mt-14 max-w-4xl">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-lg">
                  <video
                    className="aspect-video w-full"
                    src="/videos/webimot-reputation.mp4"
                    poster="/videos/webimot-reputation-poster.jpg"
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

          {/* Inside the demo */}
          <section id="demo" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="screens-title">
            <div className="container mx-auto px-6">
              <SectionHeader
                id="screens-title"
                eyebrow={t(k("screens.eyebrow"), "Inside the demo")}
                title={t(k("screens.title"), "Open any screen of the live demo")}
                lead={t(k("screens.lead"), "Each link opens that part of the demo in a new tab, filled with sample data for a fictional clinic group.")}
                className="mb-12"
              />
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SCREENS.map((s, i) => (
                  <li key={s.path}>
                    <a
                      href={demo(s.path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-sky-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="flex items-center justify-between gap-2 font-semibold text-slate-900">
                        {t(k(`screens.items.${i}.title`), s.title)}
                        <ExternalLink className="h-4 w-4 flex-shrink-0 text-slate-400 group-hover:text-blue-700" aria-hidden="true" />
                      </span>
                      <span className="mt-2 text-sm leading-relaxed text-slate-600">{t(k(`screens.items.${i}.text`), s.text)}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-10 surface-card flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-8">
                <div className="flex items-start gap-3">
                  <Search className="mt-1 h-6 w-6 flex-shrink-0 text-blue-700" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{t(k("audit.title"), "Check your own Google profile")}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {t(k("audit.text"), "The free reputation check reads your business's public Google rating and reviews and gives you a score with the first things to fix.")}
                    </p>
                  </div>
                </div>
                <Button asChild size="lg" variant="outline" className="rounded-full border-slate-300 px-7 text-slate-900">
                  <a href={demo("/audit")} target="_blank" rel="noopener noreferrer">
                    {t(k("audit.cta"), "Run the free check")} <ExternalLink className="ms-2 h-4 w-4" aria-hidden="true" />
                  </a>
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
                lead={t(k("plans.lead"), "Pricing is quoted after the free AI audit, so you only pay for what you need.")}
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

          {/* Closing CTA */}
          <section className="relative overflow-hidden bg-[#020817] py-16 md:py-24" aria-labelledby="rep-cta-title">
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <CtaWaveLayer />
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="container relative z-10 mx-auto max-w-3xl px-6 text-center">
              <h2 id="rep-cta-title" className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {t(k("closing.title"), "See a full week of reputation work in ten minutes")}
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70">
                {t(k("closing.text"), "Open the demo and follow the guided tour, or book a free AI audit and we set it up around your own business.")}
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="rounded-full bg-white px-7 text-slate-900 hover:bg-white/90 focus-visible:ring-offset-[#020817]">
                  <a href={demo("/app")} target="_blank" rel="noopener noreferrer">
                    {t(k("cta.demo"), "Open the live demo")} <ExternalLink className="ms-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-white/20 bg-white/10 px-7 text-white hover:bg-white/15 hover:text-white focus-visible:ring-offset-[#020817]" onClick={book}>
                  {t(k("cta.audit"), "Get your free AI audit")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
