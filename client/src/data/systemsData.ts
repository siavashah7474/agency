// Single source of truth for the site's positioning: one promise, the audiences,
// four systems. Home, /systems, /clinics, /small-business, navigation, footer,
// the booking form all read from here so names and routes never drift.

import { useTranslation } from "react-i18next";

export const PROMISE = {
  headline: "AI automation systems that run your daily work.",
  subline:
    "For small businesses, healthcare centers, real estate agencies and local businesses: every call and message answered, every follow-up sent, every document processed, without adding staff.",
};

export type SystemId = "capture" | "convert" | "operate" | "measure";

export interface SystemProduct {
  name: string;
  href?: string; // only WhatsApp AI and the service pages have a page of their own
  emoji: string;
  oneLiner: string;
}

export interface SystemDef {
  id: SystemId;
  step: number;
  name: string; // "Capture system"
  productLabel: string; // what the system includes, as a sub-label
  emoji: string;
  headline: string;
  replaces: string; // the manual work it removes
  description: string;
  outcomes: string[];
  products: SystemProduct[];
}

export const SYSTEMS: SystemDef[] = [
  {
    id: "capture",
    step: 1,
    name: "Capture system",
    productLabel: "WhatsApp · SMS · Web chat · Google Business Profile",
    emoji: "💬",
    headline: "Every call, text and message answered right away, day or night.",
    replaces: "Missed calls and slow replies",
    description:
      "An AI assistant on your WhatsApp or SMS number and your website chat. It answers common questions, texts back the callers you missed, asks the qualifying questions you would ask and books the appointment into your calendar. We also manage your Google Business Profile, so the reviews and messages that arrive through Google get a reply too.",
    outcomes: ["Missed calls get a text back", "Replies on WhatsApp, SMS and web chat, day and night", "Qualified leads booked into your calendar, not just answered"],
    products: [
      { name: "WhatsApp AI", href: "/products/whatsapp-ai", emoji: "💬", oneLiner: "24/7 AI agent on WhatsApp that answers, qualifies and books." },
      { name: "SMS and missed-call text-back", emoji: "📱", oneLiner: "Answers text messages and texts back every caller you could not pick up." },
      { name: "Website chat and forms", emoji: "🖥️", oneLiner: "Answers website chat and replies to every contact-form message." },
      { name: "Google Business Profile", emoji: "📍", oneLiner: "Your profile kept up to date, with reviews and messages answered." },
    ],
  },
  {
    id: "convert",
    step: 2,
    name: "Follow-up system",
    productLabel: "Follow-up sequences · Lead reactivation",
    emoji: "🔁",
    headline: "Leads that went quiet get followed up — automatically, until they book or opt out.",
    replaces: "Leads that go cold",
    description:
      "Multi-step follow-up across WhatsApp, email and SMS for new leads, plus reactivation campaigns for old contacts already in your CRM or inbox. Stops the moment someone replies or books.",
    outcomes: ["No lead forgotten after the first message", "Old contacts re-contacted with a personal message", "Hand-off to your team when a human is needed"],
    products: [
      { name: "Follow-up sequences", emoji: "🔁", oneLiner: "Automated follow-up sequences for every new lead." },
      { name: "Lead reactivation", emoji: "💎", oneLiner: "Reactivates old leads and past customers in your database." },
    ],
  },
  {
    id: "operate",
    step: 3,
    name: "Operations system",
    productLabel: "Document processing · AI agents for daily tasks",
    emoji: "📄",
    headline: "Invoices, forms and data entry handled by AI agents instead of your team.",
    replaces: "Manual paperwork and data entry",
    description:
      "AI agents that read incoming documents, extract the data, update your systems and send the reminders and internal follow-ups your team does by hand today — invoices, intake forms, contracts, HR requests.",
    outcomes: ["Documents processed the day they arrive", "Human-verified accuracy on what matters", "Less manual data entry for your team"],
    products: [
      { name: "Document processing", emoji: "📄", oneLiner: "Reads documents and enters the data where it belongs." },
      { name: "AI agents for daily tasks", href: "/services/ai-ops-autopilot", emoji: "🤖", oneLiner: "Reminders, internal follow-ups and routine updates, done automatically." },
    ],
  },
  {
    id: "measure",
    step: 4,
    name: "Reporting system",
    productLabel: "Weekly report",
    emoji: "📊",
    headline: "A plain-English report on leads, sales and team performance every Monday.",
    replaces: "Not knowing what's working",
    description:
      "AI pulls the numbers from your tools — WhatsApp, CRM, ads, calendar, accounting — and sends a short weekly report with what changed, what to fix and what to double down on.",
    outcomes: ["One weekly report instead of five dashboards", "Response times and conversion tracked for you", "Decisions based on numbers, not guesses"],
    products: [
      { name: "Weekly report", emoji: "📊", oneLiner: "Weekly performance report delivered every Monday morning." },
    ],
  },
];

// "Feed the pipe" services: sold on their own or alongside the systems above.
export const ADD_ONS: SystemProduct[] = [
  { name: "Meta Ads", href: "/services/meta-ads", emoji: "📣", oneLiner: "Facebook and Instagram campaigns, with every new lead answered right away." },
  { name: "Google Ads", href: "/services/google-ads", emoji: "🔍", oneLiner: "Search campaigns for customers already looking for what you offer." },
  { name: "SEO & blog articles", emoji: "✍️", oneLiner: "Organic traffic from automated, search-optimised articles." },
];

export interface AudienceDef {
  id: "clinics" | "small-business";
  href: string;
  name: string;
  navLabel: string;
  emoji: string;
  tagline: string;
  description: string;
  examples: string[];
}

export const AUDIENCES: AudienceDef[] = [
  {
    id: "clinics",
    href: "/clinics",
    name: "Healthcare centers",
    navLabel: "Clinics",
    emoji: "🏥",
    tagline: "Turn every patient request into a booked appointment.",
    description:
      "Dental and medical practices, aesthetic and specialist clinics, physiotherapy and wellness centers. The AI handles scheduling, reminders and routine questions; anything medical goes to your staff.",
    examples: ["Dental practices", "Medical clinics", "Aesthetic clinics", "Physiotherapy and wellness"],
  },
  {
    id: "small-business",
    href: "/industries/growing-companies",
    name: "Small & local businesses",
    navLabel: "Small Business",
    emoji: "🏢",
    tagline: "Run on AI without hiring more staff.",
    description:
      "Service businesses that run on phone calls, messages, email and spreadsheets: real estate agencies, home services, salons, professional firms and shops.",
    examples: ["Real estate agencies", "Home services", "Salons and studios", "Professional services"],
  },
];

// The four audience cards on the home page. Each links to the page that covers it.
export interface HomeAudienceDef {
  id: "small-business" | "healthcare" | "real-estate" | "local-business";
  href: string;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  examples: string[];
}

export const HOME_AUDIENCES: HomeAudienceDef[] = [
  {
    id: "small-business",
    href: "/industries/growing-companies",
    name: "Small businesses",
    emoji: "🏢",
    tagline: "Get more done without hiring more staff.",
    description: "Leads, follow-up, documents and reporting handled by AI systems, so a small team gets more done.",
    examples: ["Professional services", "Agencies and consultancies", "Online shops"],
  },
  {
    id: "healthcare",
    href: "/clinics",
    name: "Healthcare centers",
    emoji: "🏥",
    tagline: "Turn patient requests into booked appointments.",
    description: "Appointment requests, reminders and routine questions handled around the clock. Anything medical goes straight to your staff.",
    examples: ["Dental practices", "Medical clinics", "Physiotherapy and wellness"],
  },
  {
    id: "real-estate",
    href: "/industries/real-estate",
    name: "Real estate",
    emoji: "🏠",
    tagline: "Answer every buyer and seller while they are still looking.",
    description: "Leads from your website, ads and messages get a reply, a few qualifying questions and a viewing appointment.",
    examples: ["Agencies", "Brokers", "Property managers"],
  },
  {
    id: "local-business",
    href: "/industries/growing-companies",
    name: "Local businesses",
    emoji: "📍",
    tagline: "Stop losing jobs to missed calls.",
    description: "Callers you miss get a text back, questions get answered and jobs get booked while you are out working.",
    examples: ["Home services", "Salons and studios", "Auto repair", "Restaurants"],
  },
];

export const systemById = (id: SystemId): SystemDef => SYSTEMS.find((s) => s.id === id)!;

// Translated views of the data above (Turkish texts live in i18n/locales/tr-pages/systemsData.json).
// The English here stays the default, so English and the other languages render exactly as before.
// Hooks: call them inside components only.
export function useLocalizedSystemsData() {
  const { t } = useTranslation();
  const product = (base: string, p: SystemProduct): SystemProduct => ({
    ...p,
    name: t(`${base}.name`, p.name),
    oneLiner: t(`${base}.oneLiner`, p.oneLiner),
  });
  const promise = {
    headline: t("systemsData.promise.headline", PROMISE.headline),
    subline: t("systemsData.promise.subline", PROMISE.subline),
  };
  const systems: SystemDef[] = SYSTEMS.map((s) => {
    const base = `systemsData.systems.${s.id}`;
    return {
      ...s,
      name: t(`${base}.name`, s.name),
      productLabel: t(`${base}.productLabel`, s.productLabel),
      headline: t(`${base}.headline`, s.headline),
      replaces: t(`${base}.replaces`, s.replaces),
      description: t(`${base}.description`, s.description),
      outcomes: s.outcomes.map((o, i) => t(`${base}.outcomes.${i}`, o)),
      products: s.products.map((p, i) => product(`${base}.products.${i}`, p)),
    };
  });
  const addOns: SystemProduct[] = ADD_ONS.map((a, i) => product(`systemsData.addOns.${i}`, a));
  const audiences: AudienceDef[] = AUDIENCES.map((a) => {
    const base = `systemsData.audiences.${a.id}`;
    return {
      ...a,
      name: t(`${base}.name`, a.name),
      navLabel: t(`${base}.navLabel`, a.navLabel),
      tagline: t(`${base}.tagline`, a.tagline),
      description: t(`${base}.description`, a.description),
      examples: a.examples.map((e, i) => t(`${base}.examples.${i}`, e)),
    };
  });
  const homeAudiences: HomeAudienceDef[] = HOME_AUDIENCES.map((a) => {
    const base = `systemsData.homeAudiences.${a.id}`;
    return {
      ...a,
      name: t(`${base}.name`, a.name),
      tagline: t(`${base}.tagline`, a.tagline),
      description: t(`${base}.description`, a.description),
      examples: a.examples.map((e, i) => t(`${base}.examples.${i}`, e)),
    };
  });
  return { promise, systems, addOns, audiences, homeAudiences };
}
