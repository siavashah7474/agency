import { BellRing, ClipboardList, FileText, LineChart } from "lucide-react";
import { Actions, CaseTeaser, CtaBand, Facts, Faq, Page, PageHero, Section, serviceSchema } from "@/components/site/kit";
import DocumentDesk from "@/components/site/demos/DocumentDesk";
import { AUTOMATION } from "@/data/servicePages";
import { useL } from "@/i18n/useDigital";
import { useTexts } from "@/i18n/tri";

const PATH = "/services/ai-ops-autopilot";
const ICONS = [FileText, BellRing, LineChart, ClipboardList];

/** Paperwork: the document desk first, then a table of who does what: the system, and the person. */
export default function AiAutomation() {
  const t = useTexts(AUTOMATION);
  const L = useL();
  return (
    <Page seo={{ path: PATH, title: "AI and Automation for Daily Admin", description: "Invoices, orders, reminders and reports read and prepared for you, in the tools your team already uses. A person approves. One fixed price before you decide.", keywords: "AI automation, document processing, invoice automation, workflow automation, business process automation", schema: serviceSchema({ name: "AI and automation", description: t.lead, path: PATH, type: "Business process automation", faqs: t.faqs }) }}>
      <PageHero title={t.title} lead={t.lead} crumbs={[{ label: L("Services", "Diensten", "Hizmetler"), href: "/systems" }, { label: t.crumb }]} actions={<Actions dark main={{ label: t.main, ask: "Business Automation", testId: "button-automation" }} />}>
        <DocumentDesk />
      </PageHero>

      <Section title={t.problem.title}><Facts items={t.problem.items} columns={4} /></Section>

      <Section tone="mist" title={t.work.title} lead={t.work.lead}>
        <ul className="space-y-3">
          {t.work.items.map((w, i) => {
            const Icon = ICONS[i];
            return (
              <li key={w.head} className="grid items-center gap-x-8 gap-y-2 rounded-2xl bg-white px-6 py-6 md:grid-cols-[auto_minmax(0,0.8fr)_minmax(0,1.4fr)] md:px-9">
                <Icon className="h-8 w-8 text-[#1d5fe0]" aria-hidden="true" />
                <h3 className="text-xl font-semibold tracking-[-0.01em] text-[#0b1b34] md:text-2xl">{w.head}</h3>
                <p className="leading-relaxed text-slate-600 md:text-lg">{w.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title={t.benefits.title} beside><Facts items={t.benefits.items} /></Section>
      <CaseTeaser slug="gloe-zeitz-ai-platform" screen={0} {...t.proof} />
      <Faq title={t.faqTitle} items={t.faqs} />
      <CtaBand title={t.close.title} text={t.close.text} action={{ label: t.close.cta, ask: "Business Automation" }} />
    </Page>
  );
}
