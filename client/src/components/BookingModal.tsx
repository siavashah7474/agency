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
import { SERVICES } from "@/data/digitalData";
import { useDigital, useL } from "@/i18n/useDigital";
import { trackEvent } from "@/components/GoogleAnalytics";

// "What do you need help with" options: the four services, and an escape hatch. The value is always
// the English name, so the lead email reads the same from every language; the label is translated.
const NOT_SURE = "Not sure yet";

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
  // Same rule the server applies (api/index.ts), so the form never accepts a number the API rejects.
  phone: z
    .string()
    .trim()
    .regex(/^[+\d(][\d\s\-().]{4,}$/, "Please enter a valid phone number, e.g. +31 6 1234 5678")
    .refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid phone number, e.g. +31 6 1234 5678"),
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
}

export default function BookingModal({
  open,
  onOpenChange,
  defaultService,
}: BookingModalProps) {
  const { toast } = useToast();
  const { t } = useTranslation();
  const { SERVICES: translated } = useDigital();
  const L = useL();
  const serviceOptions = [
    ...SERVICES.map((service, i) => ({ value: service.name, label: translated[i].name })),
    { value: NOT_SURE, label: L("Not sure yet, help me choose", "Weet ik nog niet, help mij kiezen") },
  ];
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: defaultService || "",
      message: "",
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
        message: "",
      });
    }
  }, [open, defaultService, form]);

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
      <DialogContent className="sm:max-w-[500px]">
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
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("bookingModal.fields.phone", "Phone Number *")}</FormLabel>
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
                      {serviceOptions.map((service) => (
                        <SelectItem key={service.value} value={service.value}>
                          {service.label}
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
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("bookingModal.fields.message", "What costs your team the most time?")} <span className="text-muted-foreground font-normal">{t("bookingModal.fields.optional", "(optional)")}</span></FormLabel>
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
