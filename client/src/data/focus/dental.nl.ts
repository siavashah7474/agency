import type { Fact } from "@/components/site/kit";

// The Dutch page for dental practices (/nl/ai-receptionist-tandartspraktijk). It exists in Dutch only.
// Say only what is true today: the assistant works on WhatsApp, answers no phone calls, is being
// tested at one private clinic and has no ready-made link with dental software.
// Sources: KNMT, "Bereikbaarheid en triage"; KNMG, "Mag ik als arts patiëntgegevens uitwisselen via
// WhatsApp?" (both read on 31 December 2026).

export const PATH = "/ai-receptionist-tandartspraktijk";
export const KNMT = "https://knmt.nl/praktijkzaken/regelen-rond-kwaliteit-en-klachten/opvang-tandheelkundige-spoedgevallen/bereikbaarheid-en-triage";
export const KNMG = "https://www.knmg.nl/ik-ben-arts/praktijkdilemmas-1/praktijkdilemma/mag-ik-als-arts-patientgegevens-uitwisselen-via-whatsapp";

export const SEO = {
  title: "AI-receptionist voor tandartspraktijken op WhatsApp",
  description: "Een AI-receptionist voor uw tandartspraktijk: beantwoordt WhatsApp-berichten, plant controles in en legt klachten en spoed altijd bij uw team.",
};

export const HERO = {
  title: "Een AI-receptionist voor uw tandartspraktijk, op WhatsApp.",
  lead: "Patiënten schrijven terwijl u behandelt en als de praktijk dicht is. De assistent beantwoordt praktische vragen, plant controles en eerste bezoeken in en legt elke klacht bij uw team.",
  cta: "Laat hem antwoorden als mijn praktijk",
  second: "Bekijk de drie routes",
  note: "Hij neemt de telefoon niet op. Hij werkt op uw eigen WhatsApp Business-nummer.",
};

export const ROUTES: { title: string; lead: string; items: { name: string; example: string; he: string; you: string }[] } = {
  title: "Drie soorten berichten, drie routes",
  lead: "U bepaalt vooraf welk bericht welke route krijgt. Bij twijfel kiest hij altijd voor uw team.",
  items: [
    { name: "Praktisch", example: "\"Kan ik volgende week op controle?\"", he: "Biedt uw vrije tijden aan en zet de afspraak vast na een ja van de patiënt.", you: "Ziet de afspraak in de agenda." },
    { name: "Een klacht", example: "\"Mijn kroon zit los. Is dat erg?\"", he: "Zegt dat hij klachten niet mag beoordelen en geeft het bericht door.", you: "Belt de patiënt als eerste terug." },
    { name: "Spoed", example: "\"Mijn wang is dik en ik heb veel pijn.\"", he: "Stuurt meteen het spoednummer dat uw praktijk heeft ingesteld.", you: "Beoordeelt de klacht, zoals altijd." },
  ],
};

export const TASKS: { title: string; items: Fact[] } = {
  title: "Wat hij uw balie uit handen neemt",
  items: [
    { head: "Controles inplannen", text: "In de tijden die u vrijgeeft, bij de tandarts of de mondhygiënist die u aanwijst." },
    { head: "Nieuwe patiënten opvangen", text: "Hij vertelt of u nieuwe patiënten aanneemt, wat ze meenemen en wanneer ze terechtkunnen." },
    { head: "Verzetten en afzeggen", text: "Hij noteert het verzoek met de dagen die wél passen. Uw balie hoeft alleen te bevestigen." },
    { head: "Steeds dezelfde vragen", text: "Openingstijden, parkeren, de ingang, hoe u declareert. Beantwoord met uw eigen informatie." },
    { head: "Andere talen", text: "Hij antwoordt in de taal waarin de patiënt schrijft. De talen van uw patiënten testen we vooraf." },
    { head: "Eén keer navragen", text: "Valt een gesprek stil, dan vraagt hij het één keer na. Daarna stopt hij." },
  ],
};

export const URGENT = {
  title: "Spoed blijft bij de tandarts",
  text: "De beroepsorganisatie KNMT is daar duidelijk over: de tandarts is verantwoordelijk voor de beoordeling of een klacht spoed is. Een AI-assistent hoort dat dus niet te doen, en die van ons doet het ook niet.",
  link: "Lees de regels van de KNMT",
  points: [
    "Woorden als pijn, bloeding, zwelling en ongeval gaan nooit door naar de agenda, maar altijd naar een mens",
    "De patiënt krijgt meteen het nummer van uw spoeddienst, in de tekst die uw praktijk schreef",
    "Uw spoednummer blijft ook op uw antwoordapparaat, uw website en bij de ingang staan. WhatsApp komt erbij, niet ervoor in de plaats",
  ],
};

export const PRIVACY = {
  title: "Mag dat, WhatsApp met patiënten?",
  lead: "Voor praktische zaken wel, als u het goed regelt. Medische inhoud hoort er niet in thuis.",
  yesTitle: "Dit kan via WhatsApp",
  yes: ["Een afspraak maken, verzetten of afzeggen", "Openingstijden, route en parkeren", "Wat iemand moet meenemen", "Een herinnering met alleen datum, tijd en plaats"],
  noTitle: "Dit hoort er niet in",
  no: ["Foto's van gebit of gezicht", "Uitslagen en röntgenfoto's", "Een behandelplan of medicatie", "Advies over een klacht"],
  text: "Artsenfederatie KNMG raadt artsen af om gegevens die naar een patiënt te herleiden zijn via WhatsApp met collega's te delen. Wij trekken voor uw praktijk dezelfde lijn. Stuurt iemand toch een foto of een klacht, dan gaat de assistent er niet inhoudelijk op in en neemt uw team het over.",
  link: "Lees het advies van de KNMG",
  points: ["Een verwerkersovereenkomst tussen uw praktijk en Webimot", "Een lijst van elke dienst die een bericht verwerkt, zoals WhatsApp en de AI-aanbieder", "Een bewaartermijn die u bepaalt"],
  pointsTitle: "Dit staat op papier vóór het eerste bericht",
};

export const HONEST: { title: string; items: { head: string; text: string; link?: string; href?: string }[] } = {
  title: "Drie dingen die we liever nu zeggen",
  items: [
    { head: "Hij neemt de telefoon niet op", text: "Bellen uw patiënten vooral, dan past een AI-telefoniste misschien beter. Die leveren wij niet.", link: "Vergelijk telefoon en WhatsApp", href: "/ai-receptionist-telefoon-of-whatsapp" },
    { head: "U zou een van de eerste tandartspraktijken zijn", text: "De assistent wordt nu getest bij een privékliniek, nog niet bij een Nederlandse tandarts. Daarom test uw eigen team hem voordat een patiënt hem ziet." },
    { head: "Er is geen standaardkoppeling met uw pakket", text: "We kijken eerst wat uw praktijksoftware toelaat. Kan een koppeling niet, dan zet hij de aanvragen klaar en plant uw balie ze in." },
  ],
};

export const START = {
  title: "Zo begint u, met uw eigen balie als keurmeester",
  items: [
    { name: "Luisteren", text: "Een week lang noteert uw balie welke vragen er binnenkomen. Dat is de basis." },
    { name: "Schrijven", text: "Samen schrijven we de antwoorden, de regels en de tekst bij spoed." },
    { name: "Uitdagen", text: "Uw assistenten spelen de lastigste patiënten. Wat fout gaat, lossen we op." },
    { name: "Avonddienst", text: "Hij begint alleen buiten openingstijden. Pas als dat goed gaat, kijken we naar overdag." },
  ],
};

export const PROOF = {
  title: "Gebouwd door iemand die in klinieken werkte",
  text: "Sia Ahmadi werkte in sales en marketing voor privéklinieken in Istanbul en werkt sinds november 2023 met Dr. Görkem Atsal Clinic, een kliniek voor plastische chirurgie van het gezicht. Daar wordt de assistent nu getest.",
  link: "Lees over deze kliniek",
};

export const FAQ_TITLE = "Vragen van tandartsen";
export const FAQS = [
  { question: "Kan een AI-receptionist de telefoon van mijn praktijk opnemen?", answer: "Die van ons niet: hij beantwoordt berichten op WhatsApp. Er zijn andere aanbieders met een AI-telefoniste die wel opneemt. Wat wij wel kunnen inrichten, is een automatisch bericht aan iemand die belde en niemand aan de lijn kreeg: per sms, of via WhatsApp als de patiënt daar toestemming voor gaf." },
  { question: "Werkt het met Exquise, Simplex of een ander pakket?", answer: "Een standaardkoppeling hebben we niet. We kijken eerst wat uw pakket toelaat. Zonder koppeling werkt hij met een aparte agenda of zet hij de aanvragen klaar voor uw balie." },
  { question: "Weet de patiënt dat het een AI is?", answer: "Ja. Hij zegt het in het eerste bericht. De patiënt kan altijd om een medewerker vragen." },
  { question: "Wat doet hij bij pijn of een ongeval?", answer: "Hij beoordeelt niets. Hij stuurt meteen het spoednummer van uw praktijk en zet het bericht bovenaan de lijst voor uw team." },
  { question: "Mogen we WhatsApp gebruiken volgens de AVG?", answer: "Voor praktische berichten kan dat, met onder meer een verwerkersovereenkomst, een bewaartermijn en duidelijke uitleg aan uw patiënten. Medische inhoud houden we erbuiten. Laat uw eigen privacyadviseur meekijken; wij leveren de lijst met diensten en gegevens." },
  { question: "Vervangt hij een baliemedewerker?", answer: "Nee. Hij vangt de uren en momenten op waarop niemand kan antwoorden. Alles waar een mens voor nodig is, komt bij uw team." },
  { question: "Wat kost het?", answer: "Eén vaste prijs voor de opzet en één vaste prijs per maand, met een duidelijk aantal berichten inbegrepen. U ziet beide voordat u beslist." },
];

export const MORE = {
  title: "Verder lezen",
  items: [
    { name: "Telefoon of WhatsApp?", text: "Een eerlijke vergelijking, met zeven vragen die u elke aanbieder kunt stellen.", href: "/ai-receptionist-telefoon-of-whatsapp" },
    { name: "De AI Receptionist voor klinieken", text: "Hoe hij werkt, met een gesprek dat u zelf kunt proberen.", href: "/clinics" },
    { name: "Een bericht na een gemiste oproep", text: "Zo krijgt iemand die belde en niemand sprak toch snel antwoord.", href: "/blog/missed-call-text-back-local-business" },
  ],
};

export const CLOSE = {
  title: "Welke vraag kreeg uw balie vandaag vijf keer?",
  text: "Stuur ons die vraag, en nog negen andere. In een kort gesprek laten we zien wat de assistent zou antwoorden.",
  cta: "Test hem met onze vragen",
};

// ── the demonstration: four messages, each with its own route ──
export type Route = "book" | "call" | "urgent";
export const DEMO: {
  choose: string; reply: string; desk: string; hint: string; day: string; chairs: string[]; times: string[]; taken: string; booked: string; list: string; urgent: string;
  messages: { id: string; label: string; ask: string; answer: string; route: Route; result: string; slot?: [chair: number, time: number]; tag: string }[];
} = {
  choose: "Kies een bericht, 21:47",
  reply: "Wat hij antwoordt",
  desk: "Wat uw praktijk ziet",
  hint: "Een verzonnen praktijk. De antwoorden zijn vooraf geschreven.",
  day: "Di",
  chairs: ["Stoel 1", "Stoel 2", "Hygiëne"],
  times: ["08:30", "09:15", "10:00", "10:45"],
  taken: "Bezet",
  booked: "In de agenda, na een ja van de patiënt",
  list: "Eerst terugbellen, 08:00",
  urgent: "Spoednummer gestuurd, 21:47",
  messages: [
    { id: "check", label: "Op controle", ask: "Kan ik dinsdag op controle komen? Liefst vroeg.", answer: "Goedenavond, ik ben de AI-assistent van de praktijk. Dinsdag om 08:30 is er plek. Zal ik die tijd voor u vastzetten?", route: "book", slot: [0, 0], tag: "Controle", result: "Geregeld voordat uw team weer begint." },
    { id: "family", label: "Een nieuw gezin", ask: "We zijn verhuisd en zoeken een tandarts voor vier personen.", answer: "Welkom! De praktijk neemt nieuwe patiënten aan. Voor een eerste bezoek met het gezin kan dinsdag om 10:00. Komt dat uit?", route: "book", slot: [1, 2], tag: "Nieuw gezin", result: "Een nieuw gezin, terwijl de praktijk dicht was." },
    { id: "crown", label: "Een losse kroon", ask: "Mijn kroon zit los. Is dat erg?", answer: "Dat mag ik niet beoordelen. Ik geef uw vraag door aan het team, dat u na 08:00 belt. Krijgt u pijn of een zwelling? Bel dan meteen het spoednummer van de praktijk.", route: "call", tag: "Losse kroon", result: "Geen advies, wel een duidelijke volgende stap." },
    { id: "pain", label: "Pijn en zwelling", ask: "Mijn wang is dik en ik heb veel pijn.", answer: "Bel nu het spoednummer van de praktijk. Ik ben een AI-assistent en mag klachten niet beoordelen. Het team ziet uw bericht bovenaan de lijst.", route: "urgent", tag: "Pijn en zwelling", result: "De tandarts beoordeelt, niet de AI." },
  ],
};
