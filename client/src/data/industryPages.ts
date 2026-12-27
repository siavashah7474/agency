import { tri } from "@/i18n/tri";
import type { Fact } from "@/components/site/kit";

// Four industry pages. Each has its own order and demonstration (pages/industries/). The clinic page
// has its own file, data/clinicsData.ts. No results are promised and no clients are invented:
// "benefits" says what the work is for, not what somebody else gained.

export interface IndustryTexts {
  crumb: string; title: string; lead: string; cta: string;
  problem: { title: string; items: Fact[] };
  solution: { title: string; lead: string; items: Fact[] };
  benefits: { title: string; items: string[] };
  special: { title: string; lead?: string; a: string; aItems: string[]; b: string; bItems: string[] };
  proof?: { title: string; text: string; link: string };
  faqTitle: string; faqs: { question: string; answer: string }[];
  close: { title: string; text: string; cta: string };
}

export const AESTHETIC = tri<IndustryTexts>(
  {
    crumb: "Aesthetic clinics", title: "The patient asks three clinics. Be the one that answers.", cta: "Plan a demo for my clinic",
    lead: "People who travel for a treatment write in their own language, often at night. We help aesthetic, dental and hair clinics give a good first answer and pass the conversation to the right coordinator.",
    problem: { title: "What happens between the message and the visit", items: [
      { head: "The message arrives at midnight", text: "It is afternoon for the patient. By the morning they are talking to someone else." },
      { head: "Every coordinator asks something different", text: "One asks for photos, another for dates. The patient has to repeat everything." },
      { head: "Nobody sees where people drop out", text: "You know what you spent on ads and how many operations you did. In between it is dark." },
    ] },
    solution: { title: "One path, from the first message to coming home", lead: "Every step has an owner and a next step. The practical parts can be prepared, the medical parts stay with your team.", items: [
      { head: "First message", text: "An answer in the patient's language, and the questions your team needs." },
      { head: "Doctor's review", text: "Photos and answers in one file. The doctor decides, not the AI." },
      { head: "Plan and offer", text: "One clear offer, with a reminder when it stays quiet." },
      { head: "Travel", text: "Flight, hotel and transfer in one overview for the whole team." },
      { head: "Aftercare", text: "Check-in messages at the times your doctor chooses." },
    ] },
    benefits: { title: "What changes for your team", items: ["A first answer at any hour, in the patient's language", "Coordinators who start with a complete file", "Fewer people who go quiet because nobody followed up", "A view of which ads bring consultations, not only clicks"] },
    special: { title: "Medical questions stay with people", a: "The system may", aItems: ["Say that it is an AI assistant", "Collect dates, photos and wishes", "Explain practical things: travel, stay, opening hours", "Plan a call with a coordinator"], b: "The system never", bItems: ["Says whether someone is a good candidate", "Promises a result", "Gives advice about medicine", "Uses patient photos for marketing"] },
    proof: { title: "We know this work from the inside", text: "Sia Ahmadi led international patient sales at a private clinic in Istanbul, and has worked with Dr. Görkem Atsal Clinic since November 2023: website, ads, CRM and patient planning.", link: "Read about this clinic" },
    faqTitle: "Questions from aesthetic clinics",
    faqs: [
      { question: "Which languages can it answer in?", answer: "Modern AI models handle the large European languages, Turkish and Arabic well. We test every language you need together with your team before it goes live." },
      { question: "Can it send a price?", answer: "Only prices you have approved, and only in the way you want to say them. If a price depends on the doctor's review, it says so." },
      { question: "What about photos of patients?", answer: "Photos are health data. We agree in writing where they are stored, who can see them and when they are deleted, before the first one arrives." },
      { question: "We already have a CRM. Do we need a new one?", answer: "Usually not. We look at yours first, and connect to it when we can." },
    ],
    close: { title: "Send us the last message you answered too late.", text: "Leave out the name. We show you how the conversation could have gone, on your own number and in your own tone.", cta: "Plan a demo for my clinic" },
  },
  {
    crumb: "Esthetische klinieken", title: "De patiënt vraagt drie klinieken. Wees degene die antwoordt.", cta: "Plan een demo voor mijn kliniek",
    lead: "Mensen die reizen voor een behandeling schrijven in hun eigen taal, vaak 's nachts. We helpen esthetische, tandheelkundige en haarklinieken om een goed eerste antwoord te geven en het gesprek aan de juiste coördinator door te geven.",
    problem: { title: "Wat er gebeurt tussen het bericht en het bezoek", items: [
      { head: "Het bericht komt om middernacht", text: "Voor de patiënt is het middag. Tegen de ochtend praat die al met iemand anders." },
      { head: "Elke coördinator vraagt iets anders", text: "De één vraagt om foto's, de ander om data. De patiënt moet alles herhalen." },
      { head: "Niemand ziet waar mensen afhaken", text: "U weet wat u aan advertenties uitgaf en hoeveel operaties u deed. Daartussen is het donker." },
    ] },
    solution: { title: "Eén route, van het eerste bericht tot weer thuis", lead: "Elke stap heeft een eigenaar en een volgende stap. Het praktische deel kan worden voorbereid, het medische deel blijft bij uw team.", items: [
      { head: "Eerste bericht", text: "Een antwoord in de taal van de patiënt, en de vragen die uw team nodig heeft." },
      { head: "Beoordeling door de arts", text: "Foto's en antwoorden in één dossier. De arts beslist, niet de AI." },
      { head: "Plan en aanbod", text: "Eén duidelijk aanbod, met een herinnering als het stil blijft." },
      { head: "Reis", text: "Vlucht, hotel en vervoer in één overzicht voor het hele team." },
      { head: "Nazorg", text: "Berichten op de momenten die uw arts kiest." },
    ] },
    benefits: { title: "Wat er voor uw team verandert", items: ["Een eerste antwoord op elk uur, in de taal van de patiënt", "Coördinatoren die beginnen met een compleet dossier", "Minder mensen die stil worden omdat niemand opvolgde", "Zicht op welke advertenties consulten opleveren, niet alleen klikken"] },
    special: { title: "Medische vragen blijven bij mensen", a: "Het systeem mag", aItems: ["Zeggen dat het een AI-assistent is", "Data, foto's en wensen verzamelen", "Praktische dingen uitleggen: reis, verblijf, openingstijden", "Een gesprek met een coördinator inplannen"], b: "Het systeem zal nooit", bItems: ["Zeggen of iemand geschikt is voor een behandeling", "Een resultaat beloven", "Advies geven over medicijnen", "Foto's van patiënten voor marketing gebruiken"] },
    proof: { title: "We kennen dit werk van binnenuit", text: "Sia Ahmadi leidde de internationale patiëntensales bij een privékliniek in Istanbul en werkt sinds november 2023 met Dr. Görkem Atsal Clinic: website, advertenties, CRM en patiëntplanning.", link: "Lees over deze kliniek" },
    faqTitle: "Vragen van esthetische klinieken",
    faqs: [
      { question: "In welke talen kan het antwoorden?", answer: "Moderne AI-modellen gaan goed om met de grote Europese talen, Turks en Arabisch. We testen elke taal die u nodig heeft samen met uw team voordat het live gaat." },
      { question: "Kan het een prijs sturen?", answer: "Alleen prijzen die u heeft goedgekeurd, en alleen zoals u ze wilt noemen. Hangt een prijs af van de beoordeling door de arts, dan zegt het dat." },
      { question: "En foto's van patiënten?", answer: "Foto's zijn gezondheidsgegevens. We leggen schriftelijk vast waar ze staan, wie ze mag zien en wanneer ze worden verwijderd, voordat de eerste binnenkomt." },
      { question: "We hebben al een CRM. Is een nieuw nodig?", answer: "Meestal niet. We kijken eerst naar dat van u en koppelen daaraan als het kan." },
    ],
    close: { title: "Stuur ons het laatste bericht dat u te laat beantwoordde.", text: "Laat de naam weg. We laten zien hoe het gesprek had kunnen gaan, op uw eigen nummer en in uw eigen toon.", cta: "Plan een demo voor mijn kliniek" },
  },
  {
    crumb: "Estetik klinikler", title: "Hasta üç kliniğe soruyor. Yanıt veren siz olun.", cta: "Kliniğim için demo planlayın",
    lead: "Tedavi için seyahat edenler kendi dillerinde, çoğu zaman gece yazar. Estetik, diş ve saç kliniklerinin iyi bir ilk yanıt vermesine ve konuşmayı doğru koordinatöre aktarmasına yardım ediyoruz.",
    problem: { title: "Mesaj ile ziyaret arasında olanlar", items: [
      { head: "Mesaj gece yarısı gelir", text: "Hasta için öğleden sonradır. Sabaha kadar başkasıyla konuşmaya başlamıştır." },
      { head: "Her koordinatör başka bir şey sorar", text: "Biri fotoğraf, diğeri tarih ister. Hasta her şeyi tekrar anlatır." },
      { head: "İnsanların nerede vazgeçtiği görülmez", text: "Reklama ne harcadığınızı ve kaç operasyon yaptığınızı bilirsiniz. Arası karanlıktır." },
    ] },
    solution: { title: "İlk mesajdan eve dönüşe tek yol", lead: "Her adımın bir sorumlusu ve bir sonraki adımı vardır. Pratik kısımlar hazırlanabilir, tıbbi kısımlar ekibinizde kalır.", items: [
      { head: "İlk mesaj", text: "Hastanın dilinde bir yanıt ve ekibinizin ihtiyaç duyduğu sorular." },
      { head: "Doktor değerlendirmesi", text: "Fotoğraflar ve yanıtlar tek dosyada. Kararı yapay zekâ değil, doktor verir." },
      { head: "Plan ve teklif", text: "Tek ve net bir teklif, sessizlik olursa bir hatırlatma." },
      { head: "Seyahat", text: "Uçuş, otel ve transfer tüm ekip için tek ekranda." },
      { head: "Bakım sonrası", text: "Doktorunuzun seçtiği zamanlarda kontrol mesajları." },
    ] },
    benefits: { title: "Ekibiniz için ne değişir", items: ["Her saatte, hastanın dilinde ilk yanıt", "Eksiksiz bir dosyayla başlayan koordinatörler", "Kimse takip etmediği için sessizleşen daha az kişi", "Hangi reklamların yalnızca tıklama değil, görüşme getirdiğini görmek"] },
    special: { title: "Tıbbi sorular insanlarda kalır", a: "Sistem şunları yapabilir", aItems: ["Yapay zekâ asistanı olduğunu söylemek", "Tarih, fotoğraf ve istekleri toplamak", "Pratik konuları anlatmak: seyahat, konaklama, çalışma saatleri", "Koordinatörle görüşme planlamak"], b: "Sistem şunları asla yapmaz", bItems: ["Birinin tedaviye uygun olup olmadığını söylemek", "Sonuç vaat etmek", "İlaç konusunda tavsiye vermek", "Hasta fotoğraflarını pazarlamada kullanmak"] },
    proof: { title: "Bu işi içeriden biliyoruz", text: "Sia Ahmadi, İstanbul'daki özel bir klinikte uluslararası hasta satışlarını yönetti ve Kasım 2023'ten beri Dr. Görkem Atsal Clinic ile çalışıyor: web sitesi, reklamlar, CRM ve hasta planlaması.", link: "Bu klinik hakkında okuyun" },
    faqTitle: "Estetik kliniklerden sorular",
    faqs: [
      { question: "Hangi dillerde yanıt verebilir?", answer: "Güncel yapay zekâ modelleri büyük Avrupa dillerinde, Türkçede ve Arapçada iyi çalışır. İhtiyacınız olan her dili yayına almadan önce ekibinizle birlikte test ederiz." },
      { question: "Fiyat gönderebilir mi?", answer: "Yalnızca onayladığınız fiyatları ve yalnızca sizin istediğiniz şekilde. Fiyat doktor değerlendirmesine bağlıysa bunu söyler." },
      { question: "Hasta fotoğrafları ne olacak?", answer: "Fotoğraflar sağlık verisidir. İlk fotoğraf gelmeden önce nerede saklanacağını, kimin görebileceğini ve ne zaman silineceğini yazılı olarak kararlaştırırız." },
      { question: "Zaten bir CRM'imiz var. Yenisi gerekir mi?", answer: "Genellikle hayır. Önce sizinkine bakar, mümkünse ona bağlanırız." },
    ],
    close: { title: "Geç yanıtladığınız son mesajı bize gönderin.", text: "İsmi çıkarın. Konuşmanın kendi numaranızda ve kendi üslubunuzla nasıl geçebileceğini gösterelim.", cta: "Kliniğim için demo planlayın" },
  },
);

export const REAL_ESTATE = tri<IndustryTexts>(
  {
    crumb: "Real estate", title: "Five requests, one Saturday, no phone calls.", cta: "Plan my viewings with me",
    lead: "Viewing requests come from portals, WhatsApp, the website and the phone. We bring them into one list, so planning a Saturday takes minutes and nobody is forgotten afterwards.",
    problem: { title: "Where an agency loses buyers and hours", items: [
      { head: "Four inboxes, one house", text: "The same buyer asks twice, and two colleagues answer." },
      { head: "Planning by telephone", text: "Five calls to fill five time slots, and one person who does not show up." },
      { head: "After the viewing it goes quiet", text: "The buyers who said \"we'll think about it\" are never called again." },
      { head: "The seller asks how it is going", text: "And you have to look it up in four places." },
    ] },
    solution: { title: "What we set up", lead: "It works with the software you already use where that is possible.", items: [
      { head: "One list of requests", text: "Portal emails, website, WhatsApp and phone notes, with double requests joined." },
      { head: "Self-service viewing times", text: "Buyers choose a free time. The confirmation and the reminder go out by themselves." },
      { head: "Follow-up after each viewing", text: "A short question the next day. The answer lands next to the buyer's name." },
      { head: "A weekly note for the seller", text: "Requests, viewings and reactions, prepared for you to check and send." },
      { head: "Answers after hours", text: "Practical questions about the house, from the information you approved." },
      { head: "Buyers for the next house", text: "Search wishes saved, so you know who to call first." },
    ] },
    benefits: { title: "What your Saturday gains", items: ["Less planning by phone", "A quick first answer to every request", "Every buyer asked how it was", "A seller who hears from you before asking"] },
    special: { title: "The same request, two ways", lead: "A made-up example of what we change.", a: "With one list", aItems: ["18:40 The buyer asks for a viewing", "18:41 A confirmation with three free times", "18:44 Saturday 10:40 is booked", "Friday A reminder goes out", "Monday \"How was it?\" with one tap to answer"], b: "Without", bItems: ["18:40 The buyer asks for a viewing", "Next day, 10:15 Someone sees the email", "11:30 First call, no answer", "Two days later A time is agreed", "Afterwards Nothing"] },
    faqTitle: "Questions from estate agents",
    faqs: [
      { question: "Does it work with our estate agent software?", answer: "That depends on whether your software allows connections. We check that during the free check and tell you before you spend anything." },
      { question: "Can buyers from a portal be added automatically?", answer: "Most portals send an email for each request. We can read those emails and put the details in the list." },
      { question: "Does the AI decide who gets the viewing?", answer: "No. It plans in the order and by the rules you set. Choosing between people stays your decision, also because of the rules on equal treatment." },
      { question: "Have you done this for an agency before?", answer: "Not for an estate agency yet. We have done the same kind of work, enquiries, planning and follow-up, for a clinic. You can read about that in our work." },
    ],
    close: { title: "How many calls did last Saturday take?", text: "Tell us. We show you what the same day looks like with one list.", cta: "Plan my viewings with me" },
  },
  {
    crumb: "Makelaars", title: "Vijf aanvragen, één zaterdag, geen telefoontjes.", cta: "Bekijk mijn planning met mij",
    lead: "Aanvragen voor bezichtigingen komen via portalen, WhatsApp, de website en de telefoon. We brengen ze in één lijst, zodat een zaterdag plannen minuten kost en daarna niemand wordt vergeten.",
    problem: { title: "Waar een makelaar kopers en uren verliest", items: [
      { head: "Vier inboxen, één huis", text: "Dezelfde koper vraagt het twee keer, en twee collega's antwoorden." },
      { head: "Plannen per telefoon", text: "Vijf telefoontjes voor vijf tijden, en één persoon die niet komt." },
      { head: "Na de bezichtiging wordt het stil", text: "Kopers die zeiden \"we denken erover na\" worden nooit meer gebeld." },
      { head: "De verkoper vraagt hoe het gaat", text: "En u moet het op vier plekken opzoeken." },
    ] },
    solution: { title: "Wat we inrichten", lead: "Waar het kan, werkt het met de software die u al gebruikt.", items: [
      { head: "Eén lijst met aanvragen", text: "E-mails van portalen, website, WhatsApp en telefoonnotities, met dubbele aanvragen samengevoegd." },
      { head: "Zelf een tijd kiezen", text: "Kopers kiezen een vrije tijd. De bevestiging en de herinnering gaan vanzelf uit." },
      { head: "Opvolging na elke bezichtiging", text: "Een korte vraag de volgende dag. Het antwoord komt bij de naam van de koper." },
      { head: "Een wekelijks bericht voor de verkoper", text: "Aanvragen, bezichtigingen en reacties, voorbereid zodat u het kunt nakijken en versturen." },
      { head: "Antwoord na sluitingstijd", text: "Praktische vragen over het huis, uit de informatie die u heeft goedgekeurd." },
      { head: "Kopers voor het volgende huis", text: "Zoekwensen bewaard, zodat u weet wie u als eerste belt." },
    ] },
    benefits: { title: "Wat uw zaterdag oplevert", items: ["Minder plannen per telefoon", "Snel een eerste antwoord op elke aanvraag", "Elke koper gevraagd hoe het was", "Een verkoper die van u hoort voordat hij erom vraagt"] },
    special: { title: "Dezelfde aanvraag, twee manieren", lead: "Een verzonnen voorbeeld van wat we veranderen.", a: "Met één lijst", aItems: ["18:40 De koper vraagt een bezichtiging aan", "18:41 Een bevestiging met drie vrije tijden", "18:44 Zaterdag 10:40 is geboekt", "Vrijdag Er gaat een herinnering uit", "Maandag \"Hoe was het?\" met één tik te beantwoorden"], b: "Zonder", bItems: ["18:40 De koper vraagt een bezichtiging aan", "Volgende dag, 10:15 Iemand ziet de e-mail", "11:30 Eerste telefoontje, geen gehoor", "Twee dagen later Er is een tijd afgesproken", "Daarna Niets"] },
    faqTitle: "Vragen van makelaars",
    faqs: [
      { question: "Werkt het met onze makelaarssoftware?", answer: "Dat hangt ervan af of uw software koppelingen toelaat. We zoeken dat uit tijdens de gratis check en vertellen het voordat u iets uitgeeft." },
      { question: "Kunnen kopers van een portaal automatisch worden toegevoegd?", answer: "De meeste portalen sturen per aanvraag een e-mail. Die e-mails kunnen we lezen en de gegevens in de lijst zetten." },
      { question: "Beslist de AI wie de bezichtiging krijgt?", answer: "Nee. Het plant in de volgorde en volgens de regels die u instelt. Kiezen tussen mensen blijft uw beslissing, ook vanwege de regels over gelijke behandeling." },
      { question: "Heeft u dit al voor een makelaar gedaan?", answer: "Nog niet voor een makelaar. We deden hetzelfde soort werk, aanvragen, planning en opvolging, voor een kliniek. Daarover leest u bij ons werk." },
    ],
    close: { title: "Hoeveel telefoontjes kostte afgelopen zaterdag?", text: "Vertel het ons. We laten zien hoe dezelfde dag eruitziet met één lijst.", cta: "Bekijk mijn planning met mij" },
  },
  {
    crumb: "Emlak", title: "Beş talep, bir cumartesi, sıfır telefon.", cta: "Planlamama birlikte bakalım",
    lead: "Yer gösterme talepleri portallardan, WhatsApp'tan, web sitesinden ve telefondan gelir. Hepsini tek listede topluyoruz; bir cumartesiyi planlamak dakikalar sürüyor ve sonrasında kimse unutulmuyor.",
    problem: { title: "Bir emlak ofisi alıcıyı ve zamanı nerede kaybeder", items: [
      { head: "Dört gelen kutusu, tek ev", text: "Aynı alıcı iki kez sorar, iki çalışan yanıt verir." },
      { head: "Telefonla planlama", text: "Beş saat için beş telefon ve gelmeyen bir kişi." },
      { head: "Gösterimden sonra sessizlik", text: "\"Düşüneceğiz\" diyen alıcılar bir daha aranmaz." },
      { head: "Satıcı nasıl gittiğini sorar", text: "Siz de dört ayrı yere bakmak zorunda kalırsınız." },
    ] },
    solution: { title: "Neyi kuruyoruz", lead: "Mümkün olan yerde zaten kullandığınız yazılımla çalışır.", items: [
      { head: "Tek talep listesi", text: "Portal e-postaları, web sitesi, WhatsApp ve telefon notları; çift talepler birleştirilir." },
      { head: "Saatini alıcı seçer", text: "Alıcı boş bir saat seçer. Onay ve hatırlatma kendiliğinden gider." },
      { head: "Her gösterimden sonra takip", text: "Ertesi gün kısa bir soru. Yanıt alıcının adının yanına düşer." },
      { head: "Satıcıya haftalık not", text: "Talepler, gösterimler ve tepkiler; siz kontrol edip gönderin diye hazırlanır." },
      { head: "Mesai dışında yanıt", text: "Evle ilgili pratik sorular, onayladığınız bilgilerden yanıtlanır." },
      { head: "Bir sonraki ev için alıcılar", text: "Arama istekleri kayıtlıdır, önce kimi arayacağınızı bilirsiniz." },
    ] },
    benefits: { title: "Cumartesiniz ne kazanır", items: ["Telefonla daha az planlama", "Her talebe hızlı ilk yanıt", "Her alıcıya nasıl bulduğunun sorulması", "Sormadan önce sizden haber alan bir satıcı"] },
    special: { title: "Aynı talep, iki yol", lead: "Neyi değiştirdiğimizi gösteren hayalî bir örnek.", a: "Tek listeyle", aItems: ["18:40 Alıcı yer gösterme ister", "18:41 Üç boş saatle bir onay gider", "18:44 Cumartesi 10:40 ayrılır", "Cuma Bir hatırlatma gider", "Pazartesi \"Nasıldı?\", tek dokunuşla yanıtlanır"], b: "Listesiz", bItems: ["18:40 Alıcı yer gösterme ister", "Ertesi gün 10:15 Biri e-postayı görür", "11:30 İlk telefon, yanıt yok", "İki gün sonra Bir saat kararlaştırılır", "Sonrasında Hiçbir şey"] },
    faqTitle: "Emlakçılardan sorular",
    faqs: [
      { question: "Emlak yazılımımızla çalışır mı?", answer: "Yazılımınızın bağlantıya izin verip vermediğine bağlı. Bunu ücretsiz kontrolde inceler, siz para harcamadan önce söyleriz." },
      { question: "Portaldan gelen alıcılar otomatik eklenebilir mi?", answer: "Portalların çoğu her talep için bir e-posta gönderir. Bu e-postaları okuyup bilgileri listeye ekleyebiliriz." },
      { question: "Yer göstermeyi kimin alacağına yapay zekâ mı karar verir?", answer: "Hayır. Sizin belirlediğiniz sıra ve kurallara göre planlar. İnsanlar arasında seçim yapmak, eşit muamele kuralları nedeniyle de sizin kararınızdır." },
      { question: "Bunu daha önce bir emlak ofisi için yaptınız mı?", answer: "Henüz bir emlak ofisi için yapmadık. Aynı tür işi, yani talep, planlama ve takibi bir klinik için yaptık. Çalışmalarımız sayfasında okuyabilirsiniz." },
    ],
    close: { title: "Geçen cumartesi kaç telefon sürdü?", text: "Bize anlatın. Aynı günün tek listeyle nasıl göründüğünü gösterelim.", cta: "Planlamama birlikte bakalım" },
  },
);

export const PROFESSIONAL = tri<IndustryTexts>(
  {
    crumb: "Professional services", title: "Stop chasing papers. Start the work.", cta: "Look at our intake",
    lead: "Accountants, law firms and consultants lose hours before the real work begins. We build an intake that knows what is missing, asks for it politely, and shows you when a file is complete.",
    problem: { title: "The hours nobody can bill", items: [
      { head: "The same email, for the third time", text: "\"Could you also send us...\" It is polite, and it takes a morning a week." },
      { head: "Documents in five places", text: "Email, a shared folder, WhatsApp, a scanner and someone's desktop." },
      { head: "Nobody knows what is waiting for whom", text: "Is the client late, or are we?" },
    ] },
    solution: { title: "An intake that keeps itself up to date", lead: "Built around your own checklists, because you know best what a complete file is.", items: [
      { head: "One link for the client", text: "They see what is needed and upload it from their phone." },
      { head: "Reminders with manners", text: "One message about everything that is missing, and it stops when it is there." },
      { head: "Documents sorted on arrival", text: "AI reads what kind of document it is and suggests where it belongs. A colleague confirms." },
      { head: "One screen for all files", text: "Complete, waiting for the client, waiting for us." },
    ] },
    benefits: { title: "What you win back", items: ["Files that are complete before the work starts", "Fewer emails back and forth", "Clients who know where they stand", "A clear answer to: who is waiting for whom?"] },
    special: { title: "Your judgement stays yours", lead: "Confidential work needs clear limits. We write them down before we build.", a: "The system prepares", aItems: ["The list of missing papers", "A friendly reminder", "A first sorting of documents", "A summary with a link to the source"], b: "You decide", bItems: ["Whether to take the client", "What advice to give", "What leaves the office", "Who may see a file"] },
    faqTitle: "Questions from accountants, lawyers and consultants",
    faqs: [
      { question: "Is client data used to train AI?", answer: "We choose business versions of AI services whose terms exclude that, and put it in the data processing agreement. If a file may not go to an AI service at all, we build without it." },
      { question: "Where is the data stored?", answer: "In the EU where the software offers it. We list every service and its location before you decide." },
      { question: "Does it work with our own software?", answer: "Often, if it has a connection or can export. We check it first and do not promise a connection we have not seen working." },
      { question: "Do you know our profession's rules?", answer: "You know them better than we do. We ask for them at the start, build around them, and you approve the result." },
    ],
    close: { title: "Which paper do you ask for most often?", text: "Start there. We show you how it could arrive without a single extra email from you.", cta: "Look at our intake" },
  },
  {
    crumb: "Zakelijke dienstverlening", title: "Stop met stukken najagen. Begin met het werk.", cta: "Bekijk onze intake",
    lead: "Accountants, advocaten en adviseurs verliezen uren voordat het echte werk begint. We bouwen een intake die weet wat ontbreekt, er vriendelijk om vraagt en laat zien wanneer een dossier compleet is.",
    problem: { title: "De uren die niemand kan factureren", items: [
      { head: "Dezelfde e-mail, voor de derde keer", text: "\"Zou u ook nog kunnen sturen...\" Het is netjes, en het kost elke week een ochtend." },
      { head: "Documenten op vijf plekken", text: "E-mail, een gedeelde map, WhatsApp, een scanner en iemands bureaublad." },
      { head: "Niemand weet wie op wie wacht", text: "Is de klant te laat, of zijn wij dat?" },
    ] },
    solution: { title: "Een intake die zichzelf bijhoudt", lead: "Gebouwd rond uw eigen checklists, want u weet het best wat een compleet dossier is.", items: [
      { head: "Eén link voor de klant", text: "Die ziet wat er nodig is en uploadt het met de telefoon." },
      { head: "Herinneringen met manieren", text: "Eén bericht over alles wat ontbreekt, en het stopt zodra het er is." },
      { head: "Documenten gesorteerd bij binnenkomst", text: "AI leest wat voor document het is en stelt voor waar het hoort. Een collega bevestigt." },
      { head: "Eén scherm voor alle dossiers", text: "Compleet, wacht op de klant, wacht op ons." },
    ] },
    benefits: { title: "Wat u terugwint", items: ["Dossiers die compleet zijn voordat het werk begint", "Minder heen en weer mailen", "Klanten die weten waar ze aan toe zijn", "Een duidelijk antwoord op: wie wacht op wie?"] },
    special: { title: "Uw oordeel blijft van u", lead: "Vertrouwelijk werk vraagt om duidelijke grenzen. Die leggen we vast voordat we bouwen.", a: "Het systeem bereidt voor", aItems: ["De lijst met ontbrekende stukken", "Een vriendelijke herinnering", "Een eerste sortering van documenten", "Een samenvatting met een link naar de bron"], b: "U beslist", bItems: ["Of u de klant aanneemt", "Welk advies u geeft", "Wat het kantoor verlaat", "Wie een dossier mag zien"] },
    faqTitle: "Vragen van accountants, advocaten en adviseurs",
    faqs: [
      { question: "Worden klantgegevens gebruikt om AI te trainen?", answer: "We kiezen zakelijke versies van AI-diensten waarvan de voorwaarden dat uitsluiten, en zetten het in de verwerkersovereenkomst. Mag een dossier helemaal niet naar een AI-dienst, dan bouwen we zonder." },
      { question: "Waar worden de gegevens opgeslagen?", answer: "In de EU, waar de software dat aanbiedt. We geven u een lijst van elke dienst met de locatie voordat u beslist." },
      { question: "Werkt het met onze eigen software?", answer: "Vaak wel, als die een koppeling heeft of kan exporteren. We controleren het eerst en beloven geen koppeling die we niet hebben zien werken." },
      { question: "Kent u de regels van ons beroep?", answer: "Die kent u beter dan wij. We vragen er aan het begin naar, bouwen eromheen, en u keurt het resultaat goed." },
    ],
    close: { title: "Om welk stuk vraagt u het vaakst?", text: "Begin daar. We laten zien hoe het kan binnenkomen zonder één extra e-mail van u.", cta: "Bekijk onze intake" },
  },
  {
    crumb: "Profesyonel hizmetler", title: "Belge peşinde koşmayı bırakın. İşe başlayın.", cta: "Müşteri kabulümüze bakalım",
    lead: "Muhasebeciler, hukuk büroları ve danışmanlar asıl iş başlamadan saatler kaybeder. Neyin eksik olduğunu bilen, nazikçe isteyen ve dosyanın ne zaman tamamlandığını gösteren bir müşteri kabul süreci kuruyoruz.",
    problem: { title: "Kimsenin faturalayamadığı saatler", items: [
      { head: "Aynı e-posta, üçüncü kez", text: "\"Şunu da gönderebilir misiniz...\" Naziktir ve her hafta bir sabahınızı alır." },
      { head: "Belgeler beş ayrı yerde", text: "E-posta, ortak klasör, WhatsApp, tarayıcı ve birinin masaüstü." },
      { head: "Kimin kimi beklediği belli değil", text: "Geciken müşteri mi, yoksa biz miyiz?" },
    ] },
    solution: { title: "Kendini güncel tutan bir kabul süreci", lead: "Kendi kontrol listelerinizin etrafında kurulur, çünkü eksiksiz dosyanın ne olduğunu en iyi siz bilirsiniz.", items: [
      { head: "Müşteriye tek bağlantı", text: "Neyin gerektiğini görür ve telefonundan yükler." },
      { head: "Nazik hatırlatmalar", text: "Eksik olan her şey için tek mesaj; belge gelince durur." },
      { head: "Gelince ayrılan belgeler", text: "Yapay zekâ belgenin türünü okur ve yerini önerir. Bir çalışan onaylar." },
      { head: "Tüm dosyalar için tek ekran", text: "Tamam, müşteriyi bekliyor, bizi bekliyor." },
    ] },
    benefits: { title: "Ne geri kazanırsınız", items: ["İş başlamadan tamamlanan dosyalar", "Daha az yazışma", "Durumunu bilen müşteriler", "Kimin kimi beklediğine net bir yanıt"] },
    special: { title: "Karar sizde kalır", lead: "Gizli işler net sınırlar ister. Kurmadan önce onları yazarız.", a: "Sistem hazırlar", aItems: ["Eksik belgelerin listesini", "Nazik bir hatırlatmayı", "Belgelerin ilk ayrımını", "Kaynağa bağlantılı bir özeti"], b: "Siz karar verirsiniz", bItems: ["Müşteriyi kabul edip etmemeye", "Hangi tavsiyeyi vereceğinize", "Ofisten neyin çıkacağına", "Bir dosyayı kimin görebileceğine"] },
    faqTitle: "Muhasebeci, avukat ve danışmanlardan sorular",
    faqs: [
      { question: "Müşteri verileri yapay zekâ eğitiminde kullanılır mı?", answer: "Koşulları bunu dışlayan kurumsal yapay zekâ hizmetlerini seçer ve veri işleme sözleşmesine yazarız. Bir dosyanın yapay zekâ hizmetine hiç gitmemesi gerekiyorsa onsuz kurarız." },
      { question: "Veriler nerede saklanır?", answer: "Yazılımın sunduğu yerde AB içinde. Karar vermeden önce her hizmeti ve konumunu listeleriz." },
      { question: "Kendi yazılımımızla çalışır mı?", answer: "Bağlantısı varsa ya da dışa aktarabiliyorsa çoğu zaman evet. Önce kontrol eder, çalıştığını görmediğimiz bir bağlantıyı vaat etmeyiz." },
      { question: "Mesleğimizin kurallarını biliyor musunuz?", answer: "Siz bizden iyi bilirsiniz. Başta sorar, onlara göre kurarız; sonucu siz onaylarsınız." },
    ],
    close: { title: "En çok hangi belgeyi istiyorsunuz?", text: "Oradan başlayın. Sizden tek bir ek e-posta çıkmadan nasıl gelebileceğini gösterelim.", cta: "Müşteri kabulümüze bakalım" },
  },
);

export const GROWING = tri<IndustryTexts>(
  {
    crumb: "Growing companies", title: "Your company grew. Your spreadsheets didn't.", cta: "Find my first system",
    lead: "What worked with four people breaks with fifteen. We help wholesalers, workshops, shops and service companies move orders, stock and prices out of loose files and into one clear system.",
    problem: { title: "You have outgrown the way you work when", items: [
      { head: "A price depends on who you ask", text: "There are three price lists, and each one is \"the latest\"." },
      { head: "One colleague may not be ill", text: "Only they know how the planning file works." },
      { head: "The month closes two weeks late", text: "Because the numbers must be collected first." },
      { head: "Orders are typed twice", text: "Once from the email, once into the accounts." },
    ] },
    solution: { title: "Build one system at a time", lead: "You keep working while we build. The old file goes only when the new way has proven itself.", items: [
      { head: "First, the leak", text: "We find the one process that costs you the most, together with the people who do it." },
      { head: "Then, one source", text: "Customers, prices or orders in one place, with history and clear rights." },
      { head: "Then, the connections", text: "Email, web shop and accounting pass information on, so nobody types it twice." },
      { head: "Then, the overview", text: "One screen with the numbers you steer by." },
    ] },
    benefits: { title: "What you steer by afterwards", items: ["One price, one stock figure, one truth", "Work that goes on when someone is away", "Less typing over, so fewer mistakes", "Numbers you can use the same day"] },
    special: { title: "Do you even need something new?", lead: "Sometimes the honest answer is no. This is how we look at it.", a: "Time for a system", aItems: ["More than two people change the same file", "Mistakes cost you customers or money", "The same data is typed in two places", "You plan to grow or hire this year"], b: "Keep your spreadsheet", bItems: ["One person uses it, and it works", "The process changes every month", "The problem is really an agreement, not a tool", "Your current software can already do it"] },
    proof: { title: "From many places to one platform", text: "For food importer Gloe & Zeitz, Sia worked in a team of six on a prototype that brings orders, containers, prices and knowledge together. It was a master's project with simulated data, and it was not put into use.", link: "See the prototype" },
    faqTitle: "Questions from growing companies",
    faqs: [
      { question: "Is standard software not cheaper?", answer: "Often it is, and then we recommend it and help you set it up. We build something ourselves only when nothing on the market fits." },
      { question: "How long does a first project take?", answer: "That depends on the process, so we do not name a number here. You get a planning in writing before you decide, and we keep the first project small on purpose." },
      { question: "What happens to our old data?", answer: "We clean it, move it and check it with you. The old file stays available until you no longer need it." },
      { question: "Are there subsidies?", answer: "Sometimes there are regional or national schemes for digitalization. They change every year, so check the current ones with your local business desk." },
    ],
    close: { title: "Which file would hurt most if it disappeared?", text: "That is usually the best place to start. Tell us about it.", cta: "Find my first system" },
  },
  {
    crumb: "Groeiende bedrijven", title: "Uw bedrijf is gegroeid. Uw spreadsheets niet.", cta: "Vind mijn eerste systeem",
    lead: "Wat met vier mensen werkte, loopt vast met vijftien. We helpen groothandels, werkplaatsen, winkels en dienstverleners om orders, voorraad en prijzen uit losse bestanden te halen en in één duidelijk systeem te zetten.",
    problem: { title: "U bent uw manier van werken ontgroeid als", items: [
      { head: "Een prijs afhangt van wie u het vraagt", text: "Er zijn drie prijslijsten, en elke lijst is \"de nieuwste\"." },
      { head: "Eén collega niet ziek mag zijn", text: "Alleen die collega weet hoe het planningsbestand werkt." },
      { head: "De maand twee weken te laat sluit", text: "Omdat de cijfers eerst bij elkaar moeten worden gezocht." },
      { head: "Orders twee keer worden ingetypt", text: "Eén keer uit de e-mail, één keer in de boekhouding." },
    ] },
    solution: { title: "Bouw één systeem tegelijk", lead: "U werkt gewoon door terwijl wij bouwen. Het oude bestand gaat pas weg als de nieuwe manier zich heeft bewezen.", items: [
      { head: "Eerst het lek", text: "We zoeken het ene proces dat u het meest kost, samen met de mensen die het doen." },
      { head: "Dan één bron", text: "Klanten, prijzen of orders op één plek, met geschiedenis en duidelijke rechten." },
      { head: "Dan de koppelingen", text: "E-mail, webshop en boekhouding geven informatie door, zodat niemand het twee keer typt." },
      { head: "Dan het overzicht", text: "Eén scherm met de cijfers waarop u stuurt." },
    ] },
    benefits: { title: "Waar u daarna op stuurt", items: ["Eén prijs, één voorraadcijfer, één waarheid", "Werk dat doorgaat als iemand er niet is", "Minder overtypen, dus minder fouten", "Cijfers die u dezelfde dag kunt gebruiken"] },
    special: { title: "Heeft u wel iets nieuws nodig?", lead: "Soms is het eerlijke antwoord nee. Zo kijken we ernaar.", a: "Tijd voor een systeem", aItems: ["Meer dan twee mensen wijzigen hetzelfde bestand", "Fouten kosten u klanten of geld", "Dezelfde gegevens worden op twee plekken ingetypt", "U wilt dit jaar groeien of mensen aannemen"], b: "Houd uw spreadsheet", bItems: ["Eén persoon gebruikt het, en het werkt", "Het proces verandert elke maand", "Het probleem is een afspraak, geen systeem", "Uw huidige software kan het al"] },
    proof: { title: "Van veel plekken naar één platform", text: "Voor voedselimporteur Gloe & Zeitz werkte Sia in een team van zes aan een prototype dat orders, containers, prijzen en kennis samenbrengt. Het was een masterproject met gesimuleerde gegevens en is niet in gebruik genomen.", link: "Bekijk het prototype" },
    faqTitle: "Vragen van groeiende bedrijven",
    faqs: [
      { question: "Is standaardsoftware niet goedkoper?", answer: "Vaak wel, en dan raden we die aan en helpen we met inrichten. We bouwen pas zelf iets als er op de markt niets past." },
      { question: "Hoe lang duurt een eerste project?", answer: "Dat hangt af van het proces, dus noemen we hier geen getal. U krijgt een planning op papier voordat u beslist, en we houden het eerste project bewust klein." },
      { question: "Wat gebeurt er met onze oude gegevens?", answer: "We maken ze schoon, zetten ze over en controleren ze samen met u. Het oude bestand blijft beschikbaar tot u het niet meer nodig heeft." },
      { question: "Zijn er subsidies?", answer: "Soms zijn er regionale of landelijke regelingen voor digitalisering. Die veranderen elk jaar, dus kijk bij uw lokale ondernemersloket wat er nu geldt." },
    ],
    close: { title: "Welk bestand zou het meeste pijn doen als het verdween?", text: "Dat is meestal de beste plek om te beginnen. Vertel ons erover.", cta: "Vind mijn eerste systeem" },
  },
  {
    crumb: "Büyüyen şirketler", title: "Şirketiniz büyüdü. Tablolarınız büyümedi.", cta: "İlk sistemimi bulalım",
    lead: "Dört kişiyle yürüyen düzen on beş kişiyle tıkanır. Toptancıların, atölyelerin, mağazaların ve hizmet şirketlerinin sipariş, stok ve fiyatlarını dağınık dosyalardan tek ve net bir sisteme taşımasına yardım ediyoruz.",
    problem: { title: "Çalışma şekliniz size dar geliyorsa", items: [
      { head: "Fiyat, kime sorduğunuza bağlıdır", text: "Üç fiyat listesi vardır ve her biri \"en yenisi\"dir." },
      { head: "Bir çalışanın hastalanmaması gerekir", text: "Planlama dosyasının nasıl çalıştığını yalnızca o bilir." },
      { head: "Ay iki hafta geç kapanır", text: "Çünkü önce rakamların toplanması gerekir." },
      { head: "Siparişler iki kez yazılır", text: "Bir kez e-postadan, bir kez muhasebeye." },
    ] },
    solution: { title: "Her seferinde tek sistem kurun", lead: "Biz kurarken siz çalışmaya devam edersiniz. Eski dosya, yeni yöntem kendini kanıtlayınca kalkar.", items: [
      { head: "Önce kaçak", text: "Size en pahalıya mal olan süreci, onu yapan kişilerle birlikte buluruz." },
      { head: "Sonra tek kaynak", text: "Müşteriler, fiyatlar ya da siparişler tek yerde; geçmişi ve net yetkileriyle." },
      { head: "Sonra bağlantılar", text: "E-posta, web mağazası ve muhasebe bilgiyi aktarır, kimse iki kez yazmaz." },
      { head: "Sonra genel görünüm", text: "Yön verirken baktığınız rakamlar tek ekranda." },
    ] },
    benefits: { title: "Sonrasında neyle yön verirsiniz", items: ["Tek fiyat, tek stok rakamı, tek doğru", "Biri yokken de süren iş", "Daha az kopyalama, dolayısıyla daha az hata", "Aynı gün kullanabileceğiniz rakamlar"] },
    special: { title: "Yeni bir şeye gerçekten ihtiyacınız var mı?", lead: "Bazen dürüst yanıt hayırdır. Biz şöyle bakıyoruz.", a: "Sistem zamanı", aItems: ["Aynı dosyayı ikiden fazla kişi değiştiriyor", "Hatalar size müşteri ya da para kaybettiriyor", "Aynı veri iki yere yazılıyor", "Bu yıl büyümeyi ya da işe almayı planlıyorsunuz"], b: "Tablonuzla devam edin", bItems: ["Tek kişi kullanıyor ve çalışıyor", "Süreç her ay değişiyor", "Sorun araç değil, bir anlaşma eksikliği", "Mevcut yazılımınız zaten yapabiliyor"] },
    proof: { title: "Birçok yerden tek platforma", text: "Sia, gıda ithalatçısı Gloe & Zeitz için altı kişilik bir ekipte siparişleri, konteynerleri, fiyatları ve bilgiyi bir araya getiren bir prototip üzerinde çalıştı. Simüle edilmiş verilerle yapılan bir yüksek lisans projesiydi ve kullanıma alınmadı.", link: "Prototipi görün" },
    faqTitle: "Büyüyen şirketlerden sorular",
    faqs: [
      { question: "Hazır yazılım daha ucuz değil mi?", answer: "Çoğu zaman öyledir; o zaman onu önerir ve kurmanıza yardım ederiz. Piyasada uyan bir şey yoksa kendimiz geliştiririz." },
      { question: "İlk proje ne kadar sürer?", answer: "Sürece bağlı olduğu için burada bir rakam vermiyoruz. Karar vermeden önce yazılı bir plan alırsınız ve ilk projeyi bilerek küçük tutarız." },
      { question: "Eski verilerimiz ne olur?", answer: "Temizler, taşır ve sizinle birlikte kontrol ederiz. Eski dosya, ihtiyacınız kalmayana kadar erişilebilir kalır." },
      { question: "Destek programları var mı?", answer: "Bazen dijitalleşme için bölgesel ya da ulusal programlar olur. Her yıl değişir; güncel olanları yerel işletme destek ofisinizden kontrol edin." },
    ],
    close: { title: "Hangi dosya kaybolsa en çok canınız yanar?", text: "Başlamak için en iyi yer genellikle orasıdır. Bize anlatın.", cta: "İlk sistemimi bulalım" },
  },
);
