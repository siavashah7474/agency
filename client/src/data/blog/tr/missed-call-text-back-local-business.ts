// Article body (markdown) for /tr/blog/missed-call-text-back-local-business. Title and excerpt live in ../index.tr.ts.
export default `
Cevapsız aramaya otomatik mesaj (İngilizcesi missed-call text-back) basit bir otomasyondur: işletmenize gelen bir arama yanıtsız kaldığında arayan kişiye yaklaşık bir dakika içinde otomatik bir mesaj gider. Mesaj, yanıt veremediğiniz için özür diler ve devam etmenin bir yolunu sunar: mesajla yanıtlamak, internetten randevu almak ya da geri aranmak için bir saat seçmek. Çoğu zaman arayanın listedeki bir sonraki işletmeyi denemesiyle biten cevapsız arama, böylece sizin sürdürebileceğiniz bir konuşmaya dönüşür. Bu rehber nasıl çalıştığını, iyi bir mesajın nasıl olduğunu ve açmadan önce neyi kontrol edeceğinizi anlatıyor.

## Cevapsız aramalar yerel bir işletme için neden önemli

Cevapsız aramayı göz ardı etmek kolaydır, çünkü ortada kaybolmuş bir şey yok gibi görünür. Oysa bir kliniği, emlak ofisini, salonu ya da tamirciyi arayan kişinin genellikle o anda bir ihtiyacı vardır. Kimse açmazsa üç olasılık var: sesli mesaj bırakır (çoğu kişi bırakmaz), sonra yeniden arar (bazıları arar) ya da başkasını arar. Hangisi olduğunu nadiren öğrenirsiniz.

En yoğun anlar aynı zamanda telefona bakamadığınız anlardır: diş hekimi hastayla ilgileniyor, emlak danışmanı ev gösteriyor, işletme sahibi müşteriye bakıyor. Kısa bir otomatik mesaj işini tam o sırada görür; kimse elindeki işi bırakmadan sizin adınıza yanıt verir.

## Cevapsız aramaya otomatik mesaj nasıl çalışır

Kurulum üç parçadan oluşur:

1. **Cevapsız aramayı fark etmek.** Telefon sisteminiz bir aramanın açılmadığını, telesekretere düştüğünü ya da çalışma saatleri dışında geldiğini fark eder. Bulut telefon sistemlerinin çoğu bunu doğrudan yapabilir. Normal bir cep numarasında yanıtlanmayan aramalar, bu işi üstlenen bir servis numarasına yönlendirilebilir.
2. **Mesajı göndermek.** Sistem, arayanın numarasına işletmenizin adıyla ve üslubuyla yazılmış bir mesaj gönderir.
3. **Yanıtı ele almak.** Arayanın yanıtı, ortak gelen kutusu gibi ekibinizin baktığı tek bir yere düşer ya da sık sorulan soruları yanıtlayıp randevu alabilen, alışılmadık konuları bir çalışana aktaran bir asistana gider.

| Durum | Arayanın aldığı mesaj |
| --- | --- |
| Çalışma saatlerinde cevapsız kaldı | "Aramanıza yanıt veremedik, üzgünüz. Buradan yazın, kısa sürede dönelim ya da doğrudan randevu alın: [bağlantı]" |
| Çalışma saatleri dışında | "Şu an kapalıyız. Sorunuzu yazın, yarın ilk iş yanıtlayalım ya da internetten randevu alın: [bağlantı]" |
| Arayan yanıt yazdı | Mesajı, ilk aramanın saatiyle birlikte ekibinize ya da asistana ulaşır |

## İyi bir otomatik mesaj nasıl olur

Mesaj kısa, sizden geldiği belli ve yararlı olmalı. İyi bir mesaj dört şey yapar:

- **Kimden geldiğini söyler.** "Merhaba, biz [işletme adınız]" demek, adı olmayan bilinmeyen bir numaradan iyidir.
- **Aramadan söz eder.** "Aramanıza yanıt veremedik" demek, aramanın görüldüğünü anlatır.
- **Bir ya da iki sonraki adım sunar.** Buradan yazın ya da internetten randevu alın. Fazla seçenek insanları yavaşlatır.
- **Aramanın konusunda kalır.** Bu bir hizmet mesajıdır; kampanya ya da bülten kaydı yeri değildir.

Klinikler ve diğer sağlık kuruluşları mesajı genel tutmalı. İlk mesajda tedavi ya da randevu adı geçmesin, çünkü kimin aradığını ve telefonu başkasının okuyup okuyamayacağını henüz bilmiyorsunuz.

## SMS mi, WhatsApp mı?

**SMS** bu iş için alışılmış kanaldır, çünkü her cep numarasıyla çalışır ve kişinin kendi aramasına dönmek için önceden izin gerekmez.

**WhatsApp** birçok kişinin konuşmayı tercih ettiği yerdir. Ancak WhatsApp Business Platform kullanan işletmeler bir konuşmayı yalnızca önceden onaylanmış bir mesaj şablonuyla başlatabilir ve Meta, kişinin işletmeden mesaj almayı kabul etmiş olmasını bekler ([Meta: WhatsApp için onay alma](https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in)). Tek başına bir cevapsız arama genellikle böyle bir onay sayılmaz. Pratik çözüm, mesajı SMS ile gönderip içinde WhatsApp'ı önermektir ("WhatsApp'ı mı tercih edersiniz? Buradan yazın: [bağlantı]"); böylece seçimi arayan yapar. WhatsApp'a daha geniş bakmak için [WhatsApp Business otomasyonu rehberimizi](/blog/whatsapp-business-automation-2026-complete-guide) okuyun.

## Açmadan önce neyi kontrol etmelisiniz

- **Sabit hatlar mesaj alamaz.** Kişi sabit telefondan aradıysa mesaj ulaşmaz. Telesekreteri açık tutun ve birinin dinlediğinden emin olun.
- **Çalışma saatleriniz.** Açık ve kapalı saatler ile tatiller için ayrı mesajlar hazırlayın.
- **Yanıtlara kimin bakacağı.** Yanıt isteyen ama kimsenin okumadığı bir mesaj, hiç mesaj olmamasından kötüdür. Yanıtlara kimin, ne kadar hızlı bakacağını belirleyin.
- **Gizlilik.** Arayanın telefon numarası GDPR'a göre kişisel veridir. Numarayı yalnızca aramaya dönmek için kullanın, gerektiğinden uzun saklamayın ve sağlayıcınızın verileri güvenle tuttuğundan emin olun. Mesajda tanıtım yapmamak, istenmeyen mesajlarla ilgili kurallara da uygun kalmanızı sağlar. Hollanda'nın veri koruma kurumu [Autoriteit Persoonsgegevens](https://www.autoriteitpersoonsgegevens.nl/en), GDPR'ın temellerini işletmelere açıklıyor. Bu genel bir bilgidir, hukuki tavsiye değildir.
- **Tekrar arayanlar.** Biri on dakikada üç kez ararsa üç değil, tek mesaj almalı.

## Diğer taleplerinizle birlikte nereye oturur

Otomatik mesaj tek bir boşluğu kapatır: kimsenin açmadığı arama. Yerel işletmelerin çoğu web formlarından, sohbetten, WhatsApp'tan ve Google İşletme Profilinden de talep alır. Amaç, bu taleplerin her birinin hızlı bir ilk yanıt alması ve tek bir yere düşmesidir; böylece hiçbir şey o anda kimin boş olduğuna bağlı kalmaz. Seçenekleri karşılaştıran klinikler [yapay zekâ resepsiyonistinin ne yaptığını ve maliyetini](/blog/ai-receptionist-for-clinics-2026-cost-guide), emlak ofisleri ise [portal taleplerine hızlı yanıtın](/blog/ai-for-real-estate-agents-2026-lead-response-automation) uygulamada nasıl işlediğini okuyabilir.

## Sık sorulan sorular

### Cevapsız aramaya otomatik mesaj nedir?

İşletmenizi arayıp yanıt alamayan herkese mesaj gönderen bir otomasyondur. Kişi başka bir işletmeye geçmek yerine mesajla yanıt verebilir, internetten randevu alabilir ya da geri aranmayı isteyebilir.

### Yeni bir telefon numarasına ihtiyacım var mı?

Her zaman değil. Birçok bulut telefon sistemi bunu mevcut numaranızda destekler. Cep numarasında yanıtlanmayan aramalar genellikle onları fark edip mesajı gönderen bir servise yönlendirilebilir.

### Mesaj SMS yerine WhatsApp ile gönderilebilir mi?

İlk mesaj genellikle SMS ile gider, çünkü WhatsApp bir işletmenin konuşma başlatması için onaylı bir şablon ve kişinin kabulünü ister. SMS'in içine WhatsApp'tan devam etmek isteyenler için bir bağlantı konabilir.

### Bu GDPR'a uygun mu?

Birine kendi araması hakkında yanıt vermek, mesaj tanıtım değil aramayla ilgili olduğu, numara güvenle tutulduğu ve gerektiğinden uzun saklanmadığı sürece genellikle numaranın makul bir kullanımıdır. Emin değilseniz kendi durumunuzu bir gizlilik danışmanına sorun.

### Sağlık kuruluşlarında işe yarar mı?

Evet, ilk mesaj genel kaldığı ve sağlık bilgisi içermediği sürece. Aramanın nedeni, kiminle konuştuğunuzu öğrendikten sonra konuşulur.

## Kısaca

- Araması yanıtsız kalan herkese otomatik mesaj gider; talep kaybolmak yerine sürer.
- Mesajı kısa tutun, işletmenizden geldiği belli olsun ve aramayla ilgili kalsın. Bir ya da iki sonraki adım sunun.
- SMS ile gönderin, WhatsApp'ı seçenek olarak sunun ve yanıtlara kimin bakacağını önceden belirleyin.

Webimot bu çözümü, her talebi yakalama işinin bir parçası olarak Amsterdam'daki [büyüyen işletmeler](/industries/growing-companies) ve [klinikler](/clinics) için kurar. [Ücretsiz dijitalleşme analizimiz](/contact) aramaların ve mesajların bugün nereden kaçtığını gösterir. Bunun takip ve planlamayla nasıl birleştiğini [hizmetlerimiz](/systems) sayfasında görebilirsiniz.
`;
