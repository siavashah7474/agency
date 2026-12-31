import { Redirect, Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BookingModalProvider } from "@/hooks/use-booking-modal";
import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import PageViewCounter from "@/components/PageViewCounter";
import CookieConsent from "@/components/CookieConsent";
import { endHydration, isPrerendering, useLiveRender } from "@/lib/prerender";
import LangRouter from "@/i18n/LangRouter";
import { isTranslated, splitLang } from "@/i18n/routes";
import { byLang } from "@/i18n/byLang";
import { useTranslation } from "react-i18next";

type PreloadableComponent = ComponentType<any> & { preload: () => Promise<unknown> };

// Like React.lazy, but once preload() has finished the page renders synchronously.
// main.tsx preloads the first page so pre-rendered HTML is swapped for the live app
// in a single render, without flashing the loading placeholder.
function lazyWithPreload(factory: () => Promise<{ default: ComponentType<any> }>): PreloadableComponent {
  let loaded: ComponentType<any> | null = null;
  const LazyComponent = lazy(factory);
  const Component = ((props: Record<string, unknown>) => {
    const Resolved = loaded ?? LazyComponent;
    return <Resolved {...props} />;
  }) as PreloadableComponent;
  Component.preload = () => factory().then((mod) => { loaded = mod.default; return mod; });
  return Component;
}

const Home = byLang(lazyWithPreload(() => import("@/pages/digital/Home")), lazyWithPreload(() => import("@/pages/Home")));
const Systems = byLang(lazyWithPreload(() => import("@/pages/digital/Services")), lazyWithPreload(() => import("@/pages/Systems")));
const importClinics = () => import("@/pages/digital/Clinics");
const Clinics = lazyWithPreload(importClinics);
// The main services have pages of their own; ServiceDetail serves the older, unlisted ones.
const DigitalTransformation = lazyWithPreload(() => import("@/pages/services/DigitalTransformation"));
const AiAutomation = lazyWithPreload(() => import("@/pages/services/AiAutomation"));
const CrmIntegrations = lazyWithPreload(() => import("@/pages/services/CrmIntegrations"));
const Websites = lazyWithPreload(() => import("@/pages/services/Websites"));
const DigitalMarketing = lazyWithPreload(() => import("@/pages/services/DigitalMarketing"));
const industry = (name: "AestheticClinics" | "RealEstate" | "ProfessionalServices" | "GrowingCompanies") =>
  lazyWithPreload(() => import("@/pages/industries").then((m) => ({ default: m[name] })));
const AestheticClinics = industry("AestheticClinics");
const RealEstate = industry("RealEstate");
const ProfessionalServices = industry("ProfessionalServices");
const GrowingCompanies = industry("GrowingCompanies");
// Written for one market, in one language: see i18n/single-language-pages.json.
const DentalReceptionist = lazyWithPreload(() => import("@/pages/focus/DentalReceptionist"));
const PhoneOrWhatsApp = lazyWithPreload(() => import("@/pages/focus/PhoneOrWhatsApp"));
const HealthTourismCrm = lazyWithPreload(() => import("@/pages/focus/HealthTourismCrm"));
const AiOffice = lazyWithPreload(() => import("@/pages/AiOffice"));
const FreeCheck = lazyWithPreload(() => import("@/pages/FreeCheck"));
const importServiceDetail = () => import("@/pages/ServiceDetail");
const ServiceDetail = lazyWithPreload(importServiceDetail);
const importAdsService = () => import("@/pages/AdsService");
const AdsService = lazyWithPreload(importAdsService);
const About = byLang(lazyWithPreload(() => import("@/pages/digital/About")), lazyWithPreload(() => import("@/pages/About")));
const Founder = byLang(lazyWithPreload(() => import("@/pages/digital/Founder")), lazyWithPreload(() => import("@/pages/Founder")));
const importContact = () => import("@/pages/Contact");
const Contact = lazyWithPreload(importContact);
const importBlog = () => import("@/pages/Blog");
const Blog = lazyWithPreload(importBlog);
const importBlogPost = () => import("@/pages/BlogPost");
const BlogPost = lazyWithPreload(importBlogPost);
const importCaseStudies = () => import("@/pages/CaseStudies");
const CaseStudies = lazyWithPreload(importCaseStudies);
const importCaseStudyDetail = () => import("@/pages/CaseStudyDetail");
const CaseStudyDetail = lazyWithPreload(importCaseStudyDetail);
const importPrivacyPolicy = () => import("@/pages/PrivacyPolicy");
const PrivacyPolicy = lazyWithPreload(importPrivacyPolicy);
const importTermsOfService = () => import("@/pages/TermsOfService");
const TermsOfService = lazyWithPreload(importTermsOfService);
const importNotFound = () => import("@/pages/not-found");
const NotFound = lazyWithPreload(importNotFound);
const WhatsAppAIPage = byLang(lazyWithPreload(() => import("@/pages/products/WhatsAppAI")), lazyWithPreload(() => import("@/pages/products/WhatsAppAIOld")));
const importReputationAIPage = () => import("@/pages/products/ReputationAI");
const ReputationAIPage = lazyWithPreload(importReputationAIPage);
const AriaChat = lazy(() => import("@/components/whatsapp-ai/AriaChat"));

// One chat on every page: Aria, a guided lead chat. Clinic pages get the clinic questions.
function SiteChat() {
  const [location] = useLocation();
  const clinic = ["/products/whatsapp-ai", "/clinics", "/industries/aesthetic-clinics", "/ai-receptionist-tandartspraktijk", "/ai-receptionist-telefoon-of-whatsapp"].includes(location);
  return <AriaChat key={clinic ? "clinic" : "general"} variant={clinic ? "clinic" : "general"} />;
}
const importExitIntentPopup = () => import("@/components/ExitIntentPopup");
const ExitIntentPopup = lazyWithPreload(importExitIntentPopup);

// Home, Systems (= Services), About, Founder and the WhatsApp AI page exist twice: the current pages
// (English, Dutch, Turkish), and the previous ones that the hidden Spanish and Arabic versions use.
// Route → page chunk, used to load the first page before React takes over pre-rendered HTML.
const routeImporters: [string, PreloadableComponent][] = [
  ["/", Home],
  ["/systems", Systems],
  ["/clinics", Clinics],
  ["/industries/aesthetic-clinics", AestheticClinics],
  ["/industries/real-estate", RealEstate],
  ["/industries/professional-services", ProfessionalServices],
  ["/industries/growing-companies", GrowingCompanies],
  ["/ai-receptionist-tandartspraktijk", DentalReceptionist],
  ["/ai-receptionist-telefoon-of-whatsapp", PhoneOrWhatsApp],
  ["/saglik-turizmi-crm", HealthTourismCrm],
  ["/ai-office", AiOffice],
  ["/digitalization-check", FreeCheck],
  ["/services/digital-transformation", DigitalTransformation],
  ["/services/ai-ops-autopilot", AiAutomation],
  ["/services/crm-integrations", CrmIntegrations],
  ["/services/website-development", Websites],
  ["/services/digital-marketing", DigitalMarketing],
  ["/services/meta-ads", AdsService],
  ["/services/google-ads", AdsService],
  ["/services/:slug", ServiceDetail],
  ["/about", About],
  ["/sia-ahmadi", Founder],
  ["/contact", Contact],
  ["/blog", Blog],
  ["/blog/:slug", BlogPost],
  ["/case-studies", CaseStudies],
  ["/case-studies/:slug", CaseStudyDetail],
  ["/privacy-policy", PrivacyPolicy],
  ["/terms-of-service", TermsOfService],
  ["/products/whatsapp-ai", WhatsAppAIPage],
  ["/products/reputation-ai", ReputationAIPage],
];

export function preloadRoute(pathname: string): Promise<unknown> {
  const match = routeImporters.find(([pattern]) =>
    new RegExp("^" + pattern.replace(/:[^/]+/g, "[^/]+") + "/?$").test(pathname),
  );
  const page = (match ? match[1] : NotFound).preload();
  // An article's body is a separate download; fetch it together with the page so a
  // pre-rendered article is replaced in one step, without its text disappearing briefly.
  const article = pathname.match(/^\/blog\/([^/]+)\/?$/);
  if (!article) return page;
  const { lang } = splitLang(window.location.pathname);
  const bodyLang = (lang === "nl" || lang === "tr") && isTranslated(lang, pathname) ? lang : "en";
  return Promise.all([page, import("@/data/blogData").then((m) => m.loadPostBody(article[1], bodyLang)).catch(() => {})]);
}

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="h-12 w-12 rounded-lg bg-primary/20"></div>
        <div className="h-4 w-24 rounded bg-muted"></div>
      </div>
    </div>
  );
}

// While pre-rendering, marks where this Suspense boundary sits; scripts/prerender.mjs turns the
// markers into the <!--$--> / <!--/$--> comments React expects when it hydrates a boundary.
function SuspenseMark({ end = false }: { end?: boolean }) {
  return isPrerendering ? <template data-suspense-mark={end ? "end" : "start"} /> : null;
}

function Router() {
  return (
    <>
    <SuspenseMark />
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/systems" component={Systems} />
        <Route path="/clinics" component={Clinics} />
        <Route path="/industries/aesthetic-clinics" component={AestheticClinics} />
        <Route path="/industries/real-estate" component={RealEstate} />
        <Route path="/industries/professional-services" component={ProfessionalServices} />
        <Route path="/industries/growing-companies" component={GrowingCompanies} />
        <Route path="/ai-receptionist-tandartspraktijk" component={DentalReceptionist} />
        <Route path="/ai-receptionist-telefoon-of-whatsapp" component={PhoneOrWhatsApp} />
        <Route path="/saglik-turizmi-crm" component={HealthTourismCrm} />
        <Route path="/ai-office" component={AiOffice} />
        <Route path="/digitalization-check" component={FreeCheck} />
        <Route path="/small-business"><Redirect to="/industries/growing-companies" replace /></Route>
        <Route path="/services/digital-transformation" component={DigitalTransformation} />
        <Route path="/services/ai-ops-autopilot" component={AiAutomation} />
        <Route path="/services/crm-integrations" component={CrmIntegrations} />
        <Route path="/services/website-development" component={Websites} />
        <Route path="/services/digital-marketing" component={DigitalMarketing} />
        <Route path="/services/meta-ads" component={AdsService} />
        <Route path="/services/google-ads" component={AdsService} />
        <Route path="/services/:slug" component={ServiceDetail} />
        <Route path="/about" component={About} />
        <Route path="/sia-ahmadi" component={Founder} />
        <Route path="/contact" component={Contact} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/case-studies" component={CaseStudies} />
        <Route path="/case-studies/:slug" component={CaseStudyDetail} />
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-service" component={TermsOfService} />
        <Route path="/products/whatsapp-ai" component={WhatsAppAIPage} />
        <Route path="/products/reputation-ai" component={ReputationAIPage} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
    <SuspenseMark end />
    </>
  );
}

// wouter neither resets the scroll position on navigation nor scrolls to #anchors, so a
// footer link would open the next page already scrolled to its footer. On every in-app
// navigation: go to the #anchor if the URL has one, otherwise to the top of the page.
function ScrollManager() {
  useEffect(() => {
    let last = window.location.pathname + window.location.hash;
    let timer: number | undefined;
    const toAnchor = (id: string, attempt = 0) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start" });
      // The target page may still be loading its code; retry briefly.
      else if (attempt < 20) timer = window.setTimeout(() => toAnchor(id, attempt + 1), 100);
    };
    const onNavigate = (event: Event) => {
      const next = window.location.pathname + window.location.hash;
      // Back/forward: leave the browser's own scroll restoration alone.
      const changed = next !== last;
      last = next;
      if (event.type === "popstate") return;
      const id = decodeURIComponent(window.location.hash.slice(1));
      // Clicking the same #anchor link again should still scroll back to it.
      if (!changed && !id) return;
      window.clearTimeout(timer);
      if (id) toAnchor(id);
      else window.scrollTo(0, 0);
    };
    // wouter dispatches "pushState"/"replaceState" events on window when it navigates.
    const events = ["pushState", "replaceState", "popstate", "hashchange"];
    events.forEach((e) => window.addEventListener(e, onNavigate));
    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, onNavigate));
    };
  }, []);
  return null;
}

// On phones the two floating buttons (WhatsApp and the chat) would cover the text and the page's own
// main button. They step aside while the visitor scrolls down to read, and while a main button is on
// screen, and come back on the way up: see .cta-in-view and .reading-down in index.css.
function FloatingButtonsGuard() {
  const [location] = useLocation();
  useEffect(() => {
    const seen = new Set<Element>();
    const watched = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
      document.body.classList.toggle("cta-in-view", seen.size > 0);
    });
    const look = () =>
      document.querySelectorAll("[data-primary-cta]").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    look();
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 12) return;
      const end = y + window.innerHeight > document.documentElement.scrollHeight - 200;
      document.body.classList.toggle("reading-down", y > last && !end);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // The page itself may still be loading.
    const mo = new MutationObserver(look);
    mo.observe(document.getElementById("root") ?? document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("cta-in-view", "reading-down");
    };
  }, [location]);
  return null;
}

function WhatsAppButton() {
  const { t } = useTranslation();
  // On phones the button would sit on top of the hero content, so it appears once
  // the visitor scrolls past the first screen. On larger screens it's always shown.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="https://wa.me/31628753175"
      data-floating
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("shell.whatsappFab", "Chat with us on WhatsApp")}
      className={`fixed bottom-24 right-4 z-50 w-13 h-13 flex items-center justify-center rounded-full shadow-lg hover:scale-110 transition-all duration-300 [.chat-open_&]:pointer-events-none [.chat-open_&]:opacity-0 ${
        scrolled ? "opacity-100" : "pointer-events-none opacity-0 sm:pointer-events-auto sm:opacity-100"
      }`}
      style={{ width: 52, height: 52, backgroundColor: "#25D366" }}
    >
      <svg viewBox="0 0 24 24" style={{ width: 28, height: 28, fill: "white" }} xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

export default function App() {
  const live = useLiveRender();
  // Hydration of a pre-rendered page (including lazy parts inside it) is over once the page
  // has loaded; components that mount after that (client-side navigation) render live from
  // the start. Rendering static first is always safe, so ending this a little late is fine.
  useEffect(() => {
    let timer = 0;
    const done = () => {
      timer = window.setTimeout(endHydration, 1000);
    };
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => {
      window.removeEventListener("load", done);
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <BookingModalProvider>
            <LangRouter>
              <GoogleAnalytics />
              <PageViewCounter />
              <ScrollManager />
              <Router />
              {live && (
                <Suspense fallback={null}>
                  <SiteChat />
                  <ExitIntentPopup />
                </Suspense>
              )}
              {live && <CookieConsent />}
              <FloatingButtonsGuard />
              <WhatsAppButton />
              <Toaster />
            </LangRouter>
          </BookingModalProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
