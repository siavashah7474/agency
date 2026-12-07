interface ServiceData {
  title: string;
  tagline: string;
  metaDescription: string;
  what: string;
  why: string;
  benefits: string[];
  deliverables: string[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

// No prices, plan tiers, go-live dates or promised results in this file. Pricing and the
// timeline are quoted after the free AI audit; every service ends with the same cost answer.
const costFaq = {
  question: "What does it cost?",
  answer: "Pricing is quoted after the free AI audit. The audit shows which systems and services would actually save you time, and the quote covers only those, so you see the full cost before you decide. The audit itself is free and there is no obligation to go ahead.",
};

export const serviceData: Record<string, ServiceData> = {
  "whatsapp-ai-agent": {
    title: "WhatsApp AI Agent",
    tagline: "Every WhatsApp message answered right away, day or night",
    metaDescription: "WhatsApp AI agent for small and local businesses: answers enquiries day or night, asks your qualifying questions and books appointments into your calendar.",
    what: "The WhatsApp AI Agent answers the messages that arrive on your WhatsApp number, day or night. It replies to common questions, asks the qualifying questions you would ask, understands voice notes and books the appointment into your calendar. It connects to your calendar and CRM, and your team can take over any conversation.",
    why: "Customers message when it suits them, often after hours or while you are with someone else. A message that waits for a reply is easy to lose to another business. The AI agent answers right away, in the customer's language, and hands over to a person whenever one is needed.",
    benefits: [
      "Every enquiry answered, day or night",
      "Replies in 40+ languages",
      "Qualifying questions asked the way you would ask them",
      "Appointments booked straight into your calendar",
      "Your team can take over any conversation",
      "Less staff time spent on repeated questions",
      "Full conversation history in one place"
    ],
    deliverables: [
      "WhatsApp Business API set-up on your number",
      "AI agent set up around your services and common questions",
      "Voice notes transcribed and answered",
      "Qualifying questions and hand-over rules",
      "Calendar booking integration",
      "CRM integration (optional)",
      "Conversation dashboard",
      "Go-live support and handover training"
    ],
    process: [
      { title: "Free AI audit", description: "Our founder reviews how messages are answered today and sends a written plan and a quote" },
      { title: "Set-up", description: "We connect the WhatsApp Business API and define the conversation flows with you" },
      { title: "Training the AI", description: "The AI learns your services, your common questions and when to hand over" },
      { title: "Integration", description: "We connect your calendar, CRM and other tools" },
      { title: "Testing", description: "We test with realistic conversations before go-live" },
      { title: "Launch and handover", description: "Go-live support, training for your team and regular reviews afterwards" }
    ],
    faqs: [
      {
        question: "How long does setup take?",
        answer: "It depends on what the free AI audit finds. One WhatsApp number connected to your calendar is a smaller job than a build with CRM integrations. You get the timeline together with the quote, before you commit to anything."
      },
      {
        question: "What languages does the AI support?",
        answer: "The AI can reply in 40+ languages, including English, Turkish, Arabic, Russian, German and French."
      },
      {
        question: "Can the AI answer medical questions?",
        answer: "No. For healthcare centers the AI handles scheduling, reminders and routine questions. Anything medical goes to your staff, with the conversation so far, and the AI never diagnoses."
      },
      {
        question: "What happens if the AI doesn't understand something?",
        answer: "It asks a clarifying question first. If it still cannot help, it hands over to a person on your team with the full conversation history."
      },
      costFaq
    ]
  },
  "seo-blog-generator": {
    title: "SEO Blog AI",
    tagline: "Search-optimised articles written and published on a schedule",
    metaDescription: "AI blog system for small and local businesses: researches keywords, drafts search-optimised articles and publishes them on a schedule you approve.",
    what: "SEO Blog AI is a content system that drafts search-optimised articles for your website, based on your services, your area and the questions your customers search for. It handles keyword research, meta tags, internal links, scheduling and publishing. You can review every article before it goes live.",
    why: "Articles that answer customers' questions help people find you on Google, but writing them takes hours most small teams do not have. The system keeps your site publishing on a steady schedule without a content team.",
    benefits: [
      "Articles published on a steady schedule",
      "No manual writing or scheduling",
      "Keyword research built in",
      "Internal links between related articles",
      "Content in more than one language",
      "Review mode: nothing goes live without your approval",
      "Originality check on every article",
      "Traffic and rankings tracked for you"
    ],
    deliverables: [
      "AI content engine set up for your business",
      "RSS and source integration",
      "Keyword research",
      "Article templates for your services",
      "Publishing integration with your website",
      "Internal linking automation",
      "Meta tag optimisation",
      "Performance dashboard",
      "Monthly content calendar",
      "Handover training"
    ],
    process: [
      { title: "Research", description: "We research your services, your area, your competitors and the keywords worth targeting" },
      { title: "AI set-up", description: "We configure the article templates, the tone of voice and the SEO settings" },
      { title: "Sources", description: "We connect industry news sources and topic lists for article ideas" },
      { title: "Sample articles", description: "You review and approve sample articles" },
      { title: "Launch", description: "Publishing starts on the schedule you approved" },
      { title: "Optimisation", description: "We review performance every month and adjust the topics" }
    ],
    faqs: [
      {
        question: "Is the content original?",
        answer: "Yes. Every article is written by AI for your site and passes an originality check before it is published."
      },
      {
        question: "Can I review posts before publishing?",
        answer: "Yes. You choose between automatic publishing and review mode, where articles are saved as drafts for your approval."
      },
      {
        question: "How does the AI know what to write about?",
        answer: "It uses your services, the keywords we research, your content calendar and the sources we connect to choose topics your customers search for."
      },
      {
        question: "What about SEO optimisation?",
        answer: "Every article gets a target keyword, a meta description, a clear heading structure, internal links and a search-friendly URL."
      },
      {
        question: "Can I customise the writing style?",
        answer: "Yes. We set the AI up with your tone, style and brand voice, and you can adjust this at any time."
      },
      costFaq
    ]
  },
  "ai-ops-autopilot": {
    title: "AI Operations Autopilot",
    tagline: "Plan, coordinate and automate your internal operations",
    metaDescription: "AI agents for daily admin in small businesses: invoice reminders, HR checklists, meeting prep and recurring tasks handled in the tools you already use.",
    what: "AI Operations Autopilot is the part of the Operations system that takes over the repetitive admin your team does by hand every day. It sends invoice emails and payment reminders, runs HR onboarding checklists, schedules internal meetings and flags overdue tasks. It works inside the tools you already use, such as email, Google Workspace, Notion, Slack and HR platforms, and your team keeps every decision that needs a person.",
    why: "Teams lose hours every week to admin that follows a predictable pattern: chasing invoices, sending reminder emails, assigning recurring tasks, updating spreadsheets and escalating overdue items by hand. These tasks need consistency, not judgement. The AI agents handle them automatically, so your team can spend its time on customers.",
    benefits: [
      "Invoice emails and payment reminders sent automatically",
      "HR tasks automated: onboarding checklists, contract reminders, holiday tracking",
      "Internal tasks planned with priorities and deadlines",
      "Overdue items flagged to the right manager automatically",
      "Recurring admin done on schedule without manual work",
      "Meeting scheduling and agenda preparation automated",
      "Weekly internal status report written and sent automatically"
    ],
    deliverables: [
      "Operations review and workflow mapping",
      "Automated invoice email system with follow-up sequences",
      "HR automation workflows (onboarding, reminders, document collection)",
      "Internal task automation with priority scoring",
      "Escalation and notification system for overdue items",
      "Recurring task scheduler (daily, weekly, monthly)",
      "Meeting and planning automation (agendas, summaries, action items)",
      "Weekly internal report, written and distributed",
      "Integration with email, Slack, Notion, Google Workspace or equivalent",
      "Go-live support and handover training for your team"
    ],
    process: [
      { title: "Operations audit", description: "We map the recurring tasks your team does by hand: emails, reports, reminders, checklists and escalations. It starts with the free AI audit" },
      { title: "Workflow design", description: "We design an automation for each task: the trigger, the conditions and the action" },
      { title: "AI set-up", description: "We set the AI up to draft, send and track messages and tasks in your tone and with your templates" },
      { title: "Tool integration", description: "We connect your email, Slack, HR platform, project tools and accounting software" },
      { title: "Testing and handover", description: "We test every workflow with real scenarios and run it alongside your team before full handover" },
      { title: "Ongoing optimisation", description: "Regular reviews to add new automations as your operations change" }
    ],
    faqs: [
      {
        question: "What kinds of tasks can this automate?",
        answer: "Anything that follows a repeatable pattern: invoice emails, payment reminders, HR onboarding steps, contract renewal reminders, recurring meeting prep, internal status updates, task assignment and deadline escalations."
      },
      {
        question: "What tools does it integrate with?",
        answer: "Gmail, Outlook, Google Workspace, Slack, Notion, Trello, Asana, ClickUp, QuickBooks, Xero, HubSpot and most other business tools that offer an API or work with automation middleware."
      },
      {
        question: "Do we need to change how we currently work?",
        answer: "No. We build the automations around your existing tools and workflows. Your team keeps using the same platforms, and the AI handles the repetitive parts in the background."
      },
      {
        question: "How long does it take to set up?",
        answer: "It depends on what the free AI audit finds. A single invoice-reminder workflow is a much smaller job than automating finance, HR and operations together. You get the timeline together with the quote, before you commit to anything."
      },
      {
        question: "Can the AI handle different departments, such as finance, HR and operations?",
        answer: "Yes. We build workflows for each department. Finance gets invoice and payment automation, HR gets onboarding and compliance reminders, and operations gets task coordination and escalation workflows, all running side by side."
      },
      costFaq
    ]
  },
  "meta-ads": {
    title: "Meta Ads Management",
    tagline: "Facebook and Instagram ads, managed for you in your own ad account",
    metaDescription: "Meta Ads management for small and local businesses: Facebook and Instagram campaigns in your own ad account, with every new lead answered right away.",
    what: "We manage your Facebook and Instagram advertising: strategy, creatives, targeting, optimisation and reporting. Campaigns run in your own ad account, and new leads can go straight into the Capture system, so each one gets a reply right away.",
    why: "Meta's advertising platform is easy to get wrong. Without careful set-up and tracking, the budget goes on clicks that never become customers. We structure, test and optimise the campaigns continuously and measure them by booked appointments and jobs, not clicks.",
    benefits: [
      "Campaigns measured by bookings, not clicks",
      "Ad creatives and copy written for your business",
      "Audience research and local targeting",
      "Regular A/B testing",
      "Weekly report in plain language",
      "Retargeting campaigns",
      "Lead forms and click-to-WhatsApp ads",
      "Conversion tracking set-up"
    ],
    deliverables: [
      "Campaign strategy",
      "Audience research and targeting",
      "Ad creative design",
      "Ad copywriting",
      "Campaign set-up and launch",
      "Ongoing monitoring and optimisation",
      "A/B testing",
      "Weekly performance reports",
      "Regular review calls",
      "Conversion tracking set-up"
    ],
    process: [
      { title: "Strategy", description: "We look at your business, your area and your competitors and set the campaign goals" },
      { title: "Audience research", description: "We identify the customers you want more of and how to reach them on Facebook and Instagram" },
      { title: "Creative production", description: "We design the ads and write the copy" },
      { title: "Campaign launch", description: "We set up tracking and launch the campaigns in your own ad account" },
      { title: "Optimisation", description: "We monitor the campaigns and move budget to what brings bookings" },
      { title: "Review", description: "A weekly report and regular reviews of what to change next" }
    ],
    faqs: [
      {
        question: "How much should I spend on ads?",
        answer: "That depends on your area, your service and your goals. The ad spend is yours and is paid directly to Meta. Our management fee is separate and is quoted after the free AI audit."
      },
      {
        question: "How long until I see results?",
        answer: "Campaigns need time to gather data. The first weeks are a learning phase, and optimisation continues after that. Results depend on your area, your offer and your budget, and we do not promise a cost per lead."
      },
      {
        question: "Do you create ad visuals?",
        answer: "Yes. Ad creatives and copy are part of the service."
      },
      {
        question: "Can you target my local area?",
        answer: "Yes. Campaigns are targeted to the area you serve: a radius around your address, a city or a list of postcodes."
      },
      {
        question: "What if the ads don't perform?",
        answer: "We test and optimise continuously. If campaigns underperform, we revise the strategy, creatives and targeting and tell you plainly what we are changing and why."
      },
      costFaq
    ]
  },
  "google-ads": {
    title: "Google Ads Management",
    tagline: "Search ads for people already looking for what you offer",
    metaDescription: "Google Ads management for small and local businesses: search campaigns for people already looking for what you offer, tracked to the booking.",
    what: "We manage your Google Ads: keyword research, campaign structure, ad copy, tracking and optimisation. Campaigns run in your own ad account and put your business in front of people who are searching for your service in your area.",
    why: "Your potential customers are searching on Google right now. Google Ads shows your business at the moment they are looking. We build the campaigns around searches with buying intent and set up conversion tracking, so you can see which campaigns bring booked appointments and jobs.",
    benefits: [
      "Visible on Google for the searches that matter to you",
      "You pay for clicks, not for impressions",
      "Keyword targeting by buying intent",
      "Location targeting: radius, city or postcode",
      "Remarketing to past visitors",
      "Conversion tracking to the booking",
      "Ongoing bid and keyword optimisation",
      "Weekly report in plain language"
    ],
    deliverables: [
      "Keyword research",
      "Competitor analysis",
      "Ad copywriting (several variants)",
      "Landing page recommendations",
      "Campaign structure and set-up",
      "Conversion tracking",
      "Ongoing bid optimisation",
      "Quality Score improvements",
      "Weekly performance reports",
      "Regular review calls"
    ],
    process: [
      { title: "Keyword research", description: "We find the searches with buying intent that your customers make" },
      { title: "Campaign structure", description: "We build campaigns and ad groups by service and area" },
      { title: "Ad creation", description: "We write the ads for each service" },
      { title: "Tracking set-up", description: "We set up conversion tracking and analytics" },
      { title: "Launch and monitor", description: "We go live in your own ad account and watch performance closely" },
      { title: "Optimise", description: "We keep testing and move budget to what brings bookings" }
    ],
    faqs: [
      {
        question: "How much should I spend on Google Ads?",
        answer: "That depends on your area, your service and your goals. The ad spend is yours and is paid directly to Google. Our management fee is separate and is quoted after the free AI audit."
      },
      {
        question: "What's the difference between Search and Display?",
        answer: "Search ads appear when people search for your keywords. Display ads show on websites across Google's network. We usually recommend starting with Search, because those people are already looking."
      },
      {
        question: "How do you measure success?",
        answer: "We track clicks, leads, bookings and the cost of each. We measure campaigns by booked appointments and jobs, not clicks."
      },
      {
        question: "Can you promise results?",
        answer: "No. Results depend on your area, your offer, your budget and your competitors. We tell you plainly what the numbers show and what we are changing."
      },
      {
        question: "Do I need a landing page?",
        answer: "A landing page that matches the ad helps. We review your existing pages and tell you what each one needs before launch."
      },
      costFaq
    ]
  },
  "website-development": {
    title: "Website Development",
    tagline: "Fast, clear websites that turn visitors into enquiries",
    metaDescription: "Websites for small and local businesses, healthcare centers and real estate agencies: fast, mobile-ready and built so visitors call, message or book.",
    what: "We build modern, responsive websites for small and local businesses. Each site loads fast, works on every device, is structured for search engines and makes it easy for a visitor to call, message or book. We build anything from a single landing page to a full multi-page site.",
    why: "Your website is often the first impression a customer has of your business. A slow, outdated or confusing site sends them elsewhere. We design every page around the next step you want the visitor to take. Website chat and contact forms can be connected to the Capture system, so every enquiry gets a reply right away.",
    benefits: [
      "Professional, modern design",
      "Mobile-responsive on all devices",
      "Fast loading on mobile and desktop",
      "SEO-ready structure",
      "A clear next step on every page",
      "Easy content management",
      "Security and SSL included",
      "Analytics integration"
    ],
    deliverables: [
      "Custom website design mockups",
      "Responsive development",
      "Content management system",
      "Contact forms",
      "Google Analytics set-up",
      "SEO optimisation",
      "SSL certificate",
      "Go-live support",
      "Handover training for your team",
      "Source code and assets"
    ],
    process: [
      { title: "Discovery", description: "We learn about your business, your goals and your customers" },
      { title: "Design", description: "We create custom mockups for your approval" },
      { title: "Development", description: "We build the site with clean, modern code" },
      { title: "Content", description: "We add the content, images and copy" },
      { title: "Testing", description: "We test on all devices and browsers" },
      { title: "Launch", description: "We put the site live and train your team" }
    ],
    faqs: [
      {
        question: "How long does it take?",
        answer: "It depends on the size of the site: a single landing page is a much smaller job than a full multi-page site. You get the timeline together with the quote, before you commit to anything."
      },
      {
        question: "Can I update the website myself?",
        answer: "Yes. The site comes with a content management system, and we train you so you can make updates yourself."
      },
      {
        question: "Is hosting included?",
        answer: "Hosting is separate. We can recommend reliable providers or manage hosting for you. If you want us to manage it, that is included in the quote."
      },
      {
        question: "Will my website be mobile-friendly?",
        answer: "Yes. Every website is fully responsive and optimised for mobile devices."
      },
      {
        question: "What if I need changes after launch?",
        answer: "Every launch includes go-live support and handover training. Ongoing changes and maintenance can be included in the quote."
      },
      costFaq
    ]
  },
  "seo": {
    title: "SEO Services",
    tagline: "Be found on Google by customers in your area",
    metaDescription: "SEO for small and local businesses: technical fixes, on-page work, content and local SEO, including your Google Business Profile, with monthly reports.",
    what: "Search engine optimisation for your website: technical SEO, on-page optimisation, content, link building and local SEO. The work is aimed at the searches your customers actually make, such as your service plus your town.",
    why: "Most people do not look past the first page of search results. If your business is not there, many potential customers will not find you. SEO work is aimed at better visibility for the searches that matter and less dependence on paid advertising. It takes time, and nobody can promise a position.",
    benefits: [
      "Work aimed at the searches your customers make",
      "Technical problems found and fixed",
      "Pages and content improved for search and for readers",
      "Local SEO, including your Google Business Profile",
      "Links built from relevant websites",
      "Monthly ranking and traffic reports",
      "Less dependence on paid advertising over time",
      "A better experience for visitors"
    ],
    deliverables: [
      "SEO audit",
      "Keyword research and strategy",
      "Technical SEO fixes",
      "On-page optimisation",
      "Content optimisation",
      "Link building",
      "Local SEO (if applicable)",
      "Monthly ranking reports",
      "Traffic and conversion analytics",
      "Ongoing optimisation"
    ],
    process: [
      { title: "Audit", description: "We analyse your current search performance and find the opportunities" },
      { title: "Strategy", description: "We write an SEO plan for your business and your area" },
      { title: "Technical SEO", description: "We fix the technical issues that hold your pages back" },
      { title: "On-page", description: "We optimise pages, content and metadata" },
      { title: "Link building", description: "We build links from relevant, trustworthy websites" },
      { title: "Monitor and refine", description: "We track rankings and keep adjusting" }
    ],
    faqs: [
      {
        question: "How long until I see results?",
        answer: "SEO is long-term work. It usually takes a few months before changes show in rankings, and longer for competitive keywords. Timelines depend on your market and your starting point."
      },
      {
        question: "Can you promise a number 1 ranking?",
        answer: "No. Nobody controls Google's rankings, and we do not promise positions. We work on your overall visibility and on bringing in qualified visitors."
      },
      {
        question: "What's the difference between local and national SEO?",
        answer: "Local SEO targets customers in a specific area, for example through your Google Business Profile. National SEO targets broader keywords across a country or internationally."
      },
      {
        question: "Do you create content?",
        answer: "Yes. We can optimise your existing content or write new content as part of the plan."
      },
      {
        question: "What if my rankings drop?",
        answer: "Rankings move naturally. We monitor them and respond to any significant change with adjustments."
      },
      costFaq
    ]
  },
  "content-creation": {
    title: "Social Media Content Creation",
    tagline: "Regular, on-brand posts without the daily work",
    metaDescription: "Social media content for small and local businesses: strategy, graphics, copywriting and scheduling handled for you, with your approval before posting.",
    what: "We plan, create and schedule the content for your social media channels: posts, graphics, short videos and stories. You approve the content calendar before anything goes out, and we keep your profiles active and consistent.",
    why: "Customers check your social profiles before they call. A profile that has been quiet for months makes a business look closed. Creating content every week takes time most small teams do not have, so we take it over.",
    benefits: [
      "Professional content in your brand's style",
      "A consistent posting schedule",
      "Content built around what your customers ask",
      "Time back for your team",
      "Several platforms managed together",
      "Hashtag research",
      "Community management (optional)",
      "Monthly performance report"
    ],
    deliverables: [
      "Content strategy",
      "Monthly content calendar",
      "Posts on an agreed monthly schedule",
      "Custom graphics",
      "Copywriting",
      "Hashtag research",
      "Content scheduling",
      "Community management (optional)",
      "Monthly analytics reports",
      "Strategy adjustments"
    ],
    process: [
      { title: "Brand analysis", description: "We learn about your brand, your customers and your goals" },
      { title: "Strategy", description: "We set the content themes and the posting schedule" },
      { title: "Content creation", description: "We design the graphics and write the copy" },
      { title: "Approval", description: "You review and approve the content before it is scheduled" },
      { title: "Scheduling", description: "We schedule the posts for the times your audience is online" },
      { title: "Management", description: "We monitor performance and adjust the plan" }
    ],
    faqs: [
      {
        question: "What platforms do you manage?",
        answer: "Instagram, Facebook, LinkedIn, Twitter/X, TikTok and YouTube. We agree with you which ones are worth your time."
      },
      {
        question: "Can I review content before posting?",
        answer: "Yes. You get the content calendar for approval before anything is scheduled."
      },
      {
        question: "Do you respond to comments?",
        answer: "If you want us to. Community management is optional and is included in the quote when you ask for it."
      },
      {
        question: "What about video content?",
        answer: "Video editing and video production can be part of the service. Tell us what you need and it is included in the quote."
      },
      {
        question: "How do you measure success?",
        answer: "We track engagement rate, follower growth, reach and website clicks. A monthly report shows all the key metrics."
      },
      costFaq
    ]
  },
  "branding": {
    title: "Branding & Identity",
    tagline: "A clear, consistent brand your customers recognise",
    metaDescription: "Brand identity design for small and local businesses: logo, colour palette, typography and brand guidelines that keep your business consistent everywhere.",
    what: "Complete brand identity development: logo design, colour palette, typography, brand guidelines and visual assets. You get a consistent, professional brand that fits your customers and sets you apart from competitors.",
    why: "Your brand is more than a logo. It is how customers see your business, from the sign on your door to your website and your WhatsApp profile. A clear, consistent brand builds trust and makes your marketing easier to recognise.",
    benefits: [
      "Professional, memorable brand identity",
      "A clear difference from competitors",
      "A brand that builds customer trust",
      "The same look on every channel",
      "Clear positioning",
      "Marketing clarity",
      "A visual system that grows with you",
      "Brand guidelines for consistency"
    ],
    deliverables: [
      "Brand strategy session",
      "Logo design (3 concepts)",
      "Colour palette",
      "Typography system",
      "Brand guidelines document",
      "Business card design",
      "Letterhead and email signature",
      "Social media templates",
      "Source files (AI, PNG, SVG)",
      "Usage guidelines"
    ],
    process: [
      { title: "Discovery", description: "We learn about your business, your values and your customers" },
      { title: "Research", description: "We analyse competitors and market positioning" },
      { title: "Concepts", description: "We create several logo and brand concepts" },
      { title: "Refinement", description: "We refine the chosen concept based on your feedback" },
      { title: "System development", description: "We develop the complete visual identity system" },
      { title: "Guidelines", description: "We write the brand guidelines" }
    ],
    faqs: [
      {
        question: "How long does branding take?",
        answer: "It depends on the scope: a logo and colour palette is a smaller job than a full identity with guidelines and templates. You get the timeline together with the quote, before you commit to anything."
      },
      {
        question: "What if I don't like the designs?",
        answer: "The process includes revision rounds, and we work closely with you until the result is right."
      },
      {
        question: "Do I own the brand files?",
        answer: "Yes. You receive all source files and full ownership of your brand assets."
      },
      {
        question: "Can you refresh my existing brand?",
        answer: "Yes. We can modernise your existing brand while keeping it recognisable, or create a completely new identity."
      },
      {
        question: "What about trademark?",
        answer: "We design unique logos and check basic availability, but trademark registration is separate and handled by legal professionals."
      },
      costFaq
    ]
  },
  "funnel-automation": {
    title: "Funnel Automation",
    tagline: "A clear path from first click to booked customer",
    metaDescription: "Sales funnel automation for small and local businesses: landing pages, follow-up sequences and CRM workflows that take a lead from first click to booking.",
    what: "Complete sales funnel development and automation. We build the landing pages, the email sequences and the automation workflows that take a prospect from the first click to a booked appointment or a purchase. CRM, email marketing and payment integrations are included.",
    why: "Most website visitors leave without taking action, and many businesses have no follow-up for the ones who do. An automated funnel makes sure every lead gets a reply and a follow-up across WhatsApp, email and SMS until they book or opt out, day or night.",
    benefits: [
      "A clear path from first click to purchase",
      "Automated follow-up sequences",
      "No lead forgotten after the first message",
      "Better lead qualification",
      "A sales process that does not depend on memory",
      "Detailed conversion tracking"
    ],
    deliverables: [
      "Funnel strategy and mapping",
      "Landing page design and development",
      "Email sequence copywriting (5-10 emails)",
      "Thank you and confirmation pages",
      "CRM integration",
      "Email marketing set-up",
      "Payment integration",
      "Analytics and tracking",
      "A/B testing set-up",
      "Optimisation after launch"
    ],
    process: [
      { title: "Strategy", description: "We map your customer journey and the funnel stages" },
      { title: "Landing pages", description: "We design and build the landing pages" },
      { title: "Email sequences", description: "We write the email sequences for each stage" },
      { title: "Integration", description: "We connect CRM, email, payment and other tools" },
      { title: "Testing", description: "We test the whole funnel and fix any issues" },
      { title: "Optimise", description: "We launch and optimise based on conversion data" }
    ],
    faqs: [
      {
        question: "What platforms do you build funnels on?",
        answer: "We work with most major platforms, including ClickFunnels, Unbounce and WordPress, and with custom builds, depending on your needs."
      },
      {
        question: "Do you write the email copy?",
        answer: "Yes. Writing the emails is part of the service."
      },
      {
        question: "Can you integrate with my CRM?",
        answer: "Yes. We integrate with HubSpot, Salesforce, Pipedrive and other major CRMs."
      },
      {
        question: "How long until I see results?",
        answer: "The funnel starts collecting data as soon as it launches, and we keep optimising as that data comes in. Results depend on your traffic and your offer."
      },
      {
        question: "What if my funnel doesn't convert?",
        answer: "Optimisation after launch is part of the work. We review the data with you, find where people drop off and change the pages and emails accordingly."
      },
      costFaq
    ]
  },
  "reputation-management": {
    title: "Reputation Management",
    tagline: "Every review monitored, answered and followed up",
    metaDescription: "Online reputation management for small and local businesses: reviews monitored and answered on Google and other sites, and customers asked for reviews.",
    what: "Online reputation monitoring and management. We track what is said about your business on review sites, social media and the web, reply to reviews, deal with negative feedback and ask your customers to leave a review. It fits with the Capture system, where we manage your Google Business Profile so the reviews and messages that arrive through Google get a reply.",
    why: "People read online reviews before they choose a business, and an unanswered negative review can put them off. Our reputation management is designed to make your online presence reflect the quality of your service.",
    benefits: [
      "Every review monitored and answered",
      "Review requests sent to your customers automatically",
      "Quick response to negative feedback",
      "Replies written in your tone of voice",
      "Google Business Profile reviews included",
      "One monthly report on ratings and reviews",
      "A plan ready for a serious complaint",
      "Fake or policy-breaking reviews reported"
    ],
    deliverables: [
      "Reputation audit",
      "Review monitoring set-up",
      "Review response templates",
      "Monthly review requests",
      "Negative review management",
      "Social media monitoring",
      "Monthly reputation reports",
      "Crisis management plan",
      "Review request campaigns",
      "Ongoing optimisation"
    ],
    process: [
      { title: "Audit", description: "We analyse your current online reputation on every platform" },
      { title: "Strategy", description: "We write a plan to answer reviews and collect new ones" },
      { title: "Monitoring", description: "We set up automated monitoring of the review sites" },
      { title: "Response", description: "We reply professionally to every review" },
      { title: "Review requests", description: "We set up a system that asks your customers for reviews" },
      { title: "Maintenance", description: "Ongoing monitoring and reporting" }
    ],
    faqs: [
      {
        question: "Can you remove negative reviews?",
        answer: "We cannot remove genuine reviews. We can help you address the concern, reply professionally and, in some cases, request removal of fake or policy-breaking reviews."
      },
      {
        question: "How do you collect new reviews?",
        answer: "We set up automated email and SMS messages that ask your customers to leave a review, with a direct link and a follow-up reminder."
      },
      {
        question: "What platforms do you monitor?",
        answer: "Google, Facebook, Yelp, TripAdvisor, Trustpilot and the review sites specific to your industry."
      },
      {
        question: "Do you respond to reviews?",
        answer: "Yes. We reply to every review, positive and negative, in your tone of voice."
      },
      {
        question: "How long until my rating improves?",
        answer: "It varies. Ratings move as new reviews come in, so it depends on how many customers you serve and how many respond to review requests."
      },
      costFaq
    ]
  },
  "shopify-ecommerce-automation": {
    title: "Shopify & eCommerce Automation",
    tagline: "Product research, stock, pricing and order follow-up, automated",
    metaDescription: "Shopify and eCommerce automation for small online shops: product research, stock rules, pricing, abandoned-cart follow-up and order routing handled by AI.",
    what: "We build AI automation for Shopify and other eCommerce stores: product research, inventory, pricing, email flows and fulfilment. Whether you are launching a new shop or running an existing one, the routine work is handled automatically and you keep the decisions.",
    why: "Many shop owners spend most of their time on tasks a machine could do: restocking, writing product descriptions, chasing abandoned carts and watching competitor prices. Our automations take those tasks over, so you get time back while the shop keeps running day and night.",
    benefits: [
      "AI product research that flags products with rising demand",
      "Inventory rules that trigger a reorder before you run out",
      "Pricing that adjusts to competitor data",
      "Abandoned-cart flows that follow up with shoppers automatically",
      "Product descriptions drafted in bulk by AI",
      "Supplier sourcing with margin analysis built in",
      "Order routing and fulfilment without manual input",
      "A weekly revenue report in your inbox"
    ],
    deliverables: [
      "AI product research system (trend, competition and margin analysis)",
      "Shopify store audit and conversion review",
      "Inventory automation with reorder rules",
      "Dynamic pricing with competitor tracking",
      "Abandoned-cart and post-purchase email and SMS flows",
      "Bulk AI product description generator",
      "Supplier sourcing workflow with margin calculator",
      "Order fulfilment and dropshipping automation",
      "Customer review collection automation",
      "Weekly revenue and performance dashboard"
    ],
    process: [
      { title: "Store audit", description: "We review your store, find where sales are lost and list the automations worth building first" },
      { title: "Product research set-up", description: "We set up AI tools that scan trending products on TikTok, Amazon, AliExpress and competitor stores every day" },
      { title: "Automation build", description: "We set up the inventory rules, pricing, email flows and order routing for your shop" },
      { title: "AI content engine", description: "We generate search-optimised product titles, descriptions and meta tags for your catalogue" },
      { title: "Launch and test", description: "Everything goes live, we test the edge cases and monitor closely after launch" },
      { title: "Review", description: "Monthly reviews, new automations as you grow, and adjustments to ad feeds and product mix" }
    ],
    faqs: [
      {
        question: "Does this work for dropshipping stores?",
        answer: "Yes. Dropshipping stores are a good fit for the product research and order routing automations. We connect to your suppliers and automate the fulfilment chain."
      },
      {
        question: "How does the AI find products?",
        answer: "It monitors trending hashtags, TikTok ads, Amazon bestseller movements, AliExpress order volumes and competitor store updates every day. Products with rising demand and low competition are shown to you with a margin analysis. You decide what to sell."
      },
      {
        question: "What platforms do you support?",
        answer: "We work mainly with Shopify and Shopify Plus, and also with WooCommerce and custom stores."
      },
      {
        question: "Can you help with existing stores or only new ones?",
        answer: "Both. For an existing store we review what works, fix what blocks sales and add automations on top. For a new store we set up the right foundation from the start."
      },
      {
        question: "How long before I see results?",
        answer: "Abandoned-cart flows and email sequences start running as soon as they go live. Product research and pricing automation take longer to show an effect. Results depend on your traffic, products and margins."
      },
      {
        question: "Do I need to know how to code?",
        answer: "No. We handle the technical set-up. You get a dashboard and weekly reports."
      },
      costFaq
    ]
  }
};
