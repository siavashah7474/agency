// The English texts of the AI Receptionist (WhatsApp AI) product page. Dutch and Turkish:
// i18n/locales/<lng>-pages/whatsappAi.json, same order. Say only what is true today.
import { CalendarCheck, Clock, Filter, HelpCircle, Hourglass, Inbox, Languages, Lock, Repeat, ShieldCheck, SlidersHorizontal, Stethoscope, UserRound, Users, Zap } from "lucide-react";
import { caseStudies } from "./caseStudiesData";

export const TRUST = ["Free digitalization check", "Built and run by the founder", "Replies in the customer's language", "On your own WhatsApp Business number"];

export const PROBLEMS = [
  { icon: Clock, title: "Messages after hours", description: "Enquiries that arrive in the evening or at the weekend wait until someone is back at work." },
  { icon: Hourglass, title: "Slow replies", description: "By the time you answer, the customer may have booked with someone else." },
  { icon: Users, title: "A team that is already busy", description: "Staff answer the same questions about prices, opening hours and availability by hand, between other jobs." },
  { icon: Repeat, title: "Missed follow-ups", description: "Someone asks, you answer, they go quiet, and nobody has time to check in again." },
];

export const PROBLEM_PARAGRAPHS = [
  "For many customers, sending a WhatsApp message is easier than calling. But a team cannot watch the phone all day and all night, and an unanswered message is an enquiry you may not get back.",
  "Someone who messages at 11pm and hears nothing until the next morning has often contacted another business by then. A helpful first reply, sent right away, keeps the conversation with you.",
];

export const SOLUTIONS = [
  { icon: Zap, title: "Answers right away", description: "Every message gets a reply right away, day or night, including evenings, weekends and holidays." },
  { icon: HelpCircle, title: "Answers common questions", description: "Prices, opening hours, services, location: answered from the information you give us." },
  { icon: Filter, title: "Asks your qualifying questions", description: "It asks what you would ask before booking: what the customer needs, when it suits them and anything specific to your business." },
  { icon: CalendarCheck, title: "Books the appointment", description: "Check-ups, viewings and jobs are booked in the calendar we connect." },
  { icon: Repeat, title: "Follows up when a chat goes quiet", description: "If a customer stops replying, it checks in once. It stops as soon as they answer or book." },
  { icon: UserRound, title: "Hands over to a person", description: "Complaints, unusual requests and anything outside its instructions go to your team, with a summary of the conversation." },
];

export const EXTRAS = [
  { icon: Languages, title: "Replies in the customer's language", description: "It detects the language the customer writes in and replies in it." },
  { icon: SlidersHorizontal, title: "Set up around your business", description: "Built around your services, prices and opening hours, and run for you after launch." },
  { icon: Inbox, title: "Every conversation visible", description: "Your team sees every chat on your own WhatsApp Business number and can take over at any point." },
];

export const GUARDRAILS = [
  { icon: ShieldCheck, title: "Answers, intake and booking only", description: "It answers practical questions, collects the details your team needs and books the appointment. It works only from the information and rules you give it." },
  { icon: Stethoscope, title: "In healthcare, never a diagnosis", description: "For dental and medical practices, clinics and wellness centers, the AI handles scheduling, reminders and routine questions. It never diagnoses and never gives medical advice." },
  { icon: UserRound, title: "Anything medical goes to your staff", description: "Medical questions, complaints and anything outside its instructions go straight to a person, with a summary. Your team can take over any conversation." },
  { icon: Lock, title: "Clear about data", description: "Messages pass through WhatsApp (Meta) and an AI provider such as OpenAI or Anthropic to create the reply. Before we start, we write down which services handle your data and what your customers must be told." },
];

export const STEPS = [
  { title: "Free digitalization check", description: "In a call, Sia Ahmadi, our founder, looks at how you handle messages today. You get a short written summary of your top 3 improvements." },
  { title: "Sia builds it for you", description: "He connects your WhatsApp Business number and sets the AI up around your services, prices and opening hours. The timeline comes with the quote. No technical skills needed on your side." },
  { title: "A customer messages you", description: "At any hour, the AI replies right away, answers the common questions and asks the qualifying questions you would ask." },
  { title: "Booked, or handed to your team", description: "The appointment goes into your calendar. Anything that needs a person goes to your team with a summary, and they can step in at any time." },
];

export const DESIGNED_FOR = [
  "Businesses whose customers already message them on WhatsApp",
  "Teams that cannot answer every message during the day, in the evening and at the weekend",
  "Managers who want messages, bookings and follow-up in one clear process",
];
export const NOT_FOR = [
  "Businesses whose customers do not use WhatsApp. We can look at website chat, email or SMS instead.",
  "Businesses that want every reply written by a person",
];

export const USE_CASES = [
  { industry: "Healthcare centers", useCase: "A dental practice books check-ups and answers routine questions. Anything medical goes to staff." },
  { industry: "Wholesale and trade", useCase: "A supplier answers questions about stock and delivery, and passes orders to the sales team." },
  { industry: "Service companies", useCase: "A service company collects the job details and books the visit while the team is on the road." },
];

export const PRICING_POINTS = [
  "Free digitalization check with Sia Ahmadi, our founder",
  "A short written summary of your top 3 improvements",
  "You see the full price before you decide",
];

// Scope of each clinic project from the founder's work history (no performance figures).
export const PROJECT_SCOPE: Record<string, string> = {
  "gorkem-atsal-clinic": "Facial plastic surgery clinic, Istanbul · website, CRM, AI WhatsApp chatbot, Google and Meta Ads, SEO",
  "clinish-dental-clinic": "Clinic · website, social media, Meta Business Suite and Meta ads, search and analytics",
  "prime-hair": "Clinic · Meta and Google ads, website and SEO, sales and patient enquiries, social media",
  "msb-aesthetic": "Clinic · Meta and Google ads, website and SEO, sales and patient enquiries, social media",
  estetizm: "Clinic · Meta and Google ads, website and SEO, sales and patient enquiries, social media",
};
export const clinicProjects = caseStudies.filter((cs) => cs.category === "Clinic");

export const FOUNDER_FACTS = [
  { label: "Clinic sales and marketing since 2021", description: "BHT Clinic (Tema Hospital), Ariana Health Clinic and Dr. Görkem Atsal Clinic in Istanbul; digital marketing for WaveMed, a US healthcare startup" },
  { label: "AI agents and automation", description: "WhatsApp AI agents, CRMs and workflows built with n8n, the OpenAI API and the WhatsApp Cloud API" },
  { label: "MSc Information Technology", description: "Azad University; also an MSc in Consultancy and Entrepreneurship from Rotterdam Business School" },
  { label: "Languages", description: "English · Turkish · Persian · Kurdish · basic Dutch" },
];

// Titles match the posts in data/blog/index.ts; the descriptions are written for this page.
export const POSTS = [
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

export const AUDIT_BENEFITS = [
  { title: "Free digitalization check", description: "Your top 3 improvements, in writing" },
  { title: "You work with the founder", description: "Sia does the check, the build and the launch himself" },
  { title: "No surprises", description: "You see the full price before you decide" },
];

export const FAQS = [
  {
    question: "What exactly does the WhatsApp AI do?",
    answer: "It is an AI assistant on your own WhatsApp Business number, built and run for you by Webimot. It answers messages when your team cannot, also in the evening and at the weekend. It replies to common questions, asks the questions you would ask, books the appointment and hands the conversation to a person when one is needed. It is now being tested at a private clinic.",
  },
  {
    question: "Does the AI run on our own WhatsApp number?",
    answer: "Yes. We connect the AI to your existing WhatsApp Business number, so customers keep writing to the number they already know. Your team sees every conversation and can take over at any point.",
  },
  {
    question: "How quickly can we get started?",
    answer: "It starts with the free digitalization check. How long the build takes depends on what we find, so the timeline comes with the quote, before you decide. We do the setup: you answer a few questions about your services, prices, opening hours and FAQs.",
  },
  {
    question: "Which languages does it handle?",
    answer: "It recognises the language of the first message and replies in it. Before launch we test the languages your customers use most.",
  },
  {
    question: "How does qualification work?",
    answer: "The AI asks the questions you would ask before booking. A supplier might ask about quantity and delivery date, a service company about the job and the address, a dental practice whether it is a first visit. Your team gets the answers together with the booking, which saves the back-and-forth.",
  },
  {
    question: "How does booking work?",
    answer: "We connect the AI to your calendar. It offers the times you have marked as free and books the appointment there. If a request does not fit your rules, it goes to your team instead.",
  },
  {
    question: "We are a healthcare practice. Does the AI give medical advice?",
    answer: "No. In healthcare the AI handles scheduling, reminders and routine questions. Anything medical goes to your staff, with a summary of the conversation. It never diagnoses.",
  },
  {
    question: "Which services handle our customers' data?",
    answer: "WhatsApp (Meta) carries the messages, an AI provider such as OpenAI or Anthropic creates the replies, and a workflow tool such as n8n connects the steps. Your CRM or calendar stores the result. You get the exact list for your set-up before we start.",
  },
  {
    question: "How much does it cost?",
    answer: "Pricing is quoted after the free digitalization check, because it depends on your messages, your tools and what you want it to do. You see the full price before you decide.",
  },
  {
    question: "Who does the work?",
    answer: "Sia Ahmadi, Webimot's founder. He does the check, the build and the launch himself and stays your contact afterwards, so you deal with one person who knows your business.",
  },
];

