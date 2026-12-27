// Article body (markdown) for /tr/blog/business-process-automation-readiness-checklist. Title and excerpt live in ../index.tr.ts.
export default `
Bir iş süreci şu durumda otomasyona hazırdır: sık yapılır, yeni bir çalışanın tek bir yazılı sayfadan öğrenebileceği kurallara uyar, net bir tetikleyiciyle başlar, zaten dijital olan bilgileri kullanır, istisnaları seyrek ve tanınabilirdir, sonucu kontrol edecek bir sorumlusu vardır. Süreç bu altı sorunun ikisinden ya da daha fazlasından geçemiyorsa önce süreci düzeltin, sonra otomatikleştirin. Bu liste her soruyu örneklerle açıklıyor.

## Bazı otomasyon projeleri neden hayal kırıklığı yaratır

Otomasyon nadiren teknoloji yetmediği için başarısız olur. Altındaki süreç belirsiz olduğu için başarısız olur: ne zaman başladığını, neye kimin karar verdiğini, "bitti"nin ne demek olduğunu kimse tam söyleyememiştir. Belirsiz bir süreci otomatikleştirmek aynı karışıklığı daha hızlı üretir.

Aşağıdaki altı soru süreç başına yaklaşık on dakika alır. Herhangi bir araç seçmeden önce sormaya değer.

## 6 soruluk kontrol listesi

### 1. Sık yapılıyor mu?

Haftada elli kez yapılan bir iş iyi bir adaydır. Yılda iki kez yapılan bir iş ise ne kadar sıkıcı olursa olsun değildir, çünkü otomasyonu kurup bakımını yapmak kazandırdığından fazla zaman alır.

**İyi adaylar:** yeni talepleri yanıtlamak, randevu hatırlatmaları göndermek, tedarikçi faturalarını girmek, ödenmemiş faturaları takip etmek. **Kötü adaylar:** yıllık bütçe, bir kereye mahsus ofis taşınması.

### 2. Kurallarını tek sayfaya yazabilir misiniz?

İşi yapan kişiden, yeni bir iş arkadaşına öğretir gibi anlatmasını isteyin. Anlattığı net bir adım ve koşul listesiyse ("faturada sipariş numarası varsa eşleştir, yoksa yöneticiye gönder") otomatikleştirilebilir. Anlattığı "duruma göre değişir" ya da "zamanla anlıyorsun" ise karar hâlâ birinin kafasındadır ve önce yazıya dökülmesi gerekir.

### 3. Net bir tetikleyicisi var mı?

Her otomasyon bir olayla başlar: form gönderilir, e-posta gelir, bir tarih dolar, bir durum değişir. Süreci neyin başlattığını kimse söyleyemiyorsa bir sistem de bilemez.

### 4. Bilgiler zaten dijital mi?

Otomasyon okuyabildiği verilerle çalışır. Defterde, beyaz tahtada ya da yalnızca birinin aklında duran bilgiler önce kayda geçmeli. Taranmış belgeler ve fotoğraflar sorun değildir: güncel belge işleme araçları bunları iyi okur. [Küçük işletmeler için yapay zekâ ile belge işleme](/blog/ai-document-processing-small-business-2026-invoices-forms-contracts) yazısına bakın.

### 5. İstisnalar seyrek ve tanınabilir mi?

İstisnasız süreç yoktur. Önemli olan, istisnaların az sayıda ve tanınabilir olmasıdır. "Tutar onay sınırının üzerinde" tanınabilir. "Müşteri memnun değil gibi" daha zordur; yine de iyi kurulmuş bir yapay zekâ asistanı, gerginlik fark ettiğinde ya da emin olmadığında konuşmayı bir insana aktarabilir. İyi bir otomasyon sıradan durumları halleder, istisnaları bütün bilgileriyle birlikte bir insana devreder.

### 6. Birisi sahiplenecek mi?

Her otomatik sürecin, sonuçlara bakan, aksaklıkları duyan ve değişikliklere karar veren adı belli bir sorumlusu olmalı. Sorumlusu yoksa küçük hatalar bir müşteri söyleyene kadar fark edilmez.

## Sürece puan vermek

Her "evet" için bir puan verin.

| Puan | Anlamı | Ne yapmalı |
| --- | --- | --- |
| 6 | Hazır | Şimdi otomatikleştirin |
| 4–5 | Neredeyse hazır | Eksikleri giderin, sonra otomatikleştirin |
| 0–3 | Hazır değil | Önce süreci sadeleştirin ve yazıya dökün |

## Örnek bir durum

Bu örnek anlatım içindir, bir müşteri sonucu değildir. Küçük bir emlak ofisi ev gezme taleplerini otomatikleştirmek istiyor.

- **Sık mı?** Evet, her hafta çok sayıda talep var.
- **Kurallar tek sayfada mı?** Evet: evin hâlâ uygun olduğunu doğrula, iki saat öner, onayla, bir gün önce hatırlat.
- **Net bir tetikleyici var mı?** Evet: portaldan gelen bir talep ya da WhatsApp mesajı.
- **Bilgiler dijital mi?** Kısmen. Danışmanların uygun saatleri kâğıt bir ajandada duruyor.
- **İstisnalar tanınabilir mi?** Evet: ev için teklif alınmıştır ya da alıcı görüntülü gezme ister.
- **Sorumlusu var mı?** Evet, ofis yöneticisi.

Puan altı üzerinden beş. Eksik olan nokta kâğıt ajanda. Danışmanların uygun saatlerini ortak bir takvime taşımak bir günlük iş; sonrasında süreç hazır. Bu adım atlansaydı otomasyon kimsenin gidemeyeceği saatler önerirdi.

## Birden fazla süreç hazırsa önce hangisi

Birden fazla süreç altı puan alıyorsa gelire en yakın olanı seçin. Yeni talepleri yanıtlamak genellikle fatura girişinden önce gelir, çünkü kaçan bir talep kaybedilmiş gelirdir, geç girilen bir fatura ise yalnızca gecikmedir. Daha ayrıntılı bir sıralama [önce otomatikleştirilecek 10 iş](/blog/ai-automation-for-small-business-2026-what-to-automate-first) yazısında.

## Sık sorulan sorular

### İş süreci otomasyonu nedir?

Talepleri yanıtlamak, belgeleri işlemek ya da hatırlatma göndermek gibi tekrarlanan bir işi, işletmenin belirlediği kurallara göre yazılıma yaptırmaktır; istisnalarla insanlar ilgilenir.

### Bir sürecin otomasyona hazır olduğunu nasıl anlarım?

Altı şeyi kontrol edin: sık yapılıyor, kuralları tek sayfaya sığıyor, net bir tetikleyicisi var, bilgileri dijital, istisnaları seyrek ve tanınabilir, sonucun bir sorumlusu var.

### Süreci otomatikleştirmeden önce düzeltmeli miyim?

Evet. Adımlar ya da karar kuralları belirsizse otomasyon karışıklığı tekrarlar. Süreci yazın, kimsenin ihtiyaç duymadığı adımları çıkarın, kalanı otomatikleştirin.

### Otomasyon çalışanların yerini alır mı?

Küçük işletmelerde genellikle çalışanların zamanını neye ayırdığını değiştirir. Sıradan mesajlar ve veri girişi yazılıma geçer; insanlar görüşmelerle, istisnalarla ve kararlarla ilgilenir.

## Kısaca

- Bir süreci otomatikleştirmeden önce altı soru sorun: sıklık, kurallar, tetikleyici, dijital bilgi, istisnalar ve sorumlu.
- İki ya da daha fazla sorudan geçemeyen bir sürecin yazılımdan önce düzeltilmesi gerekir.
- Birkaç süreç hazırsa gelire en yakın olandan başlayın.

Webimot'un [ücretsiz dijitalleşme analizi](/contact) kendi süreçlerinize bakar ve iyileştirilecek ilk üçünü söyler. [Hizmetlerimize](/systems) göz atın.
`;
