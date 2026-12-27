// Dutch version of digitalData.ts: same structure, same order, same facts. Change both together.
import type { DigitalService, MainCase, Product } from "./digitalData";

export const PROMISE = {
  headline: "Wij digitaliseren hoe uw bedrijf werkt",
  headlineAccent: "en automatiseren het daarna met AI.",
  subline:
    "Voor bedrijven met een team dat nog werkt met Excel, e-mail, WhatsApp en papier. Wij brengen in kaart hoe u werkt, maken er één duidelijk systeem van en gebruiken AI waar het echt tijd bespaart.",
};

export const OFFER = {
  name: "Gratis digitaliseringscheck",
  cta: "Vraag een gratis digitaliseringscheck aan",
  short: "Een gesprek en een korte samenvatting op papier met uw 3 belangrijkste verbeteringen.",
};

export const PROBLEMS = [
  { id: "data", title: "Uw gegevens staan overal", text: "Een deel in Excel, een deel in e-mail, een deel in WhatsApp." },
  { id: "typing", title: "Mensen typen alles dubbel", text: "Orders, facturen en formulieren worden met de hand ingevoerd." },
  { id: "reports", title: "U beslist op gevoel", text: "Er is geen duidelijk overzicht op het moment dat u het nodig heeft." },
  { id: "website", title: "Uw website loopt achter op uw bedrijf", text: "Hij is verouderd, of klanten kunnen u niet vinden." },
  { id: "ads", title: "U betaalt voor advertenties, maar ziet niet wat werkt", text: "Niemand weet welke advertenties klanten opleveren." },
  { id: "knowledge", title: "Kennis zit in de hoofden van mensen", text: "Is er iemand weg, dan ligt het werk stil." },
] as const;

export const SERVICES: DigitalService[] = [
  {
    id: "digital-systems",
    name: "Digitale systemen",
    menu: "CRM, databases, dashboards, interne tools",
    label: "CRM, databases, dashboards en interne tools",
    headline: "Eén plek voor uw klanten, orders en cijfers.",
    problem: "Gegevens verspreid over Excel, e-mail en WhatsApp",
    description:
      "Als iedereen een eigen lijst bijhoudt, heeft niemand het hele plaatje. Wij brengen uw gegevens samen in één systeem dat past bij hoe uw team werkt. Zo ziet iedereen dezelfde informatie.",
    outcomes: ["Eén juiste versie voor het hele team", "Minder zoeken, minder overtypen", "Rapporten die u opent wanneer u ze nodig heeft"],
    parts: [
      { name: "CRM", text: "Klanten, gesprekken en vervolgstappen op één plek." },
      { name: "Databases", text: "Van losse spreadsheets naar één geordende bron." },
      { name: "Dashboards", text: "De cijfers waarop u stuurt, op één scherm." },
      { name: "Interne tools", text: "Kleine tools op maat voor werk dat uw software niet dekt." },
    ],
  },
  {
    id: "ai-automation",
    name: "AI en automatisering",
    menu: "Documenten, invoer, rapporten, AI-agents",
    label: "Documenten, gegevensinvoer, rapporten, klantberichten en AI-agents",
    headline: "Minder typen en najagen voor uw team.",
    problem: "Papierwerk en invoer met de hand",
    description:
      "Als uw werk eenmaal in een duidelijk systeem loopt, kan een groot deel vanzelf gaan. Wij automatiseren het routinewerk en gebruiken AI waar het duidelijk tijd bespaart. Uw team controleert wat belangrijk is en blijft beslissen.",
    outcomes: ["Documenten gelezen en voor u ingevoerd", "Rapporten die zichzelf klaarzetten", "Vragen van klanten beantwoord, met een mens die kan overnemen"],
    parts: [
      { name: "Documenten en invoer", text: "Facturen, orders en formulieren gelezen en op de juiste plek gezet.", href: "/services/ai-ops-autopilot" },
      { name: "Rapporten", text: "Cijfers verzameld en samengevat op een vaste dag." },
      { name: "Klantberichten: AI Receptionist", text: "Een AI-assistent op uw eigen WhatsApp Business-nummer.", href: "/products/whatsapp-ai" },
      { name: "AI-agents", text: "Herinneringen, checklists en opvolging, op tijd gedaan.", href: "/services/ai-ops-autopilot" },
    ],
  },
  {
    id: "online-growth",
    name: "Online groei",
    menu: "Websites, SEO, advertenties, reviews",
    label: "Websites, SEO, Google Ads, Meta Ads en reviews",
    headline: "Gevonden worden, en zien wat klanten oplevert.",
    problem: "Een verouderde website en advertenties zonder duidelijk resultaat",
    description:
      "Uw website en advertenties moeten laten zien wat uw bedrijf kan en de juiste mensen aantrekken. Wij bouwen en beheren ze, en koppelen elke aanvraag aan de bron. Zo weet u waar uw geld werkt.",
    outcomes: ["Een website die past bij uw bedrijf", "Beter vindbaar in Google", "Duidelijk zicht op welke advertenties klanten opleveren"],
    parts: [
      { name: "Websites", text: "Snel, duidelijk en makkelijk bij te werken door uw team.", href: "/services/website-development" },
      { name: "SEO", text: "Pagina's die antwoord geven op wat uw klanten zoeken." },
      { name: "Google Ads", text: "Bereik mensen die al zoeken naar wat u aanbiedt.", href: "/services/google-ads" },
      { name: "Meta Ads", text: "Bereik de juiste mensen op Facebook en Instagram.", href: "/services/meta-ads" },
      { name: "Reviews: Reputation AI", text: "Al uw reviews in één inbox, met een antwoord klaar voor uw goedkeuring.", href: "/products/reputation-ai" },
    ],
  },
  {
    id: "digitalization-plan",
    name: "Digitaliseringsplan",
    menu: "Processen in kaart, bepalen wat eerst komt",
    label: "Uw processen in kaart brengen en bepalen wat eerst komt",
    headline: "Weet waar u begint, voordat u geld uitgeeft.",
    problem: "Te veel ideeën en geen duidelijke volgorde",
    description:
      "Weet u niet welk systeem u nodig heeft, of dat u AI nodig heeft? Wij kijken hoe het werk echt gaat, zoeken wat de meeste tijd of het meeste geld kost, en schrijven op wat eerst, daarna en later komt.",
    outcomes: ["Een duidelijk beeld van hoe het werk nu gaat", "De grootste lekken in tijd en geld benoemd", "Een plan in gewone taal waar uw team mee verder kan"],
    parts: [
      { name: "Proceskaart", text: "Wie doet wat, met welke tools, en waar loopt het vast." },
      { name: "Prioriteiten", text: "Wat eerst moet, en wat kan wachten." },
      { name: "Advies over tools", text: "Wat u houdt, wat u vervangt en wat u niet nodig heeft." },
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "whatsapp-ai",
    name: "AI Receptionist",
    menu: "Uw WhatsApp-receptie na sluitingstijd",
    headline: "Uw receptie, ook als u gesloten bent.",
    text: "Een AI-assistent op uw eigen WhatsApp Business-nummer. Hij antwoordt met uw informatie, plant afspraken in en draagt over aan uw team.",
    service: "ai-automation",
    href: "/products/whatsapp-ai",
  },
  {
    id: "reputation-ai",
    name: "Reputation AI",
    menu: "Een antwoordvoorstel voor elke review",
    headline: "Elke review gezien, met een antwoord klaar.",
    text: "Al uw reviews in één inbox. De AI schrijft een conceptantwoord, uw team keurt het goed en klachten krijgen een eigenaar.",
    service: "online-growth",
    href: "/products/reputation-ai",
  },
];

export const STEPS = [
  { name: "In kaart brengen", text: "We kijken hoe het werk echt gaat." },
  { name: "Kiezen", text: "We kiezen het probleem dat de meeste tijd of het meeste geld kost." },
  { name: "Bouwen", text: "We bouwen één systeem en testen het met uw team." },
  { name: "Verbeteren", text: "We trainen uw team, meten en zetten de volgende stap." },
];

export const MAIN_CASES: MainCase[] = [
  {
    slug: "gloe-zeitz-ai-platform",
    client: "Gloe & Zeitz",
    kind: "Voedingsimporteur, Nederland",
    relation: "Masterproject, Rotterdam Business School",
    image: { src: "/work/gloe-zeitz-platform-market.webp", alt: "Scherm met marktsignalen uit het prototype voor Gloe & Zeitz, met gesimuleerde gegevens" },
    problem: "Orders, containers, marktsignalen en handelskennis moesten op veel plekken worden gevolgd.",
    highlightsLabel: "Wat het prototype verandert",
    highlights: ["Orders uit e-mail staan klaar in plaats van overgetypt", "Alle containers en hun vrije dagen in één planning", "Wat handelaren weten wordt bewaard, niet alleen onthouden"],
    result: "Medewerkers van het bedrijf hebben het getest, en hun feedback bepaalde de eindversie.",
    progressLabel: "Status",
    progress: "Een prototype met gesimuleerde gegevens, gemaakt door een team van zes in één jaar. Het is niet in gebruik genomen.",
    changesTitle: "Van veel plekken naar één platform",
    changesLead: "Vier onderdelen van het dagelijks werk van een voedingsimporteur, en hoe elk daarvan werkt in het prototype.",
    beforeLabel: "Het dagelijks werk",
    nowLabel: "In het prototype",
    changes: [
      {
        area: "Orders en e-mail",
        before: "Orders komen binnen per e-mail. Iemand leest ze en typt ze over.",
        now: "Het platform leest de e-mail, zet de order klaar en maakt een conceptantwoord. Een medewerker controleert en keurt het goed voordat er iets wordt verstuurd.",
        image: { src: "/work/gloe-zeitz-platform-workflow.webp", alt: "Workflowscherm van het prototype met de prioriteiten van de dag", height: 566 },
      },
      {
        area: "Containers",
        before: "Elke container heeft een aantal vrije dagen in de haven. Iemand moet ze allemaal in de gaten houden.",
        now: "Eén planning toont elke container die aankomt en waarschuwt voordat de vrije dagen op zijn.",
        image: { src: "/work/gloe-zeitz-platform-containers.webp", alt: "Containerplanning van het prototype met een tijdlijn van aankomende containers", height: 900 },
      },
      {
        area: "Markt en prijzen",
        before: "Visquota, oogsten, weer, vracht en wisselkoersen bepalen samen de prijs, en komen elk uit een andere bron.",
        now: "Eén scherm per product zet deze signalen naast de kostprijs van de voorraad. Zo ziet een handelaar eerder wanneer kopen, wachten of een nieuwe prijs slim is.",
        image: { src: "/work/gloe-zeitz-platform-market.webp", alt: "Scherm met markt- en klimaatsignalen van het prototype, met een kaart per product", height: 900 },
      },
      {
        area: "Kennis",
        before: "In deze handel zit veel van wat een bedrijf weet in de hoofden van ervaren handelaren.",
        now: "Observaties en handelsregels staan op één plek waar iedereen kan zoeken. Een AI-adviseur gebruikt ze in zijn antwoorden.",
        image: { src: "/work/gloe-zeitz-platform-knowledge.webp", alt: "Kennisbank van het prototype met een kennisgraaf en recente notities", height: 900 },
      },
    ],
    processTitle: "Hoe het project verliep",
    process: [
      { title: "Onderzoek", text: "Deskresearch, interviews met de medewerkers en workshops met het bedrijf: waar kan AI helpen, en waar juist niet?" },
      { title: "Ontwerp en bouw", text: "Het team ontwierp het platform. Sia bouwde het interactieve prototype met vijf gebruikersrollen, van directeur tot logistiek." },
      { title: "Testen met de medewerkers", text: "De eigen mensen van het bedrijf werkten het prototype door. We vroegen of het nuttig en makkelijk was, en of ze het vertrouwden. Hun antwoorden veranderden de eindversie." },
    ],
    outcomeTitle: "Wat het bedrijf eraan heeft",
    outcome: [
      "Een duidelijk antwoord op waar AI kan helpen: beslissingen ondersteunen en administratie overnemen",
      "Een even duidelijk antwoord op waar niet: het contact met klanten blijft persoonlijk",
      "Een prototype waar het team doorheen kon klikken, zodat het idee niet langer alleen een plan op papier was",
    ],
    page: {
      title: "Gloe & Zeitz: prototype van een AI-platform voor een voedingsimporteur",
      category: "Voedingsimporteur",
      summary: "Masterproject van een jaar aan Rotterdam Business School met voedingsimporteur Gloe & Zeitz: een AI-platform, gebouwd als prototype en getest door het bedrijf.",
      aboutHeading: "Over het project",
      about: "Gloe & Zeitz B.V. is merkeigenaar en importeur van houdbare voedingsmiddelen in Barendrecht, bij Rotterdam. Het bedrijf was partner in een project van een jaar van de MSc Consultancy and Entrepreneurship aan Rotterdam Business School. De vraag was: welke kansen en bedreigingen brengt AI voor dit bedrijf? Sia Ahmadi, oprichter van Webimot, werkte in een team van zes en bouwde het interactieve prototype. Medewerkers van het bedrijf hebben het getest. Het prototype werkt met gesimuleerde gegevens, is niet gekoppeld aan de systemen van het bedrijf en is niet in gebruik genomen. Gloe & Zeitz was partner in dit studieproject, geen klant van Webimot.",
      services: ["Prototype van een AI-platform", "Marktinformatie", "Automatisering van workflows", "Kennisbank", "AI-adviseur", "Gebruikerstest"],
      outlook: {
        title: "Wat dit kan veranderen in de voedingshandel",
        paragraphs: [
          "De import van houdbare voeding is een handel met lange levertijden en kleine marges. Een container die u vandaag bestelt, komt pas weken later aan. In de tussentijd kan een visquotum, een natte oogst, een vrachttarief of de dollar de prijs veranderen. De kennis om die signalen te lezen zit vooral in de hoofden van ervaren handelaren, terwijl een groot deel van de werkdag opgaat aan orders overtypen, documenten najagen en containers volgen.",
          "Een platform als dit verandert waar die tijd en aandacht naartoe gaan. Signalen over aanbod en prijs komen op één plek binnen en staan naast de voorraad die er al is. Zo ziet een handelaar eerder wanneer hij beter kan kopen, wachten of de prijs aanpassen. Routinewerk zoals orders invoeren wordt klaargezet door AI en goedgekeurd door een mens. En wat het team weet, staat op een plek waar collega's en de AI-adviseur het kunnen gebruiken.",
          "De conclusie was niet dat AI de handelaar vervangt. Klanten in deze handel hechten nog steeds aan een telefoontje en een relatie van jaren. Wat wel kan veranderen, is dat een kleine importeur werkt met het overzicht en de snelheid waar vroeger een veel grotere organisatie voor nodig was, terwijl mensen blijven beslissen.",
        ],
      },
    },
  },
  {
    slug: "gorkem-atsal-clinic",
    client: "Dr. Görkem Atsal Clinic",
    kind: "Privékliniek, Istanbul",
    relation: "Klant van Sia sinds november 2023, lopend",
    image: { src: "/work/gorkem-atsal-clinic-home-cropped.webp", alt: "Homepage van de website van Dr. Görkem Atsal Clinic na het nieuwe ontwerp" },
    problem: "Toen Sia begon, ging alles met de hand. Verkoop, prijzen en patiëntgegevens stonden verspreid over spreadsheets.",
    highlightsLabel: "Wat er veranderde",
    highlights: ["Een CRM in plaats van losse lijsten", "Een betere website met formulieren, en advertenties die aanvragen opleveren", "Planning van patiënten die automatisch loopt"],
    result: "Nieuwe aanvragen en de planning van patiënten lopen nu via duidelijke systemen in plaats van met de hand.",
    progressLabel: "Nog bezig",
    progress: "Een duidelijkere salesfunnel en een nieuw CRM op maat met AI. Een WhatsApp AI-agent wordt getest.",
    changesTitle: "Wat er veranderde in de kliniek",
    changesLead: "In november 2023 ging alles met de hand. Sindsdien is het ene na het andere onderdeel verbeterd.",
    beforeLabel: "Eerst",
    nowLabel: "Nu",
    changes: [
      { area: "Nieuwe aanvragen", before: "Met de hand bijgehouden, in losse lijsten.", now: "Sia voegde een CRM toe. Elke aanvraag en de volgende stap staan nu op één plek.", status: "Working" },
      { area: "Planning van patiënten", before: "Afspraken en planning werden met de hand geregeld.", now: "Planning en organisatie voor patiënten lopen automatisch. Het team hoeft minder te regelen en te onthouden.", status: "Working" },
      { area: "Website", before: "Geen formulieren om een consult aan te vragen.", now: "Een betere website met formulieren, zodat een bezoeker meteen een aanvraag kan sturen.", status: "Working" },
      { area: "Google en Meta Ads", now: "Sia heeft de campagnes van de kliniek opgezet en beheert ze. Hij past ze aan op wat echte aanvragen oplevert.", status: "Working" },
      { area: "Salesadvies", now: "Nieuwe ideeën voor het salesteam: hoe u het gesprek begint, wanneer u opvolgt en hoe u meer mensen helpt beslissen.", status: "Working" },
      { area: "Salesfunnel", now: "Eén duidelijke route van het eerste bericht tot de deal, zodat het team ziet waar mensen afhaken.", status: "In development" },
      { area: "Verkoop, prijzen en patiëntgegevens", before: "Verspreid over spreadsheets.", now: "Een nieuw CRM met AI, gemaakt voor de manier waarop deze kliniek werkt, met duidelijkere rapporten.", status: "In development" },
      { area: "WhatsApp", now: "Een AI-agent die routinevragen beantwoordt en overdraagt aan het team.", status: "Being tested" },
    ],
    processTitle: "Hoe we samenwerken",
    process: [
      { title: "Eén aanspreekpunt voor alles", text: "Website, advertenties, CRM, salesproces en IT-ondersteuning komen van één persoon. Zo passen de onderdelen bij elkaar." },
      { title: "Stap voor stap", text: "Eén onderdeel tegelijk. Elke volgende stap bouwt voort op de vorige." },
    ],
    outcomeTitle: "",
    outcome: [],
    page: {
      title: "Dr. Görkem Atsal Clinic: van spreadsheets naar één CRM",
      category: "Kliniek",
      summary: "Lopend werk sinds november 2023 voor een kliniek in Istanbul: website, advertenties, CRM, salesproces en IT-ondersteuning, en één systeem in plaats van veel spreadsheets.",
      aboutHeading: "Over de klant",
      about: "Dr. Görkem Atsal Clinic is een kliniek voor plastische chirurgie van het gezicht in Istanbul, met patiënten uit veel landen. Sia Ahmadi, oprichter van Webimot, werkt sinds november 2023 met de kliniek. De samenwerking loopt nog.",
      services: ["Website", "Meta Ads", "Google Ads", "CRM: opzetten en ondersteunen", "Salesproces", "IT-ondersteuning"],
      linkLabel: "Bekijk gorkematsal.com",
    },
  },
];

export const EARLIER = {
  title: "Eerdere ervaring",
  text: "Voordat Webimot zich richtte op digitalisering, werkte Sia in sales en marketing voor privéklinieken. Daar leerde hij hoe een bedrijf tijd en klanten verliest tussen het eerste bericht en de verkoop.",
  items: [
    { name: "Clinish", text: "Afgerond project: website, social media, eerste Meta-advertenties en vindbaarheid voor een nieuwe kliniek." },
    { name: "Prime Hair", text: "Freelance: advertenties, website, SEO, social media en patiëntaanvragen." },
    { name: "MSB Aesthetic", text: "Freelance: advertenties, website, SEO, social media en patiëntaanvragen." },
    { name: "Estetizm", text: "Freelance: advertenties, website, SEO, social media en patiëntaanvragen." },
  ],
};

export const PROFILE = {
  title: "U werkt rechtstreeks met Sia Ahmadi, oprichter van Webimot.",
  text: "Sia werkt sinds 2021 in sales en marketing en heeft twee masterdiploma's: Consultancy and Entrepreneurship, en Information Technology. Hij begrijpt dus zowel uw bedrijf als de techniek.",
  facts: [
    "MSc Consultancy and Entrepreneurship, Rotterdam Business School (2026)",
    "MSc Information Technology, Azad University",
    "Gevestigd in Amsterdam, werkt op afstand",
    "Engels, Turks, Perzisch en Koerdisch, met basis Nederlands",
  ],
};

export const FAQS = [
  { question: "Wat betekent digitalisering voor mijn bedrijf?", answer: "Werk dat nu op papier, in Excel of in chats gebeurt, gaat naar één duidelijk systeem. Uw team ziet dezelfde informatie en typt minder." },
  { question: "Hebben we AI nodig?", answer: "Niet altijd. Vaak lost een goed systeem het grootste deel van het probleem al op. We gebruiken AI alleen waar het duidelijk tijd bespaart." },
  { question: "Moeten we onze huidige tools vervangen?", answer: "Niet standaard. We kijken eerst naar wat u heeft en houden wat goed werkt." },
  { question: "Wat krijg ik uit de gratis check?", answer: "Een gesprek en een korte samenvatting op papier met uw 3 belangrijkste verbeteringen. U beslist wat u ermee doet." },
  { question: "Wat kost het?", answer: "De check is gratis. Na de check krijgt u een prijs voor een eerste project. U ziet de volledige prijs voordat u beslist." },
  { question: "Wie doet het werk?", answer: "Sia Ahmadi, de oprichter van Webimot. Hij is uw aanspreekpunt, van het eerste gesprek tot de training van uw team." },
  { question: "Werkt u ook buiten Nederland?", answer: "Ja. We werken op afstand met bedrijven in Europa en de VS." },
];
