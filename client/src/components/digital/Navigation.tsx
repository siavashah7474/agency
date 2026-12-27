import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Bot, ChevronDown, Database, Map, Menu, MessageSquare, Star, TrendingUp, X, type LucideIcon } from "lucide-react";
import { useState, useRef, useEffect, type PointerEvent as ReactPointerEvent } from "react";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { navigate as browserNavigate } from "wouter/use-browser-location";
import { SERVICE_PAGES, type Product, type ServiceId } from "@/data/digitalData";
import { isTranslated, localizePath, setPreferredLang, type Lang } from "@/i18n/routes";
import { useDigital, useL } from "@/i18n/useDigital";

const ICONS: Record<ServiceId, LucideIcon> = {
  "digital-systems": Database,
  "ai-automation": Bot,
  "online-growth": TrendingUp,
  "digitalization-plan": Map,
};

const PRODUCT_ICONS: Record<Product["id"], LucideIcon> = { "whatsapp-ai": MessageSquare, "reputation-ai": Star };

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";


/** English / Dutch / Turkish. Goes to the same page in the other language, or to its homepage when that page is English only. */
function LanguageSwitch({ large = false, onChoose }: { large?: boolean; onChoose?: () => void }) {
  const [location] = useLocation();
  const L = useL();
  const current = L("en", "nl", "tr");
  const choose = (code: Lang) => {
    setPreferredLang(code);
    onChoose?.();
    if (code === current) return;
    browserNavigate(code === "en" ? location : isTranslated(code, location) ? localizePath(location, code) : `/${code}`);
    window.scrollTo(0, 0);
  };
  return (
    <div role="group" aria-label={L("Language", "Taal", "Dil")} className={`inline-flex rounded-full border border-slate-200 bg-white p-0.5 ${large ? "mt-4 self-start" : ""}`}>
      {([["en", "EN", "English"], ["nl", "NL", "Nederlands"], ["tr", "TR", "Türkçe"]] as const).map(([code, short, name]) => (
        <button
          key={code} type="button" lang={code} aria-pressed={current === code} aria-label={name}
          data-testid={`button-lang-${code}${large ? "-mobile" : ""}`}
          onClick={() => choose(code)}
          className={`rounded-full font-semibold transition-colors ${focusRing} ${large ? "min-h-11 px-5 text-base" : "min-h-8 px-2.5 text-xs"} ${current === code ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"}`}
        >
          {large ? name : short}
        </button>
      ))}
    </div>
  );
}

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openModal } = useBookingModal();
  const { OFFER, PRODUCTS, SERVICES } = useDigital();
  const L = useL();
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const items = SERVICES.map((service) => ({ id: service.id as string, href: SERVICE_PAGES[service.id], label: service.name, desc: service.menu, icon: ICONS[service.id] }));
  const products = PRODUCTS.map((product) => ({ id: product.id as string, href: product.href, label: product.name, desc: product.menu, icon: PRODUCT_ICONS[product.id] }));
  const industries = [
    { href: "/clinics", label: L("Clinics", "Klinieken", "Klinikler") },
    { href: "/industries/aesthetic-clinics", label: L("Aesthetic clinics", "Esthetische klinieken", "Estetik klinikler") },
    { href: "/industries/real-estate", label: L("Real estate", "Makelaars", "Emlak") },
    { href: "/industries/professional-services", label: L("Professional services", "Zakelijke diensten", "Profesyonel hizmetler") },
    { href: "/industries/growing-companies", label: L("Growing companies", "Groeiende bedrijven", "Büyüyen şirketler") },
  ];
  const links = [
    { href: "/case-studies", label: L("Our work", "Ons werk", "Çalışmalarımız") },
    { href: "/ai-office", label: L("AI Office", "AI-kantoor", "AI Ofis") },
    { href: "/about", label: L("About", "Over ons", "Hakkımızda") },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: L("Contact", "Contact", "İletişim") },
  ];
  const onRoute = (href: string) => location === href || location.startsWith(`${href}/`);
  const servicesActive = onRoute("/systems") || location.startsWith("/services/") || location.startsWith("/products/") || location.startsWith("/industries/") || location === "/clinics";
  const isActive = (href: string) => onRoute(href) || (href === "/about" && onRoute("/sia-ahmadi"));

  // Close the menus whenever the route changes
  useEffect(() => { setMobileMenuOpen(false); setServicesOpen(false); }, [location]);
  // On phones, open the Services list by default when you are on one of its pages
  useEffect(() => { if (mobileMenuOpen) setMobileServicesOpen(servicesActive); }, [mobileMenuOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Subtle border + shadow once the page has scrolled under the header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open; close it on Escape or when the viewport grows to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileMenuOpen(false); };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => { if (e.matches) setMobileMenuOpen(false); };

    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onChange);
    };
  }, [mobileMenuOpen]);

  // Close the Services menu on an outside click or Escape
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setServicesOpen((open) => {
        if (open) servicesRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
        return false;
      });
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => { document.removeEventListener("mousedown", handleClick); document.removeEventListener("keydown", handleKeyDown); };
  }, []);

  // Desktop hover: open at once, close after a short pause so the pointer can travel into the panel
  // A click that follows a hover-open keeps the menu open instead of toggling it shut again.
  const hoverOpenedAt = useRef(0);
  const hoverOpen = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!servicesOpen) hoverOpenedAt.current = Date.now();
    setServicesOpen(true);
  };
  const toggleServices = () => {
    if (Date.now() - hoverOpenedAt.current < 800) { hoverOpenedAt.current = 0; setServicesOpen(true); return; }
    setServicesOpen((o) => !o);
  };
  const hoverClose = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 180);
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const topLink = (active: boolean) =>
    `relative inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-md px-2 xl:px-3 text-sm font-medium transition-colors ${focusRing} ${
      active ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
    } after:absolute after:inset-x-3 after:-bottom-[1px] after:h-0.5 after:rounded-full after:bg-secondary after:transition-opacity ${
      active ? "after:opacity-100" : "after:opacity-0"
    }`;

  const mobileLink = (active: boolean) =>
    `flex min-h-12 items-center justify-between rounded-lg px-3 text-base font-medium transition-colors ${focusRing} ${
      active ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
    }`;

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg">
        {L("Skip to main content", "Ga naar de hoofdinhoud", "Ana içeriğe geç")}
      </a>
      <header
       
        className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
          scrolled || mobileMenuOpen || servicesOpen ? "border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.06)]" : "border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className={`flex items-center gap-2 rounded-md ${focusRing}`} aria-label={L("Webimot home", "Webimot homepage", "Webimot ana sayfa")}>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary" aria-hidden="true">
                <span className="text-lg font-bold text-white">W</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Webimot</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label={L("Main", "Hoofdmenu", "Ana menü")}>
              <div ref={servicesRef} className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
                <button
                  type="button"
                  data-testid="button-nav-services"
                  onClick={toggleServices}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  className={topLink(servicesActive)}
                >
                  {L("Services", "Diensten", "Hizmetler")}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>

                {/* Always in the HTML (hidden until opened) so crawlers and the pre-render see these links */}
                  <div
                    id="services-menu"
                    hidden={!servicesOpen}
                    className="absolute left-1/2 top-full z-50 w-[min(38rem,calc(100vw-2rem))] -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.25)]">
                      <ul className="grid grid-cols-2 gap-1 p-3">
                        {items.map(({ id, href, label, desc, icon: Icon }) => (
                          <li key={href}>
                            <Link
                              href={href}
                              data-testid={`link-nav-${id}`}
                              onClick={() => setServicesOpen(false)}
                              className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${focusRing} hover:bg-slate-50`}
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white" aria-hidden="true">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-slate-900">{label}</span>
                                <span className="mt-0.5 block text-xs leading-snug text-slate-500">{desc}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="border-t border-slate-200 bg-slate-50/70">
                        <p className="px-6 pb-1 pt-3 text-xs font-semibold text-slate-500">{L("AI products", "AI-producten", "Yapay zekâ ürünleri")}</p>
                      <ul className="grid grid-cols-2 gap-1 px-3 pb-3">
                        {products.map(({ id, href, label, desc, icon: Icon }) => (
                          <li key={href}>
                            <Link
                              href={href}
                              data-testid={`link-nav-${id}`}
                              onClick={() => setServicesOpen(false)}
                              className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${focusRing} hover:bg-slate-50`}
                            >
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white" aria-hidden="true">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-slate-900">{label}</span>
                                <span className="mt-0.5 block text-xs leading-snug text-slate-500">{desc}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      </div>
                      <div className="border-t border-slate-200 px-6 pb-4 pt-3">
                        <p className="text-xs font-semibold text-slate-500">{L("For your industry", "Voor uw branche", "Sektörünüz için")}</p>
                        <ul className="mt-1.5 flex flex-wrap gap-x-5">
                          {industries.map((i) => <li key={i.href}><Link href={i.href} onClick={() => setServicesOpen(false)} data-testid={`link-nav-${i.href.split("/").pop()}`} className={`inline-flex min-h-8 items-center rounded text-sm font-medium text-slate-700 underline-offset-4 hover:text-slate-900 hover:underline ${focusRing}`}>{i.label}</Link></li>)}
                        </ul>
                        <Link href="/systems" onClick={() => setServicesOpen(false)} data-testid="link-nav-all-services" className={`mt-2 inline-flex min-h-8 items-center rounded text-sm font-semibold text-primary underline-offset-4 hover:underline ${focusRing}`}>{L("See all services together", "Bekijk alle diensten samen", "Tüm hizmetleri birlikte görün")}</Link>
                      </div>
                    </div>
                  </div>
              </div>

              {links.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-testid={`link-nav-${link.href.replace("/", "")}`}
                    aria-current={active ? "page" : undefined}
                    className={topLink(active)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <LanguageSwitch />
              <Button data-testid="button-book-consultation" variant="default" className="rounded-full px-4 xl:px-5" onClick={() => openModal()}>
                {OFFER.name}
              </Button>
            </div>

            <button
              type="button"
              data-testid="button-mobile-menu"
              className={`lg:hidden -me-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-900 transition-colors hover:bg-slate-100 ${focusRing}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? L("Close menu", "Menu sluiten", "Menüyü kapat") : L("Open menu", "Menu openen", "Menüyü aç")} aria-expanded={mobileMenuOpen} aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

      </header>

      {/* Rendered outside <header>: backdrop-filter on the header would otherwise become the containing block for this fixed panel */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-slate-200 bg-background">
            <nav className="container mx-auto flex flex-col px-4 py-4 sm:px-6" aria-label={L("Main", "Hoofdmenu", "Ana menü")}>
              <Link href="/" data-testid="link-mobile-home" aria-current={location === "/" ? "page" : undefined} className={mobileLink(location === "/")} onClick={() => setMobileMenuOpen(false)}>
                Home
                {location === "/" && <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />}
              </Link>

              <button
                type="button"
                data-testid="button-mobile-services"
                onClick={() => setMobileServicesOpen((o) => !o)}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services"
                className={mobileLink(servicesActive && !mobileServicesOpen)}
              >
                {L("Services", "Diensten", "Hizmetler")}
                <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {mobileServicesOpen && (
                <div id="mobile-services" className="mb-2 ms-3 border-s border-slate-200 ps-3">
                  {items.map(({ id, href, label, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      data-testid={`link-mobile-${id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 ${focusRing}`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {label}
                    </Link>
                  ))}
                  <p className="px-3 pb-1 pt-3 text-sm font-semibold text-slate-500">{L("AI products", "AI-producten", "Yapay zekâ ürünleri")}</p>
                  {products.map(({ id, href, label, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      data-testid={`link-mobile-${id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 ${focusRing}`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {label}
                    </Link>
                  ))}
                  <p className="px-3 pb-1 pt-3 text-sm font-semibold text-slate-500">{L("For your industry", "Voor uw branche", "Sektörünüz için")}</p>
                  {[...industries, { href: "/systems", label: L("All services", "Alle diensten", "Tüm hizmetler") }].map((i) => (
                    <Link key={i.href} href={i.href} data-testid={`link-mobile-${i.href.split("/").pop()}`} onClick={() => setMobileMenuOpen(false)} className={`flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 ${focusRing}`}>{i.label}</Link>
                  ))}
                </div>
              )}

              {links.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-testid={`link-mobile-${link.href.replace("/", "")}`}
                    aria-current={active ? "page" : undefined}
                    className={mobileLink(active)}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />}
                  </Link>
                );
              })}

              <Button data-testid="button-mobile-book" variant="default" size="lg" className="mt-5 w-full rounded-full"
                onClick={() => { setMobileMenuOpen(false); openModal(); }}>
                {OFFER.name}
              </Button>
              <LanguageSwitch large onChoose={() => setMobileMenuOpen(false)} />
            </nav>
          </div>
        )}
    </>
  );
}
