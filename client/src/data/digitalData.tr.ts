// Turkish version of digitalData.ts: same structure, same order, same facts. Change all three together.
import type { DigitalService, MainCase, Product } from "./digitalData";

export const PROMISE = {
  headline: "İşletmenizin çalışma şeklini dijitalleştiriyor,",
  headlineAccent: "sonra yapay zekâ ile otomatikleştiriyoruz.",
  subline:
    "Hâlâ Excel, e-posta, WhatsApp ve kâğıtla çalışan ekipler için. Nasıl çalıştığınızı çıkarıyor, bunu tek ve anlaşılır bir sisteme taşıyor, yapay zekâyı gerçekten zaman kazandırdığı yerde kullanıyoruz.",
};

export const OFFER = {
  name: "Ücretsiz dijitalleşme analizi",
  cta: "Ücretsiz dijitalleşme analizi isteyin",
  short: "Bir görüşme ve en önemli 3 iyileştirmenizi içeren kısa bir yazılı özet.",
};

export const PROBLEMS = [
  { id: "data", title: "Verileriniz her yerde", text: "Bir kısmı Excel'de, bir kısmı e-postada, bir kısmı WhatsApp'ta." },
  { id: "typing", title: "Aynı bilgiler iki kez yazılıyor", text: "Siparişler, faturalar ve formlar elle giriliyor." },
  { id: "reports", title: "Kararlar hisle veriliyor", text: "İhtiyaç duyduğunuzda elinizde net bir rapor yok." },
  { id: "website", title: "Web siteniz işinizin gerisinde kaldı", text: "Eskidi ya da müşteriler sizi bulamıyor." },
  { id: "ads", title: "Reklama ödüyorsunuz ama neyin işe yaradığını görmüyorsunuz", text: "Hangi reklamın müşteri getirdiğini kimse bilmiyor." },
  { id: "knowledge", title: "Bilgi kişilerin aklında", text: "Biri izne çıkınca iş duruyor." },
] as const;

export const SERVICES: DigitalService[] = [
  {
    id: "digital-systems",
    name: "Dijital sistemler",
    menu: "CRM, veritabanları, panolar, iç araçlar",
    label: "CRM, veritabanları, panolar ve şirket içi araçlar",
    headline: "Müşterileriniz, siparişleriniz ve rakamlarınız tek yerde.",
    problem: "Excel, e-posta ve WhatsApp'a dağılmış veriler",
    description:
      "Herkes kendi listesini tutunca resmin tamamını kimse göremez. Verilerinizi, ekibinizin çalışma şekline uyan tek bir sistemde topluyoruz; böylece herkes aynı bilgiyi görüyor.",
    outcomes: ["Tüm ekip için tek ve doğru bilgi", "Daha az arama, daha az kopyalama", "İhtiyaç duyduğunuzda açabileceğiniz raporlar"],
    parts: [
      { name: "CRM", text: "Müşteriler, görüşmeler ve sonraki adımlar tek yerde." },
      { name: "Veritabanları", text: "Dağınık tablolarınız tek ve düzenli bir kaynağa dönüşür." },
      { name: "Panolar", text: "İşinizi yönettiğiniz rakamlar tek ekranda." },
      { name: "Şirket içi araçlar", text: "Yazılımınızın karşılamadığı işler için size özel küçük araçlar." },
    ],
  },
  {
    id: "ai-automation",
    name: "Yapay zekâ ve otomasyon",
    menu: "Belgeler, veri girişi, raporlar, yapay zekâ ajanları",
    label: "Belgeler, veri girişi, raporlar, müşteri mesajları ve yapay zekâ ajanları",
    headline: "Ekibiniz daha az yazsın, daha az peşinden koşsun.",
    problem: "Elle yapılan evrak işi ve veri girişi",
    description:
      "İşiniz düzenli bir sistemde yürümeye başladığında büyük bir kısmı kendiliğinden ilerleyebilir. Rutin kısımları otomatikleştiriyor, yapay zekâyı açıkça zaman kazandırdığı yerde kullanıyoruz. Önemli olanı ekibiniz kontrol eder, kararlar sizde kalır.",
    outcomes: ["Belgeler okunur ve sizin için girilir", "Raporlar kendiliğinden hazırlanır", "Müşteri soruları yanıtlanır, gerektiğinde bir kişi devralır"],
    parts: [
      { name: "Belgeler ve veri girişi", text: "Faturalar, siparişler ve formlar okunur, doğru yere işlenir.", href: "/services/ai-ops-autopilot" },
      { name: "Raporlar", text: "Rakamlar belirli bir günde toplanır ve özetlenir." },
      { name: "Müşteri mesajları: AI Resepsiyonist", text: "Kendi WhatsApp Business numaranızda bir yapay zekâ asistanı.", href: "/products/whatsapp-ai" },
      { name: "Yapay zekâ ajanları", text: "Hatırlatmalar, kontrol listeleri ve takip, zamanında.", href: "/services/ai-ops-autopilot" },
    ],
  },
  {
    id: "online-growth",
    name: "Dijital büyüme",
    menu: "Web siteleri, SEO, reklam, yorumlar",
    label: "Web siteleri, SEO, Google Ads, Meta Ads ve yorumlar",
    headline: "Bulunun ve müşteriyi neyin getirdiğini görün.",
    problem: "Eskimiş bir web sitesi ve sonucu belirsiz reklamlar",
    description:
      "Web siteniz ve reklamlarınız şirketinizin neler yapabildiğini göstermeli ve doğru kişileri getirmeli. Bunları kuruyor ve yönetiyor, her talebi kaynağına bağlıyoruz; böylece paranızın nerede işe yaradığını biliyorsunuz.",
    outcomes: ["Şirketinize yakışan bir web sitesi", "Google'da daha kolay bulunma", "Hangi reklamın müşteri getirdiğine dair net bir görünüm"],
    parts: [
      { name: "Web siteleri", text: "Hızlı, anlaşılır ve ekibinizin kolayca güncelleyebileceği siteler.", href: "/services/website-development" },
      { name: "SEO", text: "Müşterilerinizin aradıklarına yanıt veren sayfalar." },
      { name: "Google Ads", text: "Sunduğunuz hizmeti zaten arayan kişilere ulaşın.", href: "/services/google-ads" },
      { name: "Meta Ads", text: "Facebook ve Instagram'da doğru kişilere ulaşın.", href: "/services/meta-ads" },
      { name: "Yorumlar: Reputation AI", text: "Tüm yorumlarınız tek gelen kutusunda, onayınızı bekleyen hazır bir yanıtla.", href: "/products/reputation-ai" },
    ],
  },
  {
    id: "digitalization-plan",
    name: "Dijitalleşme planı",
    menu: "Süreçleri çıkarın, önce neyin düzeleceğine karar verin",
    label: "Süreçlerinizi çıkarmak ve önce neyin düzeltileceğine karar vermek",
    headline: "Para harcamadan önce nereden başlayacağınızı bilin.",
    problem: "Çok fazla fikir, net bir sıra yok",
    description:
      "Hangi sisteme ihtiyacınız olduğundan ya da yapay zekâya gerçekten ihtiyacınız olup olmadığından emin değil misiniz? İşin gerçekte nasıl yürüdüğüne bakıyor, en çok zamanı ya da parayı neyin götürdüğünü buluyor ve önce, sonra ve daha sonra neyin düzeltileceğini yazıyoruz.",
    outcomes: ["İşin bugün nasıl yürüdüğüne dair net bir resim", "En büyük zaman ve para kayıplarının adı konur", "Ekibinizin izleyebileceği sade bir plan"],
    parts: [
      { name: "Süreç haritası", text: "Kim ne yapıyor, hangi araçlarla, nerede takılıyor." },
      { name: "Öncelikler", text: "Önce ne düzeltilmeli, ne bekleyebilir." },
      { name: "Araç önerisi", text: "Neyi tutmalı, neyi değiştirmeli, neye ihtiyacınız yok." },
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "whatsapp-ai",
    name: "AI Resepsiyonist",
    menu: "Mesai dışında WhatsApp resepsiyonunuz",
    headline: "Resepsiyonunuz, siz kapalıyken de açık.",
    text: "Kendi WhatsApp Business numaranızda bir yapay zekâ asistanı. Sizin bilgilerinizle yanıt verir, randevu oluşturur ve ekibinize devreder.",
    service: "ai-automation",
    href: "/products/whatsapp-ai",
  },
  {
    id: "reputation-ai",
    name: "Reputation AI",
    menu: "Her yorum için hazır bir yanıt taslağı",
    headline: "Her yorum görülür, yanıtı hazırdır.",
    text: "Tüm yorumlarınız tek gelen kutusunda. Yapay zekâ yanıt taslağını yazar, ekibiniz onaylar, her şikâyetin bir sorumlusu olur.",
    service: "online-growth",
    href: "/products/reputation-ai",
  },
];

export const STEPS = [
  { name: "Çıkarmak", text: "İşin gerçekte nasıl yürüdüğüne bakarız." },
  { name: "Seçmek", text: "En çok zaman ya da para götüren sorunu seçeriz." },
  { name: "Kurmak", text: "Tek bir sistem kurar, ekibinizle test ederiz." },
  { name: "Geliştirmek", text: "Ekibinizi eğitir, ölçer ve sonraki adımı ekleriz." },
];

export const MAIN_CASES: MainCase[] = [
  {
    slug: "gloe-zeitz-ai-platform",
    client: "Gloe & Zeitz",
    kind: "Gıda ithalatçısı, Hollanda",
    relation: "Yüksek lisans projesi, Rotterdam Business School",
    image: { src: "/work/gloe-zeitz-platform-market.webp", alt: "Gloe & Zeitz prototipinin piyasa sinyalleri ekranı, simüle edilmiş verilerle" },
    problem: "Siparişler, konteynerler, piyasa sinyalleri ve ticaret bilgisi pek çok farklı yerden takip edilmek zorundaydı.",
    highlightsLabel: "Prototipin değiştirdikleri",
    highlights: ["E-postayla gelen siparişler elle yazılmaz, hazırlanır", "Tüm konteynerler ve ücretsiz günleri tek takvimde", "Tüccarların bildikleri yalnızca akılda kalmaz, kaydedilir"],
    result: "Şirket çalışanları prototipi test etti ve geri bildirimleri son sürümü şekillendirdi.",
    progressLabel: "Durum",
    progress: "Altı kişilik bir ekibin bir yılda hazırladığı, simüle edilmiş verilerle çalışan bir prototip. Kullanıma alınmadı.",
    changesTitle: "Pek çok yerden tek platforma",
    changesLead: "Bir gıda ithalatçısının günlük işinden dört bölüm ve her birinin prototipte nasıl çalıştığı.",
    beforeLabel: "Günlük iş",
    nowLabel: "Prototipte",
    changes: [
      {
        area: "Siparişler ve e-posta",
        before: "Siparişler e-postayla gelir. Biri her birini okur ve yeniden yazar.",
        now: "Platform e-postayı okur, siparişi hazırlar ve yanıt taslağını yazar. Bir şey gönderilmeden önce bir kişi kontrol edip onaylar.",
        image: { src: "/work/gloe-zeitz-platform-workflow.webp", alt: "Prototipin günün önceliklerini listeleyen iş akışı ekranı", height: 566 },
      },
      {
        area: "Konteynerler",
        before: "Her konteynerin limanda belirli sayıda ücretsiz günü vardır. Birinin hepsini takip etmesi gerekir.",
        now: "Tek bir takvim gelen her konteyneri gösterir ve ücretsiz günler bitmeden uyarır.",
        image: { src: "/work/gloe-zeitz-platform-containers.webp", alt: "Prototipin gelen konteynerleri zaman çizelgesinde gösteren takvim ekranı", height: 900 },
      },
      {
        area: "Piyasa ve fiyatlar",
        before: "Balıkçılık kotaları, hasat, hava, navlun ve döviz kurları fiyatı etkiler ve her biri farklı bir kaynaktan gelir.",
        now: "Ürün başına tek bir ekran bu sinyalleri eldeki stokun maliyetinin yanına koyar. Tüccar ne zaman alacağını, bekleyeceğini ya da fiyat değiştireceğini daha erken görür.",
        image: { src: "/work/gloe-zeitz-platform-market.webp", alt: "Prototipin ürün başına bir kart gösteren piyasa ve iklim sinyalleri ekranı", height: 900 },
      },
      {
        area: "Bilgi",
        before: "Bu ticarette şirketin bildiklerinin büyük kısmı deneyimli tüccarların aklındadır.",
        now: "Gözlemler ve ticaret kuralları herkesin arayabileceği tek bir yerde saklanır. Bir yapay zekâ danışmanı yanıtlarında bunları kullanır.",
        image: { src: "/work/gloe-zeitz-platform-knowledge.webp", alt: "Prototipin bilgi grafiği ve son kayıtları gösteren bilgi bankası ekranı", height: 900 },
      },
    ],
    processTitle: "Proje nasıl ilerledi",
    process: [
      { title: "Araştırma", text: "Masa başı araştırması, çalışanlarla görüşmeler ve şirketle atölyeler: yapay zekâ nerede yardımcı olabilir, nerede olmamalı?" },
      { title: "Tasarım ve geliştirme", text: "Platformu ekip tasarladı. Genel müdürden lojistiğe beş kullanıcı rolü olan etkileşimli prototipi Sia geliştirdi." },
      { title: "Çalışanlarla test", text: "Şirketin kendi çalışanları prototipi baştan sona kullandı. Yararlı mı, kolay mı ve güvenebilirler mi diye sorduk. Yanıtları son sürümü değiştirdi." },
    ],
    outcomeTitle: "Şirketin elde ettikleri",
    outcome: [
      "Yapay zekânın nerede yardımcı olabileceğine dair net bir yanıt: kararları desteklemek ve idari işi devralmak",
      "Nerede kullanılmaması gerektiğine dair aynı netlikte bir yanıt: müşteriyle ilişki kişisel kalır",
      "Ekibin tıklayarak deneyebildiği bir prototip; böylece fikir yalnızca kâğıt üzerinde bir plan olmaktan çıktı",
    ],
    page: {
      title: "Gloe & Zeitz: bir gıda ithalatçısı için yapay zekâ platformu prototipi",
      category: "Gıda ithalatçısı",
      summary: "Rotterdam Business School'da gıda ithalatçısı Gloe & Zeitz ile bir yıllık yüksek lisans projesi: prototip olarak geliştirilen ve şirket tarafından test edilen bir yapay zekâ platformu.",
      aboutHeading: "Proje hakkında",
      about: "Gloe & Zeitz B.V., Rotterdam yakınındaki Barendrecht'te bulunan, uzun ömürlü gıda ürünlerinin marka sahibi ve ithalatçısıdır. Şirket, Rotterdam Business School'daki Consultancy and Entrepreneurship yüksek lisans programının bir yıllık projesinde ortaktı. Soru şuydu: yapay zekâ bu şirket için hangi fırsatları ve tehditleri getiriyor? Webimot'un kurucusu Sia Ahmadi altı kişilik bir ekipte çalıştı ve etkileşimli prototipi geliştirdi. Şirket çalışanları prototipi test etti. Prototip simüle edilmiş verilerle çalışır, şirketin sistemlerine bağlı değildir ve kullanıma alınmamıştır. Gloe & Zeitz bu eğitim projesinin ortağıydı, Webimot'un müşterisi değildi.",
      services: ["Yapay zekâ platformu prototipi", "Piyasa bilgisi", "İş akışı otomasyonu", "Bilgi bankası", "Yapay zekâ danışmanı", "Kullanıcı testi"],
      outlook: {
        title: "Bu, gıda ticaretinde neyi değiştirebilir",
        paragraphs: [
          "Uzun ömürlü gıda ithalatı, teslim süreleri uzun ve kâr marjları dar bir ticarettir. Bugün sipariş ettiğiniz bir konteyner haftalar sonra gelir. Bu arada bir av kotası, yağışlı bir hasat, navlun ücreti ya da dolar fiyatı değiştirebilir. Bu sinyalleri okuma bilgisi çoğunlukla deneyimli tüccarların aklındadır; iş gününün büyük bir kısmı ise siparişleri yeniden yazmaya, belge peşinde koşmaya ve konteyner takip etmeye gider.",
          "Böyle bir platform bu zamanın ve dikkatin nereye gittiğini değiştirir. Arz ve fiyat sinyalleri tek bir yere gelir ve eldeki stokun yanında durur. Tüccar ne zaman almanın, beklemenin ya da fiyatı ayarlamanın daha iyi olduğunu daha erken görür. Sipariş girişi gibi rutin işleri yapay zekâ hazırlar, bir insan onaylar. Ekibin bildikleri de iş arkadaşlarının ve yapay zekâ danışmanının kullanabileceği bir yerde durur.",
          "Varılan sonuç, yapay zekânın tüccarın yerini alacağı değildi. Bu ticarette müşteriler hâlâ bir telefon görüşmesine ve yıllara dayanan ilişkilere değer veriyor. Değişebilecek olan şu: küçük bir ithalatçı, eskiden çok daha büyük bir kurum gerektiren genel görünüm ve hızla çalışabilir; kararları ise insanlar vermeye devam eder.",
        ],
      },
    },
  },
  {
    slug: "gorkem-atsal-clinic",
    client: "Dr. Görkem Atsal Clinic",
    kind: "Özel klinik, İstanbul",
    relation: "Kasım 2023'ten beri Sia'nın müşterisi, devam ediyor",
    image: { src: "/work/gorkem-atsal-clinic-home-cropped.webp", alt: "Dr. Görkem Atsal Clinic web sitesinin yenilenmiş ana sayfası" },
    problem: "Sia başladığında her şey elle yapılıyordu. Satış, fiyat ve hasta bilgileri farklı tablolara dağılmıştı.",
    highlightsLabel: "Neler değişti",
    highlights: ["Elle tutulan listeler yerine bir CRM", "Formlu, geliştirilmiş bir web sitesi ve talep getiren reklamlar", "Kendiliğinden yürüyen hasta planlaması"],
    result: "Yeni talepler ve hasta planlaması artık elle değil, düzenli sistemlerle yürüyor.",
    progressLabel: "Devam eden",
    progress: "Daha net bir satış hunisi ve yapay zekâlı, kliniğe özel yeni bir CRM. Bir WhatsApp yapay zekâ ajanı test ediliyor.",
    changesTitle: "Klinikte neler değişti",
    changesLead: "Kasım 2023'te her şey elle yapılıyordu. O günden beri bölümler tek tek iyileştirildi.",
    beforeLabel: "Önce",
    nowLabel: "Şimdi",
    changes: [
      { area: "Yeni talepler", before: "Ayrı listelerde, elle takip ediliyordu.", now: "Sia bir CRM ekledi. Her talep ve sonraki adımı artık tek yerde tutuluyor.", status: "Working" },
      { area: "Hasta planlaması", before: "Randevular ve planlama elle düzenleniyordu.", now: "Hasta planlaması ve organizasyonu kendiliğinden yürüyor. Ekibin ayarlaması ve hatırlaması gereken daha az şey var.", status: "Working" },
      { area: "Web sitesi", before: "Konsültasyon istemek için form yoktu.", now: "Formları olan, geliştirilmiş bir web sitesi. Ziyaretçi hemen talep gönderebiliyor.", status: "Working" },
      { area: "Google ve Meta Ads", now: "Kliniğin kampanyalarını Sia kurdu ve yönetiyor; gerçek talep getirene göre ayarlıyor.", status: "Working" },
      { area: "Satış danışmanlığı", now: "Satış ekibine yeni fikirler: görüşmeye nasıl başlanır, ne zaman takip edilir ve daha çok kişinin karar vermesine nasıl yardım edilir.", status: "Working" },
      { area: "Satış hunisi", now: "İlk mesajdan anlaşmaya tek ve net bir yol; ekip insanların nerede vazgeçtiğini görebilecek.", status: "In development" },
      { area: "Satış, fiyat ve hasta bilgileri", before: "Farklı tablolara dağılmıştı.", now: "Bu kliniğin çalışma şekline göre hazırlanan, yapay zekâlı ve raporları daha net yeni bir CRM.", status: "In development" },
      { area: "WhatsApp", now: "Rutin soruları yanıtlayan ve ekibe devreden bir yapay zekâ ajanı.", status: "Being tested" },
    ],
    processTitle: "Birlikte nasıl çalışıyoruz",
    process: [
      { title: "Her şey için tek muhatap", text: "Web sitesi, reklam, CRM, satış süreci ve BT desteği tek kişiden gelir; böylece parçalar birbirine uyar." },
      { title: "Adım adım", text: "Her seferinde tek bir bölüm. Her yeni adım bir öncekinin üzerine kurulur." },
    ],
    outcomeTitle: "",
    outcome: [],
    page: {
      title: "Dr. Görkem Atsal Clinic: tablolardan tek bir CRM'e",
      category: "Klinik",
      summary: "İstanbul'daki bir klinik için Kasım 2023'ten beri süren çalışma: web sitesi, reklam, CRM, satış süreci ve BT desteği, pek çok tablo yerine tek bir sistem.",
      aboutHeading: "Müşteri hakkında",
      about: "Dr. Görkem Atsal Clinic, İstanbul'da birçok ülkeden hastası olan bir yüz plastik cerrahisi kliniğidir. Webimot'un kurucusu Sia Ahmadi, Kasım 2023'ten beri klinikle çalışıyor. İş birliği devam ediyor.",
      services: ["Web sitesi", "Meta Ads", "Google Ads", "CRM kurulumu ve desteği", "Satış süreci", "BT desteği"],
      linkLabel: "gorkematsal.com adresini ziyaret edin",
    },
  },
];

export const EARLIER = {
  title: "Önceki deneyim",
  text: "Webimot dijitalleşmeye odaklanmadan önce Sia özel kliniklerde satış ve pazarlama alanında çalıştı. Bir işletmenin ilk mesaj ile satış arasında nasıl zaman ve müşteri kaybettiğini orada öğrendi.",
  items: [
    { name: "Clinish", text: "Tamamlanan proje: yeni bir klinik için web sitesi, sosyal medya, ilk Meta reklamları ve arama altyapısı." },
    { name: "Prime Hair", text: "Serbest çalışma: reklam, web sitesi, SEO, sosyal medya ve hasta talepleri." },
    { name: "MSB Aesthetic", text: "Serbest çalışma: reklam, web sitesi, SEO, sosyal medya ve hasta talepleri." },
    { name: "Estetizm", text: "Serbest çalışma: reklam, web sitesi, SEO, sosyal medya ve hasta talepleri." },
  ],
};

export const PROFILE = {
  title: "Doğrudan Webimot'un kurucusu Sia Ahmadi ile çalışırsınız.",
  text: "Sia 2021'den beri satış ve pazarlama alanında çalışıyor ve iki yüksek lisans derecesi var: Consultancy and Entrepreneurship ve Bilgi Teknolojileri. Yani işinizi de teknolojiyi de anlıyor.",
  facts: [
    "MSc Consultancy and Entrepreneurship, Rotterdam Business School (2026)",
    "Bilgi Teknolojileri yüksek lisansı, Azad Üniversitesi",
    "Amsterdam merkezli, uzaktan çalışır",
    "İngilizce, Türkçe, Farsça ve Kürtçe; temel düzeyde Felemenkçe",
  ],
};

export const FAQS = [
  { question: "Dijitalleşme şirketim için ne anlama geliyor?", answer: "Bugün kâğıtta, Excel'de ya da sohbetlerde yürüyen iş tek ve düzenli bir sisteme taşınır. Ekibiniz aynı bilgiyi görür ve daha az yazar." },
  { question: "Yapay zekâya ihtiyacımız var mı?", answer: "Her zaman değil. Çoğu zaman iyi bir sistem sorunun büyük kısmını çözer. Yapay zekâyı yalnızca açıkça zaman kazandırdığı yerde kullanırız." },
  { question: "Mevcut araçlarımızı değiştirmemiz gerekir mi?", answer: "Mutlaka değil. Önce elinizdekilere bakar, iyi çalışanı tutarız." },
  { question: "Ücretsiz analizden ne elde ederim?", answer: "Bir görüşme ve en önemli 3 iyileştirmenizi içeren kısa bir yazılı özet. Bununla ne yapacağınıza siz karar verirsiniz." },
  { question: "Maliyeti ne kadar?", answer: "Analiz ücretsizdir. Analizden sonra ilk proje için bir fiyat alırsınız. Karar vermeden önce fiyatın tamamını görürsünüz." },
  { question: "İşi kim yapıyor?", answer: "Webimot'un kurucusu Sia Ahmadi. İlk görüşmeden ekibinizin eğitimine kadar muhatabınız odur." },
  { question: "Hollanda dışında da çalışıyor musunuz?", answer: "Evet. Avrupa ve ABD'deki şirketlerle uzaktan çalışıyoruz." },
];
