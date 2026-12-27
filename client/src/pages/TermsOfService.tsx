import LegalPage from "@/components/LegalPage";
import SEO from "@/components/SEO";
import { TERMS } from "@/data/legalData";
import { useSiteLang } from "@/i18n/useDigital";

export default function TermsOfService() {
  return (
    <>
      <SEO
        title="Terms of Service | Webimot"
        description="Terms for using Webimot's website and digitalization services: payment terms, intellectual property and client responsibilities."
        keywords="terms of service, service agreement, terms and conditions, digitalization services terms, service contract, client agreement, payment terms, service policies, Webimot"
        canonicalUrl="https://webimot.com/terms-of-service"
      />
      <LegalPage doc={TERMS[useSiteLang()]} />
    </>
  );
}
