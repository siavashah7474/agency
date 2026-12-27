import { useBrowserLocation } from "wouter/use-browser-location";
import * as en from "@/data/digitalData";
import * as nl from "@/data/digitalData.nl";
import * as tr from "@/data/digitalData.tr";
import { splitLang } from "./routes";

// The languages the new site is written in. English is the main one. To add Spanish: write the
// .es twins of digitalData, homeData and clinicsData, add "es" here and in VISIBLE (routes.ts),
// and give L() its fourth text. TypeScript then lists every text that is still missing.
export type SiteLang = "en" | "nl" | "tr";

/** The language of the page: Dutch on /nl/…, Turkish on /tr/…, English everywhere else. */
export function useSiteLang(): SiteLang {
  const [location] = useBrowserLocation();
  const { lang } = splitLang(location);
  return lang === "nl" || lang === "tr" ? lang : "en";
}

/** The shared content of the site in the language of the page. */
export function useDigital() {
  return { en, nl, tr }[useSiteLang()];
}

/** Short texts that belong to one component: L("How we work", "Zo werken wij", "Nasıl çalışıyoruz"). */
export function useL(): (english: string, dutch: string, turkish: string) => string {
  const lang = useSiteLang();
  return (en, nl, tr) => ({ en, nl, tr })[lang];
}
