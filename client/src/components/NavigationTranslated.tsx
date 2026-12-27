import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Menu, X, Globe, ChevronDown, Check, Stethoscope, Store, Star, MessageCircle, Megaphone, Search, Briefcase,
  type LucideIcon,
} from "lucide-react";
import { useState, useRef, useEffect, type PointerEvent as ReactPointerEvent } from "react";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useTranslation } from "react-i18next";
import { useDir } from "@/i18n/useDir";
import { navigate as browserNavigate } from "wouter/use-browser-location";
import { isTranslated, localizePath, setPreferredLang, type Lang } from "@/i18n/routes";

const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "tr", label: "TR", name: "Türkçe" },
  { code: "nl", label: "NL", name: "Nederlands" },
  { code: "es", label: "ES", name: "Español" },
  { code: "ar", label: "AR", name: "العربية" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type MenuItem = { href: string; label: string; desc: string; icon: LucideIcon };
type MenuGroup = { id: string; title: string; items: MenuItem[] };

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openModal } = useBookingModal();
  const { t, i18n } = useTranslation();
  const langRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const dir = useDir();

  const currentLang = LANGUAGES.find((l) => l.code === i18n.language) ?? LANGUAGES[0];

  // Each language has its own URLs (/tr/clinics). Go to this page in the chosen language, or
  // to that language's home page when this page only exists in English.
  const switchLanguage = (code: Lang) => {
    setPreferredLang(code);
    browserNavigate(code === "en" ? location : isTranslated(code, location) ? localizePath(location, code) : `/${code}`);
  };

  // The Services menu: who we help and the AI agents sit side by side, ads after them.
  const serviceGroups: MenuGroup[] = [
    {
      id: "who",
      title: t("nav.groupWho", "Who we help"),
      items: [
        { href: "/clinics", label: t("nav.clinics", "Clinics"), desc: t("nav.descClinics", "Appointment requests answered day or night"), icon: Stethoscope },
        { href: "/industries/growing-companies", label: t("nav.smallBusiness", "Small Business"), desc: t("nav.descSmallBusiness", "Calls and messages answered, follow-up sent"), icon: Store },
      ],
    },
    {
      id: "agents",
      title: t("nav.groupAgents", "AI agents"),
      items: [
        { href: "/products/reputation-ai", label: t("nav.reputationAi", "Reputation AI"), desc: t("nav.descReputationAi", "A drafted reply for every review"), icon: Star },
        { href: "/products/whatsapp-ai", label: t("nav.whatsappAi", "WhatsApp AI"), desc: t("nav.descWhatsappAi", "An AI assistant on your WhatsApp Business number"), icon: MessageCircle },
      ],
    },
    {
      id: "ads",
      title: t("nav.groupAds", "Ads"),
      items: [
        { href: "/services/meta-ads", label: t("nav.metaAds", "Meta Ads"), desc: t("nav.descMetaAds", "Facebook and Instagram ads"), icon: Megaphone },
        { href: "/services/google-ads", label: t("nav.googleAds", "Google Ads"), desc: t("nav.descGoogleAds", "Google search ads"), icon: Search },
      ],
    },
  ];
  const serviceFooter: MenuItem[] = [
    { href: "/case-studies", label: t("nav.ourWork", "Our work"), desc: "", icon: Briefcase },
  ];

  const onRoute = (href: string) => location === href || location.startsWith(`${href}/`);
  const servicesActive = [...serviceGroups.flatMap((g) => g.items), ...serviceFooter].some((i) => onRoute(i.href));

  // Top-level links around the Services menu. "Systems" also covers the service pages that are not in the menu.
  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    if (href === "/systems") return onRoute("/systems") || (location.startsWith("/services/") && !servicesActive);
    return onRoute(href);
  };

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

  // Close the language and Services menus on an outside click or Escape
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangMenuOpen(false);
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setLangMenuOpen(false);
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

  const simpleLinks = [
    { href: "/systems", label: t("nav.systems", "Systems") },
    { href: "/contact", label: t("nav.contact", "Contact") },
  ];

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg">
        {t("shell.nav.skipToContent", "Skip to main content")}
      </a>
      <header
        dir={dir}
        className={`sticky top-0 z-50 w-full border-b bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75 transition-[border-color,box-shadow] duration-300 ${
          scrolled || mobileMenuOpen || servicesOpen ? "border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,0.06)]" : "border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className={`flex items-center gap-2 rounded-md ${focusRing}`} aria-label={t("shell.nav.homeAria", "Webimot home")}>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary" aria-hidden="true">
                <span className="text-lg font-bold text-white">W</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Webimot</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label={t("shell.nav.mainAria", "Main")}>
              <Link href="/" data-testid="link-nav-home" aria-current={location === "/" ? "page" : undefined} className={topLink(location === "/")}>
                {t("nav.home", "Home")}
              </Link>

              <div ref={servicesRef} className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
                <button
                  type="button"
                  data-testid="button-nav-services"
                  onClick={toggleServices}
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  className={topLink(servicesActive)}
                >
                  {t("nav.services", "Services")}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>

                {/* Always in the HTML (hidden until opened) so crawlers and the pre-render see these links */}
                  <div
                    id="services-menu"
                    hidden={!servicesOpen}
                    className="absolute left-1/2 top-full z-50 w-[min(46rem,calc(100vw-2rem))] -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.25)]">
                      <div className="grid grid-cols-3 gap-2 p-3">
                        {serviceGroups.map((group) => (
                          <div key={group.id} className="min-w-0">
                            <p className="px-3 pb-1 pt-2 text-xs font-semibold text-slate-500">{group.title}</p>
                            <ul className="space-y-0.5">
                              {group.items.map((item) => {
                                const active = onRoute(item.href);
                                const Icon = item.icon;
                                return (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      data-testid={`link-nav-${item.href.split("/").pop()}`}
                                      aria-current={active ? "page" : undefined}
                                      onClick={() => setServicesOpen(false)}
                                      className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${focusRing} ${active ? "bg-slate-100" : "hover:bg-slate-50"}`}
                                    >
                                      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                                        active ? "bg-primary text-white" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                                      }`} aria-hidden="true">
                                        <Icon className="h-4 w-4" />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block text-sm font-semibold text-slate-900">{item.label}</span>
                                        <span className="mt-0.5 block text-xs leading-snug text-slate-500">{item.desc}</span>
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-1 border-t border-slate-100 bg-slate-50 px-3 py-2">
                        {serviceFooter.map((item) => {
                          const Icon = item.icon;
                          const active = onRoute(item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              data-testid={`link-nav-${item.href.replace("/", "")}`}
                              aria-current={active ? "page" : undefined}
                              onClick={() => setServicesOpen(false)}
                              className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors ${focusRing} ${
                                active ? "bg-white text-slate-900" : "text-slate-700 hover:bg-white hover:text-slate-900"
                              }`}
                            >
                              <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" />
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
              </div>

              {simpleLinks.map((link) => {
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

            <div className="hidden lg:flex items-center gap-2">
              <div ref={langRef} className="relative">
                <button
                  type="button"
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 ${focusRing}`}
                  aria-label={t("shell.nav.changeLanguage", "Change language")} aria-haspopup="listbox" aria-expanded={langMenuOpen}
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{currentLang.label}</span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${langMenuOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {langMenuOpen && (
                  <div role="listbox" aria-label={t("shell.nav.selectLanguage", "Select language")} className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                    {LANGUAGES.map((lang) => {
                      const selected = i18n.language === lang.code;
                      return (
                        <button
                          key={lang.code} type="button" role="option" aria-selected={selected}
                          onClick={() => { switchLanguage(lang.code as Lang); setLangMenuOpen(false); }}
                          className={`flex w-full min-h-10 items-center gap-2 rounded-lg px-3 text-sm transition-colors hover:bg-slate-100 ${focusRing} ${selected ? "font-semibold text-primary" : "text-slate-700"}`}
                        >
                          <span className="w-7 text-xs font-bold">{lang.label}</span>
                          <span className="flex-1 text-start" lang={lang.code}>{lang.name}</span>
                          {selected && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <Button data-testid="button-book-consultation" variant="default" className="rounded-full px-4 xl:px-5" onClick={() => openModal()}>
                {t("nav.bookDemo", "Free AI audit")}
              </Button>
            </div>

            <button
              type="button"
              data-testid="button-mobile-menu"
              className={`lg:hidden -me-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-900 transition-colors hover:bg-slate-100 ${focusRing}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? t("shell.nav.closeMenu", "Close menu") : t("shell.nav.openMenu", "Open menu")} aria-expanded={mobileMenuOpen} aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

      </header>

      {/* Rendered outside <header>: backdrop-filter on the header would otherwise become the containing block for this fixed panel */}
        {mobileMenuOpen && (
          <div id="mobile-menu" dir={dir} className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-slate-200 bg-background">
            <nav className="container mx-auto flex flex-col px-4 py-4 sm:px-6" aria-label={t("shell.nav.mainAria", "Main")}>
              <Link href="/" data-testid="link-mobile-home" aria-current={location === "/" ? "page" : undefined} className={mobileLink(location === "/")} onClick={() => setMobileMenuOpen(false)}>
                {t("nav.home", "Home")}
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
                {t("nav.services", "Services")}
                <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {mobileServicesOpen && (
                <div id="mobile-services" className="mb-2 ms-3 border-s border-slate-200 ps-3">
                  {serviceGroups.map((group) => (
                    <div key={group.id} className="pt-2">
                      <p className="px-3 pb-1 text-xs font-semibold text-slate-500">{group.title}</p>
                      {group.items.map((item) => {
                        const active = onRoute(item.href);
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            data-testid={`link-mobile-${item.href.split("/").pop()}`}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] font-medium transition-colors ${focusRing} ${
                              active ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                  <div className="pt-2">
                    {serviceFooter.map((item) => {
                      const active = onRoute(item.href);
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          data-testid={`link-mobile-${item.href.replace("/", "")}`}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] font-medium transition-colors ${focusRing} ${
                            active ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {simpleLinks.map((link) => {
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

              <div className="mt-4 border-t border-slate-200 pt-4">
                <div className="mb-2 flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Globe className="h-4 w-4" aria-hidden="true" /> {t("shell.nav.language", "Language")}
                </div>
                <div className="grid grid-cols-5 gap-2" role="listbox" aria-label={t("shell.nav.selectLanguage", "Select language")}>
                  {LANGUAGES.map((lang) => {
                    const selected = i18n.language === lang.code;
                    return (
                      <button
                        key={lang.code} type="button" role="option" aria-selected={selected}
                        onClick={() => { switchLanguage(lang.code as Lang); setMobileMenuOpen(false); }}
                        className={`min-h-11 rounded-lg border text-sm font-semibold transition-colors ${focusRing} ${
                          selected ? "border-primary bg-primary text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {lang.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Button data-testid="button-mobile-book" variant="default" size="lg" className="mt-5 w-full rounded-full"
                onClick={() => { setMobileMenuOpen(false); openModal(); }}>
                {t("nav.bookDemo", "Free AI audit")}
              </Button>
            </nav>
          </div>
        )}
    </>
  );
}
