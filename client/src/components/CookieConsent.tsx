import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useDir } from "@/i18n/useDir";

type Choice = "granted" | "denied";
const STORAGE_KEY = "cookie-consent";

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

// Tells Google Analytics (Consent Mode v2, defaults set in index.html) whether it may store
// cookies. Analytics still receives cookieless pings when denied.
function applyChoice(choice: Choice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage blocked — the banner will simply show again next visit.
  }
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: choice,
      ad_user_data: choice,
      ad_personalization: choice,
      analytics_storage: choice,
    });
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { t } = useTranslation();
  const dir = useDir();

  useEffect(() => {
    if (readChoice() === null) setVisible(true);
  }, []);

  if (!visible) return null;

  const decide = (choice: Choice) => {
    applyChoice(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      dir={dir}
      aria-live="polite"
      aria-label={t("shell.cookies.ariaLabel", "Cookie consent")}
      className="fixed bottom-2 left-2 right-2 sm:bottom-4 sm:left-6 sm:right-auto sm:max-w-md z-[90] rounded-xl border bg-background p-3 sm:p-5 shadow-2xl"
      data-testid="cookie-consent"
    >
      <p className="text-xs leading-snug sm:text-sm text-muted-foreground mb-2 sm:mb-4">
        {t("shell.cookies.textBefore", "We use Google Analytics cookies to understand how visitors use this site and improve it. No marketing cookies are set. See our")}{" "}
        <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-foreground">
          {t("shell.cookies.privacyLink", "privacy policy")}
        </Link>
        {t("shell.cookies.textAfter", ".")}
      </p>
      <div className="flex flex-row gap-2 justify-end">
        <Button variant="outline" size="sm" className="flex-1 min-h-11 sm:flex-none sm:min-h-8" onClick={() => decide("denied")} data-testid="button-cookies-decline">
          {t("shell.cookies.decline", "Decline")}
        </Button>
        <Button size="sm" className="flex-1 min-h-11 sm:flex-none sm:min-h-8" onClick={() => decide("granted")} data-testid="button-cookies-accept">
          {t("shell.cookies.accept", "Accept analytics")}
        </Button>
      </div>
    </div>
  );
}
