import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { onLight } from "@/components/home2027/style";
import { useBookingModal } from "@/hooks/use-booking-modal";
import { useTranslation } from "react-i18next";
import { useDir } from "@/i18n/useDir";

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const { isOpen: bookingOpen, openModal } = useBookingModal();
  const { t } = useTranslation();
  const dir = useDir();

  const showPopup = useCallback(() => {
    // Never stack on top of the booking form the visitor is already filling in.
    if (hasShown || bookingOpen) return;
    let dismissed: string | null = null;
    try {
      dismissed = sessionStorage.getItem("exitPopupDismissed");
    } catch {
      // Storage blocked (private mode, strict settings) — fall back to hasShown only.
    }
    if (!dismissed) {
      setIsVisible(true);
      setHasShown(true);
    }
  }, [hasShown, bookingOpen]);

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    if (e.clientY <= 0) showPopup();
  }, [showPopup]);

  useEffect(() => {
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [handleMouseLeave]);

  // On touch devices the mouseleave event never fires — trigger instead when
  // the user rapidly scrolls back toward the top (common "about to leave" signal).
  useEffect(() => {
    if (!("ontouchstart" in window)) return;
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (lastScrollY > 300 && currentScrollY < 50) showPopup();
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showPopup]);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    try {
      sessionStorage.setItem("exitPopupDismissed", "true");
    } catch {
      // Storage blocked — hasShown still stops it reopening on this page view.
    }
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isVisible, handleClose]);

  if (!isVisible) return null;

  return (
    <div dir={dir} className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="exit-popup-title">
      <div 
        className="absolute inset-0 bg-[#071a38]/70 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative w-full max-w-md rounded-[1.75rem] bg-white p-7 text-[#0b1b34] shadow-[0_50px_70px_-40px_rgba(0,8,30,0.9)] sm:p-9 animate-in zoom-in-95 duration-300">
        <button
          onClick={handleClose}
          className="absolute end-3 top-3 grid h-11 w-11 place-items-center rounded-full text-slate-500 transition-colors hover:bg-[#e9f0f9] hover:text-[#0b1b34]"
          data-testid="button-close-exit-popup"
          aria-label={t("shell.exitPopup.closeAria", "Close popup")}
        >
          <X className="h-5 w-5" />
        </button>

        <div>
          <h2 id="exit-popup-title" className="mb-3 pe-10 text-[1.75rem] font-semibold leading-[1.12] tracking-[-0.03em]">
            {t("exitPopup.title")}
          </h2>

          <p className="mb-6 text-lg leading-relaxed text-slate-600">
            {t("shell.exitPopup.descBefore", "Get a ")}<strong>{t("shell.exitPopup.descStrong", "free digitalization check")}</strong>{t("shell.exitPopup.descAfter", ": a call with our founder and a short written summary of your top 3 improvements.")}
          </p>

          <div className="space-y-3">
            <Button
              data-testid="button-exit-popup-cta"
              size="lg"
              className={`w-full ${onLight}`}
              onClick={() => {
                handleClose();
                openModal();
              }}
            >
              {t("exitPopup.cta")}
            </Button>

            <button
              onClick={handleClose}
              className="min-h-11 w-full rounded font-medium text-slate-600 transition-colors hover:text-[#0b1b34]"
              data-testid="button-exit-popup-dismiss"
            >
              {t("exitPopup.dismiss")}
            </button>
          </div>

          <div className="mt-3">
            <p className="text-center text-sm text-slate-500">
              {t("exitPopup.trust")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
