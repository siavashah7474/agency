// Article body (markdown) for /tr/blog/replace-manual-followup-ai-medical-clinic. Title and excerpt live in ../index.tr.ts.
export default `
Herhangi bir medikal turizm kliniğinin koordinatörüne, ilk yazışmadan sonra yanıt vermeyen taleplere ne olduğunu sorun. Kliniklerin çoğunda dürüst yanıt şudur: hiçbir şey. Koordinatör yoluna devam eder. Talep zihinde "belki sonra" rafına kalkar ve o "sonra" nadiren gelir.

Bu ihmal değil, aritmetik. Ayda onlarca açık talebi yöneten bir koordinatör, hangisinin ne zaman sessizleştiğini izleyemez, her birine ayrı mesaj yazıp doğru zamanda gönderemez. Elle takip yoğunluk altında çöker.

Yapay zekâ yoğunluk altında çökmez. Klinikler geçiş yaptığında olanlar da net bir düzen izler.

## Kaybedilen talep sorununun büyüklüğü

Bir medikal turizm kliniği için örnek bir akış (kayıpların nerede olduğunu göstermek içindir, ölçülmüş veri değildir):

- Ayda 100 WhatsApp talebi
- 60–70'i ilk yanıtı alıyor (kalanlar kaçırılıyor ya da çok geç yanıtlanıyor)
- 30–40'ı ilk mesaja karşılık verip konuşmaya başlıyor
- 15–20'si görüşme önerisi alacak kadar ilerliyor
- 8–12'si gerçekten görüşme ayarlıyor

Bu, talepten görüşmeye uçtan uca %8–12 dönüşüm demek. Düşük geliyor, gerçekten de düşük. Ama kayıpların nerede olduğuna bakın:

- **30–40 talep** hiçbir zaman zamanında ilk yanıt almıyor
- **20–30 talep** bir kez yanıt verip sessizleşiyor, hiç takip edilmiyor
- **10–15 talep** görüşme önerisi alıyor ama onaylamak için küçük bir hatırlatmaya ihtiyaç duyuyor

Yapay zekâ otomasyonu üçünü de ele alır: daha hızlı ilk yanıt, düzenli takip ve onay hatırlatmaları.

## Kişiler neden sessizleşir

Etkili bir takip kurmak için hastaların neden sessizleştiğini anlamak gerekir. Sık görülen nedenler:

- **Hâlâ araştırıyor:** Birkaç kliniği karşılaştırıyor ve henüz karar vermedi. Doğru anda gelen bir mesaj dengeyi değiştirir.
- **İşi çıktı:** Hayat araya girdi. Tıbbi yolculuk acil değil. Bir hatırlatma baskı yapmadan yeniden bağ kurar.
- **Söylemediği bir kaygısı var:** İlk yazışmadaki bir şey, dile getirmediği bir tereddüt yarattı. Takip mesajı ona söz açma fırsatı verir.
- **Belirli bir bilgi bekliyor:** Tam yanıtlanmamış bir soru sordu ve üstelemeyecek kadar kibardı.
- **Eşine ya da ailesine danışıyor:** Medikal turizm kararlarında çoğu zaman aile de vardır. Konuşmak için zamana ihtiyaçları olur.

Bunların hiçbiri kesin bir itiraz değildir. Çoğu, iyi yazılmış ve doğru zamanda gönderilmiş bir mesajla çözülür. Sorun, elle takibin nadiren yapılması; yapıldığında da çoğu zaman geç ya da fazla genel kalmasıdır.

## Yapay zekâ ile takip uygulamada nasıl görünür

Medikal turizmde otomatik takip zamanlama ve bağlamla çalışır. Tipik bir düzen şöyledir:

### 1. takip: son mesajdan 24 saat sonra

Yapay zekâ önceki konuşmaya değinen kısa ve sıcak bir mesaj gönderir:

"Merhaba [ad], [tedavi] ile ilgili sorunuz için yazmak istedim. Yardımcı olabileceğim başka bir sorunuz var mı? Size uygun seçeneği bulmanıza memnuniyetle yardım ederiz."

Bu mesaj, işi çıkmış ama kliniği unutmamış hastaları yakalar; yalnızca küçük bir hatırlatmaya ihtiyaçları vardı.

### 2. takip: son mesajdan 72 saat sonra

Hâlâ yanıt yoksa yapay zekâ biraz farklı, bu kez somut bir öneri içeren bir mesaj gönderir:

"Merhaba [ad], bu hafta [tedavi] ile ilgilenen hastalara 15 dakikalık ücretsiz görüntülü görüşme sunuyoruz. Bir saat ayarlamak ister misiniz? Sorularınızı uzmanlarımızdan birine doğrudan sormak için iyi bir fırsat."

Bu, duran bir talebi canlı bir öneriye dönüştürür.

### 3. takip: son mesajdan 7 gün sonra

Hastanın hazır olduğunda geri dönmesini kolaylaştıran son ve baskısız bir mesaj:

"Merhaba [ad], hiç acelesi yok. [Tedavi] için hazır olduğunuzda burada olduğumuzu bilmenizi istedik. Dilediğiniz zaman bize yazabilirsiniz."

Bu mesaj daha az anında yanıt alır ama haftalar sonra karar veren hastalar için kapıyı açık tuttuğu için önemlidir.

Hasta yanıt verdiğinde ya da randevu aldığında dizi hemen durur ve hastanın yanıtında sorduğu her tıbbi soru bir insana gider.

## Toplam etki

Üç takip aşaması birlikte düşünüldüğünde, aksi hâlde kaybedilecek taleplerin bir bölümü konuşmaya geri döner; ek pazarlama harcaması, yeni çalışan ve koordinatörlerin elle emeği olmadan.

Tek bir tedavinin 3.000–15.000 € gelir anlamına gelebildiği bir medikal turizm kliniğinde birkaç geri kazanılan talep bile önemlidir. Kaçının döneceği kliniğe bağlıdır; bu yüzden kendi talepten görüşmeye oranınızı öncesinde ve sonrasında ölçün.

## Koordinatörler bunun yerine ne yapar

Yapay zekâ ile takibi düşünen klinik yöneticilerinin sık kaygısı, koordinatörlerin kendini gereksiz hissetmesi ya da hastalarla kurdukları insani bağın zayıflamasıdır. Uygulamada genellikle tersi olur.

Koordinatörler sıradan takipten kurtulduğunda gerçekten insan gerektiren işlere daha çok zaman ayırır: doktorlara iletilen tıbbi sorular, tedirgin hastalara destek, tıbbi ekiple tedavi planlama görüşmeleri ve hastalarla ilişkiyi sürdürmek.

Sonuç yalnızca daha çok görüşme değil, randevu alan hastalarla daha iyi ilişkilerdir; çünkü her insani temas daha çok zaman ve ilgi görür.

## Kurulum: ne gerekir

Yapay zekâ ile takip dizisi kurmak karmaşık bir teknik proje değildir. Webimot'unki gibi yönetilen bir sistem kullanan kliniklerde kurulum şunları içerir:

- Ön eleme ölçütlerini ve takip zamanlamasını belirlemek için bir başlangıç görüşmesi
- Takip mesajı şablonlarının gözden geçirilmesi (kliniğin üslubuna ve markasına göre uyarlanır)
- Kliniğin mevcut WhatsApp Business numarasına bağlantı
- Teklifle birlikte gelen takvime göre yayına alma

Klinik ekibinden teknik iş istenmez. Sistemi sağlayıcı ayarlar, yayına alır ve sürdürür. Takibin kayıtları için bir sistem arıyorsanız [sağlık turizmi CRM'i nasıl seçilir](/saglik-turizmi-crm) sayfasına bakın.

Webimot'un WhatsApp yapay zekâ asistanı ilk yanıtı, ön elemeyi, takibi ve devri üstlenir: tamamen yönetilir ve gece gündüz hemen yanıt verir. [Webimot'un WhatsApp yapay zekâ asistanının nasıl çalıştığını görün](/products/whatsapp-ai) ya da [ücretsiz dijitalleşme analizi isteyin](/contact): bir görüşme ve en önemli 3 iyileştirmenizi içeren kısa bir yazılı özet.

İlgili yazılar: [Medikal turizmde yapay zekâ otomasyonu](/blog/ai-automation-medical-tourism-clinics), [Yapay zekâ asistanları uluslararası hastalara nasıl yol gösterir](/blog/ai-assistant-medical-tourism-patient-journey) ve [Saç ekimi klinikleri uluslararası talepleri neden kaybeder](/blog/why-clinics-lose-international-leads).
`;
