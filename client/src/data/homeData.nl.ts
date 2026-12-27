import type { DemoTopic, PileItem, Workflow } from "./homeData";
import type * as en from "./homeData";

// Dutch twin of homeData.ts. Change both together. Same rule: only confirmed facts, and every
// workflow, chat and office task is a made-up example that the page labels as one.

type Same<T> = T extends string ? string : T extends number ? number : T extends readonly (infer U)[] ? Same<U>[] : { [K in keyof T]: Same<T[K]> };

export const HERO: Same<typeof en.HERO> = {
  line1: "Bouwen aan het",
  line2: "slimme bedrijf.",
  support: "Minder handwerk. Meer groei.",
  text: "Wij helpen groeiende bedrijven om hun systemen te koppelen, terugkerend werk te automatiseren en klanten beter te helpen, met digitalisering en slimme AI-oplossingen.",
};

export const WORKFLOWS: Workflow[] = [
  {
    id: "message",
    tab: "Een klantbericht",
    steps: [
      { place: "WhatsApp", title: "21:47", blocks: [{ t: "bubble", side: "in", text: "Hoi, kan ik deze week nog langskomen?" }], caption: "Een klant stuurt 's avonds een bericht. Uw team is al naar huis." },
      { place: "Antwoord", title: "21:47", blocks: [{ t: "bubble", side: "out", text: "Ja. Donderdag 10:30 of vrijdag 14:00?" }], caption: "De assistent antwoordt met uw eigen informatie en uw vrije tijden." },
      { place: "Agenda", title: "Ingepland", blocks: [{ t: "row", label: "Donderdag", value: "10:30" }, { t: "row", label: "Eerste bezoek", value: "Nieuw" }], caption: "De klant kiest een tijd. De afspraak staat in uw agenda." },
      { place: "Uw team", title: "08:00", blocks: [{ t: "row", label: "Ingepland", value: "1" }, { t: "row", label: "Terugbellen", value: "2" }], caption: "'s Ochtends ziet uw team wat er gebeurde en wie een mens nodig heeft." },
    ],
  },
  {
    id: "invoice",
    tab: "Een inkoopfactuur",
    steps: [
      { place: "E-mail", title: "Factuur", blocks: [{ t: "text", text: "factuur-2044.pdf" }, { t: "text", text: "Van: een leverancier" }], caption: "Een factuur komt binnen als pdf. Normaal typt iemand die over." },
      { place: "Uitlezen", title: "Gevonden", blocks: [{ t: "row", label: "Bedrag", value: "€ 1.280" }, { t: "row", label: "Vervalt", value: "14 feb" }], caption: "Het systeem leest de leverancier, het bedrag en de datum." },
      { place: "Controle", title: "Klopt het?", blocks: [{ t: "row", label: "Order", value: "Klopt" }, { t: "button", text: "Goedkeuren" }], caption: "Een medewerker kijkt er één keer naar en keurt goed." },
      { place: "Rapport", title: "Bijgewerkt", blocks: [{ t: "row", label: "Te betalen", value: "€ 4.910" }, { t: "row", label: "Deze week", value: "3" }], caption: "De factuur staat in uw administratie en het rapport klopt meteen." },
    ],
  },
  {
    id: "review",
    tab: "Een nieuwe review",
    steps: [
      { place: "Google", title: "Nieuwe review", blocks: [{ t: "stars", n: 2 }, { t: "text", text: "Vriendelijk, maar ik wachtte 40 minuten." }], caption: "Een klant schrijft een review die een antwoord verdient." },
      { place: "Concept", title: "Antwoord klaar", blocks: [{ t: "text", text: "Dank u voor uw eerlijke reactie. U wachtte te lang." }], caption: "Er staat een net antwoord klaar, in uw eigen toon." },
      { place: "U", title: "Uw akkoord", blocks: [{ t: "text", text: "Zonder u gaat er niets online." }, { t: "button", text: "Goedkeuren" }], caption: "U past het aan of keurt het goed. Er gaat niets vanzelf de deur uit." },
      { place: "Opvolging", title: "Heeft een eigenaar", blocks: [{ t: "row", label: "Planning", value: "Anna" }, { t: "row", label: "Voor", value: "Vrijdag" }], caption: "De klacht gaat naar een collega, zodat ook de oorzaak wordt opgelost." },
    ],
  },
];

export const PROOF: Same<typeof en.PROOF> = {
  title: "U werkt met de persoon die het bouwt.",
  text: "Sia Ahmadi leidt Webimot. Geen accountmanagers en geen overdrachten: wie uw werk bekijkt, bouwt ook het systeem en traint uw team.",
  facts: [
    { head: "Sinds november 2023", text: "Werkt met een privékliniek in Istanbul aan de website, advertenties, het CRM en de planning van patiënten." },
    { head: "Eén jaar, een team van zes", text: "Ontwierp een AI-platform met een Nederlandse voedingsimporteur. Medewerkers testten het prototype." },
    { head: "Twee masterdiploma's", text: "Consultancy and Entrepreneurship, en Information Technology." },
    { head: "Kent de verkoop in klinieken", text: "Sinds 2021 werkzaam in sales en marketing, dus de kant van de klant komt eerst." },
  ],
};

export const PILE: Omit<Same<typeof en.PILE>, "items"> & { items: PileItem[] } = {
  before: "Zo stapelt werk zich op.",
  beforeText: "Hier een bericht, daar een spreadsheet. Niemand heeft het hele beeld.",
  after: "Dit is hetzelfde werk, in één systeem.",
  afterText: "Alles heeft een plek, een eigenaar en een volgende stap.",
  items: [
    { id: "chat", messy: { kind: "chat", head: "21:47", text: "Hallo? Zijn jullie zaterdag open?" }, tidy: { area: "Klanten", text: "Vraag zaterdag", state: "Beantwoord" } },
    { id: "sheet", messy: { kind: "sheet", head: "prijzen_def_v7.xlsx", text: "Welke is de laatste?" }, tidy: { area: "Prijzen", text: "Eén prijslijst", state: "Actueel" } },
    { id: "paper", messy: { kind: "paper", head: "Factuur 2044", text: "Overtypen voor vrijdag" }, tidy: { area: "Facturen", text: "Factuur 2044", state: "Goedkeuren" } },
    { id: "note", messy: { kind: "note", head: "Terugbellen!!", text: "Dhr. De Boer? Nummer?" }, tidy: { area: "Opvolging", text: "Bel dhr. De Boer", state: "Vandaag 10:00" } },
    { id: "review", messy: { kind: "review", head: "2 sterren", text: "Niemand reageerde op mijn bericht." }, tidy: { area: "Reviews", text: "Antwoord klaar", state: "Uw akkoord" } },
    { id: "mail", messy: { kind: "mail", head: "Re: Re: Re: order", text: "Heeft iemand dit ingevoerd?" }, tidy: { area: "Orders", text: "Order ingevoerd", state: "Klaar" } },
  ],
};

export const OFFERS: Same<typeof en.OFFERS> = {
  title: "Drie manieren om te beginnen",
  text: "Elk lost een probleem op dat u kunt aanwijzen. Kies het probleem dat u nu het meeste kost.",
  receptionist: {
    name: "AI Receptionist",
    line: "Uw receptie op WhatsApp, voor de uren dat u gesloten bent.",
    points: ["Antwoordt met uw eigen informatie, in de taal van uw klant", "Stelt de vragen die u zelf zou stellen", "Plant de afspraak in en volgt één keer op", "Geeft al het andere door aan een mens"],
    status: "Wordt nu getest bij een privékliniek.",
    cta: "Plan een demo",
    href: "/products/whatsapp-ai",
    night: {
      caption: "Voorbeeld van één nacht bij een verzonnen praktijk",
      from: "18:00, gesloten",
      to: "08:00, open",
      events: [
        { at: 5, time: "18:42", text: "Nieuwe patiënt, ingepland" },
        { at: 24, time: "21:21", text: "Vraag over parkeren, beantwoord" },
        { at: 46, time: "00:26", text: "Werd stil, één opvolging gepland" },
        { at: 69, time: "03:39", text: "Medische vraag, bewaard voor het team" },
        { at: 97, time: "08:00", text: "Ochtendlijst klaar" },
      ],
    },
  },
  automation: {
    name: "Bedrijfsautomatisering",
    line: "Orders, facturen en rapporten die niemand meer hoeft over te typen.",
    points: ["Eén proces tegelijk, samen met uw team in kaart gebracht", "Uw CRM, bestanden en e-mail gekoppeld", "Een mens keurt goed wat belangrijk is"],
    cta: "Laat uw proces zien",
    href: "/systems#ai-automation",
  },
  reputation: {
    name: "Reputation AI",
    line: "Elke review gezien, met een antwoord klaar voor uw akkoord.",
    points: ["Antwoorden in uw eigen toon", "Klachten krijgen een eigenaar", "Geen nepreviews en geen gekochte reviews"],
    status: "Demo beschikbaar met voorbeeldgegevens.",
    cta: "Vraag de demo aan",
    href: "/products/reputation-ai",
  },
};

export const DEMO: Omit<Same<typeof en.DEMO>, "topics"> & { topics: DemoTopic[] } = {
  title: "Stuur een gesloten praktijk een bericht.",
  text: "Het is 21:47. Kies een vraag en zie het antwoord, en wat het team de volgende ochtend vindt.",
  note: "Een voorbeeld met een verzonnen praktijk. De antwoorden zijn vooraf geschreven.",
  practice: "Voorbeeldpraktijk",
  greeting: "Goedenavond. Ik ben de AI-assistent van de praktijk. Het team is er weer om 08:00. Waarmee kan ik u helpen?",
  topics: [
    { id: "book", ask: "Kan ik deze week nog langskomen?", answer: "Ja. Voor een eerste bezoek heb ik donderdag 10:30 of vrijdag 14:00. Wat komt u het beste uit?", morning: { label: "Nieuwe patiënt", text: "Wil een eerste bezoek, donderdag 10:30 of vrijdag 14:00 aangeboden", tone: "done" } },
    { id: "price", ask: "Wat kost een behandeling?", answer: "Een eerste bezoek kost € 45. De prijs van een behandeling hangt af van wat de therapeut vindt. Wilt u een eerste bezoek plannen?", morning: { label: "Vraag over prijs", text: "Beantwoord uit de prijslijst", tone: "done" } },
    { id: "medical", ask: "Welke pijnstiller kan ik nemen?", answer: "Medisch advies kan ik niet geven. Ik geef uw vraag door aan het team, dat u na 08:00 belt. Is het dringend? Bel dan nu uw huisarts of de huisartsenpost.", morning: { label: "Eerst bellen", text: "Medische vraag, niet beantwoord door de assistent", tone: "person" } },
    { id: "move", ask: "Ik wil mijn afspraak verzetten.", answer: "Dat heb ik genoteerd. Het team regelt het morgenochtend met u. Welke dagen komen u uit?", morning: { label: "Terugbellen", text: "Bestaande patiënt wil een andere tijd", tone: "call" } },
  ],
};

export const OFFICE: Same<typeof en.OFFICE> = {
  title: "Wij bouwen niet alleen AI-systemen. Wij werken er zelf mee.",
  text: "Onderzoek, marketing, website en veiligheidscontroles van Webimot worden voorbereid door een team van elf AI-agents. Ze werken in één kantoor, geven werk aan elkaar door en wachten op een mens voordat er iets naar buiten gaat.",
  note: "Een demonstratie met verzonnen taken.",
  open: "Loop door het kantoor",
  close: "Terug naar de foto",
  story: [
    { agent: "research", who: "Nova, onderzoek", text: "Vindt een vraag die klanten vaak stellen." },
    { agent: "blog", who: "Quill, teksten", text: "Schrijft een duidelijk antwoord met bronnen." },
    { agent: "designer", who: "Iris, ontwerp", text: "Maakt het beeld dat erbij hoort." },
    { agent: "assistant", who: "Ava, coördinatie", text: "Zet het op de lijst van Sia en wacht op een ja." },
    { agent: "it", who: "Byte, veiligheid", text: "Controleert de pagina als die online staat." },
  ],
};

export const INDUSTRIES: Same<typeof en.INDUSTRIES> = {
  title: "Waar dit het eerst helpt",
  text: "Overal hetzelfde probleem: veel vragen, veel afspraken en weinig tijd om te antwoorden.",
  items: [
    { id: "clinics", name: "Medische praktijken en tandartsen", problem: "De telefoon gaat tijdens behandelingen, en berichten van 's avonds wachten tot de ochtend.", help: "Vragen beantwoord, eerste bezoeken ingepland en een ochtendlijst voor de balie. Nooit een diagnose of medisch advies." },
    { id: "aesthetic", name: "Esthetische klinieken en medisch reizen", problem: "Patiënten schrijven in veel talen en tijdzones, en kiezen de kliniek die het eerst antwoordt.", help: "Een eerste antwoord in de taal van de patiënt, de juiste vragen gesteld en één duidelijke route naar uw coördinator." },
    { id: "professional", name: "Zakelijke dienstverlening", problem: "Intake, documenten en herinneringen kosten uren die niemand kan factureren.", help: "Intakeformulieren, documenten en opvolging in één stroom, met een mens die goedkeurt." },
    { id: "realestate", name: "Makelaars", problem: "Aanvragen voor bezichtigingen komen overal binnen, en het snelste kantoor wint.", help: "Aanvragen op één plek, bezichtigingen ingepland en elke koper opgevolgd." },
    { id: "sme", name: "Groeiende bedrijven", problem: "Orders, voorraad en prijzen staan in spreadsheets en in de hoofden van mensen.", help: "Eén systeem voor het dagelijks werk, en rapporten die kloppen als u ze opent." },
  ],
};

export const METHOD: Same<typeof en.METHOD> = {
  title: "Zo verloopt een project",
  text: "Eén probleem tegelijk, met de mensen die het werk doen.",
  steps: [
    { name: "In kaart", text: "We kijken hoe het werk echt gaat, en wat het u kost." },
    { name: "Afspreken", text: "U krijgt één opdracht, één prijs en een duidelijk einde. Daarna beslist u." },
    { name: "Bouwen", text: "We bouwen het, koppelen het en testen het met uw eigen team." },
    { name: "Draaien", text: "We trainen iedereen, houden het in de gaten en laten elke maand zien wat het deed." },
  ],
};

export const FOUNDER: Same<typeof en.FOUNDER> = {
  title: "Sia Ahmadi, oprichter",
  text: "Voordat Webimot systemen bouwde, werkte Sia in sales en marketing voor privéklinieken. Daar bleek hoeveel tijd en hoeveel klanten een bedrijf verliest tussen het eerste bericht en de verkoop. Webimot maakt dat gat kleiner.",
};

export const PRICING: Same<typeof en.PRICING> = {
  title: "Wat het kost",
  text: "Geen onverwachte facturen. U ziet elk bedrag voordat u beslist.",
  steps: [
    { name: "De check", price: "Gratis", text: "Een gesprek, en een korte samenvatting op papier met uw 3 belangrijkste verbeteringen." },
    { name: "De opzet", price: "Eén vaste prijs", text: "Eenmalig. Opdracht, prijs en planning staan op papier voordat we beginnen." },
    { name: "Het beheer", price: "Eén vaste prijs per maand", text: "Vaste kosten, kleine aanpassingen en hulp, met duidelijke grenzen. Extra werk spreken we altijd eerst af." },
  ],
};

export const HOME_FAQS: Same<typeof en.HOME_FAQS> = [
  { question: "Met welk aanbod kan ik het beste beginnen?", answer: "Met het aanbod dat uw duurste probleem oplost. Weet u het niet zeker, dan geeft de gratis check u een antwoord op papier. Soms is dat antwoord een eenvoudiger hulpmiddel dan AI." },
  { question: "Praat de AI zonder toezicht met mijn klanten?", answer: "De AI werkt alleen met de informatie en regels die u geeft. Hij zegt dat hij een AI-assistent is, gokt niet, en geeft een vraag buiten zijn grenzen door aan uw team." },
  { question: "Is het veilig voor een kliniek?", answer: "De assistent beantwoordt alleen praktische vragen en plant afspraken. Hij geeft geen diagnose en geen behandeladvies. Voordat we beginnen, spreken we op papier af welke diensten uw gegevens verwerken en hoe lang ze bewaard blijven." },
  { question: "Moeten we onze huidige tools vervangen?", answer: "Niet standaard. We kijken eerst naar wat u heeft en houden wat goed werkt." },
  { question: "Wie doet het werk?", answer: "Sia Ahmadi, de oprichter van Webimot, is uw aanspreekpunt van het eerste gesprek tot de training van uw team." },
  { question: "Maakt u ook nog websites, SEO en advertenties?", answer: "Ja. Ze horen bij onze dienst Online groei en werken goed naast elk van de drie aanbiedingen." },
];

export const CLOSING: Same<typeof en.CLOSING> = {
  slogan: "Digitaliseren. Automatiseren. Groeien.",
  text: "Vertel ons wat te veel tijd kost. U krijgt een gesprek en een korte samenvatting op papier met uw 3 belangrijkste verbeteringen, gratis.",
};
