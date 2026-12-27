import type { ComponentType } from "react";
import { useBrowserLocation } from "wouter/use-browser-location";
import { isVisibleLang, splitLang } from "./routes";

type Page = ComponentType<any> & { preload?: () => Promise<unknown> };

/** True on addresses of the languages with the new texts (/about, /nl/about), false on /tr/about and so on. */
export function useIsNewSite(): boolean {
  const [location] = useBrowserLocation();
  return isVisibleLang(splitLang(location).lang);
}

/** English, Dutch and Turkish have the new pages; the hidden languages keep the ones their translations were written for. */
export function byLang<N extends Page, O extends Page>(New: N, Old: O) {
  const Component = (props: any) => {
    const Chosen: Page = useIsNewSite() ? New : Old;
    return <Chosen {...props} />;
  };
  Component.preload = () => (isVisibleLang(splitLang(window.location.pathname).lang) ? New : Old).preload?.() ?? Promise.resolve();
  return Component;
}
