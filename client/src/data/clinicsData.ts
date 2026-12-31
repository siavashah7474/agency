import type { SiteLang } from "@/i18n/useDigital";

// The clinic page, in the three languages of the site. Only confirmed facts: the AI Receptionist is
// being tested at one private clinic, and nothing here promises results.

export interface ClinicTexts {
  breadcrumb: string;
  hero: { title: string; lead: string; cta: string; second: string };
  problems: { title: string; items: { head: string; text: string }[] };
  rules: { title: string; lead: string; doesTitle: string; does: string[]; neverTitle: string; never: string[] };
  start: { title: string; lead: string; steps: { name: string; text: string }[] };
  data: { title: string; text: string; points: string[] };
  travel: { title: string; text: string; points: string[] };
  work: { title: string; text: string; link: string };
  more: { title: string; items: { name: string; text: string; href: string }[]; /** Pages that exist in this language only. */ also?: { name: string; href: string }[] };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  closing: { title: string; text: string; cta: string };
}

export const CLINICS: Record<SiteLang, ClinicTexts> = {
  en: {
    breadcrumb: "For clinics",
    hero: {
      title: "Your front desk, also after closing time.",
      lead: "Patients write in the evening, at the weekend and during treatments. The AI Receptionist answers them on your own WhatsApp number, books first visits and leaves your team a clear list for the morning.",
      cta: "Plan a demo for your clinic",
      second: "Try it yourself",
    },
    problems: {
      title: "Where a clinic loses patients",
      items: [
        { head: "The phone rings during a treatment", text: "Nobody can pick up. The caller tries the next clinic." },
        { head: "Messages wait until morning", text: "Someone asks at 21:47 and hears nothing until the next day." },
        { head: "The same questions, every day", text: "Opening hours, parking, a first visit. Your front desk answers them between patients." },
        { head: "Nobody follows up", text: "People who asked and went quiet never hear from you again." },
      ],
    },
    rules: {
      title: "What it does, and what it never does",
      lead: "It works like a careful colleague at the front desk: helpful with practical things, and quick to call a person.",
      doesTitle: "It does",
      does: ["Say that it is an AI assistant", "Answer practical questions from your own information", "Offer your free times and book a first visit", "Follow up once when a conversation goes quiet", "Stay silent while your team is at work, if you want that", "Leave a morning list: booked, call back, call first"],
      neverTitle: "It never does",
      never: ["Give a diagnosis or treatment advice", "Name a medicine", "Guess when your information has no answer", "Keep writing to someone who says stop"],
    },
    start: {
      title: "How we start, without risk for your patients",
      lead: "Your own team tests it first. It goes live only when you are satisfied.",
      steps: [
        { name: "Collect", text: "We gather the questions your front desk gets, and write the answers with you." },
        { name: "Connect", text: "We connect your WhatsApp Business number and your calendar." },
        { name: "Test", text: "Your colleagues play the patient and try to catch it out. We fix what they find." },
        { name: "Run", text: "It starts in the hours you are closed. Every month you see what it did, and we improve it." },
      ],
    },
    data: {
      title: "Patient data, agreed on paper first",
      text: "Messages to a clinic can contain health information. So we settle this before the first real message, not after.",
      points: ["A data processing agreement between your clinic and Webimot", "A list of every service that handles a message, such as WhatsApp and the AI provider", "A storage period that you decide, after which messages are deleted", "Your information is used for your clinic only"],
    },
    travel: {
      title: "For clinics with patients from abroad",
      text: "Aesthetic, dental and hair clinics get questions in many languages and time zones. The first clear answer often decides who gets the conversation.",
      points: ["A first answer in the patient's own language", "The questions your coordinator would ask, already answered", "One clear moment where a person takes over"],
    },
    work: {
      title: "Built by someone who worked in clinics",
      text: "Sia Ahmadi worked in sales and marketing for private clinics in Istanbul, and has worked with Dr. Görkem Atsal Clinic since November 2023: website, ads, CRM and patient planning. A WhatsApp AI agent is being tested there now.",
      link: "Read about this clinic",
    },
    more: {
      title: "Also for clinics",
      items: [
        { name: "Reputation AI", text: "Every review seen, with a reply ready for your OK. Replies never confirm that someone is a patient.", href: "/products/reputation-ai" },
        { name: "Website and ads", text: "A website where patients can ask and book, and ads that show which ones bring enquiries.", href: "/systems#online-growth" },
        { name: "CRM and planning", text: "Enquiries, appointments and follow-up in one place instead of separate lists.", href: "/systems#digital-systems" },
      ],
    },
    faqTitle: "What clinics ask first",
    faqs: [
      { question: "Does it replace our front desk?", answer: "No. It covers the hours and moments when nobody can answer, and passes everything that needs a person to your team." },
      { question: "What happens with a medical question?", answer: "The assistant says that it can't give medical advice, passes the question to your team and puts it at the top of the morning list. For urgent words, such as chest pain, it sends the emergency text that your clinic wrote." },
      { question: "Does it use our own phone number?", answer: "Yes. It runs on your own WhatsApp Business number. Your team can read every conversation and take over at any time." },
      { question: "Is it already in use?", answer: "It is being tested at a private clinic. We connect it for each clinic separately, and your own team tests it before a patient ever sees it." },
      { question: "What does it cost?", answer: "One fixed price for the setup and one fixed price a month, with a clear number of messages included. You see both before you decide." },
    ],
    closing: { title: "See it answer as your clinic.", text: "Send us your ten most common questions. In a short call we show you how the assistant would answer them.", cta: "Plan a demo" },
  },
  nl: {
    breadcrumb: "Voor klinieken",
    hero: {
      title: "Uw receptie, ook na sluitingstijd.",
      lead: "Patiënten schrijven 's avonds, in het weekend en tijdens behandelingen. De AI Receptionist voor klinieken en tandartspraktijken antwoordt op uw eigen WhatsApp-nummer, plant eerste bezoeken in en laat uw team een duidelijke lijst voor de ochtend na.",
      cta: "Plan een demo voor uw kliniek",
      second: "Probeer het zelf",
    },
    problems: {
      title: "Waar een kliniek patiënten verliest",
      items: [
        { head: "De telefoon gaat tijdens een behandeling", text: "Niemand kan opnemen. De beller probeert de volgende kliniek." },
        { head: "Berichten wachten tot de ochtend", text: "Iemand stelt om 21:47 een vraag en hoort tot de volgende dag niets." },
        { head: "Elke dag dezelfde vragen", text: "Openingstijden, parkeren, een eerste bezoek. Uw balie beantwoordt ze tussen de patiënten door." },
        { head: "Niemand volgt op", text: "Mensen die iets vroegen en stil werden, horen nooit meer van u." },
      ],
    },
    rules: {
      title: "Wat de AI-receptionist doet, en wat hij nooit doet",
      lead: "Hij werkt als een zorgvuldige collega aan de balie: behulpzaam bij praktische zaken, en snel met het erbij halen van een mens.",
      doesTitle: "Dit doet hij",
      does: ["Zeggen dat hij een AI-assistent is", "Praktische vragen beantwoorden met uw eigen informatie", "Uw vrije tijden aanbieden en een eerste bezoek inplannen", "Eén keer opvolgen als een gesprek stilvalt", "Stil blijven terwijl uw team aan het werk is, als u dat wilt", "Een ochtendlijst nalaten: ingepland, terugbellen, eerst bellen"],
      neverTitle: "Dit doet hij nooit",
      never: ["Een diagnose of behandeladvies geven", "Een medicijn noemen", "Gokken als uw informatie geen antwoord heeft", "Blijven schrijven naar iemand die stop zegt"],
    },
    start: {
      title: "Zo start uw praktijk met een AI-receptionist",
      lead: "Uw eigen team test eerst. Hij gaat pas live als u tevreden bent.",
      steps: [
        { name: "Verzamelen", text: "We verzamelen de vragen die uw balie krijgt, en schrijven samen met u de antwoorden." },
        { name: "Koppelen", text: "We koppelen uw WhatsApp Business-nummer en uw agenda." },
        { name: "Testen", text: "Uw collega's spelen de patiënt en proberen hem op een fout te betrappen. Wat ze vinden, lossen we op." },
        { name: "Draaien", text: "Hij begint in de uren dat u gesloten bent. Elke maand ziet u wat hij deed, en verbeteren we hem." },
      ],
    },
    data: {
      title: "Patiëntgegevens, eerst op papier afgesproken",
      text: "Berichten aan een kliniek kunnen gezondheidsinformatie bevatten. Daarom regelen we dit vóór het eerste echte bericht, niet erna.",
      points: ["Een verwerkersovereenkomst tussen uw kliniek en Webimot", "Een lijst van elke dienst die een bericht verwerkt, zoals WhatsApp en de AI-aanbieder", "Een bewaartermijn die u bepaalt, waarna berichten worden verwijderd", "Uw informatie wordt alleen voor uw kliniek gebruikt"],
    },
    travel: {
      title: "Voor klinieken met patiënten uit het buitenland",
      text: "Esthetische klinieken, tandartsen en haarklinieken krijgen vragen in veel talen en tijdzones. Het eerste duidelijke antwoord bepaalt vaak wie het gesprek krijgt.",
      points: ["Een eerste antwoord in de taal van de patiënt", "De vragen die uw coördinator zou stellen, al beantwoord", "Eén duidelijk moment waarop een mens het overneemt"],
    },
    work: {
      title: "Gebouwd door iemand die in klinieken werkte",
      text: "Sia Ahmadi werkte in sales en marketing voor privéklinieken in Istanbul, en werkt sinds november 2023 met Dr. Görkem Atsal Clinic: website, advertenties, CRM en planning van patiënten. Daar wordt nu een WhatsApp AI-agent getest.",
      link: "Lees over deze kliniek",
    },
    more: {
      title: "Ook voor klinieken",
      items: [
        { name: "Reputation AI", text: "Elke review gezien, met een antwoord klaar voor uw akkoord. Antwoorden bevestigen nooit dat iemand patiënt is.", href: "/products/reputation-ai" },
        { name: "Website en advertenties", text: "Een website waar patiënten vragen en afspraken kwijt kunnen, en advertenties waarvan u ziet welke aanvragen opleveren.", href: "/systems#online-growth" },
        { name: "CRM en planning", text: "Aanvragen, afspraken en opvolging op één plek in plaats van in losse lijsten.", href: "/systems#digital-systems" },
      ],
      also: [
        { name: "AI-receptionist voor tandartspraktijken", href: "/ai-receptionist-tandartspraktijk" },
        { name: "Telefoon of WhatsApp: wat past bij uw praktijk?", href: "/ai-receptionist-telefoon-of-whatsapp" },
      ],
    },
    faqTitle: "Wat klinieken en tandartsen het eerst vragen",
    faqs: [
      { question: "Vervangt hij onze balie?", answer: "Nee. Hij vangt de uren en momenten op waarop niemand kan antwoorden, en geeft alles waar een mens voor nodig is door aan uw team." },
      { question: "Is dit een AI-telefoniste die de telefoon opneemt?", answer: "Nee. Hij beantwoordt berichten op WhatsApp en voert geen telefoongesprekken. Zoekt u vooral iemand die de telefoon opneemt, dan past een AI-telefoniste beter bij uw praktijk, en dat zeggen we ook. Wat wij wel kunnen inrichten, is een automatisch bericht na een gemiste oproep." },
      { question: "Werkt het ook voor een tandartspraktijk?", answer: "Ja. Hij plant controles en eerste bezoeken in en beantwoordt praktische vragen, bijvoorbeeld over openingstijden en parkeren. Pijn, klachten en andere medische vragen gaan naar uw team." },
      { question: "Wat gebeurt er met een medische vraag?", answer: "De assistent zegt dat hij geen medisch advies kan geven, geeft de vraag door aan uw team en zet hem bovenaan de ochtendlijst. Bij dringende woorden, zoals pijn op de borst, stuurt hij de noodtekst die uw kliniek heeft geschreven." },
      { question: "Gebruikt hij ons eigen nummer?", answer: "Ja. Hij werkt op uw eigen WhatsApp Business-nummer. Uw team kan elk gesprek lezen en op elk moment overnemen." },
      { question: "Is hij al in gebruik?", answer: "Hij wordt getest bij een privékliniek. We koppelen hem voor elke kliniek apart, en uw eigen team test hem voordat een patiënt hem ziet." },
      { question: "Wat kost het?", answer: "Eén vaste prijs voor de opzet en één vaste prijs per maand, met een duidelijk aantal berichten inbegrepen. U ziet beide voordat u beslist." },
    ],
    closing: { title: "Zie hoe hij antwoordt als uw kliniek.", text: "Stuur ons uw tien meest gestelde vragen. In een kort gesprek laten we zien hoe de assistent ze zou beantwoorden.", cta: "Plan een demo" },
  },
  tr: {
    breadcrumb: "Klinikler için",
    hero: {
      title: "Resepsiyonunuz, kapanıştan sonra da açık.",
      lead: "Hastalar akşam, hafta sonu ve tedavi sırasında yazıyor. AI Resepsiyonist onlara kendi WhatsApp numaranızdan yanıt verir, ilk ziyaretleri planlar ve ekibinize sabah için net bir liste bırakır.",
      cta: "Kliniğiniz için demo planlayın",
      second: "Kendiniz deneyin",
    },
    problems: {
      title: "Bir klinik hastayı nerede kaybeder",
      items: [
        { head: "Tedavi sırasında telefon çalar", text: "Kimse açamaz. Arayan bir sonraki kliniği dener." },
        { head: "Mesajlar sabahı bekler", text: "Biri 21:47'de sorar ve ertesi güne kadar yanıt alamaz." },
        { head: "Her gün aynı sorular", text: "Çalışma saatleri, otopark, ilk ziyaret. Resepsiyon bunları hastalar arasında yanıtlar." },
        { head: "Kimse takip etmez", text: "Soru sorup sessizleşen kişiler sizden bir daha haber almaz." },
      ],
    },
    rules: {
      title: "Neler yapar, neleri asla yapmaz",
      lead: "Resepsiyondaki dikkatli bir çalışma arkadaşı gibidir: pratik konularda yardımcı olur, gerektiğinde hemen bir insanı çağırır.",
      doesTitle: "Yapar",
      does: ["Yapay zekâ asistanı olduğunu söyler", "Pratik soruları sizin bilgilerinizle yanıtlar", "Boş saatlerinizi önerir ve ilk ziyareti planlar", "Görüşme sessizleşince bir kez takip eder", "İsterseniz ekibiniz çalışırken sessiz kalır", "Sabah listesi bırakır: randevu alındı, geri arayın, önce arayın"],
      neverTitle: "Asla yapmaz",
      never: ["Teşhis koymaz, tedavi tavsiyesi vermez", "İlaç adı söylemez", "Bilgilerinizde yanıt yoksa tahmin yürütmez", "Dur diyen birine yazmaya devam etmez"],
    },
    start: {
      title: "Hastalarınız için risk olmadan nasıl başlarız",
      lead: "Önce kendi ekibiniz test eder. Siz memnun olunca yayına girer.",
      steps: [
        { name: "Toplamak", text: "Resepsiyonunuza gelen soruları toplar, yanıtları sizinle birlikte yazarız." },
        { name: "Bağlamak", text: "WhatsApp Business numaranızı ve takviminizi bağlarız." },
        { name: "Test etmek", text: "Çalışma arkadaşlarınız hasta rolüne girer ve açığını yakalamaya çalışır. Bulduklarını düzeltiriz." },
        { name: "Yürütmek", text: "Kapalı olduğunuz saatlerde başlar. Her ay ne yaptığını görürsünüz, biz de geliştiririz." },
      ],
    },
    data: {
      title: "Hasta verileri, önce yazılı anlaşma",
      text: "Bir kliniğe yazılan mesajlar sağlık bilgisi içerebilir. Bu yüzden bunu ilk gerçek mesajdan sonra değil, önce çözeriz.",
      points: ["Kliniğiniz ile Webimot arasında bir veri işleme sözleşmesi", "WhatsApp ve yapay zekâ sağlayıcısı gibi, mesajı işleyen her hizmetin listesi", "Sizin belirlediğiniz bir saklama süresi; süre dolunca mesajlar silinir", "Bilgileriniz yalnızca sizin kliniğiniz için kullanılır"],
    },
    travel: {
      title: "Yurt dışından hastası olan klinikler için",
      text: "Estetik, diş ve saç ekimi klinikleri pek çok dilde ve saat diliminde soru alır. İlk net yanıt çoğu zaman görüşmenin kiminle süreceğini belirler.",
      points: ["Hastanın kendi dilinde bir ilk yanıt", "Koordinatörünüzün soracağı sorular, şimdiden yanıtlanmış", "Bir insanın devraldığı tek ve net bir an"],
    },
    work: {
      title: "Kliniklerde çalışmış biri tarafından kuruluyor",
      text: "Sia Ahmadi İstanbul'daki özel kliniklerde satış ve pazarlama alanında çalıştı ve Kasım 2023'ten beri Dr. Görkem Atsal Clinic ile çalışıyor: web sitesi, reklam, CRM ve hasta planlaması. Orada şu anda bir WhatsApp yapay zekâ ajanı test ediliyor.",
      link: "Bu klinik hakkında okuyun",
    },
    more: {
      title: "Klinikler için ayrıca",
      items: [
        { name: "Reputation AI", text: "Her yorum görülür, yanıtı onayınızı bekler. Yanıtlar birinin hasta olduğunu asla doğrulamaz.", href: "/products/reputation-ai" },
        { name: "Web sitesi ve reklam", text: "Hastaların soru sorup randevu isteyebildiği bir site ve hangisinin talep getirdiğini gördüğünüz reklamlar.", href: "/systems#online-growth" },
        { name: "CRM ve planlama", text: "Talepler, randevular ve takip, ayrı listeler yerine tek yerde.", href: "/systems#digital-systems" },
      ],
      also: [{ name: "Yurt dışından hasta alıyorsanız: sağlık turizmi CRM'i", href: "/saglik-turizmi-crm" }],
    },
    faqTitle: "Kliniklerin ilk sordukları",
    faqs: [
      { question: "Resepsiyonumuzun yerini mi alıyor?", answer: "Hayır. Kimsenin yanıt veremediği saatleri ve anları karşılar, bir insan gerektiren her şeyi ekibinize iletir." },
      { question: "Tıbbi bir soru gelirse ne olur?", answer: "Asistan tıbbi tavsiye veremeyeceğini söyler, soruyu ekibinize iletir ve sabah listesinin en üstüne koyar. Göğüs ağrısı gibi acil ifadelerde kliniğinizin yazdığı acil durum metnini gönderir." },
      { question: "Kendi numaramızı mı kullanıyor?", answer: "Evet. Kendi WhatsApp Business numaranızda çalışır. Ekibiniz her görüşmeyi okuyabilir ve istediği an devralabilir." },
      { question: "Şu anda kullanılıyor mu?", answer: "Özel bir klinikte test ediliyor. Her klinik için ayrı ayrı bağlıyoruz ve bir hasta görmeden önce kendi ekibiniz test ediyor." },
      { question: "Maliyeti ne kadar?", answer: "Kurulum için tek sabit fiyat ve aylık tek sabit fiyat; içinde net bir mesaj sayısı vardır. Karar vermeden önce ikisini de görürsünüz." },
    ],
    closing: { title: "Kliniğiniz gibi yanıt verdiğini görün.", text: "Bize en sık sorulan on sorunuzu gönderin. Kısa bir görüşmede asistanın bunları nasıl yanıtlayacağını gösterelim.", cta: "Demo planlayın" },
  },
};
