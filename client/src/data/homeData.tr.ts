import type { DemoTopic, PileItem, Workflow } from "./homeData";
import type * as nl from "./homeData.nl";

// Turkish twin of homeData.ts. Change all three together. Same rule: only confirmed facts, and every
// workflow, chat and office task is a made-up example that the page labels as one.

export const HERO: typeof nl.HERO = {
  line1: "Akıllı işletmeyi",
  line2: "birlikte kuruyoruz.",
  support: "Daha az elle iş. Daha çok büyüme.",
  text: "Büyüyen işletmelerin sistemlerini birbirine bağlamasına, tekrarlayan işleri otomatikleştirmesine ve müşteri yönetimini iyileştirmesine dijital dönüşüm ve akıllı yapay zekâ çözümleriyle yardımcı oluyoruz.",
};

export const WORKFLOWS: Workflow[] = [
  {
    id: "message",
    tab: "Bir müşteri mesajı",
    steps: [
      { place: "WhatsApp", title: "21:47", blocks: [{ t: "bubble", side: "in", text: "Merhaba, bu hafta gelebilir miyim?" }], caption: "Bir müşteri akşam yazıyor. Ekibiniz evine gitmiş." },
      { place: "Yanıt", title: "21:47", blocks: [{ t: "bubble", side: "out", text: "Evet. Perşembe 10:30 mu, cuma 14:00 mü?" }], caption: "Asistan sizin bilgilerinizle ve boş saatlerinizle yanıt veriyor." },
      { place: "Takvim", title: "Randevu alındı", blocks: [{ t: "row", label: "Perşembe", value: "10:30" }, { t: "row", label: "İlk ziyaret", value: "Yeni" }], caption: "Müşteri bir saat seçiyor. Randevu takviminizde." },
      { place: "Ekibiniz", title: "08:00", blocks: [{ t: "row", label: "Randevu", value: "1" }, { t: "row", label: "Aranacak", value: "2" }], caption: "Sabah ekibiniz neler olduğunu ve kimin bir insana ihtiyacı olduğunu görüyor." },
    ],
  },
  {
    id: "invoice",
    tab: "Bir tedarikçi faturası",
    steps: [
      { place: "E-posta", title: "Fatura", blocks: [{ t: "text", text: "fatura-2044.pdf" }, { t: "text", text: "Gönderen: tedarikçi" }], caption: "Bir fatura PDF olarak geliyor. Normalde biri onu elle yazar." },
      { place: "Okuma", title: "Bulunanlar", blocks: [{ t: "row", label: "Tutar", value: "1.280 €" }, { t: "row", label: "Vade", value: "14 Şub" }], caption: "Sistem tedarikçiyi, tutarı ve tarihi okuyor." },
      { place: "Kontrol", title: "Doğru mu?", blocks: [{ t: "row", label: "Sipariş", value: "Uyuyor" }, { t: "button", text: "Onayla" }], caption: "Bir kişi bir kez bakıyor ve onaylıyor." },
      { place: "Rapor", title: "Güncel", blocks: [{ t: "row", label: "Ödenecek", value: "4.910 €" }, { t: "row", label: "Bu hafta", value: "3" }], caption: "Fatura kayıtlarınızda ve rapor şimdiden doğru." },
    ],
  },
  {
    id: "review",
    tab: "Yeni bir yorum",
    steps: [
      { place: "Google", title: "Yeni yorum", blocks: [{ t: "stars", n: 2 }, { t: "text", text: "İlgililer ama 40 dakika bekledim." }], caption: "Bir müşteri yanıt bekleyen bir yorum bırakıyor." },
      { place: "Taslak", title: "Yanıt hazır", blocks: [{ t: "text", text: "Yazdığınız için teşekkürler. Bu bekleyiş çok uzundu." }], caption: "Sizin üslubunuzla nazik bir yanıt hazırlanıyor." },
      { place: "Siz", title: "Onayınız", blocks: [{ t: "text", text: "Siz olmadan hiçbir şey yayınlanmaz." }, { t: "button", text: "Onayla" }], caption: "Değiştiriyor ya da onaylıyorsunuz. Hiçbir şey kendiliğinden gitmiyor." },
      { place: "Takip", title: "Sorumlusu var", blocks: [{ t: "row", label: "Planlama", value: "Anna" }, { t: "row", label: "Son gün", value: "Cuma" }], caption: "Şikâyet bir çalışma arkadaşınıza gidiyor, böylece nedeni de düzeliyor." },
    ],
  },
];

export const PROOF: typeof nl.PROOF = {
  title: "Sistemi kuran kişiyle çalışırsınız.",
  text: "Webimot'u Sia Ahmadi yönetiyor. Müşteri temsilcisi yok, devir teslim yok: işinizi inceleyen kişi sistemi de kuruyor, ekibinizi de eğitiyor.",
  facts: [
    { head: "Kasım 2023'ten beri", text: "İstanbul'daki özel bir klinikle web sitesi, reklam, CRM ve hasta planlaması üzerinde çalışıyor." },
    { head: "Bir yıl, altı kişilik bir ekip", text: "Hollandalı bir gıda ithalatçısıyla bir yapay zekâ platformu tasarlandı. Çalışanlar prototipi test etti." },
    { head: "İki yüksek lisans", text: "Consultancy and Entrepreneurship ve Bilgi Teknolojileri." },
    { head: "Klinik satışını içeriden bilir", text: "2021'den beri satış ve pazarlamada; bu yüzden önce müşterinin tarafına bakar." },
  ],
};

export const PILE: Omit<typeof nl.PILE, "items"> & { items: PileItem[] } = {
  before: "İş böyle birikir.",
  beforeText: "Orada bir mesaj, burada bir tablo. Resmin tamamını kimse görmüyor.",
  after: "Bu aynı iş, tek bir sistemde.",
  afterText: "Her şeyin bir yeri, bir sorumlusu ve bir sonraki adımı var.",
  items: [
    { id: "chat", messy: { kind: "chat", head: "21:47", text: "Merhaba? Cumartesi açık mısınız?" }, tidy: { area: "Müşteriler", text: "Cumartesi saatleri", state: "Yanıtlandı" } },
    { id: "sheet", messy: { kind: "sheet", head: "fiyatlar_son_v7.xlsx", text: "Hangisi en güncel?" }, tidy: { area: "Fiyatlar", text: "Tek fiyat listesi", state: "Güncel" } },
    { id: "paper", messy: { kind: "paper", head: "Fatura 2044", text: "Cumadan önce gir" }, tidy: { area: "Faturalar", text: "Fatura 2044", state: "Onay bekliyor" } },
    { id: "note", messy: { kind: "note", head: "Geri ara!!", text: "De Boer Bey? Numarası?" }, tidy: { area: "Takip", text: "De Boer'i ara", state: "Bugün 10:00" } },
    { id: "review", messy: { kind: "review", head: "2 yıldız", text: "Mesajıma kimse dönmedi." }, tidy: { area: "Yorumlar", text: "Yanıt hazır", state: "Onayınızda" } },
    { id: "mail", messy: { kind: "mail", head: "Re: Re: Re: sipariş", text: "Bunu giren oldu mu?" }, tidy: { area: "Siparişler", text: "Sipariş girildi", state: "Tamam" } },
  ],
};

export const OFFERS: typeof nl.OFFERS = {
  title: "Başlamanın üç yolu",
  text: "Her biri parmakla gösterebileceğiniz bir sorunu çözer. Bugün size en pahalıya mal olanı seçin.",
  receptionist: {
    name: "AI Resepsiyonist",
    line: "Kapalı olduğunuz saatler için WhatsApp'taki resepsiyonunuz.",
    points: ["Sizin bilgilerinizle, müşterinizin dilinde yanıt verir", "Sizin soracağınız soruları sorar", "Randevuyu oluşturur ve bir kez takip eder", "Geri kalan her şeyi bir insana devreder"],
    status: "Şu anda özel bir klinikte test ediliyor.",
    cta: "Demo planlayın",
    href: "/products/whatsapp-ai",
    night: {
      caption: "Hayalî bir muayenehanede örnek bir gece",
      from: "18:00, kapalı",
      to: "08:00, açık",
      events: [
        { at: 5, time: "18:42", text: "Yeni hasta, randevu alındı" },
        { at: 24, time: "21:21", text: "Otopark sorusu, yanıtlandı" },
        { at: 46, time: "00:26", text: "Yanıt kesildi, tek bir takip planlandı" },
        { at: 69, time: "03:39", text: "Tıbbi soru, ekibe bırakıldı" },
        { at: 97, time: "08:00", text: "Sabah listesi hazır" },
      ],
    },
  },
  automation: {
    name: "İş Otomasyonu",
    line: "Artık kimsenin elle yazmadığı siparişler, faturalar ve raporlar.",
    points: ["Her seferinde tek süreç, ekibinizle birlikte çıkarılır", "CRM'iniz, dosyalarınız ve e-postanız birbirine bağlanır", "Önemli olanı bir insan onaylar"],
    cta: "Sürecinizi gösterin",
    href: "/systems#ai-automation",
  },
  reputation: {
    name: "Reputation AI",
    line: "Her yorum görülür, yanıtı onayınızı bekler.",
    points: ["Sizin üslubunuzla yanıt taslakları", "Her şikâyetin bir sorumlusu olur", "Sahte yorum yok, satın alınmış yorum yok"],
    status: "Örnek verilerle hazırlanmış demo mevcut.",
    cta: "Demoyu isteyin",
    href: "/products/reputation-ai",
  },
};

export const DEMO: Omit<typeof nl.DEMO, "topics"> & { topics: DemoTopic[] } = {
  title: "Kapalı bir muayenehaneye mesaj yazın.",
  text: "Saat 21:47. Bir soru seçin; yanıtı ve ekibin ertesi sabah ne bulduğunu görün.",
  note: "Hayalî bir muayenehaneyle hazırlanmış bir örnek. Yanıtlar önceden yazılmıştır.",
  practice: "Örnek muayenehane",
  greeting: "İyi akşamlar. Ben muayenehanenin yapay zekâ asistanıyım. Ekip saat 08:00'de burada olacak. Nasıl yardımcı olabilirim?",
  topics: [
    { id: "book", ask: "Bu hafta gelebilir miyim?", answer: "Evet. İlk ziyaret için perşembe 10:30 ve cuma 14:00 boş. Hangisi size uyar?", morning: { label: "Yeni hasta", text: "İlk ziyaret istiyor, perşembe 10:30 ya da cuma 14:00 önerildi", tone: "done" } },
    { id: "price", ask: "Tedavi ne kadar?", answer: "İlk ziyaret 45 €. Tedavinin fiyatı terapistin değerlendirmesine bağlı. İlk ziyaret için randevu ister misiniz?", morning: { label: "Fiyat sorusu", text: "Fiyat listesinden yanıtlandı", tone: "done" } },
    { id: "medical", ask: "Hangi ağrı kesiciyi alayım?", answer: "Tıbbi tavsiye veremem. Sorunuzu ekibe iletiyorum, sizi 08:00'den sonra arayacaklar. Acil mi? O zaman lütfen hemen doktorunuzu arayın.", morning: { label: "Önce arayın", text: "Tıbbi soru, asistan yanıtlamadı", tone: "person" } },
    { id: "move", ask: "Randevumu değiştirmem gerekiyor.", answer: "Not aldım. Ekip sabah sizinle birlikte değiştirecek. Hangi günler size uygun?", morning: { label: "Geri arayın", text: "Mevcut hasta başka bir saat istiyor", tone: "call" } },
  ],
};

export const OFFICE: typeof nl.OFFICE = {
  title: "Yalnızca yapay zekâ sistemleri kurmuyoruz. Kendimiz de onlarla çalışıyoruz.",
  text: "Webimot'un araştırma, pazarlama, web sitesi ve güvenlik kontrollerini on bir yapay zekâ ajanından oluşan bir ekip hazırlıyor. Tek bir ofiste çalışıyor, işi birbirlerine devrediyor ve dışarı bir şey çıkmadan önce bir insanı bekliyorlar.",
  note: "Hayalî görevlerle hazırlanmış bir gösterim.",
  open: "Ofisi gezin",
  close: "Resme dönün",
  story: [
    { agent: "research", who: "Nova, araştırma", text: "Müşterilerin sık sorduğu bir soruyu bulur." },
    { agent: "blog", who: "Quill, yazı", text: "Kaynaklarıyla net bir yanıt yazar." },
    { agent: "designer", who: "Iris, tasarım", text: "Yazıya uygun görseli hazırlar." },
    { agent: "assistant", who: "Ava, koordinasyon", text: "Sia'nın listesine koyar ve onay bekler." },
    { agent: "it", who: "Byte, güvenlik", text: "Yayınlandıktan sonra sayfayı kontrol eder." },
  ],
};

export const INDUSTRIES: typeof nl.INDUSTRIES = {
  title: "Önce kimlere yardımcı olur",
  text: "Sorun her yerde aynı: çok soru, çok randevu ve yanıtlamaya az zaman.",
  items: [
    { id: "clinics", name: "Tıp ve diş klinikleri", problem: "Tedavi sırasında telefon çalar, akşam gelen mesajlar sabahı bekler.", help: "Sorular yanıtlanır, ilk ziyaretler planlanır ve resepsiyona bir sabah listesi hazırlanır. Asla teşhis ya da tıbbi tavsiye verilmez." },
    { id: "aesthetic", name: "Estetik ve sağlık turizmi", problem: "Hastalar pek çok dilde ve saat diliminde yazar, ilk yanıt veren kliniği seçer.", help: "Hastanın kendi dilinde bir ilk yanıt, doğru sorular ve koordinatörünüze uzanan tek ve net bir yol." },
    { id: "professional", name: "Profesyonel hizmetler", problem: "Ön görüşme, belgeler ve hatırlatmalar kimsenin faturalayamadığı saatler alır.", help: "Başvuru formları, belgeler ve takip tek akışta; onayı bir insan verir." },
    { id: "realestate", name: "Emlak ofisleri", problem: "Yer gösterme talepleri her yerden gelir, en hızlı ofis kazanır.", help: "Talepler tek yerde toplanır, yer göstermeler planlanır, her alıcı takip edilir." },
    { id: "sme", name: "Büyüyen şirketler", problem: "Siparişler, stok ve fiyatlar tablolarda ve kişilerin aklında.", help: "Günlük iş için tek sistem ve açtığınızda doğru olan raporlar." },
  ],
};

export const METHOD: typeof nl.METHOD = {
  title: "Bir proje nasıl ilerler",
  text: "Her seferinde tek sorun, işi yapan kişilerle birlikte.",
  steps: [
    { name: "Çıkarmak", text: "İşin gerçekte nasıl yürüdüğüne ve size neye mal olduğuna bakarız." },
    { name: "Anlaşmak", text: "Tek kapsam, tek fiyat ve net bir bitiş alırsınız. Sonra karar verirsiniz." },
    { name: "Kurmak", text: "Kurar, bağlar ve kendi ekibinizle test ederiz." },
    { name: "Yürütmek", text: "Herkesi eğitir, sistemi izler ve her ay ne yaptığını gösteririz." },
  ],
};

export const FOUNDER: typeof nl.FOUNDER = {
  title: "Sia Ahmadi, kurucu",
  text: "Sia, sistem kurmaya başlamadan önce özel kliniklerde satış ve pazarlama alanında çalıştı. Bir işletmenin ilk mesaj ile satış arasında ne kadar zaman ve ne kadar müşteri kaybettiğini orada gördü. Webimot bu boşluğu kapatıyor.",
};

export const PRICING: typeof nl.PRICING = {
  title: "Maliyeti",
  text: "Sürpriz fatura yok. Karar vermeden önce her tutarı görürsünüz.",
  steps: [
    { name: "Analiz", price: "Ücretsiz", text: "Bir görüşme ve en önemli 3 iyileştirmenizi içeren kısa bir yazılı özet." },
    { name: "Kurulum", price: "Tek sabit fiyat", text: "Bir kez ödenir. Kapsam, fiyat ve plan biz başlamadan önce yazılıdır." },
    { name: "Bakım", price: "Aylık tek sabit fiyat", text: "İşletim giderleri, küçük değişiklikler ve destek, net sınırlarla. Ek iş her zaman önceden kararlaştırılır." },
  ],
};

export const HOME_FAQS: typeof nl.HOME_FAQS = [
  { question: "Hangisiyle başlamalıyım?", answer: "En pahalı sorununuzu çözenle. Emin değilseniz ücretsiz analiz size yazılı bir yanıt verir; bazen bu yanıt yapay zekâdan daha basit bir araçtır." },
  { question: "Yapay zekâ müşterilerimle denetimsiz mi konuşuyor?", answer: "Yalnızca sizin verdiğiniz bilgi ve kurallarla çalışır. Yapay zekâ asistanı olduğunu söyler, tahmin yürütmez ve sınırlarının dışındaki soruyu ekibinize devreder." },
  { question: "Bir klinik için güvenli mi?", answer: "Asistan yalnızca randevu ve pratik sorularla ilgilenir. Teşhis koymaz, tedavi tavsiyesi vermez. Başlamadan önce verilerinizi hangi hizmetlerin işlediğini ve ne kadar süre saklandığını yazılı olarak kararlaştırırız." },
  { question: "Mevcut araçlarımızı değiştirmemiz gerekir mi?", answer: "Mutlaka değil. Önce elinizdekilere bakar, iyi çalışanı tutarız." },
  { question: "İşi kim yapıyor?", answer: "Webimot'un kurucusu Sia Ahmadi. İlk görüşmeden ekibinizin eğitimine kadar muhatabınız odur." },
  { question: "Web sitesi, SEO ve reklam da yapıyor musunuz?", answer: "Evet. Dijital büyüme hizmetimizin parçasıdır ve üç seçeneğin her biriyle birlikte iyi çalışır." },
];

export const CLOSING: typeof nl.CLOSING = {
  slogan: "Dijitalleş. Otomatikleştir. Büyü.",
  text: "Neyin çok zaman aldığını anlatın. Ücretsiz bir görüşme ve en önemli 3 iyileştirmenizi içeren kısa bir yazılı özet alırsınız.",
};
