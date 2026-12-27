import { useDigital } from "@/i18n/useDigital";
import { Section } from "./kit";

/** Work from before Webimot focused on digitalization. Names and scope only, no results. */
export default function EarlierWork({ tone = "white" }: { tone?: "white" | "mist" }) {
  const { EARLIER } = useDigital();
  return (
    <Section tone={tone} title={EARLIER.title} lead={EARLIER.text} beside>
      <dl className="divide-y divide-[#c9d8ec] border-y border-[#c9d8ec]">
        {EARLIER.items.map((item) => <div key={item.name} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8"><dt className="text-lg font-semibold text-[#0c2d5a]">{item.name}</dt><dd className="leading-relaxed text-slate-600">{item.text}</dd></div>)}
      </dl>
    </Section>
  );
}
