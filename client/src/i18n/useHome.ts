import * as en from "@/data/homeData";
import * as nl from "@/data/homeData.nl";
import * as tr from "@/data/homeData.tr";
import { useSiteLang } from "./useDigital";

/** The texts of the homepage and the sections it shares with the clinic page, in the language of the page. */
export function useHome() {
  return { en, nl, tr }[useSiteLang()];
}
