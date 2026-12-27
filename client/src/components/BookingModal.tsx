import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  useFormField,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useL, useSiteLang } from "@/i18n/useDigital";
import { trackEvent } from "@/components/GoogleAnalytics";

// "What do you need help with" options: the three offers first, then the wider services, and an escape
// hatch. The value is always the English name, so the lead email reads the same from every language.
const NOT_SURE = "Not sure yet";
type Texts = [english: string, dutch: string, turkish: string];
const SERVICE_OPTIONS: { value: string; label: Texts }[] = [
  { value: "AI Receptionist", label: ["AI Receptionist: messages and appointments", "AI Receptionist: berichten en afspraken", "AI Resepsiyonist: mesajlar ve randevular"] },
  { value: "Business Automation", label: ["Business Automation: orders, invoices, reports", "Bedrijfsautomatisering: orders, facturen, rapporten", "İş Otomasyonu: siparişler, faturalar, raporlar"] },
  { value: "Reputation AI", label: ["Reputation AI: reviews", "Reputation AI: reviews", "Reputation AI: yorumlar"] },
  { value: "Digital systems", label: ["Digital systems: CRM, dashboards", "Digitale systemen: CRM, dashboards", "Dijital sistemler: CRM, panolar"] },
  { value: "Online growth", label: ["Online growth: website, SEO, ads", "Online groei: website, SEO, advertenties", "Dijital büyüme: web sitesi, SEO, reklam"] },
  { value: "Digitalization plan", label: ["Digitalization plan: where to start", "Digitaliseringsplan: waar te beginnen", "Dijitalleşme planı: nereden başlamalı"] },
  { value: NOT_SURE, label: ["Not sure yet, help me choose", "Weet ik nog niet, help mij kiezen", "Emin değilim, seçmeme yardım edin"] },
];
const CALL_TIMES: { value: "Morning" | "Afternoon" | "Evening"; label: Texts }[] = [
  { value: "Morning", label: ["Morning", "Ochtend", "Sabah"] },
  { value: "Afternoon", label: ["Afternoon", "Middag", "Öğleden sonra"] },
  { value: "Evening", label: ["Evening", "Avond", "Akşam"] },
];

// Validation messages are written in English in the schema; this maps them to translation keys.
const VALIDATION_KEYS: Record<string, string> = {
  "Name must be at least 2 characters": "nameMin",
  "Please enter a valid email address": "emailInvalid",
  "Please enter a valid phone number, e.g. +31 6 1234 5678": "phoneInvalid",
  "Please select a service": "serviceRequired",
};

// Same output as FormMessage, with the validation message translated.
function FormMessage() {
  const { t } = useTranslation();
  const { error, formMessageId } = useFormField();
  const message = error ? String(error.message ?? "") : "";
  if (!message) return null;
  const key = VALIDATION_KEYS[message];
  return (
    <p id={formMessageId} className="text-sm font-medium text-destructive">
      {key ? t(`bookingModal.validation.${key}`, message) : message}
    </p>
  );
}

const bookingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  // Optional. When filled in: the same rule the server applies (api/index.ts), so the form never
  // accepts a number the API rejects.
  phone: z
    .string()
    .trim()
    .refine((v) => !v || (/^[+\d(][\d\s\-().]{4,}$/.test(v) && v.replace(/\D/g, "").length >= 7), "Please enter a valid phone number, e.g. +31 6 1234 5678"),
  callTime: z.enum(["Morning", "Afternoon", "Evening"]).optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
  // Honeypot — hidden from humans; the API drops any submission that fills it in.
  website: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
  defaultNote?: string;
}

export default function BookingModal({
  open,
  onOpenChange,
  defaultService,
  defaultNote,
}: BookingModalProps) {
  const { toast } = useToast();
  const { t } = useTranslation();
  const L = useL();
  const lang = useSiteLang();
  const optional = <span className="font-normal text-muted-foreground">{t("bookingModal.fields.optional", "(optional)")}</span>;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: defaultService || "",
      callTime: undefined,
      message: defaultNote || "",
    },
  });

  // Reset form when modal opens or defaultService changes
  useEffect(() => {
    if (open) {
      form.reset({
        name: "",
        email: "",
        phone: "",
        service: defaultService || "",
        callTime: undefined,
        message: defaultNote || "",
      });
    }
  }, [open, defaultService, defaultNote, form]);

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });

      if (!response.ok) {
        let errorMessage = "Failed to submit booking";
        try {
          const error = await response.json();
          errorMessage = error.message || errorMessage;
        } catch {
          // non-JSON error body — use default message
        }
        throw new Error(errorMessage);
      }

      // Track form submission in Google Analytics
      trackEvent("form_submission", "booking", data.service);

      toast({
        title: t("bookingModal.toast.successTitle", "Request received!"),
        description: t("bookingModal.toast.successDescription", "We've emailed you a confirmation and will reply with available times for your first call."),
      });

      form.reset();
      onOpenChange(false);
    } catch (error) {
      toast({
        title: t("bookingModal.toast.errorTitle", "Error"),
        description:
          error instanceof Error && error.message !== "Failed to submit booking"
            ? error.message
            : t("bookingModal.toast.errorDescription", "Something went wrong. Please try again or contact us directly."),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100svh-1.5rem)] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t("bookingModal.title", "Your free digitalization check")}</DialogTitle>
          <DialogDescription>
            {t("bookingModal.description", "Fill in the form and Sia, our founder, will reply with times for a call. After the call you get a short written summary of your top 3 improvements.")}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              {...form.register("website")}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("bookingModal.fields.name", "Name *")}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t("bookingModal.fields.namePlaceholder", "Your name")}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("bookingModal.fields.email", "Email *")}</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder={t("bookingModal.fields.emailPlaceholder", "you@company.com")}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("bookingModal.fields.service", "What do you need help with? *")}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={isSubmitting}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t("bookingModal.fields.servicePlaceholder", "Choose one")} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SERVICE_OPTIONS.map((service) => (
                        <SelectItem key={service.value} value={service.value}>
                          {L(...service.label)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="callTime"
              render={({ field }) => (
                <FormItem>
                  <fieldset disabled={isSubmitting}>
                    <legend className="mb-2 text-sm font-medium leading-none">{L("When does a call suit you?", "Wanneer komt een gesprek u uit?", "Görüşme için ne zaman uygunsunuz?")} {optional}</legend>
                    <div className="flex flex-wrap gap-2">
                      {CALL_TIMES.map((time) => (
                        <label key={time.value} className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-input px-4 text-sm font-medium transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2">
                          <input type="radio" name={field.name} value={time.value} checked={field.value === time.value} onChange={() => field.onChange(time.value)} className="sr-only" data-testid={`radio-call-${time.value.toLowerCase()}`} />
                          {L(...time.label)}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("bookingModal.fields.message", "What costs your team the most time?")} {optional}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t("bookingModal.fields.messagePlaceholder", "e.g. We copy orders from email into Excel, and nobody knows which list is the latest.")}
                      rows={3}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("bookingModal.fields.phoneOptional", L("Phone or WhatsApp", "Telefoon of WhatsApp", "Telefon veya WhatsApp"))} {optional}</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="+31 6 1234 5678"
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                {t("bookingModal.cancel", "Cancel")}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t("bookingModal.submitting", "Submitting...")}
                  </>
                ) : (
                  t("bookingModal.submit", "Request my free check")
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
