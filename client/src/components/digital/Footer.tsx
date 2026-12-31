import { Link } from "wouter";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { EMAIL, SERVICE_PAGES, WHATSAPP_LINK } from "@/data/digitalData";
import { useDigital, useL, useSiteLang } from "@/i18n/useDigital";

// Shared link styles: one look for every footer link, with a visible keyboard focus ring
const focusRing = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#020817]";
const linkClass = `inline-flex min-h-11 items-center md:inline-block md:min-h-0 md:py-0.5 text-sm text-white/70 transition-colors hover:text-white ${focusRing}`;
const linkStrongClass = `inline-flex min-h-11 items-center md:inline-block md:min-h-0 md:py-0.5 text-sm font-medium text-white transition-colors hover:text-secondary ${focusRing}`;
const headingClass = "mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-white/60";

export default function Footer() {
  const { PRODUCTS, SERVICES } = useDigital();
  const L = useL();
  const lang = useSiteLang();
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#020817]" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">{L("Footer", "Voettekst", "Alt bilgi")}</h2>
      <div className="absolute inset-0 neural-grid pointer-events-none opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 py-14 sm:px-6 md:py-16">
        {/* Brand + three link columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">

          {/* Brand */}
          <div className="sm:col-span-2 lg:pe-8">
            <Link href="/" className={`mb-4 inline-flex items-center gap-2 ${focusRing}`} aria-label={L("Webimot home", "Webimot homepage", "Webimot ana sayfa")}>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Webimot</span>
            </Link>
            <p className="mb-3 text-sm font-medium text-white/80">{L("Digital transformation and automation for growing businesses", "Digitalisering en automatisering voor groeiende bedrijven", "Büyüyen işletmeler için dijital dönüşüm ve otomasyon")}</p>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">{L("Less manual work. More business growth. We connect your systems, automate repetitive work and use AI where it really helps.", "Minder handwerk. Meer groei. We koppelen uw systemen, automatiseren terugkerend werk en gebruiken AI waar het echt helpt.", "Daha az elle iş. Daha çok büyüme. Sistemlerinizi birbirine bağlıyor, tekrarlayan işleri otomatikleştiriyor, yapay zekâyı gerçekten işe yaradığı yerde kullanıyoruz.")}</p>
          </div>

          {/* Services */}
          <div>
            <h3 className={headingClass}>{L("Services", "Diensten", "Hizmetler")}</h3>
            <ul className="md:space-y-1.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link href={SERVICE_PAGES[service.id]} data-testid={`link-footer-${service.id}`} className={linkClass}>{service.name}</Link>
                </li>
              ))}
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link href={product.href} data-testid={`link-footer-${product.id}`} className={linkClass}>{product.name}</Link>
                </li>
              ))}
              <li><Link href="/systems" data-testid="link-footer-services" className={linkStrongClass}>{L("All services", "Alle diensten", "Tüm hizmetler")} <span aria-hidden="true">→</span></Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className={headingClass}>{L("Industries", "Branches", "Sektörler")}</h3>
            <ul className="md:space-y-1.5">
              {([
                ["/clinics", L("Clinics", "Klinieken", "Klinikler")],
                ["/industries/aesthetic-clinics", L("Aesthetic clinics", "Esthetische klinieken", "Estetik klinikler")],
                ["/industries/real-estate", L("Real estate", "Makelaars", "Emlak")],
                ["/industries/professional-services", L("Professional services", "Zakelijke diensten", "Profesyonel hizmetler")],
                ["/industries/growing-companies", L("Growing companies", "Groeiende bedrijven", "Büyüyen şirketler")],
                ...(lang === "nl" ? [["/ai-receptionist-tandartspraktijk", "Tandartspraktijken"] as const] : lang === "tr" ? [["/saglik-turizmi-crm", "Sağlık turizmi"] as const] : []),
              ] as const).map(([href, name]) => <li key={href}><Link href={href} data-testid={`link-footer-${href.split("/").pop()}`} className={linkClass}>{name}</Link></li>)}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className={headingClass}>{L("Company", "Bedrijf", "Şirket")}</h3>
            <ul className="md:space-y-1.5">
              <li><Link href="/digitalization-check" data-testid="link-footer-check" className={linkClass}>{L("Free check", "Gratis check", "Ücretsiz analiz")}</Link></li>
              <li><Link href="/ai-office" data-testid="link-footer-ai-office" className={linkClass}>{L("AI Office", "AI-kantoor", "Yapay zekâ ofisi")}</Link></li>
              <li><Link href="/case-studies" data-testid="link-footer-case-studies" className={linkClass}>{L("Our work", "Ons werk", "Çalışmalarımız")}</Link></li>
              <li><Link href="/about" data-testid="link-footer-about" className={linkClass}>{L("About", "Over ons", "Hakkımızda")}</Link></li>
              <li><Link href="/sia-ahmadi" data-testid="link-footer-founder" className={linkClass}>{L("Sia Ahmadi, founder", "Sia Ahmadi, oprichter", "Sia Ahmadi, kurucu")}</Link></li>
              <li><Link href="/blog" data-testid="link-footer-blog" className={linkClass}>Blog</Link></li>
              <li><Link href="/contact" data-testid="link-footer-contact" className={linkClass}>{L("Contact", "Contact", "İletişim")}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={headingClass}>{L("Contact", "Contact", "İletişim")}</h3>
            <ul className="md:space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-white/50" aria-hidden="true" />
                <span>{L("Amsterdam, Netherlands", "Amsterdam, Nederland", "Amsterdam, Hollanda")}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0 text-white/50" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0 text-white/50" aria-hidden="true" />
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <SiInstagram className="h-4 w-4 flex-shrink-0 text-white/50" aria-hidden="true" />
                <a href="https://www.instagram.com/webimotagency/" target="_blank" rel="noopener noreferrer me" className={linkClass} aria-label={L("Webimot on Instagram (opens in a new tab)", "Webimot op Instagram (opent in een nieuw tabblad)", "Instagram'da Webimot (yeni sekmede açılır)")}>
                  @webimotagency
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <FaLinkedin className="h-4 w-4 flex-shrink-0 text-white/50" aria-hidden="true" />
                <a href="https://www.linkedin.com/company/webimot-agency/" target="_blank" rel="noopener noreferrer me" className={linkClass} aria-label={L("Webimot on LinkedIn (opens in a new tab)", "Webimot op LinkedIn (opent in een nieuw tabblad)", "LinkedIn'de Webimot (yeni sekmede açılır)")}>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row">
          <p className="text-center sm:text-start">&copy; {new Date().getFullYear()} Webimot. {L("All rights reserved.", "Alle rechten voorbehouden.", "Tüm hakları saklıdır.")}</p>
          <nav aria-label={L("Legal", "Juridisch", "Yasal")} className="flex items-center gap-6">
            <Link href="/privacy-policy" data-testid="link-footer-privacy" className={`inline-flex min-h-11 items-center md:min-h-0 md:py-1 transition-colors hover:text-white ${focusRing}`}>{L("Privacy policy", "Privacybeleid", "Gizlilik politikası")}</Link>
            <Link href="/terms-of-service" data-testid="link-footer-terms" className={`inline-flex min-h-11 items-center md:min-h-0 md:py-1 transition-colors hover:text-white ${focusRing}`}>{L("Terms of service", "Voorwaarden", "Kullanım koşulları")}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
