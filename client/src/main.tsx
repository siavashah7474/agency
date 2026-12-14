import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App, { preloadRoute } from "./App";
import "./index.css";
import { initLanguageFromUrl } from "./i18n";
import { splitLang } from "./i18n/routes";
import { startHydration } from "./lib/prerender";

const container = document.getElementById("root")!;
const app = (
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
const render = () => createRoot(container).render(app);
// Take over the pre-rendered HTML instead of replacing it: the page the visitor already sees
// stays on screen (no second paint of the hero), which keeps Largest Contentful Paint early.
const hydrate = () => {
  startHydration();
  hydrateRoot(container, app);
};

// Pages are pre-rendered to static HTML at build time (scripts/prerender.mjs) so search
// engines and AI crawlers see full content. Load the current page's code first so React can
// hydrate that HTML in one step, without flashing a loading placeholder.
// The language comes from the URL (/tr/clinics); its texts are loaded before the first
// render so a translated page never flashes in English.
const start = () => {
  if (container.hasChildNodes()) {
    preloadRoute(splitLang(window.location.pathname).path).then(hydrate, hydrate);
  } else {
    render();
  }
};
initLanguageFromUrl().then(start, start);
