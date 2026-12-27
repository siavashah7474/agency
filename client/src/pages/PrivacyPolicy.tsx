import LegalPage from "@/components/LegalPage";
import SEO from "@/components/SEO";
import { PRIVACY } from "@/data/legalData";
import { useSiteLang } from "@/i18n/useDigital";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy - Webimot Data Protection & Privacy"
        description="How Webimot collects, uses and protects your personal information when you visit our website or use our services, and the rights you have under the GDPR."
        keywords="privacy policy, data protection, GDPR, data security, personal information protection, privacy rights, data collection policy, Webimot"
        canonicalUrl="https://webimot.com/privacy-policy"
      />
      <LegalPage doc={PRIVACY[useSiteLang()]} />
    </>
  );
}
