import type { Fact } from "@/components/site/kit";

// The Turkish page about a CRM for health tourism clinics (/tr/saglik-turizmi-crm). It exists in Turkish only.
// Webimot sells no CRM licence: it helps to choose, sets up and connects, or builds a small one.
// The clinic example uses confirmed facts only; no results are promised. The patient in the demonstration is made up.

export const PATH = "/saglik-turizmi-crm";
export const KVKK = "https://www.kvkk.gov.tr/Icerik/8142/Kisisel-Verilerin-Yurt-Disina-Aktarilmasi-Rehberi";

export const SEO = {
  title: "Sağlık turizmi CRM: klinikler için seçim ve kurulum",
  description: "Yurt dışından hasta alan klinikler için sağlık turizmi CRM'i: ilk mesaj, doktor görüşü, teklif, uçuş, otel ve kontrol tek hasta dosyasında.",
};

export const HERO = {
  title: "Sağlık turizmi CRM'i: ilk mesajdan son kontrole tek dosya.",
  lead: "Hastanız Almanya'dan yazar, fotoğrafı bir telefonda, teklifi bir e-postada, uçuş saati bir tabloda kalır. Kliniğinize uyan CRM'i birlikte seçer, kurar ve kullandığınız kanallara bağlarız.",
  cta: "Hasta akışımızı birlikte çizelim",
  second: "Hangi CRM bize uyar?",
};

export const LOST: { title: string; items: Fact[] } = {
  title: "Hasta en çok bu dört yerde kaybolur",
  items: [
    { head: "Mesaj kişisel telefonda kalır", text: "Koordinatör izne çıkınca konuşma da onunla gider." },
    { head: "Doktor görüşü bekler", text: "Fotoğraflar bir gruba atılır, yanıtın hangi hastaya ait olduğu karışır." },
    { head: "Teklif sessizliğe düşer", text: "Hasta hayır demedi. Sadece kimse ikinci kez sormadı." },
    { head: "Reklamın sonucu bilinmez", text: "Kaç mesaj geldiği bellidir, hangi reklamın hasta getirdiği belli değildir." },
  ],
};

export const PARTS: { title: string; lead: string; items: Fact[] } = {
  title: "Sağlık turizmi CRM'inde neler olmalı",
  lead: "Genel bir satış programı işin yarısını görür. Uluslararası hastada tedavi kadar yolculuk da takip edilir.",
  items: [
    { head: "Tüm kanallar tek listede", text: "WhatsApp, Instagram, web formu, telefon ve acente. Her kayıtta kaynağı yazar." },
    { head: "Dil ve ülke", text: "Hasta hangi dilde yazdıysa, o dili konuşan koordinatöre düşer." },
    { head: "Doktor değerlendirmesi", text: "Fotoğraf ve bilgiler dosyada durur, doktor aynı yerde not yazar." },
    { head: "Teklif ve takip", text: "Teklifin tarihi, para birimi ve bir sonraki hatırlatma günü bellidir." },
    { head: "Uçuş, otel, transfer", text: "Havaalanında kim karşılayacak, herkes aynı ekranda görür." },
    { head: "Tedavi sonrası kontrol", text: "Doktorun seçtiği günlerde ekibe hatırlatma düşer." },
    { head: "Yetkiler", text: "Şoför uçuş saatini görür, tıbbi bilgiyi görmez." },
    { head: "Rapor", text: "Hangi ülke, hangi reklam, hangi koordinatör. Tahminle değil, kayıtla." },
  ],
};

export const CHOICE = {
  title: "Hazır program mı, kliniğe özel mi?",
  lead: "Biz CRM lisansı satmıyoruz. Bu yüzden size uymayan bir programı önermek için bir nedenimiz yok.",
  ready: { title: "Hazır program yeterli olur:", items: ["Adımlarınız çoğu klinikle aynıysa", "Kısa sürede başlamak istiyorsanız", "Sağlık turizmi için yapılmış bir ürün ihtiyacınızı karşılıyorsa", "Aylık lisans ücreti bütçenize uyuyorsa"] },
  custom: { title: "Kliniğe özel sistem düşünülür:", items: ["Fiyat ve paketleriniz hiçbir programa sığmıyorsa", "Program varken bile aynı bilgiyi iki yere yazıyorsanız", "Birden çok şube, marka ya da acente varsa", "Raporlarınızı her ay elle hazırlıyorsanız"] },
  text: "Çoğu klinik için doğru yol ikisinin arasıdır: hazır bir program, doğru kurulum ve birkaç bağlantı. Önce buna bakarız.",
};

export const PROOF = {
  title: "Tablolardan tek bir CRM'e geçen bir klinik",
  text: "Dr. Görkem Atsal Clinic'te satış, fiyat ve hasta bilgileri farklı tablolardaydı. Sia bir CRM ekledi: her talep ve sonraki adımı artık tek yerde, hasta planlaması kendiliğinden yürüyor. Kliniğe özel, yapay zekâlı yeni bir CRM geliştiriliyor.",
  link: "Öncesini ve sonrasını görün",
};

export const ASK_ALL = {
  title: "CRM satıcısına sorulacak sekiz soru",
  lead: "Demoda her şey kolay görünür. Bu soruları kendi son hastanız üzerinden sorun.",
  items: [
    { name: "Bu hastayı baştan sona gösterir misiniz?", text: "Hazır sunumu değil, sizin verdiğiniz örneği görmek isteyin." },
    { name: "WhatsApp nasıl bağlanıyor?", text: "Resmî WhatsApp Business bağlantısı mı, yoksa bir telefonun kopyası mı?" },
    { name: "Koordinatör ayrılınca ne oluyor?", text: "Konuşmalar klinikte mi kalıyor, erişimi kim kapatıyor?" },
    { name: "Veriler hangi ülkede duruyor?", text: "Yanıtı sözleşmede isteyin, telefonda değil." },
    { name: "Doktor nasıl kullanıyor?", text: "Doktor üç dokunuşta not yazamıyorsa, yazmaz." },
    { name: "Verilerimizi geri alabilir miyiz?", text: "Tüm kayıtları tek seferde, okunur bir dosyada." },
    { name: "Bir yılın toplam ücreti ne?", text: "Lisans, mesaj ücretleri, kurulum ve eğitim birlikte." },
    { name: "Bizim gibi bir klinikle görüşebilir miyiz?", text: "Satıcı yanınızda olmadan, beş dakika." },
  ],
};

export const DATA = {
  title: "KVKK, CRM seçilmeden önce konuşulur",
  text: "Sağlık bilgisi, KVKK'ya göre özel nitelikli kişisel veridir. Tedavi fotoğrafları da buna girer. Kişisel telefonlarda ve ortak tablolarda duran bir dosyanın ne zaman silindiğini kimse bilemez.",
  points: [
    "Hangi veri, kimde, hangi ülkede: başlamadan önce tek sayfalık bir liste",
    "Her çalışan için ayrı giriş, herkese yalnızca işine yarayan bilgi",
    "Sizin belirlediğiniz bir saklama süresi",
    "Klinik ile Webimot arasında yazılı bir veri işleme sözleşmesi",
  ],
  note: "Hukuki değerlendirmeyi hukuk danışmanınız yapar. Biz ona gereken listeyi hazırlarız.",
  link: "KVKK'nın yurt dışına aktarım rehberi",
};

export const START = {
  title: "Son on hastanızla başlarız",
  items: [
    { name: "Çizmek", text: "Son on talebin yolunu çıkarırız: nereden geldi, nerede durdu." },
    { name: "Seçmek", text: "İki ya da üç programı bu yol üzerinden karşılaştırırız. Kararı siz verirsiniz." },
    { name: "Taşımak", text: "Listelerinizin bir kopyasını temizler, siz onaylayınca aktarırız." },
    { name: "Alışmak", text: "Koordinatörlerle gerçek hastalar üzerinden çalışır, ilk haftalarda yanınızda oluruz." },
  ],
};

export const FAQ_TITLE = "Kliniklerin sordukları";
export const FAQS = [
  { question: "Sağlık turizmi CRM'i nedir?", answer: "Yurt dışından gelen hastayı ilk mesajdan tedavi sonrası kontrole kadar tek kayıtta takip eden sistemdir. Mesajları, doktor görüşünü, teklifi, uçuş, otel ve transfer bilgilerini aynı dosyada tutar." },
  { question: "Hasta takip programından farkı ne?", answer: "Hasta takip programı ya da klinik otomasyonu, kliniğe gelmiş hastanın randevusunu ve tıbbi kaydını tutar. CRM ise hasta gelmeden önceki satış ve yolculuk kısmını yönetir. Pek çok klinik ikisini birlikte kullanır." },
  { question: "Hangi CRM'i öneriyorsunuz?", answer: "Tek bir yanıt yok. Hasta sayınıza, kanallarınıza ve ekibinize bakar, iki ya da üç seçeneği artıları ve eksileriyle gösteririz. Lisans satmadığımız için hiçbirinden yana değiliz." },
  { question: "Zaten bir CRM'imiz var, kimse kullanmıyor. Ne yapmalı?", answer: "Önce nedenine bakarız. Çoğu zaman program değil, kurulum yanlıştır: çok fazla alan, belirsiz adımlar. Aynı programı sadeleştirmek yenisini almaktan iyi olabilir." },
  { question: "WhatsApp mesajlarını yapay zekâ yanıtlayabilir mi?", answer: "Pratik sorular için evet, tıbbi sorular için hayır. WhatsApp asistanımız şu anda özel bir klinikte test ediliyor. CRM onsuz da çalışır; ikisini aynı anda almanız gerekmez." },
  { question: "Hollanda'dan bir şirketle çalışmak zor olmaz mı?", answer: "Türkçe konuşur, uzaktan çalışırız. Sia Ahmadi İstanbul'daki özel kliniklerde çalıştı ve bugün de İstanbul'da bir klinikle çalışmaya devam ediyor." },
  { question: "Maliyeti ne kadar?", answer: "Kurulum için tek sabit fiyat verilir. Seçtiğiniz programın lisansını doğrudan firmasına ödersiniz. Karar vermeden önce ikisini de yan yana görürsünüz." },
];

export const MORE = {
  title: "İlgili sayfalar",
  items: [
    { name: "Estetik klinikler için dijital sistemler", text: "Hastanın dilinde ilk yanıt ve doğru koordinatöre aktarma.", href: "/industries/aesthetic-clinics" },
    { name: "CRM ve sistem entegrasyonu", text: "WhatsApp, e-posta, takvim ve muhasebeyi tek karta bağlamak.", href: "/services/crm-integrations" },
    { name: "Elle takibin yerine ne konur?", text: "Bir klinikte takibi düzene sokmanın adımları.", href: "/blog/replace-manual-followup-ai-medical-clinic" },
  ],
};

export const CLOSE = {
  title: "Yanıt verdiğiniz ama gelmeyen son hastayı düşünün.",
  text: "İsmini söylemeyin, yalnızca yolunu anlatın. Nerede durduğunu ve bir CRM'in orada ne yapacağını birlikte bulalım.",
  cta: "Ücretsiz görüşme planlayın",
};

// ── the demonstration: one file that is scattered over phones and lists, or together ──
export const DEMO: {
  stages: { id: string; name: string; next: string; who: string }[];
  rows: { stage: number; label: string; value: string; where: string }[];
  together: string; scattered: string; file: string; patient: string; nextLabel: string; messy: (places: number) => string; calm: string; hint: string; choose: string;
} = {
  choose: "Hastanın yolu",
  stages: [
    { id: "message", name: "İlk mesaj", next: "Fotoğrafları iste, bugün", who: "Elif" },
    { id: "doctor", name: "Doktor görüşü", next: "Teklifi hazırla, yarın", who: "Elif" },
    { id: "offer", name: "Teklif", next: "Bir kez hatırlat, perşembe 14:00", who: "Elif" },
    { id: "travel", name: "Seyahat", next: "Karşılama mesajını gönder, 1 Mart", who: "Mert" },
    { id: "after", name: "Kontrol", next: "Altıncı ay mesajı, 4 Eylül", who: "Dr. ekibi" },
  ],
  rows: [
    { stage: 0, label: "Kaynak", value: "Instagram reklamı, Almanca", where: "Elif'in telefonu" },
    { stage: 0, label: "Talep", value: "Saç ekimi, mart ayı", where: "Elif'in telefonu" },
    { stage: 1, label: "Fotoğraflar", value: "4 fotoğraf dosyada", where: "WhatsApp grubu" },
    { stage: 1, label: "Doktor notu", value: "Görüntülü görüşme istiyor", where: "Kâğıt not" },
    { stage: 2, label: "Teklif", value: "Almanca gönderildi, 12 Ocak", where: "E-posta kutusu" },
    { stage: 3, label: "Uçuş ve otel", value: "3 Mart 11:40, üç gece", where: "seyahat_son_v4.xlsx" },
    { stage: 3, label: "Transfer", value: "Şoföre haber verildi", where: "Mert'in telefonu" },
    { stage: 4, label: "Kontrol", value: "İlk ay tamam, 4 Nisan", where: "Kimse yazmadı" },
  ],
  file: "Hasta dosyası",
  patient: "J. Weber, Almanya",
  nextLabel: "Sıradaki adım",
  together: "Tek dosyada topla",
  scattered: "Eski hâline dağıt",
  messy: (n) => (n === 1 ? "Şimdilik her şey tek bir telefonda." : `Aynı hastanın bilgileri ${n} ayrı yerde.`),
  calm: "Tek dosya. Sıradaki adım ve sorumlusu belli.",
  hint: "Hayalî bir hasta ve hayalî bir ekip.",
};
