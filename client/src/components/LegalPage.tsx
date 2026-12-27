import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LegalPagesLayer } from "@/components/three/PageScenes";
import type { LegalDoc } from "@/data/legalData";

function Item({ text }: { text: string }) {
  const [, label, rest] = text.match(/^\*\*(.+?)\*\*(.*)$/) ?? [];
  return <li>{label ? <><strong>{label}</strong>{rest}</> : text}</li>;
}

/** The privacy policy and the terms share this layout; the texts are in data/legalData.ts. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden bg-[#071a38] py-16 md:py-24">
          <LegalPagesLayer />
          <div className="container relative z-10 mx-auto max-w-4xl px-6">
            <Breadcrumbs variant="dark" items={[{ label: doc.title }]} />
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">{doc.title}</h1>
          </div>
        </section>
        <div className="bg-white py-12 md:py-16">
          <div className="container mx-auto max-w-3xl px-6 text-base leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-800">
            <p className="text-sm">{doc.updated}</p>
            {doc.note && <p className="mt-3 rounded-xl bg-[#e9f0f9] px-4 py-3 text-[#0c2d5a]">{doc.note}</p>}
            {doc.sections.map((s) => (
              <section key={s.heading} className="mt-10">
                <h2 className="mb-4 text-2xl font-semibold tracking-[-0.02em] text-slate-900">{s.heading}</h2>
                {s.blocks.map((b, i) =>
                  typeof b === "string" ? <p key={i} className="mb-3">{b}</p> : <ul key={i} className="mb-4 list-disc space-y-2 ps-6">{b.map((t) => <Item key={t} text={t} />)}</ul>,
                )}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
