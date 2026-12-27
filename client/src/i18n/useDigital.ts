import { useBrowserLocation } from "wouter/use-browser-location";
import * as en from "@/data/digitalData";
import * as nl from "@/data/digitalData.nl";
import { splitLang } from "./routes";

/** True on Dutch addresses (/nl/…). */
export function useIsDutch(): boolean {
  const [location] = useBrowserLocation();
  return splitLang(location).lang === "nl";
}

/** The shared content of the site in the language of the page. */
export function useDigital() {
  return useIsDutch() ? nl : en;
}

/** Short texts that belong to one component: L("How we work", "Zo werken wij"). */
export function useL(): (english: string, dutch: string) => string {
  const dutch = useIsDutch();
  return (e, d) => (dutch ? d : e);
}
