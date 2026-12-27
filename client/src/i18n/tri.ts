import { useSiteLang, type SiteLang } from "./useDigital";

/** The texts of one page in the three languages. The Dutch and Turkish must have the shape of the English. */
export const tri = <T,>(en: T, nl: NoInfer<T>, tr: NoInfer<T>): Record<SiteLang, T> => ({ en, nl, tr });

export const useTexts = <T,>(texts: Record<SiteLang, T>): T => texts[useSiteLang()];
