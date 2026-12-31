// The Dutch comparison page (/nl/ai-receptionist-telefoon-of-whatsapp). It exists in Dutch only.
// Webimot sells only the WhatsApp side and says so. What is written about phone assistants is general;
// it names no supplier and gives no figures.

export const PATH = "/ai-receptionist-telefoon-of-whatsapp";

export const SEO = {
  title: "AI-receptionist: telefoon of WhatsApp? Eerlijk vergeleken",
  description: "Een AI-telefoniste neemt de telefoon op, een AI-receptionist op WhatsApp beantwoordt berichten. Wat past bij uw praktijk? Met zeven vragen voor elke aanbieder.",
};

export const HERO = {
  title: "AI-receptionist: telefoon of WhatsApp?",
  lead: "Een AI-telefoniste neemt de telefoon op en praat met de beller. Een AI-receptionist op WhatsApp beantwoordt berichten. Ze heten bijna hetzelfde en doen iets anders. Beantwoord vier vragen en zie welke kant bij uw praktijk zwaarder weegt.",
  note: "Wij leveren alleen de WhatsApp-kant. Past de telefoon beter bij u, dan leest u dat hier ook.",
};

type Side = "phone" | "chat";
export const TEST: {
  phone: string; chat: string; again: string; hint: string; start: string;
  questions: { id: string; ask: string; options: { label: string; side?: Side; weight?: number }[] }[];
  results: Record<Side | "both", { title: string; text: string; cta: string; href: string }>;
} = {
  phone: "Telefoon", chat: "WhatsApp", again: "Opnieuw", hint: "Een denkhulp, geen meting. Uw antwoorden blijven op deze pagina.",
  start: "Nog in balans.",
  questions: [
    { id: "how", ask: "Hoe zoeken patiënten nu contact?", options: [{ label: "Ze bellen", side: "phone", weight: 2 }, { label: "Allebei" }, { label: "Ze sturen berichten", side: "chat", weight: 2 }] },
    { id: "when", ask: "Wanneer mist u de meeste vragen?", options: [{ label: "Overdag, de lijn is bezet", side: "phone", weight: 1 }, { label: "'s Avonds en in het weekend", side: "chat", weight: 1 }] },
    { id: "what", ask: "Waar gaan die vragen meestal over?", options: [{ label: "Klachten en spoed", side: "phone", weight: 1 }, { label: "Afspraken en praktische zaken", side: "chat", weight: 1 }] },
    { id: "lang", ask: "Krijgt u vragen in andere talen?", options: [{ label: "Zelden" }, { label: "Vaak", side: "chat", weight: 1 }] },
  ],
  results: {
    phone: { title: "De telefoon weegt zwaarder.", text: "Uw patiënten bellen. Dan helpt het meest dat er wordt opgenomen. Een AI-telefoniste leveren wij niet, maar met deze zeven vragen kiest u een goede.", cta: "Naar de zeven vragen", href: "#vragen" },
    chat: { title: "WhatsApp weegt zwaarder.", text: "Uw patiënten schrijven, vaak als u dicht bent. Dan past een assistent die berichten beantwoordt en afspraken klaarzet.", cta: "Bekijk hoe die werkt", href: "/products/whatsapp-ai" },
    both: { title: "Het houdt elkaar in balans.", text: "Begin met de plek waar u nu de meeste vragen mist. Gaat dat goed, dan kunt u de andere later toevoegen.", cta: "Bekijk het verschil", href: "#verschil" },
  },
};

export const TABLE: { title: string; lead: string; head: [string, string, string]; rows: [string, string, string][] } = {
  title: "Het verschil, punt voor punt",
  lead: "Een goede assistent zegt altijd dat hij een AI is en geeft lastige vragen door aan een mens, aan de telefoon en op WhatsApp. Dit is waar ze uit elkaar lopen.",
  head: ["", "AI-telefoniste", "AI-receptionist op WhatsApp"],
  rows: [
    ["Wat de patiënt doet", "Belt en praat, zoals altijd.", "Stuurt een bericht wanneer het uitkomt."],
    ["Sterk in", "Drukke uren. Meerdere bellers kunnen tegelijk antwoord krijgen.", "Avonden en weekenden. Niemand hoeft in de wacht te staan."],
    ["Namen en tijden", "Worden uitgesproken en kunnen verkeerd worden verstaan.", "Staan zwart op wit. De patiënt kan ze teruglezen."],
    ["Andere talen", "Verschilt sterk per aanbieder. Vraag het na en test het.", "Antwoordt in de taal van het bericht. Test de talen die u nodig heeft."],
    ["Bij spoed", "Kan doorverbinden als u dat zo instelt.", "Stuurt meteen uw spoednummer. De patiënt belt daarna zelf."],
    ["Wat uw team ziet", "Een samenvatting of opname, afhankelijk van de aanbieder.", "Het hele gesprek, in uw eigen WhatsApp Business."],
    ["Gegevens", "Stemgeluid en tekst gaan langs de aanbieder en zijn diensten.", "Tekst gaat langs WhatsApp (Meta) en een AI-aanbieder."],
    ["Minder geschikt voor", "Mensen die liever niet bellen.", "Mensen die geen WhatsApp gebruiken."],
  ],
};

export const FIT = {
  title: "Kort samengevat",
  phone: { title: "Kies de telefoon als", items: ["uw patiënten bijna altijd bellen", "de lijn overdag vaak bezet is", "veel bellers ouder zijn of liever praten", "spoed een groot deel van uw oproepen is"] },
  chat: { title: "Kies WhatsApp als", items: ["patiënten u nu al berichten sturen", "de meeste vragen na sluitingstijd komen", "u patiënten heeft die een andere taal spreken", "uw team gesprekken wil kunnen nalezen"] },
};

export const NEITHER = {
  title: "En soms heeft u geen van beide nodig",
  text: "Mist u maar een paar vragen per week? Begin dan met wat niets kost. Vaak is dat genoeg.",
  items: ["Zet openingstijden, parkeren en het spoednummer bovenaan uw website", "Zeg op uw antwoordapparaat wanneer u terugbelt, en doe dat ook", "Laat patiënten een afspraak aanvragen met een kort formulier", "Tel twee weken lang wat u mist. Dan weet u of een assistent de moeite waard is"],
};

export const ASK_ALL = {
  title: "Zeven vragen voor elke aanbieder",
  lead: "Ook voor ons. Een goede aanbieder heeft er een kort en duidelijk antwoord op.",
  items: [
    { name: "Zegt hij dat hij een AI is?", text: "In de eerste zin, zonder dat de patiënt ernaar hoeft te vragen." },
    { name: "Wat doet hij bij pijn of spoed?", text: "Hij hoort niet te oordelen. Vraag naar de letterlijke tekst die de patiënt krijgt." },
    { name: "Hoe komt een patiënt bij een mens?", text: "Laat het voordoen. Eén zin moet genoeg zijn." },
    { name: "Welke diensten verwerken onze gegevens, en waar?", text: "Vraag om een lijst op papier, met landen en een bewaartermijn." },
    { name: "Kan hij in onze agenda?", text: "Vraag naar een praktijk met hetzelfde pakket, of wat er gebeurt als het niet kan." },
    { name: "Mogen we hem eerst zelf testen?", text: "Met uw eigen lastige vragen, voordat een patiënt hem ziet." },
    { name: "Wat betalen we als het drukker wordt?", text: "Vraag naar de prijs per maand, wat daarin zit en hoe u kunt opzeggen." },
  ],
};

export const OURS = {
  title: "Wat wij wel en niet doen",
  doTitle: "Dit doen we",
  does: ["Een AI-receptionist op uw eigen WhatsApp Business-nummer", "Hem inrichten met uw antwoorden, regels en agenda", "Een automatisch bericht na een gemiste oproep inrichten", "Eerlijk zeggen als het voor u niet past"],
  dontTitle: "Dit doen we niet",
  dont: ["De telefoon laten opnemen door een AI", "Een klacht laten beoordelen door een AI", "Live gaan voordat uw team heeft getest"],
  links: [
    { name: "AI-receptionist voor tandartspraktijken", href: "/ai-receptionist-tandartspraktijk" },
    { name: "AI Receptionist op WhatsApp, het hele verhaal", href: "/products/whatsapp-ai" },
  ],
};

export const FAQ_TITLE = "Korte antwoorden";
export const FAQS = [
  { question: "Wat is het verschil tussen een AI-telefoniste en een AI-receptionist?", answer: "De namen worden door elkaar gebruikt. Meestal is een AI-telefoniste software die de telefoon opneemt en praat. Een AI-receptionist kan dat ook zijn, maar ook een assistent die berichten beantwoordt, zoals die van ons op WhatsApp. Vraag dus altijd: neemt hij op, of schrijft hij terug?" },
  { question: "Kan ik telefoon en WhatsApp combineren?", answer: "Ja. Begin met één van de twee, zodat uw team eraan kan wennen. Een eenvoudige tussenstap is een automatisch bericht aan iemand die belde en niemand aan de lijn kreeg: per sms, of via WhatsApp als de patiënt daar toestemming voor gaf." },
  { question: "Wat kiezen ouderen?", answer: "Dat verschilt per praktijk. Vraag het aan uw eigen patiënten en houd de telefoon altijd open. Een assistent is een extra ingang, nooit de enige." },
  { question: "Is een AI-assistent toegestaan in de zorg?", answer: "Praktische vragen en afspraken kunnen, als u onder meer een verwerkersovereenkomst sluit, patiënten goed informeert en medische beoordeling bij mensen laat. Laat uw privacyadviseur meekijken." },
  { question: "Wat kost het?", answer: "Bij telefonie hangt de prijs vaak af van minuten of gesprekken. Bij ons betaalt u één vaste prijs voor de opzet en één per maand, met een duidelijk aantal berichten inbegrepen. U ziet beide voordat u beslist." },
];

export const CLOSE = {
  title: "Twijfelt u nog? Vertel hoe uw patiënten contact zoeken.",
  text: "U krijgt een eerlijk advies van Sia Ahmadi, ook als dat 'neem een telefoniste' is.",
  cta: "Vraag om eerlijk advies",
};
