import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Filter,
  HelpCircle,
  Hourglass,
  Inbox,
  Languages,
  Lock,
  MessageSquare,
  Play,
  Mic,
  Repeat,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  UserRound,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SectionHeader } from "@/components/SectionEyebrow";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ChatMockup from "@/components/whatsapp-ai/ChatMockup";
import DemoVideo from "@/components/whatsapp-ai/DemoVideo";
import AnsweringPhoneIllustration from "@/components/three/AnsweringPhoneIllustration";
import CtaWaveLayer from "@/components/three/CtaWaveLayer";
import { WhatsAppGlobeLayer } from "@/components/three/PageScenes";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useDir } from "@/i18n/useDir";
import { systemById } from "@/data/systemsData";
import { caseStudies } from "@/data/caseStudiesData";

// The WhatsApp AI product page: the WhatsApp part of the Capture system, for small businesses,
// healthcare centers, real estate agencies and local businesses. No prices on this page: pricing
// is quoted after the free AI audit. English is inline as t() defaults; Turkish, Dutch, Spanish
// and Arabic live in locales/<lng>-pages/whatsappAi.json.

const CANONICAL = "https://webimot.com/products/whatsapp-ai";
const WHATSAPP_LINK = "https://wa.me/31628753175";
const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/sia-ahmadi/";
const CAPTURE = systemById("capture");
// Exact "Service of interest" value in the booking modal (SYSTEMS name).
const BOOKING_SERVICE = CAPTURE?.name ?? "Capture system";

const TRUST = ["Free AI audit in 3 days", "Built and run by the founder", "Replies in 40+ languages", "On your own WhatsApp Business number"];

const PROBLEMS = [
  { icon: Clock, title: "Messages after hours", description: "Enquiries that arrive in the evening or at the weekend wait until someone is back at work." },
  { icon: Hourglass, title: "Slow replies", description: "By the time you answer, the customer may have booked with someone else." },
  { icon: Users, title: "A team that is already busy", description: "Staff answer the same questions about prices, opening hours and availability by hand, between other jobs." },
  { icon: Repeat, title: "Missed follow-ups", description: "Someone asks, you answer, they go quiet, and nobody has time to check in again." },
];

const PROBLEM_PARAGRAPHS = [
  "For many customers, sending a WhatsApp message is easier than calling. But a small team cannot watch the phone all day and all night, and an unanswered message is an enquiry you may not get back.",
  "Someone who messages at 11pm and hears nothing until the next morning has often contacted another business by then. A helpful first reply, sent right away, keeps the conversation with you.",
];

const SOLUTIONS = [
  { icon: Zap, title: "Answers right away", description: "Every message gets a reply right away, day or night, including evenings, weekends and holidays." },
  { icon: HelpCircle, title: "Answers common questions", description: "Prices, opening hours, services, location: answered from the information you give us." },
  { icon: Filter, title: "Asks your qualifying questions", description: "It asks what you would ask before booking: what the customer needs, when it suits them and anything specific to your business." },
  { icon: CalendarCheck, title: "Books the appointment", description: "Check-ups, viewings and jobs are booked straight into your calendar." },
  { icon: Repeat, title: "Follows up when a chat goes quiet", description: "If a customer stops replying, it checks in again. It stops as soon as they answer or book." },
  { icon: UserRound, title: "Hands over to a person", description: "Complaints, unusual requests and anything outside its instructions go to your team, with a summary of the conversation." },
];

const EXTRAS = [
  { icon: Languages, title: "Replies in the customer's language", description: "It detects the language the customer writes in and replies in it, from 40+ languages." },
  { icon: Mic, title: "Voice notes understood", description: "Voice messages are transcribed and answered like any other message." },
  { icon: SlidersHorizontal, title: "Set up around your business", description: "Built around your services, prices and opening hours, and run for you after launch." },
  { icon: Inbox, title: "Every conversation visible", description: "Your team sees every chat on your own WhatsApp Business number and can take over at any point." },
];

const GUARDRAILS = [
  { icon: ShieldCheck, title: "Answers, intake and booking only", description: "It answers practical questions, collects the details your team needs and books the appointment. It works only from the information and rules you give it." },
  { icon: Stethoscope, title: "In healthcare, never a diagnosis", description: "For dental and medical practices, clinics and wellness centers, the AI handles scheduling, reminders and routine questions. It never diagnoses and never gives medical advice." },
  { icon: UserRound, title: "Anything medical goes to your staff", description: "Medical questions, complaints and anything outside its instructions go straight to a person, with a summary. Your team can take over any conversation." },
  { icon: Lock, title: "GDPR and EU data handling", description: "GDPR-compliant, encrypted and never shared with third parties. Conversations stay in your own WhatsApp Business account and systems." },
];

const STEPS = [
  { title: "Free AI audit", description: "Sia Ahmadi, our founder, reviews how your calls and messages are handled today. In 3 days you get a written list of your top 5 automation opportunities, with a plan and a quote." },
  { title: "Sia builds it for you", description: "He connects your WhatsApp Business number and sets the AI up around your services, prices and opening hours. The timeline comes with the quote and depends on what the audit finds. No technical skills needed on your side." },
  { title: "A customer messages you", description: "At any hour, the AI replies right away, answers the common questions and asks the qualifying questions you would ask." },
  { title: "Booked, or handed to your team", description: "The appointment goes into your calendar. Anything that needs a person goes to your team with a summary, and they can step in at any time." },
];

const DESIGNED_FOR = [
  "Businesses whose customers already message them on WhatsApp",
  "Small teams that cannot answer every message during the day, in the evening and at the weekend",
  "Owners who want it built and run for them, without hiring extra staff",
];
const NOT_FOR = [
  "Businesses whose customers do not use WhatsApp. SMS, missed-call text-back and website chat are other parts of the Capture system.",
  "Businesses that want every reply written by a person",
];

const USE_CASES = [
  { industry: "Healthcare centers", useCase: "A dental practice books check-ups and answers routine questions. Anything medical goes to staff." },
  { industry: "Real estate agencies", useCase: "An estate agent answers property enquiries, asks about budget and timing, and books the viewing." },
  { industry: "Local businesses", useCase: "A plumber or a salon answers while the team is out on a job or with a customer, and books the visit." },
];

const PRICING_POINTS = [
  "Free AI audit in 3 days, done by Sia Ahmadi, our founder",
  "A written list of your top 5 automation opportunities, with a plan and a quote",
  "No credit card, no commitment",
];

// Scope of each clinic project from the founder's work history (no performance figures).
const PROJECT_SCOPE: Record<string, string> = {
  "gorkem-atsal-clinic": "Facial plastic surgery clinic, Istanbul · website, CRM, AI WhatsApp chatbot, Google and Meta Ads, SEO",
  "clinish-dental-clinic": "Clinic · website, social media, Meta Business Suite and Meta ads, search and analytics",
  "prime-hair": "Clinic · Meta and Google ads, website and SEO, sales and patient enquiries, social media",
  "msb-aesthetic": "Clinic · Meta and Google ads, website and SEO, sales and patient enquiries, social media",
  estetizm: "Clinic · Meta and Google ads, website and SEO, sales and patient enquiries, social media",
};
const clinicProjects = caseStudies.filter((cs) => cs.category === "Clinic");

const FOUNDER_FACTS = [
  { label: "Clinic sales and marketing since 2021", description: "BHT Clinic (Tema Hospital), Ariana Health Clinic and Dr. Görkem Atsal Clinic in Istanbul; digital marketing for WaveMed, a US healthcare startup" },
  { label: "AI agents and automation", description: "WhatsApp AI agents, CRMs and workflows built with n8n, the OpenAI API and the WhatsApp Cloud API" },
  { label: "MSc Information Technology", description: "Azad University; completing an MSc in Consultancy and Entrepreneurship at Rotterdam Business School" },
  { label: "Languages", description: "English · Turkish · Persian · Kurdish · basic Dutch" },
];

// Titles match the posts in data/blog/index.ts; the descriptions are written for this page.
const POSTS = [
  {
    slug: "ai-for-dental-clinics-2026-patient-journey-automation",
    category: "Healthcare",
    title: "AI for Dental Clinics in 2026: Automating the Patient Journey from Enquiry to Recall",
    description: "What a dental practice can automate, from the first WhatsApp enquiry to the booking and the recall.",
  },
  {
    slug: "ai-for-real-estate-agents-2026-lead-response-automation",
    category: "Real estate",
    title: "AI for Real Estate Agents in 2026: The 21:40 Portal Lead Test",
    description: "What happens to a property enquiry that arrives at 21:40, with and without an AI assistant that answers, qualifies the buyer and books the viewing.",
  },
  {
    slug: "ai-automation-for-small-business-2026-what-to-automate-first",
    category: "Small business",
    title: "AI Automation for Small Business in 2026: 10 Tasks to Automate First",
    description: "Where a small business can start with AI automation: lead replies, follow-up and invoices first, and what to skip.",
  },
];

const AUDIT_BENEFITS = [
  { title: "Free AI audit in 3 days", description: "Your top 5 automation opportunities, in writing" },
  { title: "You work with the founder", description: "Sia does the audit, the build and the launch himself" },
  { title: "No credit card, no commitment", description: "You see the plan and the quote before you decide" },
];

const FAQS = [
  {
    question: "What exactly does the WhatsApp AI do?",
    answer: "It is an AI assistant on your own WhatsApp Business number, built and run for you by Webimot. It answers every message right away, day or night, replies to common questions, asks the qualifying questions you would ask, books the appointment into your calendar and hands the conversation to a person when one is needed.",
  },
  {
    question: "Does the AI run on our own WhatsApp number?",
    answer: "Yes. We connect the AI to your existing WhatsApp Business number, so customers keep writing to the number they already know. Your team sees every conversation and can take over at any point.",
  },
  {
    question: "How quickly can we get started?",
    answer: "It starts with the free AI audit, which takes 3 days. How long the build takes depends on what the audit finds, so the timeline comes with the quote, before you commit to anything. We do the setup: you answer a few questions about your services, prices, opening hours and FAQs.",
  },
  {
    question: "Which languages does it handle?",
    answer: "40+ languages, detected automatically from the first message. Customers write in their own language and get a natural reply in the same language.",
  },
  {
    question: "How does qualification work?",
    answer: "The AI asks the questions you would ask before booking. An estate agent might ask about budget and timing, a plumber about the job and the address, a dental practice whether it is a first visit. Your team gets the answers together with the booking, which saves the back-and-forth.",
  },
  {
    question: "How does booking work?",
    answer: "The AI is connected to your calendar. It offers the times you have marked as free and books the appointment there. If a request does not fit your rules, it goes to your team instead.",
  },
  {
    question: "We are a healthcare practice. Does the AI give medical advice?",
    answer: "No. In healthcare the AI handles scheduling, reminders and routine questions. Anything medical goes to your staff, with a summary of the conversation. It never diagnoses.",
  },
  {
    question: "Is our customer data secure and GDPR-compliant?",
    answer: "Yes. Conversations are encrypted, handled under EU data protection rules (GDPR) and never shared with third parties or used to train public models. Customer data stays in your WhatsApp Business account and your own systems.",
  },
  {
    question: "How much does it cost?",
    answer: "Pricing is quoted after the free AI audit. The audit shows which systems would actually save you time, and the quote covers only those, so you see the full cost before you decide. The audit itself is free and there is no obligation to go ahead.",
  },
  {
    question: "Who does the work?",
    answer: "Sia Ahmadi, Webimot's founder. He does the audit, the build and the launch himself and stays your contact afterwards, so you deal with one person who knows your business.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "WhatsApp AI",
      alternateName: "Webimot WhatsApp AI",
      description:
        "AI assistant on a business's own WhatsApp Business number, part of Webimot's Capture system. It answers messages day or night in 40+ languages, asks the qualifying questions, books appointments into the calendar and hands over to a person when needed.",
      url: CANONICAL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "WhatsApp Business",
      audience: { "@type": "Audience", audienceType: "Small businesses, healthcare centers, real estate agencies and local businesses" },
      provider: { "@type": "Organization", name: "Webimot Agency", url: "https://webimot.com" },
      featureList: [...SOLUTIONS, ...EXTRAS].map((f) => f.title),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
    },
  ],
};

export default function WhatsAppAIPage() {
  const { openModal } = useBookingModal();
  const { t, i18n } = useTranslation();
  const lng = (i18n.resolvedLanguage || i18n.language || "en").slice(0, 2);
  const dir = useDir();
  const book = () => openModal(BOOKING_SERVICE);

  const trust = TRUST.map((x, i) => t(`whatsappAiPage.hero.trust.${i}`, x));
  const problems = PROBLEMS.map((x, i) => ({ ...x, title: t(`whatsappAiPage.problem.items.${i}.title`, x.title), description: t(`whatsappAiPage.problem.items.${i}.description`, x.description) }));
  const problemParagraphs = PROBLEM_PARAGRAPHS.map((x, i) => t(`whatsappAiPage.problem.paragraphs.${i}`, x));
  const solutions = SOLUTIONS.map((x, i) => ({ ...x, title: t(`whatsappAiPage.solution.items.${i}.title`, x.title), description: t(`whatsappAiPage.solution.items.${i}.description`, x.description) }));
  const extras = EXTRAS.map((x, i) => ({ ...x, title: t(`whatsappAiPage.solution.extras.${i}.title`, x.title), description: t(`whatsappAiPage.solution.extras.${i}.description`, x.description) }));
  const guardrails = GUARDRAILS.map((x, i) => ({ ...x, title: t(`whatsappAiPage.guardrails.items.${i}.title`, x.title), description: t(`whatsappAiPage.guardrails.items.${i}.description`, x.description) }));
  const steps = STEPS.map((x, i) => ({ title: t(`whatsappAiPage.howItWorks.steps.${i}.title`, x.title), description: t(`whatsappAiPage.howItWorks.steps.${i}.description`, x.description) }));
  const designedFor = DESIGNED_FOR.map((x, i) => t(`whatsappAiPage.whoIsItFor.designedFor.${i}`, x));
  const notFor = NOT_FOR.map((x, i) => t(`whatsappAiPage.whoIsItFor.notFor.${i}`, x));
  const useCases = USE_CASES.map((x, i) => ({ industry: t(`whatsappAiPage.whoIsItFor.other.items.${i}.industry`, x.industry), useCase: t(`whatsappAiPage.whoIsItFor.other.items.${i}.useCase`, x.useCase) }));
  const pricingPoints = PRICING_POINTS.map((x, i) => t(`whatsappAiPage.pricing.points.${i}`, x));
  const founderFacts = FOUNDER_FACTS.map((x, i) => ({ label: t(`whatsappAiPage.founder.facts.${i}.label`, x.label), description: t(`whatsappAiPage.founder.facts.${i}.description`, x.description) }));
  const posts = POSTS.map((x, i) => ({ ...x, category: t(`whatsappAiPage.blog.posts.${i}.category`, x.category), title: t(`whatsappAiPage.blog.posts.${i}.title`, x.title), description: t(`whatsappAiPage.blog.posts.${i}.description`, x.description) }));
  const auditBenefits = AUDIT_BENEFITS.map((x, i) => ({ title: t(`whatsappAiPage.demo.benefits.${i}.title`, x.title), description: t(`whatsappAiPage.demo.benefits.${i}.description`, x.description) }));
  const faqs = FAQS.map((f, i) => ({
    question: t(`whatsappAiPage.faq.items.${i}.question`, f.question),
    answer: t(`whatsappAiPage.faq.items.${i}.answer`, f.answer),
  }));

  const chatTexts = {
    ariaLabel: t("whatsappAiPage.hero.chat.ariaLabel", "Example WhatsApp conversation: a customer asks a dental practice for a check-up appointment at 9:42 PM and the AI replies right away."),
    businessName: t("whatsappAiPage.hero.chat.businessName", "Example Dental Practice"),
    online: t("whatsappAiPage.hero.chat.online", "Online"),
    customerMsg: t("whatsappAiPage.hero.chat.customerMsg", "Hi, can I book a check-up this week? After 5pm if possible."),
    aiMsg1: t("whatsappAiPage.hero.chat.aiMsg1", "Hello, thanks for your message. I'm the AI assistant for Example Dental Practice."),
    aiMsg2: t("whatsappAiPage.hero.chat.aiMsg2", "Is this your first visit with us? I have Thursday at 5:30pm or Friday at 5:15pm free, and I can book it for you now."),
    aiTyping: t("whatsappAiPage.hero.chat.aiTyping", "AI replying right away..."),
    time: t("whatsappAiPage.hero.chat.time", "9:42 PM"),
    caption: t("whatsappAiPage.hero.chat.caption", "Illustrative example, not a real client."),
  };
  const videoTexts = {
    posterText: t("whatsappAiPage.video.posterText", "Click to watch the video"),
    playLabel: t("whatsappAiPage.video.playLabel", "Play the WhatsApp AI demo video (loads YouTube)"),
    closeLabel: t("whatsappAiPage.video.closeLabel", "Close the video"),
    iframeTitle: t("whatsappAiPage.video.iframeTitle", "WhatsApp AI demo video"),
    regionLabel: t("whatsappAiPage.video.regionLabel", "Demo video"),
  };

  return (
    <>
      <SEO
        title="WhatsApp AI for Small and Local Businesses | Webimot"
        description="AI assistant on your WhatsApp Business number: answers day or night in 40+ languages, books appointments, hands over to your team. Start with a free AI audit."
        keywords="WhatsApp AI agent, WhatsApp AI for small business, WhatsApp chatbot for small business, WhatsApp appointment booking, WhatsApp Business AI assistant, WhatsApp AI for dental practices, WhatsApp AI for real estate agencies, WhatsApp AI for local businesses"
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
              <Breadcrumbs
                items={[
                  { label: t("whatsappAiPage.breadcrumb.systems", "Systems"), href: "/systems" },
                  { label: "WhatsApp AI" },
                ]}
              />
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                  <SectionHeader
                    as="h1"
                    align="left"
                    eyebrow={t("whatsappAiPage.hero.eyebrow", "WhatsApp AI · For small and local businesses")}
                    title={
                      <>
                        {t("whatsappAiPage.hero.title", "Stop losing customers to")}{" "}
                        <span className="text-gradient-ai">{t("whatsappAiPage.hero.titleHighlight", "unanswered WhatsApp messages")}</span>
                      </>
                    }
                    lead={t(
                      "whatsappAiPage.hero.lead",
                      "An AI assistant on your own WhatsApp Business number. It answers right away, day or night and in 40+ languages, asks the qualifying questions you would ask, books the appointment into your calendar and hands over to a person when needed. Our founder builds and runs it for you, starting with a free AI audit.",
                    )}
                    className="max-w-3xl"
                  />
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button size="lg" className="rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800" onClick={book} data-testid="button-hero-demo">
                      {t("whatsappAiPage.cta.audit", "Get your free AI audit")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Button>
                    <Button asChild size="lg" variant="outline" className="rounded-full border-slate-300 bg-white/70 px-7 text-slate-900 hover:bg-white">
                      <a href="#how-it-works">
                        <Play className="me-2 h-4 w-4" aria-hidden="true" /> {t("whatsappAiPage.hero.seeHow", "See how it works")}
                      </a>
                    </Button>
                  </div>
                  <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm text-slate-600 sm:grid-cols-2" aria-label={t("whatsappAiPage.hero.trustLabel", "Key facts")}>
                    {trust.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                    <Link href="/systems#capture" data-testid="link-product-system" className="inline-flex items-center gap-1.5 text-blue-700 hover:text-slate-900">
                      <span aria-hidden="true">{CAPTURE?.emoji}</span>
                      {t("whatsappAiPage.hero.partOf", "Part of the Capture system")}
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue-700 hover:text-slate-900">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" /> {t("whatsappAiPage.cta.whatsapp", "Chat on WhatsApp")}
                    </a>
                  </div>
                </div>
                <div className="relative min-w-0 lg:col-span-5">
                  <WhatsAppGlobeLayer />
                  <div className="relative">
                    <ChatMockup texts={chatTexts} />
                  </div>
                </div>
              </div>
              <div className="mx-auto mt-16 max-w-4xl">
                <DemoVideo texts={videoTexts} />
                <p className="mt-3 text-center text-xs text-slate-500">
                  {t("whatsappAiPage.video.caption", "The demo video shows a clinic example. Your assistant is set up around your own business.")}
                </p>
              </div>
            </div>
          </section>

          {/* Problem */}
          <section className="relative overflow-hidden bg-slate-950 py-16 md:py-24" aria-labelledby="problem-title">
            <div className="absolute inset-0 neural-grid-dark pointer-events-none" />
            <div className="container relative z-10 mx-auto max-w-5xl px-6">
              <SectionHeader
                id="problem-title"
                tone="dark"
                eyebrow={t("whatsappAiPage.problem.eyebrow", "The challenge")}
                title={t("whatsappAiPage.problem.title", "Why small businesses lose enquiries on WhatsApp")}
                lead={t("whatsappAiPage.problem.lead", "Customers message when it suits them: in the evening, at the weekend, while you are with someone else. If nobody answers, they try the next business.")}
                className="mb-10"
              />
              <ul className="grid gap-4 sm:grid-cols-2">
                {problems.map((p) => (
                  <li key={p.title} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-5">
                    <p.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400" aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-white">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/70">{p.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mx-auto mt-10 max-w-3xl text-center text-xl font-semibold text-white md:text-2xl">
                {t("whatsappAiPage.problem.quote", "This is not a staff failure. It is a")}{" "}
                <span className="text-secondary">{t("whatsappAiPage.problem.quoteHighlight", "system limitation")}</span>
                {t("whatsappAiPage.problem.quoteEnd", ".")}
              </p>
              <div className="mx-auto mt-10 max-w-3xl space-y-4">
                {problemParagraphs.map((p) => (
                  <p key={p} className="text-lg leading-relaxed text-white/70">{p}</p>
                ))}
              </div>
            </div>
          </section>

          {/* Solution */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="solution-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="solution-title"
                eyebrow={t("whatsappAiPage.solution.eyebrow", "The solution")}
                title={t("whatsappAiPage.solution.title", "An AI assistant on your own WhatsApp number")}
                lead={t("whatsappAiPage.solution.lead", "We connect an AI assistant to your WhatsApp Business number and set it up around your services, prices and opening hours. It handles each message as it arrives, in the customer's language, day or night.")}
                className="mb-10"
              />
              <AnsweringPhoneIllustration story="message" className="mx-auto -mt-2 mb-8 max-w-[380px]" />
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {solutions.map((s) => (
                  <li key={s.title} className="surface-card flex flex-col p-6">
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700" aria-hidden="true">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.description}</p>
                  </li>
                ))}
              </ul>
              <h3 className="mb-4 mt-12 text-center text-lg font-semibold text-slate-900">{t("whatsappAiPage.solution.extrasTitle", "Also included")}</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {extras.map((e) => (
                  <li key={e.title} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <e.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-700" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">{e.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{e.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Guardrails and privacy */}
          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="guardrails-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="guardrails-title"
                eyebrow={t("whatsappAiPage.guardrails.eyebrow", "Guardrails and privacy")}
                title={t("whatsappAiPage.guardrails.title", "What the AI does, and what it never does")}
                lead={t("whatsappAiPage.guardrails.lead", "The AI works like a front desk. It answers, asks and books within the rules you set. Decisions stay with your team.")}
                className="mb-10"
              />
              <ul className="grid gap-4 md:grid-cols-2">
                {guardrails.map((g) => (
                  <li key={g.title} className="surface-card flex items-start gap-3 p-5">
                    <g.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-700" aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-900">{g.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{g.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* How it works */}
          <section id="how-it-works" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="how-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="how-title"
                eyebrow={t("whatsappAiPage.howItWorks.eyebrow", "How it works")}
                title={t("whatsappAiPage.howItWorks.title", "A simple 4-step process")}
                className="mb-10"
              />
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((s, i) => (
                  <li key={s.title} className="surface-card flex flex-col p-6">
                    <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 font-mono text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
                    <h3 className="font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Who it's for */}
          <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="who-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="who-title"
                eyebrow={t("whatsappAiPage.whoIsItFor.eyebrow", "Who it's for")}
                title={t("whatsappAiPage.whoIsItFor.title", "Is the WhatsApp AI right for your business?")}
                className="mb-10"
              />
              <div className="grid gap-6 md:grid-cols-2">
                <div className="surface-card p-6 md:p-7">
                  <h3 className="mb-4 font-bold text-slate-900">{t("whatsappAiPage.whoIsItFor.designedForTitle", "Designed for")}</h3>
                  <ul className="space-y-3">
                    {designedFor.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="surface-card p-6 md:p-7">
                  <h3 className="mb-4 font-bold text-slate-900">{t("whatsappAiPage.whoIsItFor.notForTitle", "Not for")}</h3>
                  <ul className="space-y-3">
                    {notFor.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                        <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-10">
                <h3 className="mb-4 text-center text-lg font-semibold text-slate-900">{t("whatsappAiPage.whoIsItFor.other.title", "How different businesses use it")}</h3>
                <ul className="grid gap-3 md:grid-cols-3">
                  {useCases.map((o) => (
                    <li key={o.industry} className="rounded-xl border border-slate-200 bg-white p-4">
                      <p className="text-sm font-semibold text-slate-900">{o.industry}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{o.useCase}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-center">
                  <Link href="/small-business" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-slate-900">
                    {t("whatsappAiPage.whoIsItFor.other.link", "How we help small businesses")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                  <Link href="/clinics" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-slate-900">
                    {t("home.audience.links.healthcare", "How we help healthcare centers")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </p>
              </div>
            </div>
          </section>

          {/* Clinic work by our founder (work history) */}
          {clinicProjects.length > 0 && (
            <section className="bg-slate-50 py-16 md:py-24" aria-labelledby="work-title">
              <div className="container mx-auto max-w-5xl px-6">
                <SectionHeader
                  id="work-title"
                  eyebrow={t("whatsappAiPage.work.eyebrow", "Our work")}
                  title={t("whatsappAiPage.work.title", "Clinic work by our founder")}
                  lead={t("whatsappAiPage.work.lead", "Projects delivered by our founder, Sia Ahmadi, for clinics in Istanbul. Each write-up sets out the scope of the work, without performance figures or quotes.")}
                  className="mb-10"
                />
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {clinicProjects.map((cs) => (
                    <li key={cs.slug}>
                      <Link href={`/case-studies/${cs.slug}`} className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <article className="surface-card-interactive flex h-full flex-col p-6">
                          <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">{t("whatsappAiPage.work.label", "Work by our founder")}</p>
                          <h3 className="mb-2 font-bold leading-snug text-slate-900">{cs.client}</h3>
                          <p className="flex-1 text-sm leading-relaxed text-slate-600">
                            {PROJECT_SCOPE[cs.slug] ? t(`whatsappAiPage.work.projects.${cs.slug}`, PROJECT_SCOPE[cs.slug]) : cs.summary}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 group-hover:text-slate-900">
                            {t("whatsappAiPage.work.readMore", "Read the project write-up")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                          </span>
                        </article>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/case-studies/webimot-whatsapp-ai" className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <article className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
                        <Wrench className="mx-auto mb-3 h-5 w-5 text-blue-700" aria-hidden="true" />
                        <h3 className="font-bold text-slate-900">{t("whatsappAiPage.work.productTitle", "How we built the WhatsApp AI")}</h3>
                        <span className="mt-2 inline-flex items-center justify-center gap-1 text-sm font-medium text-blue-700 group-hover:text-slate-900">
                          {t("whatsappAiPage.work.productLink", "Read the product write-up")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                        </span>
                      </article>
                    </Link>
                  </li>
                  <li>
                    <Link href="/case-studies" className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <article className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">Webimot Agency</span>
                        <span className="mt-2 inline-flex items-center gap-1 font-semibold text-blue-700 group-hover:text-slate-900">
                          {t("whatsappAiPage.work.all", "See all our work")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                        </span>
                      </article>
                    </Link>
                  </li>
                </ul>
              </div>
            </section>
          )}

          {/* Pricing: quoted after the free AI audit, no prices on the page */}
          <section id="pricing" className="scroll-mt-24 bg-white py-16 md:py-24" aria-labelledby="pricing-title">
            <div className="container mx-auto max-w-3xl px-6">
              <SectionHeader
                id="pricing-title"
                eyebrow={t("whatsappAiPage.pricing.eyebrow", "Pricing")}
                title={t("whatsappAiPage.pricing.title", "Pricing is quoted after the free AI audit")}
                lead={t("whatsappAiPage.pricing.lead", "The audit shows which systems would actually save you time, and the quote covers only those. You see the full price before you decide.")}
                className="mb-8"
              />
              <div className="surface-card p-6 text-center md:p-8">
                <ul className="mx-auto max-w-xl space-y-3 text-start">
                  {pricingPoints.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" aria-hidden="true" /> {item}
                    </li>
                  ))}
                </ul>
                <Button size="lg" className="mt-6 rounded-full bg-slate-900 px-7 text-white hover:bg-slate-800" onClick={book} data-testid="button-pricing-audit">
                  {t("whatsappAiPage.cta.audit", "Get your free AI audit")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Button>
              </div>
              <p className="mt-6 text-center text-sm text-slate-600">{t("whatsappAiPage.pricing.setupNote", "We build and configure the entire system for you. No technical knowledge required.")}</p>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="scroll-mt-24 bg-muted/30 py-16 md:py-24" aria-labelledby="faq-title">
            <div className="container mx-auto max-w-3xl px-6">
              <div className="mb-10 text-center">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="text-sm font-medium">{t("whatsappAiPage.faq.badge", "FAQ")}</span>
                </div>
                <h2 id="faq-title" className="text-3xl font-bold md:text-4xl">{t("whatsappAiPage.faq.title", "Frequently asked questions")}</h2>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem key={faq.question} value={`faq-${i}`}>
                    <AccordionTrigger className="text-start text-base font-medium hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* Founder */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="founder-title">
            <div className="container mx-auto max-w-4xl px-6">
              <div className="surface-card grid items-start gap-8 p-6 md:grid-cols-[200px_1fr] md:gap-10 md:p-10">
                <img
                  src="/sia-ahmadi-720.webp"
                  srcSet="/sia-ahmadi-480.webp 480w, /sia-ahmadi-720.webp 720w"
                  sizes="200px"
                  alt={t("whatsappAiPage.founder.imageAlt", "Sia Ahmadi, founder of Webimot Agency")}
                  width={1200}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto w-full max-w-[200px] rounded-2xl border border-slate-200 object-cover md:mx-0"
                />
                <div className="min-w-0">
                  <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">{t("whatsappAiPage.founder.eyebrow", "Meet the founder")}</p>
                  <h2 id="founder-title" className="text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                    {t("whatsappAiPage.founder.title", "Built by someone who has answered enquiries first-hand")}
                  </h2>
                  <p className="mb-4 mt-2 text-sm font-medium text-blue-700">{t("about.founder.name")} · {t("about.founder.role")}</p>
                  <p className="mb-5 leading-relaxed text-slate-600">
                    {t(
                      "whatsappAiPage.founder.bio",
                      "I founded Webimot in January 2025 and do the work myself: the audit, the build and the launch. I build the AI agents with n8n, the OpenAI API and the WhatsApp Cloud API. Since 2021 I have worked in sales and marketing for private clinics in Istanbul, and since November 2023 with Dr. Görkem Atsal Clinic as a freelance sales and marketing specialist. The WhatsApp AI is what I wish had existed when I was answering those enquiries myself.",
                    )}
                  </p>
                  <dl className="mb-6 space-y-3">
                    {founderFacts.map((f) => (
                      <div key={f.label}>
                        <dt className="text-sm font-semibold text-slate-900">{f.label}</dt>
                        <dd className="text-sm leading-relaxed text-slate-600">{f.description}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    <Link href="/sia-ahmadi" className="inline-flex items-center gap-2 font-semibold text-blue-700 underline-offset-4 hover:underline" data-testid="link-founder-bio">
                      {t("whatsappAiPage.founder.link", "Read the full bio")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                    <a href={FOUNDER_LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-slate-700 underline-offset-4 hover:underline">
                      {t("whatsappAiPage.founder.linkedin", "Sia on LinkedIn")}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* From the blog */}
          <section className="bg-white py-16 md:py-24" aria-labelledby="blog-title">
            <div className="container mx-auto max-w-5xl px-6">
              <SectionHeader
                id="blog-title"
                eyebrow={t("whatsappAiPage.blog.eyebrow", "Resources")}
                title={t("whatsappAiPage.blog.title", "From the blog")}
                className="mb-10"
              />
              <ul className="grid gap-4 md:grid-cols-3">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <article className="surface-card-interactive flex h-full flex-col p-6">
                        <span className="mb-3 self-start rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">{post.category}</span>
                        <h3 className="mb-2 font-semibold leading-snug text-slate-900">{post.title}</h3>
                        <p className="flex-1 text-sm leading-relaxed text-slate-600">{post.description}</p>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700 group-hover:text-slate-900">
                          {t("whatsappAiPage.blog.read", "Read the article")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                        </span>
                      </article>
                    </Link>
                  </li>
                ))}
              </ul>
              {lng !== "en" && <p className="mt-6 text-center text-xs text-slate-500">{t("whatsappAiPage.blog.lang", "Articles are in English.")}</p>}
              <p className="mt-4 text-center">
                <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:text-slate-900">
                  {t("whatsappAiPage.blog.all", "All articles")} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </p>
            </div>
          </section>

          {/* Final call to action: the free AI audit */}
          <section className="relative overflow-hidden bg-[#020817] py-16 md:py-24" aria-labelledby="demo-title">
            <div className="absolute inset-0 neural-grid pointer-events-none" />
            <CtaWaveLayer />
            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="container relative z-10 mx-auto max-w-3xl px-6 text-center">
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary md:text-xs">
                <Bot className="h-4 w-4" aria-hidden="true" /> {t("whatsappAiPage.demo.eyebrow", "Get started")}
              </p>
              <h2 id="demo-title" className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {t("whatsappAiPage.demo.title", "Start with a free AI audit")}
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/70">
                {t("whatsappAiPage.demo.text", "In 3 days Sia Ahmadi, our founder, reviews how your calls and messages are handled today and sends you a written list of your top 5 automation opportunities, with a plan and a quote. No credit card, no commitment.")}
              </p>
              <ul className="mx-auto mb-8 grid max-w-2xl gap-3 text-start sm:grid-cols-3">
                {auditBenefits.map((b) => (
                  <li key={b.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                      <Check className="h-4 w-4 flex-shrink-0 text-secondary" aria-hidden="true" /> {b.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{b.description}</p>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Button size="lg" className="rounded-full bg-white px-7 text-slate-900 hover:bg-white/90 focus-visible:ring-offset-[#020817]" onClick={book} data-testid="button-demo-cta">
                  {t("whatsappAiPage.cta.audit", "Get your free AI audit")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-white/20 bg-white/10 px-7 text-white hover:bg-white/15 hover:text-white focus-visible:ring-offset-[#020817]">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="me-2 h-4 w-4" aria-hidden="true" /> {t("whatsappAiPage.cta.whatsapp", "Chat on WhatsApp")}
                  </a>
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
