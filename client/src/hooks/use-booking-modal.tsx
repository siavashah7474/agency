import { trackEvent } from "@/components/GoogleAnalytics";
import { createContext, lazy, Suspense, useContext, useEffect, useState, ReactNode } from "react";

// The booking form (form library, validation, select and dialog) is only needed once a
// visitor opens it, so it is kept out of the first download. It is fetched in the background
// a few seconds after the page loads, so opening it still feels instant.
const importBookingModal = () => import("@/components/BookingModal");
const BookingModal = lazy(importBookingModal);

interface BookingModalContextType {
  isOpen: boolean;
  /** `note` fills in the message, for example with the answers from the free check. */
  openModal: (service?: string, note?: string) => void;
  closeModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextType | undefined>(
  undefined
);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] = useState<string | undefined>();
  const [defaultNote, setDefaultNote] = useState<string | undefined>();
  const [everOpened, setEverOpened] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => void importBookingModal(), 4000);
    return () => clearTimeout(timer);
  }, []);

  const openModal = (service?: string, note?: string) => {
    trackEvent("form_open", "booking", service ?? "general");
    setDefaultService(service);
    setDefaultNote(note);
    setEverOpened(true);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setDefaultService(undefined);
    setDefaultNote(undefined);
  };

  return (
    <BookingModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      {everOpened && (
        <Suspense fallback={null}>
          <BookingModal open={isOpen} onOpenChange={setIsOpen} defaultService={defaultService} defaultNote={defaultNote} />
        </Suspense>
      )}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const context = useContext(BookingModalContext);
  if (context === undefined) {
    throw new Error("useBookingModal must be used within BookingModalProvider");
  }
  return context;
}

