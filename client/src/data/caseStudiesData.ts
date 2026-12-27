// Work by the founder, shown on /case-studies, the founder page and the home page.
// Only confirmed facts go in here: what was built and for whom. No metrics,
// quotes or outcomes unless the client has confirmed them in writing.
export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  /** Short neutral label, e.g. "Clinic". */
  category: string;
  /** One or two sentences used on cards and as the meta description (70–160 characters). */
  summary: string;
  /** Shorter summary for the home page card: the kind of business and the work, in general terms. */
  cardSummary?: string;
  /** One plain sentence about the client, confirmed facts only. */
  about: string;
  /** Heading above the "about" text on the project page. Defaults to "About the client". */
  aboutHeading?: string;
  /** The work Webimot did, one item per piece of work. */
  workDone: {
    title: string;
    description: string;
  }[];
  services: string[];
  /** Optional public link for the project, e.g. a product's own site. */
  link?: { href: string; label: string };
  /** Optional screenshot of the project, served from client/public. */
  image?: { src: string; alt: string; width: number; height: number; caption?: string };
  /** Optional further screenshots, shown with a caption below the scope of work. */
  gallery?: { src: string; alt: string; width: number; height: number; caption: string }[];
  /** Optional closing section on the project page: what the project could mean for its sector. An outlook, not a result. */
  outlook?: { title: string; paragraphs: string[] };
}

export const caseStudies: CaseStudy[] = [
  {
    // A master's project, not a client engagement: the company was the project partner.
    // The platform is a prototype on simulated data. In the screenshots the names of
    // people and of other companies are replaced by neutral labels.
    slug: "gloe-zeitz-ai-platform",
    title: "Gloe & Zeitz: AI platform prototype for a food importer",
    client: "Gloe & Zeitz",
    category: "Food importer",
    summary: "One-year master's project at Rotterdam Business School with food importer Gloe & Zeitz: an AI platform, built as a prototype and tested by the company.",
    cardSummary: "One-year Rotterdam Business School project: an AI platform for a food importer, tested by the company.",
    aboutHeading: "About the project",
    about: "Gloe & Zeitz B.V. is a brand owner and importer of preserved foods in Barendrecht, near Rotterdam. The company was the partner in a one-year project of the MSc Consultancy and Entrepreneurship at Rotterdam Business School, built around one question: what opportunities and threats does AI present to its business? Webimot's founder, Sia Ahmadi, worked on the project in a team of six and built the interactive prototype of the platform the team proposed. The finished prototype was tested by the company's own staff. It is a prototype: it runs on simulated data, is not connected to the company's systems and was not put into use. Gloe & Zeitz was the partner in this study project, not a client of Webimot.",
    workDone: [
      {
        title: "Research and recommendation",
        description: "Research into where AI could help the company and where it should not: desk research, interviews with the company's staff, co-creation workshops and validation sessions. The recommendation was to use AI to support the team's decisions and take over administrative work, and to keep customer contact personal.",
      },
      {
        title: "AI platform prototype",
        description: "Design and build of a working prototype of the platform: one workspace for orders, containers, market signals and the team's trading knowledge, with five user roles from managing director to logistics and quality assurance.",
      },
      {
        title: "Market intelligence",
        description: "Screens that bring supply and price signals together for each product, such as catch quotas, harvest reports, weather, freight rates and exchange rates, and set the market price against the cost of the stock on hand.",
      },
      {
        title: "Workflow automation",
        description: "Order entry from incoming e-mails, drafted replies, lot numbers and invoices, a container schedule, and alerts before a container's free days at the port run out. A person reviews and approves every AI suggestion before anything is sent.",
      },
      {
        title: "Company knowledge base",
        description: "A searchable record of the team's market observations and internal trading rules, which an AI advisor uses alongside the market data when it answers a question or makes a recommendation.",
      },
      {
        title: "Testing with the company",
        description: "Sessions in which the company's staff worked through the prototype and gave feedback on its relevance, its ease of use and their trust in the AI's suggestions. Their feedback went into the final version.",
      },
    ],
    services: ["AI platform prototype", "Market intelligence", "Workflow automation", "Knowledge base", "AI advisor", "User testing"],
    image: {
      src: "/work/gloe-zeitz-platform-login.webp",
      alt: "Sign-in screen of the AI platform prototype for Gloe & Zeitz, with five user roles",
      width: 1440,
      height: 900,
      caption: "The prototype's sign-in screen with its five user roles. All data in the prototype is simulated, and in these screenshots the names of people and of other companies are replaced by neutral labels.",
    },
    gallery: [
      {
        src: "/work/gloe-zeitz-platform-market.webp",
        alt: "Market and climate signals screen of the prototype, with one card per product",
        width: 1440,
        height: 900,
        caption: "Market signals: supply, weather and price signals per product, set against the cost of the stock on hand. Simulated data.",
      },
      {
        src: "/work/gloe-zeitz-platform-workflow.webp",
        alt: "Workflow screen of the prototype listing the day's priorities",
        width: 1440,
        height: 566,
        caption: "Workflow: the day's priorities, with AI-prepared order entries and e-mail drafts waiting for a person's approval. Simulated data.",
      },
      {
        src: "/work/gloe-zeitz-platform-containers.webp",
        alt: "Container schedule screen of the prototype with a timeline of arriving containers",
        width: 1440,
        height: 900,
        caption: "Container schedule: arriving containers and the free days each one has left at the port. Simulated data.",
      },
      {
        src: "/work/gloe-zeitz-platform-knowledge.webp",
        alt: "Knowledge base screen of the prototype with a knowledge graph and recent entries",
        width: 1440,
        height: 900,
        caption: "Knowledge base: the team's market observations and trading rules, which the AI advisor uses alongside the market data. Simulated data.",
      },
    ],
    outlook: {
      title: "What this could change in food trading",
      paragraphs: [
        "Importing preserved food is a trade of long lead times and narrow margins. A container ordered today arrives weeks later, and in the meantime a fishing quota, a wet harvest season, a freight rate or the dollar can move the price. The knowledge of how to read those signals sits largely in the heads of experienced traders, while much of the working day goes to retyping orders, chasing documents and watching containers.",
        "A platform like this one changes where that time and attention go. Supply and price signals arrive in one place and are set against the stock the company already holds, so a trader can see earlier when to buy, hold or reprice. Routine work such as order entry and document handling is prepared by AI and approved by a person. And what the team knows is recorded where colleagues and the AI advisor can use it, instead of leaving with the people who hold it.",
        "The project did not conclude that AI will replace the trader. Customers in this trade still value a phone call and a relationship that has lasted years. What could change is that a small importer works with the market overview and speed that used to take a much larger organisation, while people keep making the decisions.",
      ],
    },
  },
  {
    slug: "gorkem-atsal-clinic",
    title: "Dr. Görkem Atsal Clinic: from spreadsheets to one CRM",
    client: "Dr. Görkem Atsal Clinic",
    category: "Clinic",
    summary: "Ongoing work since November 2023 for a clinic in Istanbul: website, ads, CRM, sales process and IT support, and one system instead of many spreadsheets.",
    about: "Dr. Görkem Atsal Clinic is a facial plastic surgery clinic in Istanbul with patients from many countries. Webimot's founder, Sia Ahmadi, has worked with the clinic since November 2023, and the work is ongoing.",
    workDone: [
      {
        title: "Website",
        description: "Design, build, redesign and ongoing maintenance of the clinic's website and the landing pages behind its ads.",
      },
      {
        title: "Meta and Google Ads",
        description: "Set-up and management of the clinic's campaigns: structure, audiences, ad texts, landing pages and budget, adjusted to what brings real enquiries.",
      },
      {
        title: "CRM setup and support",
        description: "Set-up and support of the clinic's CRM, so new enquiries and their follow-up are kept in one place.",
      },
      {
        title: "Sales process",
        description: "A clear path from the first message to the consultation: who answers, what is asked, and when to follow up.",
      },
      {
        title: "IT support",
        description: "Help with the clinic's day-to-day IT.",
      },
      {
        title: "New custom CRM (in development)",
        description: "Sales, prices and patient information are being brought together in one system with clearer reporting.",
      },
      {
        title: "WhatsApp AI agent (in development)",
        description: "An assistant that will answer routine questions on WhatsApp and hand over to the clinic's team.",
      },
    ],
    services: ["Website", "Meta Ads", "Google Ads", "CRM setup and support", "Sales process", "IT support"],
    link: { href: "https://gorkematsal.com/", label: "Visit gorkematsal.com" },
    image: {
      src: "/work/gorkem-atsal-clinic-home-cropped.webp",
      alt: "Redesigned home page of the Dr. Görkem Atsal Clinic website, with a consultation form beside the headline",
      width: 1440,
      height: 772,
      caption: "The clinic's home page after the redesign. Screenshot from December 2026.",
    },
  },
  {
    // The slug is historical and kept so the URL keeps working.
    slug: "clinish-dental-clinic",
    title: "Clinish: website, social media, Meta ads and search setup",
    client: "Clinish",
    category: "Clinic",
    summary: "Engagement by Webimot's founder, Sia Ahmadi, for Clinish: website, social media, Meta Business Suite and Meta ads set-up, and Search Console optimisation.",
    cardSummary: "A new clinic's online presence set up end to end: the website, the social media and ad accounts, the first Meta ads, and search and analytics.",
    about: "Clinish is a clinic founded by Gorkem Atsal and Gulce Yavas. The engagement, delivered by Webimot's founder, Sia Ahmadi, established the clinic's online presence: the website, the social and advertising accounts, and the search and analytics tools behind them.",
    workDone: [
      {
        title: "Website",
        description: "Design and build of the Clinish website, including its structure, pages and content.",
      },
      {
        title: "Social media",
        description: "Social media support for the Clinish team: content direction and consistency between the profiles and the website.",
      },
      {
        title: "Meta Business Suite and Meta ads",
        description: "Set-up of Meta Business Suite, bringing the Facebook and Instagram accounts and the ad account under one login, and launch of Meta ads directing visitors to the website.",
      },
      {
        title: "Search and analytics",
        description: "Optimisation of the website using Google Search Console and Google Analytics: indexing checks, analysis of the searches that bring visitors and page adjustments based on the findings.",
      },
    ],
    services: ["Website development", "Social media support", "Meta Business Suite setup", "Meta ads", "Google Search Console", "Google Analytics"],
  },
  {
    slug: "webimot-whatsapp-ai",
    title: "Webimot WhatsApp AI: an AI agent for customer enquiries",
    client: "Webimot WhatsApp AI",
    category: "Product",
    summary: "Webimot's own product, designed and built by founder Sia Ahmadi: an AI agent on WhatsApp for small and local businesses and healthcare centers.",
    cardSummary: "Webimot's own product, designed and built by the founder: an AI agent that answers on WhatsApp, asks qualifying questions and hands over to a person.",
    about: "Webimot WhatsApp AI is Webimot's own product: an AI agent on WhatsApp for small and local businesses and healthcare centers. It was designed and built by Webimot's founder, Sia Ahmadi, and draws on several years of first-hand experience handling enquiries for private clinics. In healthcare it handles scheduling, reminders and routine questions, and passes anything medical to staff.",
    workDone: [
      {
        title: "WhatsApp AI agent",
        description: "Design of an AI agent that answers enquiries on WhatsApp, asks qualifying questions and hands qualified leads over to the business's own team, so that staff time goes to people who are ready to talk.",
      },
      {
        title: "Workflows and integrations",
        description: "Workflows built with n8n, the OpenAI API and the WhatsApp Cloud API: n8n orchestrates the steps, the OpenAI API generates the replies and the WhatsApp Cloud API sends and receives the messages.",
      },
      {
        title: "Product website",
        description: "Design and build of the product's website and landing page, now the WhatsApp AI page on webimot.com.",
      },
    ],
    services: ["WhatsApp AI agent", "n8n", "OpenAI API", "WhatsApp Cloud API", "Product website"],
    link: { href: "/products/whatsapp-ai", label: "See the WhatsApp AI page" },
  },
  {
    slug: "prime-hair",
    title: "Prime Hair: ads, website, SEO, sales and social media",
    client: "Prime Hair",
    category: "Clinic",
    summary: "Freelance engagement by Webimot's founder, Sia Ahmadi, for Prime Hair: Meta and Google ads, website and SEO, sales and patient enquiries, and social media.",
    cardSummary: "Freelance engagement for a service business: Meta and Google ads, the website and SEO, handling incoming leads, and social media.",
    about: "Prime Hair is a hair clinic. The engagement was delivered by Webimot's founder, Sia Ahmadi, on a freelance basis and covered the full path from the first ad a patient sees to the booked consultation.",
    workDone: [
      {
        title: "Meta and Google ads",
        description: "Set-up and management of the clinic's advertising campaigns on Meta (Facebook and Instagram) and Google. The scope covers campaign structure, audience targeting, ad copy and creatives, and budget allocation, with ongoing optimisation based on which ads generate enquiries.",
      },
      {
        title: "Website and SEO",
        description: "Development work on the clinic's website and its search engine optimisation. The scope covers page structure and content, page titles and descriptions, and ensuring the site is indexed and readable for search engines.",
      },
      {
        title: "Sales and patient enquiries",
        description: "Handling of incoming patient enquiries and the sales conversations that followed. The scope covers responding to new enquiries, answering treatment questions, following up with prospects and arranging consultations.",
      },
      {
        title: "Social media",
        description: "Planning and management of the clinic's social media. The scope covers the content plan, the posts themselves and keeping the clinic's profiles active and consistent.",
      },
    ],
    services: ["Meta Ads", "Google Ads", "Website", "SEO", "Sales and patient enquiries", "Social media"],
  },
  {
    slug: "msb-aesthetic",
    title: "MSB Aesthetic: ads, website, SEO, sales and social media",
    client: "MSB Aesthetic",
    category: "Clinic",
    summary: "Freelance engagement by Webimot's founder, Sia Ahmadi, for MSB Aesthetic: Meta and Google ads, website and SEO, sales and patient enquiries, and social media.",
    cardSummary: "Freelance engagement for a service business: Meta and Google ads, the website and SEO, handling incoming leads, and social media.",
    about: "MSB Aesthetic is a clinic. The engagement was delivered by Webimot's founder, Sia Ahmadi, on a freelance basis and covered the full path from the first ad a patient sees to the booked consultation.",
    workDone: [
      {
        title: "Meta and Google ads",
        description: "Set-up and management of the clinic's advertising campaigns on Meta (Facebook and Instagram) and Google. The scope covers campaign structure, audience targeting, ad copy and creatives, and budget allocation, with ongoing optimisation based on which ads generate enquiries.",
      },
      {
        title: "Website and SEO",
        description: "Development work on the clinic's website and its search engine optimisation. The scope covers page structure and content, page titles and descriptions, and ensuring the site is indexed and readable for search engines.",
      },
      {
        title: "Sales and patient enquiries",
        description: "Handling of incoming patient enquiries and the sales conversations that followed. The scope covers responding to new enquiries, answering treatment questions, following up with prospects and arranging consultations.",
      },
      {
        title: "Social media",
        description: "Planning and management of the clinic's social media. The scope covers the content plan, the posts themselves and keeping the clinic's profiles active and consistent.",
      },
    ],
    services: ["Meta Ads", "Google Ads", "Website", "SEO", "Sales and patient enquiries", "Social media"],
  },
  {
    slug: "estetizm",
    title: "Estetizm: ads, website, SEO, sales and social media",
    client: "Estetizm",
    category: "Clinic",
    summary: "Freelance engagement by Webimot's founder, Sia Ahmadi, for Estetizm: Meta and Google ads, website and SEO, sales and patient enquiries, and social media.",
    cardSummary: "Freelance engagement for a service business: Meta and Google ads, the website and SEO, handling incoming leads, and social media.",
    about: "Estetizm is a clinic owned by Ramazan Sabaz. The engagement was delivered by Webimot's founder, Sia Ahmadi, on a freelance basis and covered the full path from the first ad a patient sees to the booked consultation.",
    workDone: [
      {
        title: "Meta and Google ads",
        description: "Set-up and management of the clinic's advertising campaigns on Meta (Facebook and Instagram) and Google. The scope covers campaign structure, audience targeting, ad copy and creatives, and budget allocation, with ongoing optimisation based on which ads generate enquiries.",
      },
      {
        title: "Website and SEO",
        description: "Development work on the clinic's website and its search engine optimisation. The scope covers page structure and content, page titles and descriptions, and ensuring the site is indexed and readable for search engines.",
      },
      {
        title: "Sales and patient enquiries",
        description: "Handling of incoming patient enquiries and the sales conversations that followed. The scope covers responding to new enquiries, answering treatment questions, following up with prospects and arranging consultations.",
      },
      {
        title: "Social media",
        description: "Planning and management of the clinic's social media. The scope covers the content plan, the posts themselves and keeping the clinic's profiles active and consistent.",
      },
    ],
    services: ["Meta Ads", "Google Ads", "Website", "SEO", "Sales and patient enquiries", "Social media"],
  },
];
