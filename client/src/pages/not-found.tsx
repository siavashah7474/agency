import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { NotFoundPlaneLayer } from "@/components/three/PageScenes";
import { Actions, LinkList, PageHero, Section } from "@/components/site/kit";
import { useL } from "@/i18n/useDigital";

export default function NotFound() {
  const { t } = useTranslation();
  const L = useL();
  return (
    <>
      <SEO title="404 - Page Not Found | Webimot" description="The page you're looking for doesn't exist. Return to the Webimot homepage or browse our AI automation and digital transformation services." noindex />
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navigation />
        <main id="main-content" className="flex-1">
          <div className="relative">
            <PageHero layout="plain" title={t("notFound.title", "404 Page Not Found")} lead={t("notFound.message", "The page you're looking for doesn't exist or has been moved. Please check the URL or return to our homepage.")}
              actions={<Actions dark main={{ label: t("notFound.goHome", "Go to Homepage"), href: "/" }} second={{ label: t("notFound.goBack", "Go Back"), onClick: () => window.history.back() }} />} />
            <NotFoundPlaneLayer />
          </div>
          <Section>
            <LinkList items={[
              { name: L("Services", "Diensten", "Hizmetler"), text: L("What we can take off your hands.", "Wat we u uit handen kunnen nemen.", "Üzerinizden neyi alabiliriz."), href: "/systems" },
              { name: L("Our work", "Ons werk", "Çalışmalarımız"), text: L("Two projects, told honestly.", "Twee projecten, eerlijk verteld.", "İki proje, dürüstçe anlatıldı."), href: "/case-studies" },
              { name: L("Free check", "Gratis check", "Ücretsiz analiz"), text: L("Five questions, and a first guess right away.", "Vijf vragen, en meteen een eerste inschatting.", "Beş soru ve hemen bir ilk tahmin."), href: "/digitalization-check" },
            ]} />
          </Section>
        </main>
        <Footer />
      </div>
    </>
  );
}
