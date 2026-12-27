// Texts of the 2027 homepage (sample, English only until Sia approves it; the Dutch twin follows).
// Rule: only confirmed facts. Every workflow, chat and office task here is a made-up example and
// is labelled as an example on the page.

export const HERO = {
  line1: "Building the",
  line2: "Intelligent Business.",
  support: "Less manual work. More business growth.",
  text: "We help growing businesses connect their systems, automate repetitive work and improve customer management through digital transformation and intelligent AI solutions.",
};

export type Block =
  | { t: "bubble"; side: "in" | "out"; text: string }
  | { t: "row"; label: string; value: string }
  | { t: "text"; text: string }
  | { t: "stars"; n: number }
  | { t: "button"; text: string };

export interface FlowStep {
  /** Where this step happens. */
  place: string;
  title: string;
  blocks: Block[];
  /** One sentence under the scene while this step is active. */
  caption: string;
}

export interface Workflow {
  id: "message" | "invoice" | "review";
  tab: string;
  steps: [FlowStep, FlowStep, FlowStep, FlowStep];
}

export const WORKFLOWS: Workflow[] = [
  {
    id: "message",
    tab: "A customer message",
    steps: [
      { place: "WhatsApp", title: "21:47", blocks: [{ t: "bubble", side: "in", text: "Hi, can I still come in this week?" }], caption: "A customer writes in the evening. Your team has gone home." },
      { place: "Answer", title: "21:47", blocks: [{ t: "bubble", side: "out", text: "Yes. Thursday 10:30 or Friday 14:00?" }], caption: "The assistant answers from your own information and your free times." },
      { place: "Calendar", title: "Booked", blocks: [{ t: "row", label: "Thursday", value: "10:30" }, { t: "row", label: "First visit", value: "New" }], caption: "The customer picks a time. It is in your calendar." },
      { place: "Your team", title: "08:00", blocks: [{ t: "row", label: "Booked", value: "1" }, { t: "row", label: "Call back", value: "2" }], caption: "In the morning your team sees what happened, and who needs a person." },
    ],
  },
  {
    id: "invoice",
    tab: "A supplier invoice",
    steps: [
      { place: "Email", title: "Invoice", blocks: [{ t: "text", text: "invoice-2044.pdf" }, { t: "text", text: "From: a supplier" }], caption: "An invoice arrives as a PDF. Normally someone types it over." },
      { place: "Reading", title: "Fields found", blocks: [{ t: "row", label: "Amount", value: "€1,280" }, { t: "row", label: "Due", value: "14 Feb" }], caption: "The system reads the supplier, the amount and the date." },
      { place: "Check", title: "Correct?", blocks: [{ t: "row", label: "Order", value: "Matches" }, { t: "button", text: "Approve" }], caption: "A person looks at it once and approves." },
      { place: "Report", title: "Up to date", blocks: [{ t: "row", label: "To pay", value: "€4,910" }, { t: "row", label: "This week", value: "3" }], caption: "The invoice is in your books and the report is already right." },
    ],
  },
  {
    id: "review",
    tab: "A new review",
    steps: [
      { place: "Google", title: "New review", blocks: [{ t: "stars", n: 2 }, { t: "text", text: "Friendly, but I waited 40 minutes." }], caption: "A customer leaves a review that needs an answer." },
      { place: "Draft", title: "Reply ready", blocks: [{ t: "text", text: "Thank you for telling us. That wait was too long." }], caption: "A polite reply is prepared in your tone." },
      { place: "You", title: "Your OK", blocks: [{ t: "text", text: "Nothing is posted without you." }, { t: "button", text: "Approve" }], caption: "You change it or approve it. Nothing goes out by itself." },
      { place: "Follow-up", title: "Has an owner", blocks: [{ t: "row", label: "Planning", value: "Anna" }, { t: "row", label: "Until", value: "Friday" }], caption: "The complaint goes to a colleague, so the cause gets fixed too." },
    ],
  },
];

export const PROOF = {
  title: "You work with the person who builds it.",
  text: "Webimot is run by Sia Ahmadi. No account managers and no handovers: the person who studies your work also builds the system and trains your team.",
  facts: [
    { head: "Since November 2023", text: "Works with a private clinic in Istanbul on its website, ads, CRM and patient planning." },
    { head: "One year, a team of six", text: "Designed an AI platform with a Dutch food importer. Its staff tested the prototype." },
    { head: "Two master's degrees", text: "Consultancy and Entrepreneurship, and Information Technology." },
    { head: "Clinic sales from the inside", text: "In sales and marketing since 2021, so the customer's side comes first." },
  ],
};

export interface PileItem {
  id: string;
  /** How it lies on the pile. */
  messy: { kind: "chat" | "sheet" | "paper" | "note" | "review" | "mail"; head: string; text: string };
  /** The same thing in one system. */
  tidy: { area: string; text: string; state: string };
}

export const PILE = {
  before: "This is how work piles up.",
  beforeText: "A message here, a spreadsheet there. Nobody has the full picture.",
  after: "This is the same work, in one system.",
  afterText: "Everything has a place, an owner and a next step.",
  items: [
    { id: "chat", messy: { kind: "chat", head: "21:47", text: "Hello? Are you open on Saturday?" }, tidy: { area: "Customers", text: "Saturday hours", state: "Answered" } },
    { id: "sheet", messy: { kind: "sheet", head: "prices_final_v7.xlsx", text: "Which one is the latest?" }, tidy: { area: "Prices", text: "One price list", state: "Current" } },
    { id: "paper", messy: { kind: "paper", head: "Invoice 2044", text: "Type over before Friday" }, tidy: { area: "Invoices", text: "Invoice 2044", state: "To approve" } },
    { id: "note", messy: { kind: "note", head: "Call back!!", text: "Mr. de Boer? Number?" }, tidy: { area: "Follow-up", text: "Call Mr. de Boer", state: "Today 10:00" } },
    { id: "review", messy: { kind: "review", head: "2 stars", text: "Nobody answered my message." }, tidy: { area: "Reviews", text: "Reply written", state: "Your OK" } },
    { id: "mail", messy: { kind: "mail", head: "Re: Re: Re: order", text: "Did anyone enter this?" }, tidy: { area: "Orders", text: "Order added", state: "Done" } },
  ] as PileItem[],
};

export const OFFERS = {
  title: "Three ways to start",
  text: "Each one solves a problem you can point at. Pick the one that costs you the most today.",
  receptionist: {
    name: "AI Receptionist",
    line: "Your front desk on WhatsApp, for the hours you are closed.",
    points: ["Answers from your own information, in your customer's language", "Asks the questions you would ask", "Books the appointment and follows up once", "Hands everything else to a person"],
    status: "Now being tested at a private clinic.",
    cta: "Plan a demo",
    href: "/products/whatsapp-ai",
    night: {
      caption: "One example night at a made-up practice",
      from: "18:00, closed",
      to: "08:00, open",
      events: [
        { at: 5, time: "18:42", text: "New patient, booked" },
        { at: 24, time: "21:21", text: "Parking question, answered" },
        { at: 46, time: "00:26", text: "Went quiet, one follow-up planned" },
        { at: 69, time: "03:39", text: "Medical question, kept for the team" },
        { at: 97, time: "08:00", text: "Morning list ready" },
      ],
    },
  },
  automation: {
    name: "Business Automation",
    line: "Orders, invoices and reports that no longer need typing.",
    points: ["One process at a time, mapped with your team", "Your CRM, files and email connected", "A person approves what matters"],
    cta: "Show us your process",
    href: "/systems#ai-automation",
  },
  reputation: {
    name: "Reputation AI",
    line: "Every review seen, with a reply ready for your OK.",
    points: ["Replies drafted in your tone", "Complaints get an owner", "No fake reviews, no reviews for sale"],
    status: "Demo available with example data.",
    cta: "Ask for the demo",
    href: "/products/reputation-ai",
  },
};

export interface DemoTopic {
  id: string;
  ask: string;
  answer: string;
  /** The line your team finds in the morning. */
  morning: { label: string; text: string; tone: "done" | "call" | "person" };
}

export const DEMO = {
  title: "Message a practice that is closed.",
  text: "It is 21:47. Choose a question and see the answer, and what the team finds the next morning.",
  note: "An example with a made-up practice. The answers are written in advance.",
  practice: "Example practice",
  greeting: "Good evening. I'm the AI assistant of the practice. The team is back at 08:00. How can I help?",
  topics: [
    { id: "book", ask: "Can I still come in this week?", answer: "Yes. For a first visit I have Thursday 10:30 or Friday 14:00. Which one suits you?", morning: { label: "New patient", text: "Wants a first visit, offered Thursday 10:30 or Friday 14:00", tone: "done" } },
    { id: "price", ask: "What does a treatment cost?", answer: "A first visit is €45. The price of a treatment depends on what the therapist finds. Would you like to book a first visit?", morning: { label: "Price question", text: "Answered from the price list", tone: "done" } },
    { id: "medical", ask: "Which painkiller should I take?", answer: "I can't give medical advice. I'm passing your question to the team, and they call you after 08:00. Is it urgent? Then please call your doctor now.", morning: { label: "Call first", text: "Medical question, not answered by the assistant", tone: "person" } },
    { id: "move", ask: "I need to move my appointment.", answer: "I've noted that. The team moves it with you in the morning. Which days suit you?", morning: { label: "Call back", text: "Existing patient wants another time", tone: "call" } },
  ] as DemoTopic[],
};

export const OFFICE = {
  title: "We don't just build AI systems. We run our own.",
  text: "Webimot's research, marketing, website and security checks are prepared by a team of eleven AI agents. They work in one office, pass work to each other, and stop for a person before anything goes out.",
  note: "A demonstration with made-up tasks.",
  open: "Walk through the office",
  close: "Back to the picture",
  story: [
    { agent: "research", who: "Nova, research", text: "Finds a question customers keep asking." },
    { agent: "blog", who: "Quill, writing", text: "Writes a clear answer with sources." },
    { agent: "designer", who: "Iris, design", text: "Makes the picture that goes with it." },
    { agent: "assistant", who: "Ava, chief of staff", text: "Puts it on Sia's list and waits for a yes." },
    { agent: "it", who: "Byte, security", text: "Checks the page after it is published." },
  ],
};

export const INDUSTRIES = {
  title: "Where this helps first",
  text: "The problem is the same everywhere: many questions, many appointments, and little time to answer.",
  items: [
    { id: "clinics", name: "Medical and dental clinics", problem: "The phone rings during treatments, and evening messages wait until morning.", help: "Questions answered, first visits booked and a morning list for the front desk. Never a diagnosis or medical advice." },
    { id: "aesthetic", name: "Aesthetic and medical travel", problem: "Patients write in many languages and time zones, and choose the clinic that answers first.", help: "A first answer in the patient's own language, the right questions asked, and one clear path to your coordinator." },
    { id: "professional", name: "Professional services", problem: "Intake, documents and reminders take hours that nobody can bill.", help: "Intake forms, documents and follow-up in one flow, with a person who approves." },
    { id: "realestate", name: "Real estate agencies", problem: "Viewing requests come in from everywhere, and the fastest agency wins.", help: "Requests collected in one place, viewings planned, and every buyer followed up." },
    { id: "sme", name: "Growing companies", problem: "Orders, stock and prices live in spreadsheets and in people's heads.", help: "One system for the daily work, and reports that are right when you open them." },
  ],
};

export const METHOD = {
  title: "How a project goes",
  text: "One problem at a time, with the people who do the work.",
  steps: [
    { name: "Map", text: "We look at how the work really happens, and what it costs you." },
    { name: "Agree", text: "You get one scope, one price and a clear end. Then you decide." },
    { name: "Build", text: "We build it, connect it and test it with your own team." },
    { name: "Run", text: "We train everyone, watch it, and show you each month what it did." },
  ],
};

export const FOUNDER = {
  title: "Sia Ahmadi, founder",
  text: "Sia worked in sales and marketing for private clinics before building systems. There it became clear how much time and how many customers a business loses between the first message and the sale. Closing that gap is what Webimot does.",
};

export const PRICING = {
  title: "What it costs",
  text: "No surprise invoices. You see every amount before you decide.",
  steps: [
    { name: "The check", price: "Free", text: "A call, and a short written summary of your top 3 improvements." },
    { name: "The setup", price: "One fixed price", text: "Paid once. Scope, price and planning are in writing before we start." },
    { name: "The care", price: "One fixed monthly price", text: "Running costs, small changes and support, with clear limits. Extra work is always agreed first." },
  ],
};

export const HOME_FAQS = [
  { question: "Which offer should I start with?", answer: "The one that solves your most expensive problem. If you are not sure, the free check gives you an answer in writing, and sometimes that answer is a simpler tool than AI." },
  { question: "Does the AI talk to my customers without control?", answer: "It works only from the information and rules you give it. It says that it is an AI assistant, it does not guess, and it hands over to your team when a question is outside its limits." },
  { question: "Is it safe for a clinic?", answer: "The assistant does planning and practical questions only. It gives no diagnosis and no treatment advice. Before we start, we agree in writing which services handle your data and how long it is kept." },
  { question: "Do we have to replace our current tools?", answer: "Not by default. We first look at what you have and keep what works." },
  { question: "Who does the work?", answer: "Sia Ahmadi, Webimot's founder. He is your contact from the first call to the training of your team." },
  { question: "Do you still do websites, SEO and ads?", answer: "Yes. They are part of our Online growth service and work well next to any of the three offers." },
];

export const CLOSING = {
  slogan: "Digitalize. Automate. Scale.",
  text: "Tell us what takes too much time. You get a call and a short written summary of your top 3 improvements, for free.",
};
