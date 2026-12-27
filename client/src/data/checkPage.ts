import { tri } from "@/i18n/tri";
import type { Fact } from "@/components/site/kit";

// The free digitalization check. Five questions give a first guess; the real check is a call.
// `points` per answer: s = digital systems, a = business automation, r = AI Receptionist, g = online growth.

type Area = "s" | "a" | "r" | "g";
interface Answer { text: string; points: Partial<Record<Area, number>> }
export interface CheckTexts {
  title: string; lead: string; start: string; progress: (n: number, of: number) => string; back: string; again: string;
  questions: { q: string; answers: Answer[] }[];
  result: { title: string; note: string; send: string; read: string; answersLabel: string };
  areas: Record<Area | "none", { name: string; text: string; href: string; ask: string }>;
  get: { title: string; lead: string; steps: { name: string; text: string }[] };
  honest: { title: string; items: Fact[] };
  faqTitle: string; faqs: { question: string; answer: string }[];
}

const P: Partial<Record<Area, number>>[][] = [
  [{}, { s: 2 }, { s: 3 }],
  [{}, { a: 1 }, { a: 3 }],
  [{}, { r: 2 }, { r: 3 }],
  [{}, { g: 2 }, { g: 3 }],
  [{}, { s: 1 }, { s: 2, a: 1 }],
];
const ask = (list: [string, string[]][]) => list.map(([q, a], i) => ({ q, answers: a.map((text, k) => ({ text, points: P[i][k] })) }));
const HREF = { s: "/services/crm-integrations", a: "/services/ai-ops-autopilot", r: "/products/whatsapp-ai", g: "/services/digital-marketing", none: "/services/digital-transformation" };
const ASK = { s: "Digital systems", a: "Business Automation", r: "AI Receptionist", g: "Online growth", none: "Not sure yet" };

export const CHECK = tri<CheckTexts>(
  {
    title: "Find out what to fix first. Free, in writing.", lead: "Answer five short questions and get a first guess right away. Then we talk, and you receive your top 3 improvements on paper. What you do with them is up to you.",
    start: "Plan the free call", progress: (n, of) => `Question ${n} of ${of}`, back: "Back", again: "Start again",
    questions: ask([
      ["Where do your orders, customers or prices live?", ["In one system everyone uses", "In several spreadsheets", "In chats, email and people's heads"]],
      ["How often does someone type the same thing twice?", ["Almost never", "Every week", "Every day"]],
      ["A customer writes at nine in the evening. When do they hear from you?", ["The same evening", "The next working day", "Sometimes we miss it"]],
      ["How do new customers find you?", ["We know, and it works", "Mostly through people we know", "We honestly don't know"]],
      ["When can you see last month's numbers?", ["Any time", "After a few days", "After weeks, or never"]],
    ]),
    result: { title: "Our first guess: start with", note: "This is a guess from five answers, not advice yet. In the call we look at how the work really goes.", send: "Send my answers and plan a call", read: "Read about this first", answersLabel: "My answers in the check:" },
    areas: {
      s: { name: "one place for your information", text: "Your team spends time searching and comparing. A shared system usually takes that away first.", href: HREF.s, ask: ASK.s },
      a: { name: "the work that is done twice", text: "Typing things over costs hours and causes mistakes. This is where automation helps most.", href: HREF.a, ask: ASK.a },
      r: { name: "the messages after hours", text: "People write when you are closed. A quick first answer keeps the conversation with you.", href: HREF.r, ask: ASK.r },
      g: { name: "how customers find you", text: "Before you spend more on ads, you want to know which enquiries become customers.", href: HREF.g, ask: ASK.g },
      none: { name: "nothing urgent", text: "Your basics are in order. You may not need us now. If you want a second opinion, we are happy to look.", href: HREF.none, ask: ASK.none },
    },
    get: { title: "What the free check is", lead: "No sales show. We mostly listen.", steps: [
      { name: "A call", text: "You tell us how the work goes. Screens and messy files are welcome." },
      { name: "We look", text: "We compare what costs you the most with what is easy to change." },
      { name: "On paper", text: "You get your top 3 improvements in a short written summary." },
    ] },
    honest: { title: "What you can count on", items: [
      { head: "You keep the summary", text: "Also if you do the work yourself, or with someone else." },
      { head: "We say no as well", text: "If a simple tool is enough, or you don't need AI, we tell you." },
      { head: "One person, not a call centre", text: "You speak with Sia Ahmadi, who also does the work." },
      { head: "No passwords or customer data", text: "We don't need them for the check. Please don't send them." },
    ] },
    faqTitle: "About the check",
    faqs: [
      { question: "What does it cost?", answer: "Nothing. If you want us to build something afterwards, you get a scope and one fixed price in writing first." },
      { question: "Do I have to prepare anything?", answer: "No. It helps if you can show the file or the process that bothers you most." },
      { question: "Are my answers on this page stored?", answer: "No. The five questions work only in your browser. We see your answers only if you press the button and send the form." },
      { question: "In which language is the call?", answer: "English or Turkish. We can write the summary in Dutch too." },
    ],
  },
  {
    title: "Ontdek wat u als eerste moet aanpakken. Gratis, op papier.", lead: "Beantwoord vijf korte vragen en krijg meteen een eerste inschatting. Daarna praten we, en u ontvangt uw 3 belangrijkste verbeteringen op papier. Wat u ermee doet, bepaalt u zelf.",
    start: "Plan het gratis gesprek", progress: (n, of) => `Vraag ${n} van ${of}`, back: "Terug", again: "Opnieuw beginnen",
    questions: ask([
      ["Waar staan uw orders, klanten of prijzen?", ["In één systeem dat iedereen gebruikt", "In verschillende spreadsheets", "In chats, e-mail en hoofden"]],
      ["Hoe vaak typt iemand hetzelfde twee keer?", ["Bijna nooit", "Elke week", "Elke dag"]],
      ["Een klant schrijft om negen uur 's avonds. Wanneer hoort die van u?", ["Dezelfde avond", "De volgende werkdag", "Soms missen we het"]],
      ["Hoe vinden nieuwe klanten u?", ["Dat weten we, en het werkt", "Vooral via bekenden", "Dat weten we eerlijk gezegd niet"]],
      ["Wanneer ziet u de cijfers van vorige maand?", ["Op elk moment", "Na een paar dagen", "Na weken, of nooit"]],
    ]),
    result: { title: "Onze eerste inschatting: begin met", note: "Dit is een inschatting op basis van vijf antwoorden, nog geen advies. In het gesprek kijken we hoe het werk echt gaat.", send: "Stuur mijn antwoorden en plan een gesprek", read: "Lees er eerst over", answersLabel: "Mijn antwoorden in de check:" },
    areas: {
      s: { name: "één plek voor uw informatie", text: "Uw team is tijd kwijt aan zoeken en vergelijken. Een gedeeld systeem haalt dat meestal als eerste weg.", href: HREF.s, ask: ASK.s },
      a: { name: "het werk dat dubbel wordt gedaan", text: "Overtypen kost uren en geeft fouten. Hier helpt automatisering het meest.", href: HREF.a, ask: ASK.a },
      r: { name: "de berichten na sluitingstijd", text: "Mensen schrijven als u gesloten bent. Een snel eerste antwoord houdt het gesprek bij u.", href: HREF.r, ask: ASK.r },
      g: { name: "hoe klanten u vinden", text: "Voordat u meer aan advertenties uitgeeft, wilt u weten welke aanvragen klant worden.", href: HREF.g, ask: ASK.g },
      none: { name: "niets dringends", text: "Uw basis is op orde. Misschien heeft u ons nu niet nodig. Wilt u een tweede mening, dan kijken we graag mee.", href: HREF.none, ask: ASK.none },
    },
    get: { title: "Wat de gratis check is", lead: "Geen verkooppraatje. We luisteren vooral.", steps: [
      { name: "Een gesprek", text: "U vertelt hoe het werk gaat. Schermen en rommelige bestanden zijn welkom." },
      { name: "Wij kijken", text: "We vergelijken wat u het meest kost met wat makkelijk te veranderen is." },
      { name: "Op papier", text: "U krijgt uw 3 belangrijkste verbeteringen in een korte samenvatting." },
    ] },
    honest: { title: "Waar u op kunt rekenen", items: [
      { head: "De samenvatting is van u", text: "Ook als u het zelf doet, of met iemand anders." },
      { head: "We zeggen ook nee", text: "Is een eenvoudig hulpmiddel genoeg, of heeft u geen AI nodig, dan zeggen we dat." },
      { head: "Eén persoon, geen callcenter", text: "U spreekt met Sia Ahmadi, die ook het werk doet." },
      { head: "Geen wachtwoorden of klantgegevens", text: "Die hebben we voor de check niet nodig. Stuur ze alstublieft niet." },
    ] },
    faqTitle: "Over de check",
    faqs: [
      { question: "Wat kost het?", answer: "Niets. Wilt u daarna dat wij iets bouwen, dan krijgt u eerst een afgesproken omvang en één vaste prijs op papier." },
      { question: "Moet ik iets voorbereiden?", answer: "Nee. Het helpt als u het bestand of proces kunt laten zien dat u het meest dwarszit." },
      { question: "Worden mijn antwoorden op deze pagina bewaard?", answer: "Nee. De vijf vragen werken alleen in uw browser. We zien uw antwoorden pas als u op de knop drukt en het formulier verstuurt." },
      { question: "In welke taal is het gesprek?", answer: "Engels of Turks. De samenvatting kunnen we ook in het Nederlands schrijven." },
    ],
  },
  {
    title: "Önce neyi düzeltmeniz gerektiğini öğrenin. Ücretsiz ve yazılı.", lead: "Beş kısa soruyu yanıtlayın, hemen bir ilk tahmin alın. Sonra konuşuruz ve en önemli 3 iyileştirmenizi yazılı olarak alırsınız. Onlarla ne yapacağınız size kalmış.",
    start: "Ücretsiz görüşmeyi planlayın", progress: (n, of) => `Soru ${n} / ${of}`, back: "Geri", again: "Yeniden başla",
    questions: ask([
      ["Siparişleriniz, müşterileriniz ya da fiyatlarınız nerede duruyor?", ["Herkesin kullandığı tek sistemde", "Birkaç ayrı tabloda", "Sohbetlerde, e-postada ve akıllarda"]],
      ["Biri aynı şeyi ne sıklıkla iki kez yazıyor?", ["Neredeyse hiç", "Her hafta", "Her gün"]],
      ["Bir müşteri akşam dokuzda yazıyor. Sizden ne zaman haber alıyor?", ["Aynı akşam", "Ertesi iş günü", "Bazen gözden kaçıyor"]],
      ["Yeni müşteriler sizi nasıl buluyor?", ["Biliyoruz ve işe yarıyor", "Çoğunlukla tanıdıklar aracılığıyla", "Açıkçası bilmiyoruz"]],
      ["Geçen ayın rakamlarını ne zaman görebiliyorsunuz?", ["Her an", "Birkaç gün sonra", "Haftalar sonra ya da hiç"]],
    ]),
    result: { title: "İlk tahminimiz: şununla başlayın", note: "Bu, beş yanıta dayanan bir tahmin; henüz tavsiye değil. Görüşmede işin gerçekte nasıl yürüdüğüne bakarız.", send: "Yanıtlarımı gönder ve görüşme planla", read: "Önce bunu okuyun", answersLabel: "Analizdeki yanıtlarım:" },
    areas: {
      s: { name: "bilgileriniz için tek bir yer", text: "Ekibiniz aramaya ve karşılaştırmaya zaman harcıyor. Ortak bir sistem genellikle önce bunu ortadan kaldırır.", href: HREF.s, ask: ASK.s },
      a: { name: "iki kez yapılan işler", text: "Yeniden yazmak saatler alır ve hata doğurur. Otomasyon en çok burada işe yarar.", href: HREF.a, ask: ASK.a },
      r: { name: "mesai dışı mesajlar", text: "İnsanlar siz kapalıyken yazıyor. Hızlı bir ilk yanıt konuşmayı sizde tutar.", href: HREF.r, ask: ASK.r },
      g: { name: "müşterilerin sizi nasıl bulduğu", text: "Reklama daha fazla harcamadan önce hangi taleplerin müşteriye dönüştüğünü bilmek istersiniz.", href: HREF.g, ask: ASK.g },
      none: { name: "acil bir şey yok", text: "Temelleriniz yerinde. Şu an bize ihtiyacınız olmayabilir. İkinci bir görüş isterseniz memnuniyetle bakarız.", href: HREF.none, ask: ASK.none },
    },
    get: { title: "Ücretsiz analiz nedir", lead: "Satış gösterisi değil. Çoğunlukla dinleriz.", steps: [
      { name: "Bir görüşme", text: "İşin nasıl yürüdüğünü anlatırsınız. Ekranlar ve dağınık dosyalar da olur." },
      { name: "Biz bakarız", text: "Size en pahalıya mal olanı, değiştirmesi kolay olanla karşılaştırırız." },
      { name: "Yazılı olarak", text: "En önemli 3 iyileştirmenizi kısa bir özetle alırsınız." },
    ] },
    honest: { title: "Neye güvenebilirsiniz", items: [
      { head: "Özet sizde kalır", text: "İşi kendiniz ya da başkasıyla yapsanız da." },
      { head: "Hayır da deriz", text: "Basit bir araç yetiyorsa ya da yapay zekâya ihtiyacınız yoksa söyleriz." },
      { head: "Çağrı merkezi değil, tek kişi", text: "İşi de yapan Sia Ahmadi ile konuşursunuz." },
      { head: "Şifre ya da müşteri verisi yok", text: "Analiz için gerekmez. Lütfen göndermeyin." },
    ] },
    faqTitle: "Analiz hakkında",
    faqs: [
      { question: "Ücreti nedir?", answer: "Ücretsiz. Sonrasında bir şey kurmamızı isterseniz, önce kapsamı ve tek sabit fiyatı yazılı olarak alırsınız." },
      { question: "Hazırlık yapmam gerekir mi?", answer: "Hayır. Sizi en çok zorlayan dosyayı ya da süreci gösterebilirseniz yardımcı olur." },
      { question: "Bu sayfadaki yanıtlarım saklanıyor mu?", answer: "Hayır. Beş soru yalnızca tarayıcınızda çalışır. Yanıtlarınızı ancak düğmeye basıp formu gönderirseniz görürüz." },
      { question: "Görüşme hangi dilde?", answer: "İngilizce ya da Türkçe. Özeti Felemenkçe de yazabiliriz." },
    ],
  },
);
