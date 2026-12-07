// Content for the two paid-ads landing pages (/services/meta-ads, /services/google-ads).
// Only real, checkable facts: no invented campaign results, no prices, no ad budgets.
// Proof comes from the founder's named engagements in caseStudiesData.

export type AdsSlug = "meta-ads" | "google-ads";

export interface AdsPageData {
  slug: AdsSlug;
  platform: string;
  emoji: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  eyebrow: string;
  headline: string;
  lead: string;
  /** Case-study services label that marks a project as using this platform. */
  caseStudyService: string;
  problems: string[];
  deliverables: { title: string; desc: string }[];
  method: { label: string; points: string[] }[];
  /** One note for healthcare clients about the platform's advertising rules. */
  policy: { title: string; desc: string };
  faqs: { question: string; answer: string }[];
}

const sharedFaqs = (platform: string) => [
  {
    question: "What does it cost?",
    answer: `There are two parts. The ad spend is yours: you pay it directly to ${platform}, so all of it goes into the campaigns. Our fee for managing the campaigns is quoted after the free AI audit, together with only the systems the audit shows would save you time. You see the full quote before you decide, and there is no obligation to go ahead.`,
  },
  {
    question: "Who owns the ad account?",
    answer: "You do. Campaigns run in your own ad account, with your payment method, and we work in it as a partner. If you ever stop working with us, the account, the audiences and all the data stay with you.",
  },
  {
    question: "Who runs the campaigns?",
    answer: "Sia Ahmadi, Webimot's founder. He does the audit, sets up the tracking, builds the campaigns and stays your contact after launch, so you deal with one person who knows your business.",
  },
  {
    question: "How long until we see results?",
    answer: "The launch timeline comes with the quote and depends on what the audit finds, for example whether tracking is already in place. After launch the platform needs a learning phase to gather data, and campaigns improve through testing after that. We do not promise a cost per lead or a number of bookings. Results depend on your area, your offer and your budget.",
  },
  {
    question: "Do you answer the leads the ads bring in?",
    answer: "Yes, when the campaigns are connected to the Capture system. New leads get a reply right away, day or night, on WhatsApp, SMS or website chat, and callers you miss get a text back. The AI asks the qualifying questions you would ask and books the appointment into your calendar, and your team can take over any conversation. For healthcare centers it handles scheduling and routine questions and passes anything medical to your staff. The Capture system is optional, but this is where ad budget is often lost: a lead that waits for a reply tends to contact another business.",
  },
  {
    question: "Can you target my local area and more than one language?",
    answer: "Yes. Campaigns are targeted to the area you serve: a radius around your address, a city or a list of postcodes. Ads can run in more than one language where your customers need it, and the Capture system can reply in 40+ languages.",
  },
];

export const ADS_PAGES: Record<AdsSlug, AdsPageData> = {
  "meta-ads": {
    slug: "meta-ads",
    platform: "Meta",
    emoji: "📣",
    seoTitle: "Meta Ads Management for Small & Local Businesses | Webimot",
    seoDescription:
      "Facebook and Instagram ads for small and local businesses, run in your own ad account. Every new lead answered right away and measured by booked appointments.",
    keywords:
      "Meta Ads management, Facebook ads for small business, Instagram ads for local business, Facebook ads for dentists, real estate Facebook ads, local lead generation, click-to-WhatsApp ads, Meta ads agency",
    eyebrow: "Meta Ads · Facebook & Instagram",
    headline: "Facebook and Instagram ads that fill your calendar, not just your inbox.",
    lead:
      "Campaigns on Facebook and Instagram for small businesses, healthcare centers, real estate agencies and local businesses, run in your own ad account. Every new lead gets an answer right away, and we measure by booked appointments and jobs, not clicks.",
    caseStudyService: "Meta",
    problems: [
      "A lead form comes in at 23:00 and nobody answers until the next day. By then the person has contacted another business.",
      "The campaign is optimised for cheap leads, so the inbox fills with people who were never going to book.",
      "Ads reach people far outside the area you serve, and the budget goes on clicks that can never become customers.",
      "Nobody can say which campaign produced a booked appointment or job, so budget goes to whatever looks cheapest per lead.",
    ],
    deliverables: [
      { title: "Strategy and audience research", desc: "Your services, your area and your best customers turned into a campaign plan: which audiences, which offer, how the budget is split." },
      { title: "Creatives and copy", desc: "Image and video ads and copy written for your business and your area, within Meta's advertising policies." },
      { title: "Lead forms and click-to-WhatsApp", desc: "Instant forms with qualifying questions, or ads that open a WhatsApp chat with your business directly." },
      { title: "Tracking that reaches the booking", desc: "Meta Pixel, Conversions API and CRM events, so the platform learns from booked appointments and jobs, not just form fills." },
      { title: "Testing and optimisation", desc: "Creative, audience and offer tests every week; budget moved to what brings bookings." },
      { title: "Weekly report", desc: "Spend, leads, qualified leads and bookings per campaign, in plain language." },
    ],
    method: [
      { label: "Research", points: ["Competitor ads in the Meta Ad Library", "What your best customers have in common", "Formats and angles used by businesses like yours", "Your offer compared with others in your area"] },
      { label: "Target", points: ["Local targeting: radius, city or postcode", "Lookalike audiences built from your real customers", "Retargeting of website and Instagram visitors", "Ads in more than one language where your customers need it"] },
      { label: "Convert", points: ["Lead forms with qualifying questions", "New leads answered right away, day or night", "Conversion events sent back to Meta", "Monthly creative refresh against ad fatigue"] },
    ],
    policy: {
      title: "For healthcare centers: written within Meta's health ad rules",
      desc: "Meta restricts ads that imply knowledge of a person's health, and limits before-and-after imagery and certain claims for cosmetic and medical procedures. For dental, medical and aesthetic clients we write and design within those rules from the start, which lowers the risk of rejected ads or a restricted account.",
    },
    faqs: [],
  },
  "google-ads": {
    slug: "google-ads",
    platform: "Google",
    emoji: "🔍",
    seoTitle: "Google Ads Management for Small & Local Businesses | Webimot",
    seoDescription:
      "Google Search ads for small and local businesses: reach people already searching for what you offer. Every lead answered right away and tracked to the booking.",
    keywords:
      "Google Ads management, Google Ads for small business, Google Ads for local business, Google Ads for dentists, Google Ads for plumbers, real estate Google Ads, local PPC, search ads agency",
    eyebrow: "Google Ads · Search campaigns",
    headline: "Google Ads for people already searching for what you offer.",
    lead:
      "Search campaigns for small businesses, healthcare centers, real estate agencies and local businesses. They target buying intent, such as \"emergency plumber near me\" or \"dentist accepting new patients\", run in your own ad account and are tracked all the way to the booked appointment or job.",
    caseStudyService: "Google",
    problems: [
      "Broad keywords spend the budget on students, job seekers and people looking for free information.",
      "Ads show to people far outside the area you serve, and the click is wasted.",
      "Conversion tracking counts page views or button clicks, so Google optimises for the wrong thing.",
      "The ad works and the phone rings while you are with a customer. Nobody calls back, and the click is paid for anyway.",
    ],
    deliverables: [
      { title: "Keyword and local research", desc: "Search terms with buying intent for each service and area, plus a negative keyword list that blocks wasted clicks from the first day." },
      { title: "Campaign structure", desc: "Campaigns split by service and area, so you see what each one costs and books." },
      { title: "Ad copy for each service", desc: "Responsive search ads and assets written per service and checked against Google's advertising policies." },
      { title: "Landing page recommendations", desc: "What each landing page needs to convert: a clear offer, trust signals, call and WhatsApp buttons, page speed." },
      { title: "Tracking to the booking", desc: "Google Ads conversions, GA4, call tracking and offline conversion import from your CRM, so bidding learns from bookings." },
      { title: "Weekly report", desc: "Spend, clicks, leads and bookings per campaign, plus the search terms we added or blocked." },
    ],
    method: [
      { label: "Research", points: ["Keyword intent mapping: buyer vs browser", "Competitor ads and landing pages", "Search volume in your area", "Negative keywords before launch"] },
      { label: "Target", points: ["High-intent service and \"near me\" searches", "Location targeting: radius, city or postcode", "Device and time-of-day bid adjustments", "Remarketing to past visitors"] },
      { label: "Convert", points: ["Ad copy tested for each service", "Landing pages checked before launch", "Call and WhatsApp tracking per campaign", "Bidding on booked appointments and jobs, not clicks"] },
    ],
    policy: {
      title: "For healthcare centers: checked against Google's healthcare policy",
      desc: "Google restricts some healthcare and medicine ads by country and treatment, and requires accurate claims and landing pages. For dental, medical and aesthetic clients we check the rules that apply before launch, which lowers the risk of disapproved ads.",
    },
    faqs: [],
  },
};

for (const page of Object.values(ADS_PAGES)) {
  page.faqs = sharedFaqs(page.platform);
}

export const isAdsSlug = (slug: string): slug is AdsSlug => slug === "meta-ads" || slug === "google-ads";
