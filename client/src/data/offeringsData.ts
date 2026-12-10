// What the Systems page shows: the five things Webimot sells, in the order a customer meets them.
// Two are services we deliver (ads, web and app development); three are AI systems that run every
// day (lead follow-up, planning, review management). The four systems in systemsData.ts stay the
// source for the rest of the site; the parts that already exist there (WhatsApp AI, follow-up
// sequences, Google Business Profile, the ad add-ons) are borrowed from it, names and translations
// included, so nothing is written twice.

import { useTranslation } from "react-i18next";
import { useLocalizedSystemsData, type SystemDef, type SystemProduct } from "./systemsData";

export type OfferingKind = "service" | "system";
export type OfferingId = "ads" | "web" | "lead-follow-up" | "planning" | "reviews";

export interface OfferingItem {
  name: string;
  oneLiner: string;
  href?: string; // only the parts with a page of their own
}

export interface OfferingDef {
  id: OfferingId;
  step: number; // position on the customer's path
  kind: OfferingKind;
  name: string;
  shortName: string; // for the path rail and the jump row
  moment: string; // what the customer is doing at this step
  label: string; // what it includes, as a sub-label
  headline: string;
  description: string;
  replaces: string; // the manual work it removes
  outcomes: string[];
  ownItems: OfferingItem[]; // parts that exist only on this page
}

export const OFFERINGS: OfferingDef[] = [
  {
    id: "ads",
    step: 1,
    kind: "service",
    name: "Ads",
    shortName: "Ads",
    moment: "People find you",
    label: "Meta Ads · Google Ads",
    headline: "Campaigns that reach people who are looking for what you offer.",
    description:
      "Facebook and Instagram campaigns and Google Search campaigns, run in your own ad account. We measure them by booked appointments and jobs, not clicks, and every lead they bring is answered right away.",
    replaces: "Campaigns judged by clicks",
    outcomes: ["Campaigns run in your own ad account", "Measured by booked appointments and jobs", "Every new lead answered right away"],
    ownItems: [],
  },
  {
    id: "web",
    step: 2,
    kind: "service",
    name: "Web and app development",
    shortName: "Web and apps",
    moment: "They land on your site",
    label: "Websites · Apps · SEO",
    headline: "A fast, clear website or app that turns visitors into enquiries.",
    description:
      "We build websites and apps for small and local businesses, from a single landing page to a full multi-page site. Each one loads fast, works on every device and makes it easy for a visitor to call, message or book. Chat and contact forms connect to the Lead follow-up system, so every enquiry gets a reply right away.",
    replaces: "A slow or outdated website",
    outcomes: ["Fast on mobile and desktop", "A clear next step on every page", "Chat and forms connected to the Lead follow-up system"],
    ownItems: [
      { name: "Website development", href: "/services/website-development", oneLiner: "From a single landing page to a full multi-page site." },
      { name: "App development", oneLiner: "Custom apps for your business, scoped with you in the free audit." },
    ],
  },
  {
    id: "lead-follow-up",
    step: 3,
    kind: "system",
    name: "Lead follow-up system",
    shortName: "Lead follow-up",
    moment: "They ask a question",
    label: "WhatsApp · SMS · Web chat · Follow-up",
    headline: "Every call, text and message answered right away, and followed up until it books.",
    description:
      "An AI assistant on your WhatsApp or SMS number and your website chat answers common questions, texts back the callers you missed and asks the qualifying questions you would ask. Leads that go quiet get a multi-step follow-up across WhatsApp, email and SMS, and old contacts get a reactivation message. It stops the moment someone replies or books.",
    replaces: "Missed calls, slow replies and leads that go cold",
    outcomes: [
      "Missed calls get a text back",
      "Replies on WhatsApp, SMS and web chat, day and night",
      "No lead forgotten after the first message",
      "Hand-off to your team when a human is needed",
    ],
    ownItems: [],
  },
  {
    id: "planning",
    step: 4,
    kind: "system",
    name: "Planning system",
    shortName: "Planning",
    moment: "They book",
    label: "Appointment scheduling · Reminders",
    headline: "Appointments booked into your calendar, with the reminders sent for you.",
    description:
      "The AI asks what the appointment is for and books the visit, call, job or viewing straight into your Google or Outlook calendar. Reminders go out automatically before each appointment, so your team does not have to stop work to send them.",
    replaces: "Booking by phone and reminder calls",
    outcomes: ["Bookings land in your own calendar", "Reminders sent before every appointment", "A full diary without picking up the phone mid-appointment"],
    ownItems: [
      { name: "Appointment booking", oneLiner: "Visits, calls, jobs and viewings booked into your Google or Outlook calendar." },
      { name: "Appointment reminders", oneLiner: "Sent automatically before every appointment." },
    ],
  },
  {
    id: "reviews",
    step: 5,
    kind: "system",
    name: "Review management system",
    shortName: "Review management",
    moment: "They leave a review",
    label: "Review requests · Replies · Google Business Profile",
    headline: "Every review asked for, monitored and answered.",
    description:
      "Your customers are asked for a review automatically. We track what is said about your business on Google and other review sites, reply in your tone of voice and deal with negative feedback quickly. Your Google Business Profile is kept up to date along the way.",
    replaces: "Reviews nobody asks for or answers",
    outcomes: ["Review requests sent to your customers automatically", "Every review monitored and answered", "Replies written in your tone of voice"],
    ownItems: [
      { name: "Review requests", oneLiner: "Customers are asked for a review automatically." },
      { name: "Review monitoring and replies", href: "/services/reputation-management", oneLiner: "Reviews on Google and other sites monitored and answered." },
    ],
  },
];

// Where the sections of the previous four-system page went, so old links (/systems#capture) still land.
export const LEGACY_ANCHORS: Record<string, string> = {
  capture: "lead-follow-up",
  convert: "lead-follow-up",
};

export interface Offering extends Omit<OfferingDef, "ownItems"> {
  items: OfferingItem[];
}

// Translated view. Hook: call it inside components only.
export function useLocalizedOfferings(): { offerings: Offering[]; backOffice: SystemDef[] } {
  const { t } = useTranslation();
  const { systems, addOns } = useLocalizedSystemsData();
  const system = (id: SystemDef["id"]) => systems.find((s) => s.id === id)!;
  const borrow = (p: SystemProduct): OfferingItem => ({ name: p.name, oneLiner: p.oneLiner, href: p.href });
  const capture = system("capture").products;
  const convert = system("convert").products;

  // Parts that already exist elsewhere on the site, placed under the offering they belong to.
  const borrowed: Record<OfferingId, { before: OfferingItem[]; after: OfferingItem[] }> = {
    ads: { before: [borrow(addOns[0]), borrow(addOns[1])], after: [] },
    web: { before: [], after: [borrow(addOns[2])] },
    "lead-follow-up": { before: [borrow(capture[0]), borrow(capture[1]), borrow(capture[2]), borrow(convert[0]), borrow(convert[1])], after: [] },
    planning: { before: [], after: [] },
    reviews: { before: [], after: [borrow(capture[3])] },
  };

  const offerings = OFFERINGS.map(({ ownItems, ...o }) => {
    const base = `systemsPage.offerings.${o.id}`;
    const own = ownItems.map((item, i) => ({
      ...item,
      name: t(`${base}.items.${i}.name`, item.name),
      oneLiner: t(`${base}.items.${i}.oneLiner`, item.oneLiner),
    }));
    return {
      ...o,
      name: t(`${base}.name`, o.name),
      shortName: t(`${base}.shortName`, o.shortName),
      moment: t(`${base}.moment`, o.moment),
      label: t(`${base}.label`, o.label),
      headline: t(`${base}.headline`, o.headline),
      description: t(`${base}.description`, o.description),
      replaces: t(`${base}.replaces`, o.replaces),
      outcomes: o.outcomes.map((x, i) => t(`${base}.outcomes.${i}`, x)),
      items: [...borrowed[o.id].before, ...own, ...borrowed[o.id].after],
    };
  });

  // The two systems for the work behind the counter keep their own names, texts and anchors.
  return { offerings, backOffice: [system("operate"), system("measure")] };
}
