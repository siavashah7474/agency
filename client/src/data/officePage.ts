import { tri } from "@/i18n/tri";
import type { Fact } from "@/components/site/kit";

// The public AI Office page. Everything the visitor can click is made up. Never add real tasks,
// clients, figures, addresses of the admin, or how the agents are secured.

interface Texts {
  title: string; lead: string; main: string; second: string;
  approve: { title: string; lead: string };
  day: { title: string; lead: string; hours: { time: string; who: string; text: string }[] };
  split: { title: string; doTitle: string; does: string[]; neverTitle: string; never: string[] };
  learned: { title: string; items: Fact[] };
  you: { title: string; text: string; items: Fact[] };
  faqTitle: string; faqs: { question: string; answer: string }[];
  close: { title: string; text: string; cta: string };
}

export const OFFICE_PAGE = tri<Texts>(
  {
    title: "We don't just build AI systems. We run our own.",
    lead: "Webimot is a small company with an unusual office. Eleven AI agents prepare the research, the writing, the design and the checks. One person decides. Walk in and see how that works.",
    main: "Could this work for us?", second: "Approve something yourself",
    approve: { title: "Nothing goes out without a yes", lead: "This is the heart of the office: one list where work waits for a person. Try it with three made-up items." },
    day: { title: "A made-up Tuesday", lead: "The agents work at fixed times and leave a short report. That is easier to follow than something that never stops.", hours: [
      { time: "07:00", who: "Byte", text: "Checks the website, the forms and the security notices." },
      { time: "08:00", who: "Ava", text: "Writes one page: what happened, what waits for you, what can wait." },
      { time: "08:30", who: "Nova", text: "Looks for questions customers ask, with the sources." },
      { time: "10:00", who: "Quill and Iris", text: "Make an article and its picture out of the best question." },
      { time: "12:00", who: "You", text: "Read, change, approve. Ten minutes on your phone." },
      { time: "20:00", who: "Ava", text: "Closes the day: done, not done, and why." },
    ] },
    split: { title: "Who does what", doTitle: "The agents", does: ["Search, read and summarise", "Write first drafts", "Check pages and links", "Prepare answers to enquiries", "Keep notes and reports", "Pass work to each other"], neverTitle: "Only a person", never: ["Sends a message to a customer", "Publishes something", "Spends money", "Decides about a client", "Changes who has access"] },
    learned: { title: "What it taught us", items: [
      { head: "Small tasks, clear ends", text: "An agent with one job and a definition of done beats one that may do everything." },
      { head: "The list is the bottleneck", text: "Work is prepared faster than a person can approve it. So the important things must come first." },
      { head: "Reports beat chats", text: "One page a day is read. Forty messages are not." },
      { head: "Cheap where it can be", text: "Most tasks do not need the most expensive AI model." },
    ] },
    you: { title: "What this means for your company", text: "You don't need eleven agents. Most companies need one or two that do a dull job well, with the same rules: fixed times, a short report, and a person who says yes.", items: [
      { head: "Start with one desk", text: "For example the front desk after hours, or the invoices." },
      { head: "Keep the yes", text: "Your team approves, from a phone if you like." },
      { head: "See what it does", text: "Every action is written down, so you can check it." },
    ] },
    faqTitle: "Questions about the office",
    faqs: [
      { question: "Is this a real system?", answer: "Yes. Webimot uses its own private version every day. What you see on this page is a demonstration with made-up tasks. It is not connected to our real work." },
      { question: "Can I buy the AI Office?", answer: "Not as a product. We use what we learned from it to build smaller systems for customers, such as the AI Receptionist." },
      { question: "Does it replace people?", answer: "It replaces preparing, searching and copying. The decisions, the customers and the responsibility stay with people." },
      { question: "Is it expensive to run?", answer: "It costs less than most people expect, because the agents work at fixed times and use small models where they can. For your own case we work it out before you decide." },
    ],
    close: { title: "Which desk would you fill first?", text: "Tell us which job nobody likes doing. We tell you honestly if an agent can do it.", cta: "Talk about my first desk" },
  },
  {
    title: "Wij bouwen niet alleen AI-systemen. Wij werken er zelf mee.",
    lead: "Webimot is een klein bedrijf met een bijzonder kantoor. Elf AI-agents bereiden het onderzoek, de teksten, het ontwerp en de controles voor. Eén mens beslist. Loop binnen en zie hoe dat werkt.",
    main: "Zou dit voor ons werken?", second: "Keur zelf iets goed",
    approve: { title: "Er gaat niets naar buiten zonder een ja", lead: "Dit is het hart van het kantoor: één lijst waar werk op een mens wacht. Probeer het met drie verzonnen taken." },
    day: { title: "Een verzonnen dinsdag", lead: "De agents werken op vaste tijden en laten een kort verslag achter. Dat is makkelijker te volgen dan iets dat nooit stopt.", hours: [
      { time: "07:00", who: "Byte", text: "Controleert de website, de formulieren en de beveiligingsmeldingen." },
      { time: "08:00", who: "Ava", text: "Schrijft één pagina: wat er gebeurde, wat op u wacht, wat kan wachten." },
      { time: "08:30", who: "Nova", text: "Zoekt vragen die klanten stellen, met de bronnen erbij." },
      { time: "10:00", who: "Quill en Iris", text: "Maken van de beste vraag een artikel met een beeld." },
      { time: "12:00", who: "U", text: "Lezen, aanpassen, goedkeuren. Tien minuten op uw telefoon." },
      { time: "20:00", who: "Ava", text: "Sluit de dag af: klaar, niet klaar, en waarom." },
    ] },
    split: { title: "Wie doet wat", doTitle: "De agents", does: ["Zoeken, lezen en samenvatten", "Eerste versies schrijven", "Pagina's en links controleren", "Antwoorden op aanvragen voorbereiden", "Notities en verslagen bijhouden", "Werk aan elkaar doorgeven"], neverTitle: "Alleen een mens", never: ["Stuurt een klant een bericht", "Zet iets online", "Geeft geld uit", "Beslist over een klant", "Verandert wie toegang heeft"] },
    learned: { title: "Wat het ons leerde", items: [
      { head: "Kleine taken, duidelijk einde", text: "Een agent met één taak en een afspraak over wanneer die klaar is, wint van een agent die alles mag." },
      { head: "De lijst is de flessenhals", text: "Werk wordt sneller voorbereid dan een mens het kan goedkeuren. Dus moet het belangrijkste bovenaan." },
      { head: "Een verslag wint van een chat", text: "Eén pagina per dag wordt gelezen. Veertig berichten niet." },
      { head: "Goedkoop waar het kan", text: "De meeste taken hebben niet het duurste AI-model nodig." },
    ] },
    you: { title: "Wat dit betekent voor uw bedrijf", text: "U heeft geen elf agents nodig. De meeste bedrijven hebben er één of twee nodig die een saaie taak goed doen, met dezelfde regels: vaste tijden, een kort verslag en een mens die ja zegt.", items: [
      { head: "Begin met één bureau", text: "Bijvoorbeeld de receptie na sluitingstijd, of de facturen." },
      { head: "Houd de ja", text: "Uw team keurt goed, vanaf een telefoon als u dat wilt." },
      { head: "Zie wat het doet", text: "Elke actie wordt opgeschreven, zodat u het kunt nakijken." },
    ] },
    faqTitle: "Vragen over het kantoor",
    faqs: [
      { question: "Is dit een echt systeem?", answer: "Ja. Webimot gebruikt elke dag een eigen, besloten versie. Wat u op deze pagina ziet, is een demonstratie met verzonnen taken. Die is niet gekoppeld aan ons echte werk." },
      { question: "Kan ik het AI-kantoor kopen?", answer: "Niet als product. Wat we ervan leerden, gebruiken we om kleinere systemen voor klanten te bouwen, zoals de AI Receptionist." },
      { question: "Vervangt het mensen?", answer: "Het vervangt voorbereiden, zoeken en kopiëren. De beslissingen, de klanten en de verantwoordelijkheid blijven bij mensen." },
      { question: "Is het duur om te laten draaien?", answer: "Het kost minder dan de meeste mensen verwachten, omdat de agents op vaste tijden werken en kleine modellen gebruiken waar dat kan. Voor uw eigen situatie rekenen we het uit voordat u beslist." },
    ],
    close: { title: "Welk bureau zou u als eerste vullen?", text: "Vertel ons welke taak niemand graag doet. Wij zeggen eerlijk of een agent dat kan.", cta: "Praat over mijn eerste bureau" },
  },
  {
    title: "Yalnızca yapay zekâ sistemleri kurmuyoruz. Kendimiz de onlarla çalışıyoruz.",
    lead: "Webimot, alışılmadık bir ofisi olan küçük bir şirket. Araştırmayı, yazıyı, tasarımı ve kontrolleri on bir yapay zekâ ajanı hazırlıyor. Kararı tek bir insan veriyor. İçeri girin ve nasıl çalıştığını görün.",
    main: "Bizde de olur mu?", second: "Bir şeyi siz onaylayın",
    approve: { title: "Evet denmeden hiçbir şey dışarı çıkmaz", lead: "Ofisin kalbi burası: işin bir insanı beklediği tek bir liste. Üç hayalî işle deneyin." },
    day: { title: "Hayalî bir salı", lead: "Ajanlar belirli saatlerde çalışır ve kısa bir rapor bırakır. Bu, hiç durmayan bir şeyi izlemekten kolaydır.", hours: [
      { time: "07:00", who: "Byte", text: "Web sitesini, formları ve güvenlik bildirimlerini kontrol eder." },
      { time: "08:00", who: "Ava", text: "Tek sayfa yazar: ne oldu, sizi ne bekliyor, ne bekleyebilir." },
      { time: "08:30", who: "Nova", text: "Müşterilerin sorduğu soruları kaynaklarıyla arar." },
      { time: "10:00", who: "Quill ve Iris", text: "En iyi sorudan bir makale ve görselini hazırlar." },
      { time: "12:00", who: "Siz", text: "Okuyun, değiştirin, onaylayın. Telefonunuzda on dakika." },
      { time: "20:00", who: "Ava", text: "Günü kapatır: biten, bitmeyen ve nedeni." },
    ] },
    split: { title: "Kim ne yapıyor", doTitle: "Ajanlar", does: ["Arar, okur ve özetler", "İlk taslakları yazar", "Sayfaları ve bağlantıları kontrol eder", "Taleplere yanıt hazırlar", "Notları ve raporları tutar", "İşi birbirlerine devreder"], neverTitle: "Yalnızca bir insan", never: ["Müşteriye mesaj gönderir", "Bir şeyi yayınlar", "Para harcar", "Bir müşteri hakkında karar verir", "Kimin erişimi olduğunu değiştirir"] },
    learned: { title: "Bize ne öğretti", items: [
      { head: "Küçük görev, net bitiş", text: "Tek işi ve ne zaman biteceği belli olan bir ajan, her şeyi yapabilen ajandan iyidir." },
      { head: "Darboğaz listedir", text: "İş, bir insanın onaylayabileceğinden daha hızlı hazırlanır. Bu yüzden önemli olan en üstte durmalı." },
      { head: "Rapor sohbetten iyidir", text: "Günde bir sayfa okunur. Kırk mesaj okunmaz." },
      { head: "Mümkün olan yerde ucuz", text: "Görevlerin çoğu en pahalı yapay zekâ modeline ihtiyaç duymaz." },
    ] },
    you: { title: "Şirketiniz için anlamı", text: "On bir ajana ihtiyacınız yok. Çoğu şirkete sıkıcı bir işi iyi yapan bir ya da iki ajan yeter; aynı kurallarla: belirli saatler, kısa bir rapor ve evet diyen bir insan.", items: [
      { head: "Tek bir masayla başlayın", text: "Örneğin mesai dışı resepsiyon ya da faturalar." },
      { head: "Evet sizde kalsın", text: "Ekibiniz onaylar, isterseniz telefondan." },
      { head: "Ne yaptığını görün", text: "Her işlem yazılır, böylece kontrol edebilirsiniz." },
    ] },
    faqTitle: "Ofis hakkında sorular",
    faqs: [
      { question: "Bu gerçek bir sistem mi?", answer: "Evet. Webimot her gün kendi özel sürümünü kullanıyor. Bu sayfada gördüğünüz ise hayalî görevlerle hazırlanmış bir gösterim. Gerçek işimize bağlı değil." },
      { question: "Yapay zekâ ofisini satın alabilir miyim?", answer: "Ürün olarak hayır. Ondan öğrendiklerimizi, AI Resepsiyonist gibi müşterilere daha küçük sistemler kurmak için kullanıyoruz." },
      { question: "İnsanların yerini mi alıyor?", answer: "Hazırlamanın, aramanın ve kopyalamanın yerini alıyor. Kararlar, müşteriler ve sorumluluk insanlarda kalıyor." },
      { question: "Çalıştırması pahalı mı?", answer: "Çoğu kişinin beklediğinden azdır, çünkü ajanlar belirli saatlerde çalışır ve mümkün olduğunda küçük modeller kullanır. Sizin durumunuz için karar vermeden önce hesaplarız." },
    ],
    close: { title: "Önce hangi masayı doldururdunuz?", text: "Kimsenin sevmediği işi anlatın. Bir ajanın yapıp yapamayacağını dürüstçe söyleyelim.", cta: "İlk masamı konuşalım" },
  },
);
