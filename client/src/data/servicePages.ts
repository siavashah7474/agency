import { tri } from "@/i18n/tri";
import type { Fact } from "@/components/site/kit";

// Texts of the service pages (pages/services/*). Rules: the customer's problem first, no invented
// results, no prices, and nothing that Webimot can't do today.

export interface ServiceTexts {
  crumb: string;
  title: string;
  lead: string;
  main: string;
  second: string;
  problem: { title: string; items: Fact[] };
  work: { title: string; lead: string; items: Fact[] };
  benefits: { title: string; items: Fact[] };
  steps?: { title: string; items: { name: string; text: string }[] };
  proof: { title: string; text: string; link: string };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  close: { title: string; text: string; cta: string };
}

export const TRANSFORMATION = tri<ServiceTexts>(
  {
    crumb: "Digital transformation",
    title: "Your business grew. The way of working didn't.",
    lead: "We draw how the work really runs, show where time and money leak away, and write down what to fix first. Then you decide, with a plan in your hands.",
    main: "Map my process", second: "See an example plan",
    problem: { title: "You feel it, but you can't point at it", items: [
      { head: "Everyone is busy, nothing is faster", text: "Work waits between people, not on someone's desk." },
      { head: "One person knows how it works", text: "When they are away, the work stops." },
      { head: "New software, same problem", text: "The tool was bought before anyone looked at the process." },
      { head: "Too many ideas, no order", text: "AI, a new CRM, a new website. What comes first?" },
    ] },
    work: { title: "What you hold in your hands afterwards", lead: "A plan in plain language, short enough to read and clear enough to act on. You can carry it out with us, with someone else, or by yourself.", items: [
      { head: "A map of the work", text: "Who does what, with which tool, and where it gets stuck." },
      { head: "The three biggest leaks", text: "What costs the most time or money, and why." },
      { head: "An order to work in", text: "First, second, later. And what you should not do at all." },
      { head: "A choice of tools", text: "What you keep, what you replace, and what you don't need." },
    ] },
    benefits: { title: "What it changes", items: [
      { head: "You spend money once", text: "You buy what solves the problem, not what sounded good." },
      { head: "Your team comes along", text: "The people who do the work helped to draw the map." },
      { head: "You can start small", text: "The first step is one process, not the whole company." },
    ] },
    steps: { title: "How we get there", items: [
      { name: "Talk", text: "A call about where it hurts. This is the free check." },
      { name: "Watch", text: "We follow one process with the people who do it." },
      { name: "Write", text: "You get the map, the leaks and the order." },
      { name: "Decide", text: "We go through it together. You choose the first step." },
    ] },
    proof: { title: "We did this with a food importer", text: "For Gloe & Zeitz, a team of six studied in one year where AI could help and where it should not. Sia built the prototype that the staff tested. It was a master's project, not a paid assignment, and it was not put into use. The way of working is the same.", link: "Read how that went" },
    faqTitle: "Before you begin",
    faqs: [
      { question: "Do you advise only, or also build?", answer: "Both. You can stop after the plan. If you want us to build the first step, you get one fixed price for it." },
      { question: "How much time does it take from my team?", answer: "A few conversations and a look over the shoulder. We agree the moments beforehand, so the work goes on." },
      { question: "Will you always recommend AI?", answer: "No. Often a clear process and one good system solve most of it. We say so when that is the case." },
      { question: "What does it cost?", answer: "The first call and the short written summary are free. A full plan has a fixed price that you see before you decide." },
    ],
    close: { title: "Which process costs you the most?", text: "Tell us in a short call. You get your top 3 improvements in writing, for free.", cta: "Get the free check" },
  },
  {
    crumb: "Digitale transformatie",
    title: "Uw bedrijf groeide. De manier van werken niet.",
    lead: "Wij tekenen hoe het werk echt loopt, laten zien waar tijd en geld weglekken en schrijven op wat eerst moet. Daarna beslist u, met een plan in handen.",
    main: "Breng mijn proces in kaart", second: "Bekijk een voorbeeldplan",
    problem: { title: "U voelt het, maar kunt het niet aanwijzen", items: [
      { head: "Iedereen is druk, niets gaat sneller", text: "Werk wacht tussen mensen, niet op iemands bureau." },
      { head: "Eén persoon weet hoe het werkt", text: "Is die er niet, dan ligt het werk stil." },
      { head: "Nieuwe software, hetzelfde probleem", text: "Het programma was gekocht voordat iemand naar het proces keek." },
      { head: "Te veel ideeën, geen volgorde", text: "AI, een nieuw CRM, een nieuwe website. Wat komt eerst?" },
    ] },
    work: { title: "Wat u daarna in handen heeft", lead: "Een plan in gewone taal, kort genoeg om te lezen en duidelijk genoeg om mee te beginnen. U kunt het met ons uitvoeren, met een ander, of zelf.", items: [
      { head: "Een kaart van het werk", text: "Wie doet wat, met welk hulpmiddel, en waar loopt het vast." },
      { head: "De drie grootste lekken", text: "Wat het meeste tijd of geld kost, en waarom." },
      { head: "Een volgorde", text: "Eerst, daarna, later. En wat u helemaal niet moet doen." },
      { head: "Een keuze in tools", text: "Wat u houdt, wat u vervangt en wat u niet nodig heeft." },
    ] },
    benefits: { title: "Wat het verandert", items: [
      { head: "U geeft één keer geld uit", text: "U koopt wat het probleem oplost, niet wat goed klonk." },
      { head: "Uw team gaat mee", text: "De mensen die het werk doen, hielpen de kaart te tekenen." },
      { head: "U kunt klein beginnen", text: "De eerste stap is één proces, niet het hele bedrijf." },
    ] },
    steps: { title: "Zo komen we daar", items: [
      { name: "Praten", text: "Een gesprek over waar het knelt. Dit is de gratis check." },
      { name: "Meekijken", text: "We volgen één proces met de mensen die het doen." },
      { name: "Opschrijven", text: "U krijgt de kaart, de lekken en de volgorde." },
      { name: "Kiezen", text: "We nemen het samen door. U kiest de eerste stap." },
    ] },
    proof: { title: "Wij deden dit met een voedingsimporteur", text: "Voor Gloe & Zeitz onderzocht een team van zes in één jaar waar AI kon helpen en waar niet. Sia bouwde het prototype dat de medewerkers testten. Het was een masterproject, geen betaalde opdracht, en het is niet in gebruik genomen. De werkwijze is dezelfde.", link: "Lees hoe dat ging" },
    faqTitle: "Voordat u begint",
    faqs: [
      { question: "Adviseert u alleen, of bouwt u ook?", answer: "Allebei. U kunt stoppen na het plan. Wilt u dat wij de eerste stap bouwen, dan krijgt u daar één vaste prijs voor." },
      { question: "Hoeveel tijd kost het mijn team?", answer: "Een paar gesprekken en een blik over de schouder. We spreken de momenten vooraf af, zodat het werk doorgaat." },
      { question: "Raadt u altijd AI aan?", answer: "Nee. Vaak lossen een duidelijk proces en één goed systeem het meeste al op. Dat zeggen we dan ook." },
      { question: "Wat kost het?", answer: "Het eerste gesprek en de korte samenvatting op papier zijn gratis. Een volledig plan heeft een vaste prijs, die u ziet voordat u beslist." },
    ],
    close: { title: "Welk proces kost u het meest?", text: "Vertel het ons in een kort gesprek. U krijgt uw 3 belangrijkste verbeteringen op papier, gratis.", cta: "Vraag de gratis check aan" },
  },
  {
    crumb: "Dijital dönüşüm",
    title: "İşiniz büyüdü. Çalışma şekliniz büyümedi.",
    lead: "İşin gerçekte nasıl yürüdüğünü çiziyor, zamanın ve paranın nereden sızdığını gösteriyor ve önce neyin düzeltileceğini yazıyoruz. Sonra elinizde bir planla siz karar veriyorsunuz.",
    main: "Sürecimi çıkarın", second: "Örnek plana bakın",
    problem: { title: "Hissediyorsunuz ama gösteremiyorsunuz", items: [
      { head: "Herkes meşgul, hiçbir şey hızlanmıyor", text: "İş birinin masasında değil, kişiler arasında bekliyor." },
      { head: "Nasıl yürüdüğünü tek kişi biliyor", text: "O yokken iş duruyor." },
      { head: "Yeni yazılım, aynı sorun", text: "Araç, kimse sürece bakmadan alındı." },
      { head: "Çok fikir var, sıra yok", text: "Yapay zekâ, yeni bir CRM, yeni bir site. Önce hangisi?" },
    ] },
    work: { title: "Sonunda elinizde ne olur", lead: "Sade bir dille yazılmış bir plan; okunacak kadar kısa, harekete geçilecek kadar net. İsterseniz bizimle, isterseniz başkasıyla ya da kendiniz uygularsınız.", items: [
      { head: "İşin haritası", text: "Kim ne yapıyor, hangi araçla, nerede takılıyor." },
      { head: "En büyük üç kayıp", text: "En çok zamanı ya da parayı ne götürüyor ve neden." },
      { head: "Bir çalışma sırası", text: "Önce, sonra, daha sonra. Ve hiç yapmamanız gerekenler." },
      { head: "Araç seçimi", text: "Neyi tutarsınız, neyi değiştirirsiniz, neye ihtiyacınız yok." },
    ] },
    benefits: { title: "Neyi değiştirir", items: [
      { head: "Parayı bir kez harcarsınız", text: "Kulağa hoş geleni değil, sorunu çözeni alırsınız." },
      { head: "Ekibiniz sizinle gelir", text: "Haritayı işi yapanlar birlikte çizdi." },
      { head: "Küçük başlayabilirsiniz", text: "İlk adım tek bir süreçtir, bütün şirket değil." },
    ] },
    steps: { title: "Oraya nasıl varıyoruz", items: [
      { name: "Konuşmak", text: "Neyin sıkıntı verdiği üzerine bir görüşme. Ücretsiz analiz budur." },
      { name: "İzlemek", text: "Bir süreci, onu yapan kişilerle birlikte takip ederiz." },
      { name: "Yazmak", text: "Haritayı, kayıpları ve sırayı alırsınız." },
      { name: "Karar vermek", text: "Birlikte üzerinden geçeriz. İlk adımı siz seçersiniz." },
    ] },
    proof: { title: "Bunu bir gıda ithalatçısıyla yaptık", text: "Altı kişilik bir ekip, Gloe & Zeitz için bir yıl boyunca yapay zekânın nerede yardımcı olabileceğini ve nerede olmaması gerektiğini araştırdı. Çalışanların test ettiği prototipi Sia geliştirdi. Bu ücretli bir iş değil, bir yüksek lisans projesiydi ve kullanıma alınmadı. Çalışma yöntemi aynı.", link: "Nasıl gittiğini okuyun" },
    faqTitle: "Başlamadan önce",
    faqs: [
      { question: "Yalnızca danışmanlık mı veriyorsunuz, kuruyor musunuz?", answer: "İkisi de. Plandan sonra durabilirsiniz. İlk adımı bizim kurmamızı isterseniz bunun için tek sabit fiyat alırsınız." },
      { question: "Ekibimin ne kadar zamanını alır?", answer: "Birkaç görüşme ve işin yanında kısa bir gözlem. Zamanları önceden kararlaştırırız, iş aksamaz." },
      { question: "Her zaman yapay zekâ mı önerirsiniz?", answer: "Hayır. Çoğu zaman net bir süreç ve iyi bir sistem sorunun büyük kısmını çözer. Öyleyse bunu söyleriz." },
      { question: "Maliyeti ne kadar?", answer: "İlk görüşme ve kısa yazılı özet ücretsizdir. Tam planın sabit bir fiyatı vardır ve karar vermeden önce görürsünüz." },
    ],
    close: { title: "Size en pahalıya hangi süreç mal oluyor?", text: "Kısa bir görüşmede anlatın. En önemli 3 iyileştirmenizi yazılı olarak, ücretsiz alırsınız.", cta: "Ücretsiz analiz isteyin" },
  },
);

export const AUTOMATION = tri<ServiceTexts>(
  {
    crumb: "AI and automation",
    title: "Nobody was hired to copy and paste.",
    lead: "Invoices, orders, forms, reminders and reports. The system reads and prepares them, a person looks once and approves. Your team keeps its hours for work that needs a head.",
    main: "Show us your paperwork", second: "Try it with a document",
    problem: { title: "Work that repeats itself", items: [
      { head: "Typing over", text: "From the email to Excel, from Excel to the invoice." },
      { head: "Chasing", text: "Who still has to pay, sign, answer or send something?" },
      { head: "Checking twice", text: "Because a typing mistake costs more than the checking." },
      { head: "Reports by hand", text: "Half a day every month, and old news when it is finished." },
    ] },
    work: { title: "What we can take off your hands", lead: "We start with one of these. When it runs well, you choose the next.", items: [
      { head: "Documents and data entry", text: "Invoices, orders and forms are read and put in the right place. A person approves." },
      { head: "Reminders and follow-up", text: "Payment reminders, missing papers and open quotes go out on time, in your tone." },
      { head: "Reports", text: "The numbers are collected on a fixed day and arrive with one paragraph of explanation." },
      { head: "Internal checklists", text: "New colleague, new client, new order: every step has an owner and a date." },
    ] },
    benefits: { title: "What you may expect", items: [
      { head: "Hours come back", text: "We count beforehand how long the work takes now, and measure it again after." },
      { head: "Fewer mistakes", text: "Data is read once and reused, not typed again." },
      { head: "Control stays with you", text: "Every action is logged, and you decide what may go out without a person." },
    ] },
    proof: { title: "From email to order, without typing", text: "In the prototype for food importer Gloe & Zeitz, the platform reads an order email, prepares the order and drafts the reply. A person checks it before anything is sent. The staff tested it with simulated data.", link: "See the screens" },
    faqTitle: "What companies ask",
    faqs: [
      { question: "Which tools does it work with?", answer: "Usually the ones you have: email, Excel or Google Sheets, Google Workspace, Notion, Slack, and most CRM and accounting tools that offer a connection. We check yours before we give a price." },
      { question: "What if the AI reads something wrong?", answer: "It shows what it found and where. A person approves amounts and anything unusual. When it is not sure, it asks instead of guessing." },
      { question: "Is our data safe?", answer: "Before we start you get a list of every service that handles your data, and we agree in writing how long it is kept. Access is limited to what the task needs." },
      { question: "How long does it take?", answer: "One clear task is a small project. The planning comes with the quote, before you commit to anything." },
      { question: "What does it cost?", answer: "One fixed price for the setup and, if you want us to look after it, one fixed price a month. You see both before you decide." },
    ],
    close: { title: "Send us your most boring task.", text: "We tell you in a short call if it can be automated, and what that would take. If it isn't worth it, we say so.", cta: "Describe the task" },
  },
  {
    crumb: "AI en automatisering",
    title: "Niemand is aangenomen om te kopiëren en plakken.",
    lead: "Wij automatiseren bedrijfsprocessen voor het mkb: facturen, orders, formulieren, herinneringen en rapporten. Het systeem leest ze en zet ze klaar, een mens kijkt één keer en keurt goed. Uw team houdt de uren over voor werk waar een hoofd voor nodig is.",
    main: "Laat ons uw papierwerk zien", second: "Probeer het met een document",
    problem: { title: "Werk dat zichzelf herhaalt", items: [
      { head: "Overtypen", text: "Van de e-mail naar Excel, van Excel naar de factuur." },
      { head: "Najagen", text: "Wie moet er nog betalen, tekenen, antwoorden of iets sturen?" },
      { head: "Dubbel controleren", text: "Omdat een typefout meer kost dan het nakijken." },
      { head: "Rapporten met de hand", text: "Elke maand een halve dag, en oud nieuws als ze klaar zijn." },
    ] },
    work: { title: "Welke processen u kunt automatiseren", lead: "We beginnen met één van deze. Loopt die goed, dan kiest u de volgende.", items: [
      { head: "Documenten en invoer", text: "Facturen, orders en formulieren worden gelezen en op de juiste plek gezet. Een mens keurt goed." },
      { head: "Herinneringen en opvolging", text: "Betaalherinneringen, ontbrekende stukken en open offertes gaan op tijd de deur uit, in uw toon." },
      { head: "Rapporten", text: "De cijfers worden op een vaste dag verzameld en komen met één alinea uitleg." },
      { head: "Interne checklists", text: "Nieuwe collega, nieuwe klant, nieuwe order: elke stap heeft een eigenaar en een datum." },
    ] },
    benefits: { title: "Wat procesautomatisering u oplevert", items: [
      { head: "Uren komen terug", text: "We tellen vooraf hoe lang het werk nu duurt, en meten het daarna opnieuw." },
      { head: "Minder fouten", text: "Gegevens worden één keer gelezen en hergebruikt, niet opnieuw getypt." },
      { head: "U houdt de controle", text: "Elke actie wordt vastgelegd, en u bepaalt wat zonder mens de deur uit mag." },
    ] },
    proof: { title: "Van e-mail naar order, zonder typen", text: "In het prototype voor voedingsimporteur Gloe & Zeitz leest het platform een bestelmail, zet de order klaar en maakt een conceptantwoord. Een mens controleert het voordat er iets wordt verstuurd. De medewerkers testten het met gesimuleerde gegevens.", link: "Bekijk de schermen" },
    faqTitle: "Wat bedrijven vragen over AI-automatisering",
    faqs: [
      { question: "Welke bedrijfsprocessen kan ik het beste eerst automatiseren?", answer: "Werk dat vaak voorkomt, vaste regels volgt en nu al digitaal is, zoals facturen invoeren, herinneringen sturen of elke week hetzelfde rapport maken. Begin met één proces. Loopt dat goed, dan kiest u het volgende." },
      { question: "Is AI ook iets voor het mkb?", answer: "Ja. Eén taak die elke week uren kost, is genoeg om mee te beginnen. U heeft geen eigen IT-afdeling nodig: wij bouwen het en laten uw team zien hoe het werkt." },
      { question: "Hoe verloopt een AI-implementatie?", answer: "Eerst kijken we mee hoe het werk nu gaat en hoe lang het duurt. Daarna koppelen we de tools die u al heeft en testen we met voorbeelden uit uw eigen werk. Pas als u tevreden bent, gaat het systeem aan het werk, en een mens blijft goedkeuren wat belangrijk is." },
      { question: "Met welke tools werkt het?", answer: "Meestal met wat u al heeft: e-mail, Excel of Google Sheets, Google Workspace, Notion, Slack, en de meeste CRM- en boekhoudprogramma's met een koppeling. We controleren die van u voordat we een prijs geven." },
      { question: "En als de AI iets verkeerd leest?", answer: "Hij laat zien wat hij vond en waar. Een mens keurt bedragen en ongewone zaken goed. Weet hij het niet zeker, dan vraagt hij het in plaats van te gokken." },
      { question: "Zijn onze gegevens veilig?", answer: "Voordat we beginnen krijgt u een lijst van elke dienst die uw gegevens verwerkt, en spreken we op papier af hoe lang ze bewaard blijven. De toegang is beperkt tot wat de taak nodig heeft." },
      { question: "Hoe lang duurt het?", answer: "Eén duidelijke taak is een klein project. De planning krijgt u bij de offerte, voordat u zich vastlegt." },
      { question: "Wat kost het?", answer: "Eén vaste prijs voor de opzet en, als u wilt dat wij het beheren, één vaste prijs per maand. U ziet beide voordat u beslist." },
    ],
    close: { title: "Stuur ons uw saaiste taak.", text: "In een kort gesprek vertellen we of die te automatiseren is, en wat daarvoor nodig is. Is het de moeite niet waard, dan zeggen we dat.", cta: "Beschrijf de taak" },
  },
  {
    crumb: "Yapay zekâ ve otomasyon",
    title: "Kimse kopyala yapıştır için işe alınmadı.",
    lead: "Faturalar, siparişler, formlar, hatırlatmalar ve raporlar. Sistem onları okur ve hazırlar, bir insan bir kez bakıp onaylar. Ekibinizin saatleri kafa gerektiren işe kalır.",
    main: "Evrak işinizi gösterin", second: "Bir belgeyle deneyin",
    problem: { title: "Kendini tekrarlayan iş", items: [
      { head: "Yeniden yazmak", text: "E-postadan Excel'e, Excel'den faturaya." },
      { head: "Peşinden koşmak", text: "Kimin daha ödeme yapması, imzalaması, yanıtlaması gerekiyor?" },
      { head: "İki kez kontrol", text: "Çünkü bir yazım hatası, kontrolden daha pahalıdır." },
      { head: "Elle hazırlanan raporlar", text: "Her ay yarım gün; bittiğinde de eski haber." },
    ] },
    work: { title: "Elinizden neyi alabiliriz", lead: "Bunlardan biriyle başlarız. İyi yürüyünce sıradakini siz seçersiniz.", items: [
      { head: "Belgeler ve veri girişi", text: "Faturalar, siparişler ve formlar okunur, doğru yere işlenir. Bir insan onaylar." },
      { head: "Hatırlatma ve takip", text: "Ödeme hatırlatmaları, eksik evrak ve açık teklifler sizin üslubunuzla zamanında gider." },
      { head: "Raporlar", text: "Rakamlar belirli bir günde toplanır ve tek paragraflık açıklamayla gelir." },
      { head: "İç kontrol listeleri", text: "Yeni çalışan, yeni müşteri, yeni sipariş: her adımın bir sorumlusu ve tarihi vardır." },
    ] },
    benefits: { title: "Ne bekleyebilirsiniz", items: [
      { head: "Saatler geri gelir", text: "İşin bugün ne kadar sürdüğünü önce sayar, sonra yeniden ölçeriz." },
      { head: "Daha az hata", text: "Veri bir kez okunur ve yeniden kullanılır, tekrar yazılmaz." },
      { head: "Kontrol sizde kalır", text: "Her işlem kaydedilir; neyin insan onayı olmadan çıkabileceğine siz karar verirsiniz." },
    ] },
    proof: { title: "E-postadan siparişe, yazmadan", text: "Gıda ithalatçısı Gloe & Zeitz için hazırlanan prototipte platform sipariş e-postasını okur, siparişi hazırlar ve yanıt taslağını yazar. Bir şey gönderilmeden önce bir insan kontrol eder. Çalışanlar bunu simüle edilmiş verilerle test etti.", link: "Ekranları görün" },
    faqTitle: "Şirketlerin sordukları",
    faqs: [
      { question: "Hangi araçlarla çalışır?", answer: "Genellikle elinizdekilerle: e-posta, Excel ya da Google Sheets, Google Workspace, Notion, Slack ve bağlantı sunan çoğu CRM ve muhasebe programı. Fiyat vermeden önce sizinkileri kontrol ederiz." },
      { question: "Yapay zekâ bir şeyi yanlış okursa?", answer: "Ne bulduğunu ve nerede bulduğunu gösterir. Tutarları ve alışılmadık her şeyi bir insan onaylar. Emin değilse tahmin etmez, sorar." },
      { question: "Verilerimiz güvende mi?", answer: "Başlamadan önce verilerinizi işleyen her hizmetin listesini alırsınız ve ne kadar süre saklanacağını yazılı olarak kararlaştırırız. Erişim, görevin gerektirdiğiyle sınırlıdır." },
      { question: "Ne kadar sürer?", answer: "Tek ve net bir görev küçük bir projedir. Zaman planı, herhangi bir taahhüde girmeden önce teklifle birlikte gelir." },
      { question: "Maliyeti ne kadar?", answer: "Kurulum için tek sabit fiyat; bakımını bizim yapmamızı isterseniz aylık tek sabit fiyat. Karar vermeden önce ikisini de görürsünüz." },
    ],
    close: { title: "Bize en sıkıcı işinizi gönderin.", text: "Kısa bir görüşmede otomatikleştirilip otomatikleştirilemeyeceğini ve ne gerektirdiğini söyleriz. Değmiyorsa onu da söyleriz.", cta: "İşi anlatın" },
  },
);

export const CRM = tri<ServiceTexts>(
  {
    crumb: "CRM and system integrations",
    title: "One customer. One card. Everyone sees the same.",
    lead: "Your customers are spread over inboxes, chats and lists. We bring them together in one CRM that fits how you sell, and connect the tools you already use.",
    main: "Bring my customers together", second: "Connect the example",
    problem: { title: "What it looks like without one", items: [
      { head: "\"Who spoke to them last?\"", text: "The answer is in somebody's WhatsApp." },
      { head: "Three lists, three phone numbers", text: "And nobody knows which one is right." },
      { head: "Quotes that go quiet", text: "Not because the customer said no, but because nobody called." },
      { head: "A CRM nobody opens", text: "It was set up for the software, not for your team." },
    ] },
    work: { title: "What we set up", lead: "An existing CRM where that fits, or a small one made for you where it doesn't. We tell you which, and why.", items: [
      { head: "Your sales steps", text: "From the first message to the deal, in your own words." },
      { head: "Your old lists, cleaned", text: "Doubles out, numbers checked, moved over once." },
      { head: "Your tools connected", text: "Website, email, WhatsApp, calendar and accounting feed the same card." },
      { head: "Reminders and overview", text: "Who is next today, and what is coming this month." },
    ] },
    benefits: { title: "What your team notices", items: [
      { head: "No enquiry disappears", text: "Every one has a next step and an owner." },
      { head: "Anyone can take over", text: "Holiday or illness no longer stops a sale." },
      { head: "You see what is coming", text: "Open quotes and expected work on one screen." },
    ] },
    steps: { title: "Moving without a mess", items: [
      { name: "Agree", text: "Which steps, which fields, who may see what." },
      { name: "Clean", text: "We tidy your lists before anything is moved." },
      { name: "Connect", text: "One tool at a time, tested with real work." },
      { name: "Use", text: "We train the team and stay close in the first weeks." },
    ] },
    proof: { title: "From spreadsheets to one CRM", text: "At Dr. Görkem Atsal Clinic, sales, prices and patient information were spread across spreadsheets. Sia added a CRM: every enquiry and its next step are now in one place, and patient planning runs automatically. A new custom CRM with AI is in development.", link: "See before and after" },
    faqTitle: "Good to know",
    faqs: [
      { question: "Which CRM do you use?", answer: "The one that fits. For many teams an existing product is enough. If your way of working is special, we can build a small one. We advise, you choose." },
      { question: "Can we keep Excel?", answer: "For calculations, yes. For customers, no: two places means two truths. You can always export your data to Excel." },
      { question: "What happens to our old data?", answer: "We clean a copy first and show you the result. Only when you agree do we move it. Your original files stay untouched." },
      { question: "What does it cost?", answer: "One fixed price for the setup. The licence of a CRM product, if you need one, you pay directly to the supplier. You see everything before you decide." },
    ],
    close: { title: "Where are your customers right now?", text: "Count the places. In a short call we show you how they could become one.", cta: "Plan a short call" },
  },
  {
    crumb: "CRM en systeemkoppelingen",
    title: "Eén klant. Eén kaart. Iedereen ziet hetzelfde.",
    lead: "Uw klanten staan verspreid over inboxen, chats en lijsten. Wij brengen ze samen in één CRM dat past bij hoe u verkoopt, en koppelen de tools die u al gebruikt.",
    main: "Breng mijn klanten samen", second: "Koppel het voorbeeld",
    problem: { title: "Zo ziet het eruit zonder", items: [
      { head: "\"Wie sprak ze het laatst?\"", text: "Het antwoord staat in iemands WhatsApp." },
      { head: "Drie lijsten, drie telefoonnummers", text: "En niemand weet welke klopt." },
      { head: "Offertes die stilvallen", text: "Niet omdat de klant nee zei, maar omdat niemand belde." },
      { head: "Een CRM dat niemand opent", text: "Het was ingericht voor de software, niet voor uw team." },
    ] },
    work: { title: "Wat we inrichten", lead: "Een bestaand CRM waar dat past, of een klein systeem op maat waar dat niet past. We zeggen welk, en waarom.", items: [
      { head: "Uw verkoopstappen", text: "Van het eerste bericht tot de deal, in uw eigen woorden." },
      { head: "Uw oude lijsten, opgeschoond", text: "Dubbele eruit, nummers gecontroleerd, één keer overgezet." },
      { head: "Uw tools gekoppeld", text: "Website, e-mail, WhatsApp, agenda en boekhouding vullen dezelfde kaart." },
      { head: "Herinneringen en overzicht", text: "Wie vandaag aan de beurt is, en wat er deze maand aankomt." },
    ] },
    benefits: { title: "Wat uw team merkt", items: [
      { head: "Geen aanvraag verdwijnt", text: "Elke aanvraag heeft een volgende stap en een eigenaar." },
      { head: "Iedereen kan het overnemen", text: "Vakantie of ziekte houdt een verkoop niet meer tegen." },
      { head: "U ziet wat eraan komt", text: "Open offertes en verwacht werk op één scherm." },
    ] },
    steps: { title: "Overstappen zonder rommel", items: [
      { name: "Afspreken", text: "Welke stappen, welke velden, wie mag wat zien." },
      { name: "Opruimen", text: "We schonen uw lijsten op voordat er iets wordt overgezet." },
      { name: "Koppelen", text: "Eén tool tegelijk, getest met echt werk." },
      { name: "Gebruiken", text: "We trainen het team en blijven de eerste weken dichtbij." },
    ] },
    proof: { title: "Van spreadsheets naar één CRM", text: "Bij Dr. Görkem Atsal Clinic stonden verkoop, prijzen en patiëntgegevens verspreid over spreadsheets. Sia voegde een CRM toe: elke aanvraag en de volgende stap staan nu op één plek, en de planning van patiënten loopt automatisch. Een nieuw CRM op maat met AI is in ontwikkeling.", link: "Bekijk eerst en nu" },
    faqTitle: "Goed om te weten",
    faqs: [
      { question: "Welk CRM gebruikt u?", answer: "Het CRM dat past. Voor veel teams is een bestaand product genoeg. Is uw manier van werken bijzonder, dan kunnen we iets kleins bouwen. Wij adviseren, u kiest." },
      { question: "Kunnen we Excel houden?", answer: "Om te rekenen wel. Voor klanten niet: twee plekken betekent twee waarheden. U kunt uw gegevens altijd naar Excel exporteren." },
      { question: "Wat gebeurt er met onze oude gegevens?", answer: "We schonen eerst een kopie op en laten u het resultaat zien. Pas als u akkoord bent, zetten we die over. Uw originele bestanden blijven zoals ze zijn." },
      { question: "Wat kost het?", answer: "Eén vaste prijs voor de inrichting. De licentie van een CRM-product, als u die nodig heeft, betaalt u rechtstreeks aan de leverancier. U ziet alles voordat u beslist." },
    ],
    close: { title: "Waar staan uw klanten nu?", text: "Tel de plekken. In een kort gesprek laten we zien hoe het er één kan worden.", cta: "Plan een kort gesprek" },
  },
  {
    crumb: "CRM ve sistem entegrasyonu",
    title: "Bir müşteri. Bir kart. Herkes aynı şeyi görür.",
    lead: "Müşterileriniz gelen kutularına, sohbetlere ve listelere dağılmış durumda. Onları satış şeklinize uyan tek bir CRM'de topluyor, zaten kullandığınız araçları bağlıyoruz.",
    main: "Müşterilerimi bir araya getirin", second: "Örneği bağlayın",
    problem: { title: "CRM olmadan böyle görünür", items: [
      { head: "\"Onlarla en son kim konuştu?\"", text: "Yanıt birinin WhatsApp'ında." },
      { head: "Üç liste, üç telefon numarası", text: "Hangisinin doğru olduğunu kimse bilmiyor." },
      { head: "Sessizliğe gömülen teklifler", text: "Müşteri hayır dediği için değil, kimse aramadığı için." },
      { head: "Kimsenin açmadığı bir CRM", text: "Ekibinize göre değil, yazılıma göre kurulmuş." },
    ] },
    work: { title: "Neyi kuruyoruz", lead: "Uygunsa hazır bir CRM, uygun değilse size özel küçük bir sistem. Hangisi olduğunu ve nedenini söyleriz.", items: [
      { head: "Satış adımlarınız", text: "İlk mesajdan anlaşmaya, kendi kelimelerinizle." },
      { head: "Eski listeleriniz, temizlenmiş", text: "Tekrarlar çıkarılır, numaralar kontrol edilir, bir kez taşınır." },
      { head: "Araçlarınız bağlı", text: "Web sitesi, e-posta, WhatsApp, takvim ve muhasebe aynı kartı doldurur." },
      { head: "Hatırlatmalar ve genel görünüm", text: "Bugün sıra kimde, bu ay ne geliyor." },
    ] },
    benefits: { title: "Ekibiniz neyi fark eder", items: [
      { head: "Hiçbir talep kaybolmaz", text: "Her birinin bir sonraki adımı ve sorumlusu vardır." },
      { head: "Herkes devralabilir", text: "Tatil ya da hastalık artık bir satışı durdurmaz." },
      { head: "Geleni görürsünüz", text: "Açık teklifler ve beklenen iş tek ekranda." },
    ] },
    steps: { title: "Karmaşa olmadan geçiş", items: [
      { name: "Anlaşmak", text: "Hangi adımlar, hangi alanlar, kim neyi görebilir." },
      { name: "Temizlemek", text: "Bir şey taşınmadan önce listelerinizi toparlarız." },
      { name: "Bağlamak", text: "Her seferinde bir araç, gerçek işle test edilerek." },
      { name: "Kullanmak", text: "Ekibi eğitir, ilk haftalarda yakınınızda oluruz." },
    ] },
    proof: { title: "Tablolardan tek bir CRM'e", text: "Dr. Görkem Atsal Clinic'te satış, fiyat ve hasta bilgileri tablolara dağılmıştı. Sia bir CRM ekledi: her talep ve sonraki adımı artık tek yerde, hasta planlaması ise kendiliğinden yürüyor. Yapay zekâlı, kliniğe özel yeni bir CRM geliştiriliyor.", link: "Öncesini ve sonrasını görün" },
    faqTitle: "Bilmeniz iyi olur",
    faqs: [
      { question: "Hangi CRM'i kullanıyorsunuz?", answer: "Uygun olanı. Pek çok ekip için hazır bir ürün yeterlidir. Çalışma şekliniz özelse küçük bir sistem kurabiliriz. Biz öneririz, siz seçersiniz." },
      { question: "Excel'i tutabilir miyiz?", answer: "Hesaplama için evet. Müşteriler için hayır: iki yer, iki ayrı doğru demektir. Verilerinizi her zaman Excel'e aktarabilirsiniz." },
      { question: "Eski verilerimize ne olur?", answer: "Önce bir kopyayı temizler ve sonucu size gösteririz. Ancak siz onaylayınca taşırız. Asıl dosyalarınıza dokunulmaz." },
      { question: "Maliyeti ne kadar?", answer: "Kurulum için tek sabit fiyat. Gerekirse CRM ürününün lisansını doğrudan firmaya ödersiniz. Karar vermeden önce her şeyi görürsünüz." },
    ],
    close: { title: "Müşterileriniz şu anda nerede?", text: "Yerleri sayın. Kısa bir görüşmede nasıl tek yer olabileceğini gösterelim.", cta: "Kısa bir görüşme planlayın" },
  },
);

export const WEBSITES = tri<ServiceTexts>(
  {
    crumb: "Website development",
    title: "A visitor should understand you in five seconds.",
    lead: "We build websites that say what you do, load quickly on a phone and make the next step easy. Every enquiry lands in one place, not in a forgotten inbox.",
    main: "Look at my website", second: "Drag the example",
    problem: { title: "Why a good company can have a bad website", items: [
      { head: "It talks about you", text: "The visitor came with a question, and gets a history." },
      { head: "It is slow on a phone", text: "And that is where many people see it first." },
      { head: "Nobody can change it", text: "A new price takes a week and a phone call." },
      { head: "Enquiries get lost", text: "The form sends an email. Then it depends on who reads it." },
    ] },
    work: { title: "What you get", lead: "From one page for one offer to a complete site in several languages.", items: [
      { head: "Text that is about the customer", text: "We write it with you: the problem, the answer, the next step." },
      { head: "Built for the phone first", text: "Fast, readable and easy to use with one thumb." },
      { head: "Ready to be found", text: "Clear pages, clean code and the technical side of SEO done from the start." },
      { head: "Connected", text: "Forms, WhatsApp and bookings go to your CRM or calendar, with their source." },
    ] },
    benefits: { title: "What it is for", items: [
      { head: "The right people contact you", text: "Because the page says for whom you work and for whom not." },
      { head: "You can change it yourself", text: "Texts, prices and photos, without waiting for us." },
      { head: "You see what works", text: "Which page and which ad brought the enquiry." },
    ] },
    steps: { title: "From first call to live", items: [
      { name: "Choose", text: "One goal for the site. Everything else supports it." },
      { name: "Write", text: "The text comes first, the design follows." },
      { name: "Show", text: "You see a working page early, on your own phone." },
      { name: "Launch", text: "We keep your existing addresses, so Google and old links still find you." },
    ] },
    proof: { title: "A clinic website with a clear next step", text: "The old website of Dr. Görkem Atsal Clinic had no form to ask for a consultation. The improved site has one on the first screen, and a visitor can also start on WhatsApp.", link: "See the project" },
    faqTitle: "Practical questions",
    faqs: [
      { question: "Can you improve our current website instead?", answer: "Often, yes. If the base is good, better text and a clear form may be enough. We look at that first." },
      { question: "Who writes the text?", answer: "We do, together with you. You know your customers, we know how a page works. You approve every page." },
      { question: "Can it be in more than one language?", answer: "Yes. This website runs in English, Dutch and Turkish from one system." },
      { question: "Who owns the website?", answer: "You do. The domain, the text and the site are yours after payment." },
      { question: "What does it cost?", answer: "One fixed price, based on the number of pages and what has to be connected. Hosting and small changes can be a fixed amount a month. You see it before you decide." },
    ],
    close: { title: "Send us your web address.", text: "We look at it as a customer would, and tell you in a short call what we would change first.", cta: "Have my website checked" },
  },
  {
    crumb: "Websites",
    title: "Een bezoeker moet u in vijf seconden begrijpen.",
    lead: "Wij bouwen websites die zeggen wat u doet, snel laden op een telefoon en de volgende stap makkelijk maken. Elke aanvraag komt op één plek, niet in een vergeten inbox.",
    main: "Bekijk mijn website", second: "Schuif door het voorbeeld",
    problem: { title: "Waarom een goed bedrijf een slechte website kan hebben", items: [
      { head: "Hij gaat over u", text: "De bezoeker kwam met een vraag, en krijgt een geschiedenis." },
      { head: "Hij is traag op een telefoon", text: "En juist daar zien veel mensen hem het eerst." },
      { head: "Niemand kan hem aanpassen", text: "Een nieuwe prijs kost een week en een telefoontje." },
      { head: "Aanvragen raken zoek", text: "Het formulier stuurt een e-mail. Daarna hangt het ervan af wie die leest." },
    ] },
    work: { title: "Wat u krijgt", lead: "Van één pagina voor één aanbod tot een complete site in meerdere talen.", items: [
      { head: "Tekst die over de klant gaat", text: "We schrijven die met u: het probleem, het antwoord, de volgende stap." },
      { head: "Eerst gemaakt voor de telefoon", text: "Snel, leesbaar en makkelijk te bedienen met één duim." },
      { head: "Klaar om gevonden te worden", text: "Duidelijke pagina's, schone code en de technische kant van SEO vanaf het begin geregeld." },
      { head: "Gekoppeld", text: "Formulieren, WhatsApp en afspraken gaan naar uw CRM of agenda, met hun bron." },
    ] },
    benefits: { title: "Waar het voor dient", items: [
      { head: "De juiste mensen nemen contact op", text: "Omdat de pagina zegt voor wie u werkt en voor wie niet." },
      { head: "U past hem zelf aan", text: "Teksten, prijzen en foto's, zonder op ons te wachten." },
      { head: "U ziet wat werkt", text: "Welke pagina en welke advertentie de aanvraag opleverde." },
    ] },
    steps: { title: "Van eerste gesprek tot online", items: [
      { name: "Kiezen", text: "Eén doel voor de site. De rest ondersteunt dat." },
      { name: "Schrijven", text: "Eerst de tekst, daarna het ontwerp." },
      { name: "Laten zien", text: "U ziet al vroeg een werkende pagina, op uw eigen telefoon." },
      { name: "Online zetten", text: "We houden uw bestaande adressen, zodat Google en oude links u blijven vinden." },
    ] },
    proof: { title: "Een klinieksite met een duidelijke volgende stap", text: "De oude website van Dr. Görkem Atsal Clinic had geen formulier om een consult aan te vragen. De betere site heeft er één op het eerste scherm, en een bezoeker kan ook beginnen via WhatsApp.", link: "Bekijk het project" },
    faqTitle: "Praktische vragen",
    faqs: [
      { question: "Kunt u ook onze huidige website verbeteren?", answer: "Vaak wel. Is de basis goed, dan kunnen betere tekst en een duidelijk formulier genoeg zijn. Daar kijken we eerst naar." },
      { question: "Wie schrijft de tekst?", answer: "Wij, samen met u. U kent uw klanten, wij weten hoe een pagina werkt. U keurt elke pagina goed." },
      { question: "Kan het in meer dan één taal?", answer: "Ja. Deze website draait in het Engels, Nederlands en Turks vanuit één systeem." },
      { question: "Van wie is de website?", answer: "Van u. Het domein, de tekst en de site zijn van u na betaling." },
      { question: "Wat kost het?", answer: "Eén vaste prijs, op basis van het aantal pagina's en wat er gekoppeld moet worden. Hosting en kleine aanpassingen kunnen voor een vast bedrag per maand. U ziet het voordat u beslist." },
    ],
    close: { title: "Stuur ons uw webadres.", text: "We bekijken hem zoals een klant dat doet, en vertellen in een kort gesprek wat we als eerste zouden veranderen.", cta: "Laat mijn website bekijken" },
  },
  {
    crumb: "Web sitesi geliştirme",
    title: "Bir ziyaretçi sizi beş saniyede anlamalı.",
    lead: "Ne yaptığınızı söyleyen, telefonda hızlı açılan ve sonraki adımı kolaylaştıran web siteleri kuruyoruz. Her talep unutulmuş bir gelen kutusuna değil, tek bir yere düşer.",
    main: "Web siteme bakın", second: "Örneği sürükleyin",
    problem: { title: "İyi bir şirketin neden kötü bir sitesi olabilir", items: [
      { head: "Sizi anlatıyor", text: "Ziyaretçi bir soruyla geldi, karşısına tarihçe çıktı." },
      { head: "Telefonda yavaş", text: "Oysa pek çok kişi onu ilk kez orada görür." },
      { head: "Kimse değiştiremiyor", text: "Yeni bir fiyat bir hafta ve bir telefon demek." },
      { head: "Talepler kayboluyor", text: "Form bir e-posta gönderir. Gerisi onu kimin okuduğuna kalır." },
    ] },
    work: { title: "Ne elde edersiniz", lead: "Tek bir hizmet için tek sayfadan, birkaç dilde eksiksiz bir siteye kadar.", items: [
      { head: "Müşteriyi anlatan metin", text: "Sizinle birlikte yazarız: sorun, yanıt, sonraki adım." },
      { head: "Önce telefon için kurulmuş", text: "Hızlı, okunaklı ve tek parmakla kullanması kolay." },
      { head: "Bulunmaya hazır", text: "Net sayfalar, temiz kod ve SEO'nun teknik tarafı baştan tamam." },
      { head: "Bağlı", text: "Formlar, WhatsApp ve randevular kaynağıyla birlikte CRM'inize ya da takviminize gider." },
    ] },
    benefits: { title: "Ne işe yarar", items: [
      { head: "Size doğru kişiler ulaşır", text: "Çünkü sayfa kimin için çalıştığınızı ve kimin için çalışmadığınızı söyler." },
      { head: "Kendiniz değiştirebilirsiniz", text: "Metin, fiyat ve fotoğrafları bizi beklemeden." },
      { head: "Neyin işe yaradığını görürsünüz", text: "Talebi hangi sayfanın ve hangi reklamın getirdiğini." },
    ] },
    steps: { title: "İlk görüşmeden yayına", items: [
      { name: "Seçmek", text: "Site için tek bir hedef. Geri kalan her şey onu destekler." },
      { name: "Yazmak", text: "Önce metin, sonra tasarım." },
      { name: "Göstermek", text: "Çalışan bir sayfayı erkenden, kendi telefonunuzda görürsünüz." },
      { name: "Yayınlamak", text: "Mevcut adreslerinizi koruruz; Google ve eski bağlantılar sizi bulmaya devam eder." },
    ] },
    proof: { title: "Sonraki adımı net bir klinik sitesi", text: "Dr. Görkem Atsal Clinic'in eski sitesinde konsültasyon istemek için form yoktu. Geliştirilen sitede ilk ekranda bir form var ve ziyaretçi WhatsApp'tan da başlayabiliyor.", link: "Projeyi görün" },
    faqTitle: "Pratik sorular",
    faqs: [
      { question: "Mevcut sitemizi geliştirebilir misiniz?", answer: "Çoğu zaman evet. Temeli iyiyse daha iyi bir metin ve net bir form yetebilir. Önce buna bakarız." },
      { question: "Metni kim yazıyor?", answer: "Biz, sizinle birlikte. Siz müşterilerinizi tanırsınız, biz bir sayfanın nasıl çalıştığını biliriz. Her sayfayı siz onaylarsınız." },
      { question: "Birden fazla dilde olabilir mi?", answer: "Evet. Bu web sitesi tek bir sistemden İngilizce, Felemenkçe ve Türkçe olarak çalışıyor." },
      { question: "Web sitesi kimin olur?", answer: "Sizin. Alan adı, metin ve site ödemeden sonra size aittir." },
      { question: "Maliyeti ne kadar?", answer: "Sayfa sayısına ve bağlanması gerekenlere göre tek sabit fiyat. Barındırma ve küçük değişiklikler aylık sabit bir tutar olabilir. Karar vermeden önce görürsünüz." },
    ],
    close: { title: "Bize web adresinizi gönderin.", text: "Ona bir müşteri gözüyle bakar, kısa bir görüşmede önce neyi değiştireceğimizi söyleriz.", cta: "Sitemi inceletin" },
  },
);

export interface MarketingTexts extends ServiceTexts {
  channels: { title: string; items: { name: string; text: string; href: string }[] };
}

export const MARKETING = tri<MarketingTexts>(
  {
    crumb: "Digital marketing",
    title: "Know what a new customer costs you.",
    lead: "Ads, search, reviews and a website only make sense together, and only when you can follow an enquiry to the sale. We run them and show you that number.",
    main: "Check my marketing", second: "Work out your number",
    problem: { title: "Where the budget disappears", items: [
      { head: "Clicks instead of customers", text: "The report is green, the agenda is empty." },
      { head: "Every channel on its own", text: "The ad agency, the website builder and your sales team never speak." },
      { head: "Slow follow-up", text: "The enquiry was good. The answer came two days later." },
      { head: "Nobody measures the end", text: "So the budget goes to what looks cheap, not to what sells." },
    ] },
    work: { title: "How we work", lead: "First we make sure the end can be measured. Then we spend money.", items: [
      { head: "Tracking to the sale", text: "Every enquiry carries its source into your CRM." },
      { head: "One offer at a time", text: "A clear page, a clear ad, a clear next step." },
      { head: "Weekly tests", text: "We change one thing, look at the result and keep what works." },
      { head: "A report you can read", text: "What was spent, what came in, what we do next." },
    ] },
    benefits: { title: "What you gain", items: [
      { head: "You can stop what doesn't work", text: "Because you see it, in euros." },
      { head: "Your accounts stay yours", text: "Ads run in your own Google and Meta accounts." },
      { head: "No promises we can't keep", text: "We don't guarantee positions or numbers. We show what happens." },
    ] },
    channels: { title: "What we can run for you", items: [
      { name: "Google Ads", text: "For people who are searching for it right now.", href: "/services/google-ads" },
      { name: "Meta Ads", text: "For people who don't know yet that they need you.", href: "/services/meta-ads" },
      { name: "Website and SEO", text: "Pages that answer what your customers type into Google.", href: "/services/website-development" },
      { name: "Reviews", text: "The first thing people check before they contact you.", href: "/products/reputation-ai" },
      { name: "Follow-up", text: "A CRM, so no enquiry goes cold.", href: "/services/crm-integrations" },
      { name: "Answering after hours", text: "An AI receptionist for messages in the evening.", href: "/products/whatsapp-ai" },
    ] },
    proof: { title: "Ads, website and CRM in one hand", text: "For Dr. Görkem Atsal Clinic, Sia set up and runs the Google and Meta campaigns, and adjusts them to what brings real enquiries. The website and the CRM come from the same person, so the parts fit together.", link: "Read about the clinic" },
    faqTitle: "Honest answers",
    faqs: [
      { question: "How much budget do I need?", answer: "Enough to learn something. That depends on your market and how much a click costs there. We look it up before you spend anything, and tell you if ads don't make sense for you yet." },
      { question: "How quickly will I see results?", answer: "Ads can bring enquiries soon after the start, but the platform needs a learning period. SEO takes months. We don't promise numbers." },
      { question: "Do you also make the ads?", answer: "Yes, the text and the images. You approve them before they run." },
      { question: "What does it cost?", answer: "You pay the ad budget directly to Google or Meta. Our work has a fixed price that you see before you decide." },
    ],
    close: { title: "Don't know the number yet?", text: "Then that is where we start. In a short call we look at what you spend and what you can already measure.", cta: "Plan a short call" },
  },
  {
    crumb: "Digitale marketing",
    title: "Weet wat een nieuwe klant u kost.",
    lead: "Advertenties, zoekmachines, reviews en een website hebben alleen samen zin, en alleen als u een aanvraag kunt volgen tot de verkoop. Wij beheren ze en laten u dat cijfer zien.",
    main: "Bekijk mijn marketing", second: "Reken uw cijfer uit",
    problem: { title: "Waar het budget verdwijnt", items: [
      { head: "Klikken in plaats van klanten", text: "Het rapport is groen, de agenda is leeg." },
      { head: "Elk kanaal apart", text: "Het advertentiebureau, de websitebouwer en uw verkoopteam spreken elkaar nooit." },
      { head: "Trage opvolging", text: "De aanvraag was goed. Het antwoord kwam twee dagen later." },
      { head: "Niemand meet het einde", text: "Dus gaat het budget naar wat goedkoop lijkt, niet naar wat verkoopt." },
    ] },
    work: { title: "Hoe we werken", lead: "Eerst zorgen we dat het einde te meten is. Dan pas geven we geld uit.", items: [
      { head: "Meten tot de verkoop", text: "Elke aanvraag neemt zijn bron mee naar uw CRM." },
      { head: "Eén aanbod tegelijk", text: "Een duidelijke pagina, een duidelijke advertentie, een duidelijke volgende stap." },
      { head: "Elke week testen", text: "We veranderen één ding, bekijken het resultaat en houden wat werkt." },
      { head: "Een rapport dat u kunt lezen", text: "Wat is uitgegeven, wat kwam binnen, wat doen we hierna." },
    ] },
    benefits: { title: "Wat u wint", items: [
      { head: "U kunt stoppen met wat niet werkt", text: "Omdat u het ziet, in euro's." },
      { head: "Uw accounts blijven van u", text: "Advertenties draaien in uw eigen Google- en Meta-account." },
      { head: "Geen beloftes die we niet waarmaken", text: "We garanderen geen posities of aantallen. We laten zien wat er gebeurt." },
    ] },
    channels: { title: "Wat we voor u kunnen beheren", items: [
      { name: "Google Ads", text: "Voor mensen die er nu naar zoeken.", href: "/services/google-ads" },
      { name: "Meta Ads", text: "Voor mensen die nog niet weten dat ze u nodig hebben.", href: "/services/meta-ads" },
      { name: "Website en SEO", text: "Pagina's die antwoord geven op wat uw klanten in Google typen.", href: "/services/website-development" },
      { name: "Reviews", text: "Het eerste dat mensen bekijken voordat ze contact opnemen.", href: "/products/reputation-ai" },
      { name: "Opvolging", text: "Een CRM, zodat geen aanvraag koud wordt.", href: "/services/crm-integrations" },
      { name: "Antwoord na sluitingstijd", text: "Een AI-receptionist voor berichten in de avond.", href: "/products/whatsapp-ai" },
    ] },
    proof: { title: "Advertenties, website en CRM in één hand", text: "Voor Dr. Görkem Atsal Clinic heeft Sia de Google- en Meta-campagnes opgezet en beheert die, en past ze aan op wat echte aanvragen oplevert. De website en het CRM komen van dezelfde persoon, dus de onderdelen passen bij elkaar.", link: "Lees over de kliniek" },
    faqTitle: "Eerlijke antwoorden",
    faqs: [
      { question: "Hoeveel budget heb ik nodig?", answer: "Genoeg om iets te leren. Dat hangt af van uw markt en wat een klik daar kost. We zoeken dat op voordat u iets uitgeeft, en zeggen het als advertenties voor u nog geen zin hebben." },
      { question: "Hoe snel zie ik resultaat?", answer: "Advertenties kunnen snel na de start aanvragen opleveren, maar het platform heeft een leerperiode nodig. SEO duurt maanden. We beloven geen aantallen." },
      { question: "Maakt u de advertenties ook?", answer: "Ja, de tekst en de beelden. U keurt ze goed voordat ze draaien." },
      { question: "Wat kost het?", answer: "Het advertentiebudget betaalt u rechtstreeks aan Google of Meta. Ons werk heeft een vaste prijs, die u ziet voordat u beslist." },
    ],
    close: { title: "Weet u het cijfer nog niet?", text: "Dan beginnen we daar. In een kort gesprek kijken we wat u uitgeeft en wat u nu al kunt meten.", cta: "Plan een kort gesprek" },
  },
  {
    crumb: "Dijital pazarlama",
    title: "Yeni bir müşterinin size maliyetini bilin.",
    lead: "Reklam, arama, yorumlar ve web sitesi ancak birlikte ve bir talebi satışa kadar izleyebildiğinizde anlamlıdır. Biz yönetiyor ve o rakamı size gösteriyoruz.",
    main: "Pazarlamama bakın", second: "Rakamınızı hesaplayın",
    problem: { title: "Bütçe nerede kayboluyor", items: [
      { head: "Müşteri yerine tıklama", text: "Rapor yeşil, takvim boş." },
      { head: "Her kanal kendi başına", text: "Reklam ajansı, site yapan firma ve satış ekibiniz hiç konuşmuyor." },
      { head: "Geç takip", text: "Talep iyiydi. Yanıt iki gün sonra geldi." },
      { head: "Sonu kimse ölçmüyor", text: "Bu yüzden bütçe satana değil, ucuz görünene gidiyor." },
    ] },
    work: { title: "Nasıl çalışıyoruz", lead: "Önce sonun ölçülebilir olmasını sağlarız. Sonra para harcarız.", items: [
      { head: "Satışa kadar ölçüm", text: "Her talep kaynağını CRM'inize taşır." },
      { head: "Her seferinde tek teklif", text: "Net bir sayfa, net bir reklam, net bir sonraki adım." },
      { head: "Haftalık testler", text: "Tek şeyi değiştirir, sonuca bakar, işe yarayanı tutarız." },
      { head: "Okuyabileceğiniz bir rapor", text: "Ne harcandı, ne geldi, sırada ne var." },
    ] },
    benefits: { title: "Ne kazanırsınız", items: [
      { head: "İşe yaramayanı durdurabilirsiniz", text: "Çünkü onu euro olarak görürsünüz." },
      { head: "Hesaplarınız sizde kalır", text: "Reklamlar kendi Google ve Meta hesaplarınızda yürür." },
      { head: "Tutamayacağımız söz yok", text: "Sıra ya da sayı garantisi vermeyiz. Ne olduğunu gösteririz." },
    ] },
    channels: { title: "Sizin için neleri yönetebiliriz", items: [
      { name: "Google Ads", text: "Şu anda bunu arayan kişiler için.", href: "/services/google-ads" },
      { name: "Meta Ads", text: "Size ihtiyacı olduğunu henüz bilmeyenler için.", href: "/services/meta-ads" },
      { name: "Web sitesi ve SEO", text: "Müşterilerinizin Google'a yazdığına yanıt veren sayfalar.", href: "/services/website-development" },
      { name: "Yorumlar", text: "Sizinle iletişime geçmeden önce ilk bakılan şey.", href: "/products/reputation-ai" },
      { name: "Takip", text: "Hiçbir talebin soğumaması için bir CRM.", href: "/services/crm-integrations" },
      { name: "Mesai dışında yanıt", text: "Akşam gelen mesajlar için bir AI resepsiyonist.", href: "/products/whatsapp-ai" },
    ] },
    proof: { title: "Reklam, site ve CRM tek elde", text: "Dr. Görkem Atsal Clinic'in Google ve Meta kampanyalarını Sia kurdu ve yönetiyor; gerçek talep getirene göre ayarlıyor. Web sitesi ve CRM de aynı kişiden geldiği için parçalar birbirine uyuyor.", link: "Klinik hakkında okuyun" },
    faqTitle: "Dürüst yanıtlar",
    faqs: [
      { question: "Ne kadar bütçeye ihtiyacım var?", answer: "Bir şey öğrenmeye yetecek kadar. Bu, pazarınıza ve orada bir tıklamanın maliyetine bağlıdır. Siz harcamadan önce araştırır, reklam sizin için henüz anlamlı değilse söyleriz." },
      { question: "Sonuçları ne zaman görürüm?", answer: "Reklamlar başladıktan kısa süre sonra talep getirebilir, ancak platformun bir öğrenme dönemine ihtiyacı vardır. SEO aylar sürer. Sayı sözü vermeyiz." },
      { question: "Reklamları da siz mi hazırlıyorsunuz?", answer: "Evet, metni ve görselleri. Yayına girmeden önce siz onaylarsınız." },
      { question: "Maliyeti ne kadar?", answer: "Reklam bütçesini doğrudan Google'a ya da Meta'ya ödersiniz. Bizim işimizin sabit bir fiyatı vardır ve karar vermeden önce görürsünüz." },
    ],
    close: { title: "Rakamı henüz bilmiyor musunuz?", text: "O zaman oradan başlarız. Kısa bir görüşmede ne harcadığınıza ve şimdiden neyi ölçebildiğinize bakarız.", cta: "Kısa bir görüşme planlayın" },
  },
);
