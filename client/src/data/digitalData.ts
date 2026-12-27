// The one source for the positioning on the English site: digitalization partner for small and
// mid-size companies. Home, Services, About, menu, footer, forms and chat all read from here, so
// the four services and the offer never drift apart.
// Rule: only confirmed facts.

export const EMAIL = "info@webimot.com";
export const WHATSAPP_LINK = "https://wa.me/31628753175";
export const LINKEDIN = "https://www.linkedin.com/in/sia-ahmadi/";

export const PROMISE = {
  headline: "We digitalize how your business runs,",
  headlineAccent: "then automate it with AI.",
  subline:
    "For companies with a team that still runs on Excel, email, WhatsApp and paper. We map how you work, bring it into one clear system, and use AI where it saves real time.",
};

export const OFFER = {
  name: "Free digitalization check",
  cta: "Get a free digitalization check",
  short: "A call and a short written summary of your top 3 improvements.",
};

export const PROBLEMS = [
  { id: "data", title: "Your data is everywhere", text: "Some in Excel, some in email, some in WhatsApp." },
  { id: "typing", title: "People type the same things twice", text: "Orders, invoices and forms are entered by hand." },
  { id: "reports", title: "You decide on gut feeling", text: "There is no clear report when you need one." },
  { id: "website", title: "Your website is behind your business", text: "It is outdated, or customers can't find you." },
  { id: "ads", title: "You pay for ads, but can't see what works", text: "Nobody knows which ads bring customers." },
  { id: "knowledge", title: "Knowledge sits in people's heads", text: "When someone is away, work stops." },
] as const;

export type ServiceId = "digital-systems" | "ai-automation" | "online-growth" | "digitalization-plan";

export interface ServicePart {
  name: string;
  text: string;
  href?: string;
}

export interface DigitalService {
  id: ServiceId;
  name: string;
  /** One line for the menu. */
  menu: string;
  /** What it includes, as a sub-label. */
  label: string;
  /** The result in one short sentence. */
  headline: string;
  problem: string;
  description: string;
  outcomes: string[];
  parts: ServicePart[];
}

export const SERVICES: DigitalService[] = [
  {
    id: "digital-systems",
    name: "Digital systems",
    menu: "CRM, databases, dashboards, internal tools",
    label: "CRM, databases, dashboards and internal tools",
    headline: "One place for your customers, orders and numbers.",
    problem: "Data spread across Excel, email and WhatsApp",
    description:
      "When everyone keeps their own list, nobody has the full picture. We bring your data into one system that fits the way your team works, so everyone sees the same information.",
    outcomes: ["One version of the truth for the whole team", "Less searching, less copying", "Reports you can open when you need them"],
    parts: [
      { name: "CRM", text: "Customers, conversations and next steps in one place." },
      { name: "Databases", text: "Your spreadsheets turned into one organised source." },
      { name: "Dashboards", text: "The numbers you steer on, on one screen." },
      { name: "Internal tools", text: "Small custom tools for the work your software doesn't cover." },
    ],
  },
  {
    id: "ai-automation",
    name: "AI and automation",
    menu: "Documents, data entry, reports, AI agents",
    label: "Documents, data entry, reports, customer messages and AI agents",
    headline: "Less typing and chasing for your team.",
    problem: "Paperwork and data entry done by hand",
    description:
      "Once your work runs in a clear system, a lot of it can run by itself. We automate the routine parts and use AI where it clearly saves time. Your team checks what matters and keeps the decisions.",
    outcomes: ["Documents read and entered for you", "Reports that prepare themselves", "Customer questions answered, with a person ready to step in"],
    parts: [
      { name: "Documents and data entry", text: "Invoices, orders and forms read and put where they belong.", href: "/services/ai-ops-autopilot" },
      { name: "Reports", text: "Numbers collected and summarised on a fixed day." },
      { name: "Customer messages: AI Receptionist", text: "An AI assistant on your own WhatsApp Business number.", href: "/products/whatsapp-ai" },
      { name: "AI agents", text: "Reminders, checklists and follow-ups, done on time.", href: "/services/ai-ops-autopilot" },
    ],
  },
  {
    id: "online-growth",
    name: "Online growth",
    menu: "Websites, SEO, ads, reviews",
    label: "Websites, SEO, Google Ads, Meta Ads and reviews",
    headline: "Be found, and see what brings customers.",
    problem: "An outdated website and ads without a clear result",
    description:
      "Your website and ads should show what your company can do and bring the right people in. We build and run them, and connect every enquiry to its source, so you know where your money works.",
    outcomes: ["A website that matches your company", "Easier to find in Google", "A clear view of which ads bring customers"],
    parts: [
      { name: "Websites", text: "Fast, clear and easy for your team to update.", href: "/services/website-development" },
      { name: "SEO", text: "Pages that answer what your customers search for." },
      { name: "Google Ads", text: "Reach people who are already looking for what you offer.", href: "/services/google-ads" },
      { name: "Meta Ads", text: "Reach the right people on Facebook and Instagram.", href: "/services/meta-ads" },
      { name: "Reviews: Reputation AI", text: "All your reviews in one inbox, with a reply ready for your approval.", href: "/products/reputation-ai" },
    ],
  },
  {
    id: "digitalization-plan",
    name: "Digitalization plan",
    menu: "Map your processes, decide what to fix first",
    label: "Mapping your processes and deciding what to fix first",
    headline: "Know where to start before you spend money.",
    problem: "Too many ideas and no clear order",
    description:
      "Not sure which system you need, or whether you need AI at all? We look at how work really happens, find what costs the most time or money, and write down what to fix first, second and later.",
    outcomes: ["A clear picture of how work happens today", "The biggest time and money leaks named", "A plan in plain language that your team can follow"],
    parts: [
      { name: "Process map", text: "Who does what, with which tools, and where it gets stuck." },
      { name: "Priorities", text: "What to fix first, and what can wait." },
      { name: "Tool advice", text: "What to keep, what to replace, and what you don't need." },
    ],
  },
];

/** The two ready products. Each belongs to one of the four services. */
/** The page of each service. The overview of all four is /systems. */
export const SERVICE_PAGES: Record<ServiceId, string> = {
  "digital-systems": "/services/crm-integrations",
  "ai-automation": "/services/ai-ops-autopilot",
  "online-growth": "/services/digital-marketing",
  "digitalization-plan": "/services/digital-transformation",
};

export interface Product {
  id: "whatsapp-ai" | "reputation-ai";
  name: string;
  /** One line for the menu. */
  menu: string;
  headline: string;
  text: string;
  service: ServiceId;
  href: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "whatsapp-ai",
    name: "AI Receptionist",
    menu: "Your WhatsApp front desk after hours",
    headline: "Your front desk, also when you are closed.",
    text: "An AI assistant on your own WhatsApp Business number. It answers from your information, books appointments and hands over to your team.",
    service: "ai-automation",
    href: "/products/whatsapp-ai",
  },
  {
    id: "reputation-ai",
    name: "Reputation AI",
    menu: "A drafted reply for every review",
    headline: "Every review seen, with a reply ready.",
    text: "All your reviews in one inbox. The AI drafts the reply, your team approves it, and complaints get an owner.",
    service: "online-growth",
    href: "/products/reputation-ai",
  },
];

export const STEPS = [
  { name: "Map", text: "We look at how work really happens." },
  { name: "Prioritize", text: "We choose the problem that costs the most time or money." },
  { name: "Build", text: "We build one system and test it with your team." },
  { name: "Improve", text: "We train your team, measure, and add the next step." },
];

export interface CaseChange {
  area: string;
  /** How it was. Left out when that is not known: the page then shows only what was done. */
  before?: string;
  now: string;
  status?: "Working" | "Being tested" | "In development";
  image?: { src: string; alt: string; height: number };
}

export interface MainCase {
  slug: string;
  client: string;
  kind: string;
  relation: string;
  image: { src: string; alt: string };
  /** Home and overview card. */
  problem: string;
  highlightsLabel: string;
  highlights: string[];
  result: string;
  progressLabel: string;
  progress: string;
  /** Project page. */
  changesTitle: string;
  changesLead: string;
  beforeLabel: string;
  nowLabel: string;
  changes: CaseChange[];
  processTitle: string;
  process: { title: string; text: string }[];
  outcomeTitle: string;
  outcome: string[];
  /** Translated texts of the project page; English takes them from caseStudiesData.ts. */
  page?: {
    title: string;
    category: string;
    summary: string;
    aboutHeading: string;
    about: string;
    services: string[];
    linkLabel?: string;
    outlook?: { title: string; paragraphs: string[] };
  };
}

export const MAIN_CASES: MainCase[] = [
  {
    slug: "gloe-zeitz-ai-platform",
    client: "Gloe & Zeitz",
    kind: "Food importer, the Netherlands",
    relation: "Master's project, Rotterdam Business School",
    image: { src: "/work/gloe-zeitz-platform-market.webp", alt: "Market signals screen of the prototype for Gloe & Zeitz, with simulated data" },
    problem: "Orders, containers, market signals and trading knowledge had to be followed in many places.",
    highlightsLabel: "What the prototype changes",
    highlights: ["Orders from email are prepared, not typed over", "All containers and their free days in one schedule", "What traders know is saved, not only remembered"],
    result: "Company staff tested it, and their feedback shaped the final version.",
    progressLabel: "Status",
    progress: "A prototype with simulated data, made by a team of six in one year. It was not put into use.",
    changesTitle: "From many places to one platform",
    changesLead: "Four parts of the daily work of a food importer, and how each one works in the prototype.",
    beforeLabel: "The daily work",
    nowLabel: "In the prototype",
    changes: [
      {
        area: "Orders and email",
        before: "Orders come in by email. Someone reads each one and types it over.",
        now: "The platform reads the email, prepares the order and drafts a reply. A person checks and approves it before anything is sent.",
        image: { src: "/work/gloe-zeitz-platform-workflow.webp", alt: "Workflow screen of the prototype listing the day's priorities", height: 566 },
      },
      {
        area: "Containers",
        before: "Every container has a number of free days at the port. Someone has to watch them all.",
        now: "One schedule shows every arriving container and gives a warning before the free days run out.",
        image: { src: "/work/gloe-zeitz-platform-containers.webp", alt: "Container schedule screen of the prototype with a timeline of arriving containers", height: 900 },
      },
      {
        area: "Market and prices",
        before: "Fishing quotas, harvests, weather, freight and exchange rates all move the price, and each comes from a different source.",
        now: "One screen per product puts these signals next to the cost of the stock on hand, so a trader sees earlier when to buy, wait or change a price.",
        image: { src: "/work/gloe-zeitz-platform-market.webp", alt: "Market and climate signals screen of the prototype, with one card per product", height: 900 },
      },
      {
        area: "Knowledge",
        before: "In this trade, a lot of what a company knows sits in the heads of experienced traders.",
        now: "Observations and trading rules are saved in one place that everyone can search. An AI advisor uses them in its answers.",
        image: { src: "/work/gloe-zeitz-platform-knowledge.webp", alt: "Knowledge base screen of the prototype with a knowledge graph and recent entries", height: 900 },
      },
    ],
    processTitle: "How the project went",
    process: [
      { title: "Research", text: "Desk research, interviews with the staff, and workshops with the company: where can AI help, and where should it not?" },
      { title: "Design and build", text: "The team designed the platform, and Sia built the interactive prototype with five user roles, from managing director to logistics." },
      { title: "Test with the staff", text: "The company's own people worked through the prototype. We asked if it was useful, easy and something they could trust. Their answers changed the final version." },
    ],
    outcomeTitle: "What the company got out of it",
    outcome: [
      "A clear answer on where AI can help: supporting decisions and taking over administration",
      "An equally clear answer on where it should not: contact with customers stays personal",
      "A prototype the team could click through, so the idea was no longer only a plan on paper",
    ],
  },
  {
    slug: "gorkem-atsal-clinic",
    client: "Dr. Görkem Atsal Clinic",
    kind: "Private clinic, Istanbul",
    relation: "Client of Sia since November 2023, ongoing",
    image: { src: "/work/gorkem-atsal-clinic-home-cropped.webp", alt: "Home page of the Dr. Görkem Atsal Clinic website after the redesign" },
    problem: "When Sia started, everything was done by hand. Sales, prices and patient information were spread across spreadsheets.",
    highlightsLabel: "What changed",
    highlights: ["A CRM instead of manual lists", "An improved website with forms, and ads that bring enquiries", "Patient planning that runs automatically"],
    result: "New enquiries and patient planning now run in clear systems instead of by hand.",
    progressLabel: "In progress",
    progress: "A clearer sales funnel and a new custom CRM with AI. A WhatsApp AI agent is being tested.",
    changesTitle: "What changed in the clinic",
    changesLead: "In November 2023 everything was manual. Since then, one part after another has been improved.",
    beforeLabel: "Before",
    nowLabel: "Now",
    changes: [
      { area: "New enquiries", before: "Followed by hand, in separate lists.", now: "Sia added a CRM. Every enquiry and its next step are now kept in one place.", status: "Working" },
      { area: "Patient planning", before: "Appointments and planning were organized by hand.", now: "Planning and organization for patients run automatically, so the team has less to arrange and remember.", status: "Working" },
      { area: "Website", before: "No forms to ask for a consultation.", now: "An improved website with forms, so a visitor can send a request right away.", status: "Working" },
      { area: "Google and Meta Ads", now: "Sia set up and runs the clinic's campaigns, and adjusts them to what brings real enquiries.", status: "Working" },
      { area: "Sales advice", now: "New ideas for the sales team: how to start the conversation, when to follow up, and how to help more people decide.", status: "Working" },
      { area: "Sales funnel", now: "One clear path from the first message to the deal, so the team can see where people drop out.", status: "In development" },
      { area: "Sales, prices and patient information", before: "Spread across spreadsheets.", now: "A new CRM with AI, made for the way this clinic works, with clearer reports.", status: "In development" },
      { area: "WhatsApp", now: "An AI agent that answers routine questions and hands over to the team.", status: "Being tested" },
    ],
    processTitle: "How we work together",
    process: [
      { title: "One contact for everything", text: "Website, ads, CRM, sales process and IT support come from one person, so the parts fit together." },
      { title: "Step by step", text: "One part at a time. Each next step builds on the last one." },
    ],
    outcomeTitle: "",
    outcome: [],
  },
];

export const EARLIER = {
  title: "Earlier experience",
  text: "Before Webimot focused on digitalization, Sia worked in sales and marketing for private clinics. That is where he learned how a business loses time and customers between the first message and the sale.",
  items: [
    { name: "Clinish", text: "Past project: website, social media, first Meta ads and search setup for a new clinic." },
    { name: "Prime Hair", text: "Freelance: ads, website, SEO, social media and patient enquiries." },
    { name: "MSB Aesthetic", text: "Freelance: ads, website, SEO, social media and patient enquiries." },
    { name: "Estetizm", text: "Freelance: ads, website, SEO, social media and patient enquiries." },
  ],
};

export const PROFILE = {
  title: "You work directly with Sia Ahmadi, founder of Webimot.",
  text: "Sia has worked in sales and marketing since 2021 and holds two master's degrees: Consultancy and Entrepreneurship, and Information Technology. So he understands your business as well as the technology.",
  facts: [
    "MSc Consultancy and Entrepreneurship, Rotterdam Business School (2026)",
    "MSc Information Technology, Azad University",
    "Based in Amsterdam, works remotely",
    "English, Turkish, Persian and Kurdish, with basic Dutch",
  ],
};

export const FAQS = [
  {
    question: "What does digitalization mean for my company?",
    answer: "Work that now happens on paper, in Excel or in chats moves into one clear system. Your team sees the same information and types less.",
  },
  {
    question: "Do we need AI?",
    answer: "Not always. Often a good system solves most of the problem. We use AI only where it clearly saves time.",
  },
  {
    question: "Do we have to replace our current tools?",
    answer: "Not by default. We first look at what you have and keep what works.",
  },
  {
    question: "What do I get from the free check?",
    answer: "A call and a short written summary of your top 3 improvements. You decide what to do with it.",
  },
  {
    question: "What does it cost?",
    answer: "The check is free. After the check you get a price for a first project. You see the full price before you decide.",
  },
  {
    question: "Who does the work?",
    answer: "Sia Ahmadi, Webimot's founder. He is your contact from the first call to the training of your team.",
  },
  {
    question: "Do you work outside the Netherlands?",
    answer: "Yes. We work remotely with companies in Europe and the US.",
  },
];

// Addresses of sections on the previous services page, so old links still land in the right place.
export const LEGACY_ANCHORS: Record<string, ServiceId> = {
  capture: "ai-automation",
  convert: "ai-automation",
  operate: "ai-automation",
  "back-office": "ai-automation",
  "lead-follow-up": "ai-automation",
  planning: "ai-automation",
  measure: "digital-systems",
  ads: "online-growth",
  web: "online-growth",
  reviews: "online-growth",
};
