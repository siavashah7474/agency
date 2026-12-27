import { useIsDutch } from "@/i18n/useDigital";
import HomeCurrent from "./HomeCurrent";
import HomeNext from "./HomeNext";

// Sample stage: English shows the new homepage, Dutch keeps the current one until Sia approves the design.
export default function Home() {
  return useIsDutch() ? <HomeCurrent /> : <HomeNext />;
}
