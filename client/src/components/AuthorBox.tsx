import { Link } from "wouter";
import { textLink } from "@/components/home2027/style";
import { useL } from "@/i18n/useDigital";

// Author box shown at the end of every blog post. Every post is written by the founder, so the text is fixed here.
export default function AuthorBox() {
  const L = useL();
  return (
    <aside className="mt-16 grid gap-6 rounded-[1.75rem] bg-[#e9f0f9] p-6 sm:grid-cols-[7rem_1fr] sm:p-9" aria-label={L("About the author", "Over de auteur", "Yazar hakkında")} data-testid="author-box">
      <img src="/sia-ahmadi-480.webp" alt={L("Sia Ahmadi, founder of Webimot", "Sia Ahmadi, oprichter van Webimot", "Webimot'un kurucusu Sia Ahmadi")} width={1200} height={1600} loading="lazy" decoding="async" className="h-28 w-28 rounded-2xl object-cover object-top" />
      <div className="min-w-0">
        <p className="text-xl font-semibold text-[#0b1b34]">{L("Written by Sia Ahmadi", "Geschreven door Sia Ahmadi", "Yazan: Sia Ahmadi")}</p>
        <p className="mt-2 leading-relaxed text-slate-600">
          {L(
            "Sia founded Webimot in Amsterdam in January 2025 and helps small and mid-size companies turn manual, scattered work into clear digital systems. Since 2021 Sia has worked in sales and marketing for private clinics, and knows from the inside how time and customers get lost between the first message and the sale.",
            "Sia richtte Webimot in januari 2025 op in Amsterdam en helpt kleine en middelgrote bedrijven om versnipperd handwerk om te zetten in duidelijke digitale systemen. Sinds 2021 werkt Sia in sales en marketing voor privéklinieken en weet van binnenuit hoe er tussen het eerste bericht en de verkoop tijd en klanten verloren gaan.",
            "Sia, Webimot'u Ocak 2025'te Amsterdam'da kurdu; küçük ve orta ölçekli işletmelerin dağınık, elle yürüyen işlerini anlaşılır dijital sistemlere dönüştürmesine yardım ediyor. 2021'den beri özel klinikler için satış ve pazarlama alanında çalışıyor, ilk mesajla satış arasında zamanın ve müşterilerin nasıl kaybolduğunu içeriden biliyor.",
          )}
        </p>
        <Link href="/sia-ahmadi" className={`mt-3 ${textLink}`} data-testid="link-author-profile">{L("See Sia's full profile", "Bekijk het volledige profiel van Sia", "Sia'nın profilinin tamamını görün")}</Link>
      </div>
    </aside>
  );
}
