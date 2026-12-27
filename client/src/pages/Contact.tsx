import { useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Loader2, Mail, MessageSquare, Phone } from "lucide-react";
import { Page, PageHero, Section } from "@/components/site/kit";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { darkFocus, onLight, textLink } from "@/components/home2027/style";
import { trackEvent } from "@/components/GoogleAnalytics";
import { useToast } from "@/hooks/use-toast";
import { useL } from "@/i18n/useDigital";

const WAYS = [
  { icon: MessageSquare, key: "whatsapp", href: "https://wa.me/31628753175", value: "+31 6 2875 3175", testId: "button-whatsapp" },
  { icon: Mail, key: "email", href: "mailto:info@webimot.com", value: "info@webimot.com", testId: "link-email" },
  { icon: Phone, key: "phone", href: "tel:+31628753175", value: "+31 6 2875 3175", testId: "link-phone" },
] as const;

/** The form is on the first screen; everything else stands around it. Posts to /api/contact. */
export default function Contact() {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    // Honeypot — hidden from humans; the API drops any submission that fills it in.
    website: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        let errorMessage = t("contactPage.toast.failed", "Failed to send message");
        try {
          const error = await response.json();
          errorMessage = error.message || errorMessage;
        } catch {
          // non-JSON error body (e.g. 502 HTML) — use default message
        }
        throw new Error(errorMessage);
      }

      // Track form submission in Google Analytics
      trackEvent("form_submission", "contact", "contact_form");

      toast({
        title: t("contactPage.toast.successTitle", "Message sent"),
        description: t("contactPage.toast.successDescription", "We'll get back to you within 24 hours."),
      });
      setFormData({ name: "", email: "", phone: "", message: "", website: "" });
    } catch (error) {
      toast({
        title: t("contactPage.toast.errorTitle", "Error"),
        description:
          error instanceof Error
            ? error.message
            : t("contactPage.toast.errorDescription", "Something went wrong. Please try again or contact us directly."),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const L = useL();
  const field = "mt-1.5 rounded-xl border-slate-300 bg-white text-base";
  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setFormData({ ...formData, [key]: e.target.value });

  return (
    <Page seo={{ path: "/contact", title: "Contact Webimot | Free Digitalization Check", description: "Contact Webimot in Amsterdam by email, WhatsApp, phone or form. Ask for a free digitalization check: a call and your top 3 improvements in writing.", keywords: "contact Webimot, digitalization partner Amsterdam, free digitalization check, CRM, automation, business digitalization" }}>
      <PageHero title={t("contactPage.hero.title", "Get in touch")} lead={t("contactPage.hero.subtitle", "Tell us what costs your team the most time. Our founder, Sia Ahmadi, reads every message and replies himself.")}
        actions={
          <ul className="space-y-1">
            {WAYS.map((w) => (
              <li key={w.key}>
                <a href={w.href} data-testid={w.testId} {...(w.key === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`group inline-flex min-h-14 items-center gap-4 rounded-xl pe-4 ${darkFocus}`}>
                  <w.icon className="h-6 w-6 shrink-0 text-[#4fe3f7]" aria-hidden="true" />
                  <span><span className="block text-sm text-[#a9c0df]">{w.key === "whatsapp" ? "WhatsApp" : w.key === "email" ? t("contactPage.email.title", "Email") : t("contactPage.phone.title", "Phone")}</span>{" "}<span className="block text-lg font-semibold group-hover:underline">{w.value}</span></span>
                </a>
              </li>
            ))}
          </ul>
        }>
        <div className="rounded-[1.75rem] bg-white p-6 text-[#0b1b34] shadow-[0_50px_70px_-40px_rgba(0,8,30,0.9)] sm:p-9" data-primary-cta>
          <h2 className="text-2xl font-semibold tracking-[-0.02em]">{t("contactPage.form.title", "Send us a message")}</h2>
          <p className="mt-1.5 text-slate-600">{t("contactPage.form.description", "Fill out the form and we'll get back to you within 24 hours")}</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" value={formData.website} onChange={set("website")} />
            <div><Label htmlFor="name">{t("contactPage.form.name", "Name *")}</Label><Input id="name" data-testid="input-name" autoComplete="name" className={`h-12 ${field}`} value={formData.name} onChange={set("name")} required /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="email">{t("contactPage.form.email", "Email *")}</Label><Input id="email" type="email" data-testid="input-email" autoComplete="email" className={`h-12 ${field}`} value={formData.email} onChange={set("email")} required /></div>
              <div><Label htmlFor="phone">{t("contactPage.form.phone", "Phone")}</Label><Input id="phone" type="tel" data-testid="input-phone" autoComplete="tel" className={`h-12 ${field}`} value={formData.phone} onChange={set("phone")} /></div>
            </div>
            <div><Label htmlFor="message">{t("contactPage.form.message", "Message *")}</Label><Textarea id="message" data-testid="input-message" rows={5} className={field} value={formData.message} onChange={set("message")} required /></div>
            <button type="submit" data-testid="button-submit-contact" disabled={isSubmitting} className={`inline-flex w-full items-center justify-center ${onLight} text-base disabled:opacity-60`}>
              {isSubmitting ? <><Loader2 className="me-2 h-4 w-4 animate-spin" aria-hidden="true" />{t("contactPage.form.sending", "Sending...")}</> : t("contactPage.form.submit", "Send message")}
            </button>
            <p className="text-sm leading-relaxed text-slate-500">{L("Please don't send passwords or patient data.", "Stuur alstublieft geen wachtwoorden of patiëntgegevens.", "Lütfen şifre ya da hasta verisi göndermeyin.")}{" "}<Link href="/privacy-policy" className="underline underline-offset-2 hover:text-slate-700">{L("Privacy policy", "Privacybeleid", "Gizlilik politikası")}</Link></p>
          </form>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-3 md:gap-14">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{L("Not sure what to ask?", "Weet u niet wat u moet vragen?", "Ne soracağınızdan emin değil misiniz?")}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{L("Answer five short questions and see where we would start.", "Beantwoord vijf korte vragen en zie waar wij zouden beginnen.", "Beş kısa soruyu yanıtlayın, nereden başlayacağımızı görün.")}</p>
            <Link href="/digitalization-check" className={`mt-4 ${textLink}`} data-testid="button-contact-audit">{t("contactPage.cta.button", "Get a free digitalization check")}</Link>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{t("contactPage.hours.title", "Business hours")}</h2>
            <ul className="mt-3 space-y-1 leading-relaxed text-slate-600"><li>{t("contactPage.hours.weekdays", "Monday - Friday: 9:00 AM - 6:00 PM (CET)")}</li><li>{t("contactPage.hours.saturday", "Saturday: 10:00 AM - 2:00 PM (CET)")}</li><li>{t("contactPage.hours.sunday", "Sunday: Closed")}</li></ul>
            <p className="mt-3 leading-relaxed text-slate-600">{t("contactPage.hours.note", "Outside these hours, just send a message.")}</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#0b1b34]">{t("contactPage.location.title", "Where we work")}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{t("contactPage.location.line1", "Based in Amsterdam, Netherlands")}. {t("contactPage.location.line2", "We work with clients remotely.")}</p>
            <p className="mt-3 leading-relaxed text-slate-600">{t("contactPage.location.founder", "Webimot is run by its founder, Sia Ahmadi.")}</p>
            <Link href="/sia-ahmadi" className={`mt-2 ${textLink}`}>{t("contactPage.location.founderLink", "Read the founder's bio")}</Link>
          </div>
        </div>
      </Section>
    </Page>
  );
}
